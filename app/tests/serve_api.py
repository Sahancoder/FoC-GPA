"""Local test server. Synthetic credentials only, never a production config."""
import os
import secrets
import uvicorn
os.environ['REP_PASSWORD'] = 'synthetic-test-only'
os.environ['REP_SESSION_SECRET'] = secrets.token_urlsafe(48)
os.environ['REP_VAULT_SECRET'] = secrets.token_urlsafe(48)
if __name__ == '__main__':
    uvicorn.run('api.rep:app', host='127.0.0.1', port=8000)
