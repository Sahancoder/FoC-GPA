"""Same-origin authentication only. Academic records never reach this API."""
import base64
import hmac
import os
import time
from typing import Annotated, Literal, Union
from urllib.parse import urlsplit

from cryptography.hazmat.primitives import hashes
from cryptography.hazmat.primitives.kdf.hkdf import HKDF
from fastapi import FastAPI, HTTPException, Request, Response
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse
from itsdangerous import BadSignature, SignatureExpired, URLSafeTimedSerializer
from pydantic import BaseModel, ConfigDict, Field, TypeAdapter, ValidationError

app = FastAPI(docs_url=None, redoc_url=None, openapi_url=None)
failures: dict[str, list[float]] = {}
TTL = 600
COOKIE = 'foc_rep'

class StrictModel(BaseModel):
    model_config = ConfigDict(extra='forbid', strict=True)

class Unlock(StrictModel):
    action: Literal['unlock']
    password: str = Field(min_length=1, max_length=512)

class Key(StrictModel):
    action: Literal['key']
    installation: str = Field(pattern=r'^[a-f0-9]{32}$')

class Lock(StrictModel):
    action: Literal['lock']

Payload = TypeAdapter(Annotated[Union[Unlock, Key, Lock], Field(discriminator='action')])

def configured() -> bool:
    return bool(os.getenv('REP_PASSWORD')) and all(len(os.getenv(k, '').encode()) >= 32 for k in ('REP_SESSION_SECRET', 'REP_VAULT_SECRET'))

def signer() -> URLSafeTimedSerializer:
    return URLSafeTimedSerializer(os.environ['REP_SESSION_SECRET'], salt='foc-rep-session-v1')

def authenticated(request: Request) -> bool:
    if not configured():
        return False
    try:
        return signer().loads(request.cookies.get(COOKIE, ''), max_age=TTL) == {'role': 'rep'}
    except (BadSignature, SignatureExpired):
        return False

@app.middleware('http')
async def protection(request: Request, call_next):
    if request.method == 'POST':
        # Use the actual request host. Never trust arbitrary forwarded-host headers.
        origin = request.headers.get('origin', '')
        parsed = urlsplit(origin)
        host = request.headers.get('host', '')
        local = parsed.hostname in ('localhost', '127.0.0.1') and host.split(':')[0] in ('localhost', '127.0.0.1')
        if parsed.netloc != host or parsed.scheme not in ('https', 'http') or (parsed.scheme != 'https' and not local):
            return JSONResponse({'detail': 'Forbidden origin'}, 403, headers={'Cache-Control': 'no-store'})
        if request.headers.get('content-type', '').split(';')[0] != 'application/json':
            return JSONResponse({'detail': 'JSON required'}, 415, headers={'Cache-Control': 'no-store'})
        if len(await request.body()) > 4096:
            return JSONResponse({'detail': 'Request too large'}, 413, headers={'Cache-Control': 'no-store'})
    response = await call_next(request)
    response.headers['Cache-Control'] = 'no-store'
    response.headers['X-Content-Type-Options'] = 'nosniff'
    response.headers['Referrer-Policy'] = 'no-referrer'
    return response

@app.exception_handler(RequestValidationError)
async def validation_error(_request, _error):
    # Do not echo a password or input in a schema error.
    return JSONResponse({'detail': 'Invalid request'}, 422)

@app.get('/api/rep')
def health(request: Request):
    return {'healthy': True, 'authenticated': authenticated(request)}

@app.post('/api/rep')
async def action(request: Request, response: Response):
    try:
        payload = Payload.validate_json(await request.body())
    except ValidationError:
        raise HTTPException(422, 'Invalid request') from None
    if isinstance(payload, Lock):
        response.delete_cookie(COOKIE, path='/api', httponly=True, samesite='strict')
        return {'authenticated': False}
    if not configured():
        raise HTTPException(503, 'Rep access is not configured. Student tools remain available.')
    if isinstance(payload, Unlock):
        now = time.monotonic()
        for address in list(failures):
            failures[address] = [t for t in failures[address] if now - t < TTL]
            if not failures[address]:
                del failures[address]
        address = request.client.host if request.client else 'unknown'
        # Bounded, per-instance limiter. Shared/platform limiting is a deployment concern.
        if len(failures.get(address, [])) >= 5 or len(failures) >= 10000:
            raise HTTPException(429, 'Too many attempts. Try again in 10 minutes.', headers={'Retry-After': str(TTL)})
        if not hmac.compare_digest(payload.password.encode(), os.environ['REP_PASSWORD'].encode()):
            failures.setdefault(address, []).append(now)
            raise HTTPException(401, 'Incorrect password. Try again.')
        failures.pop(address, None)
        local = request.url.hostname in ('localhost', '127.0.0.1') and not os.getenv('VERCEL')
        response.set_cookie(COOKIE, signer().dumps({'role': 'rep'}), max_age=TTL, path='/api', httponly=True, secure=not local, samesite='strict')
        return {'authenticated': True, 'expiresIn': TTL}
    if not authenticated(request):
        raise HTTPException(401, 'Workspace locked. Unlock again.')
    material = HKDF(algorithm=hashes.SHA256(), length=32, salt=bytes.fromhex(payload.installation), info=b'foc-local-vault-v1').derive(os.environ['REP_VAULT_SECRET'].encode())
    return {'key': base64.b64encode(material).decode('ascii')}
