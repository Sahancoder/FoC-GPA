import os
import secrets
import pytest
from fastapi.testclient import TestClient
from api.rep import app, failures

@pytest.fixture
def client(monkeypatch):
    for name in ('REP_PASSWORD', 'REP_SESSION_SECRET', 'REP_VAULT_SECRET'):
        monkeypatch.setenv(name, secrets.token_urlsafe(40))
    failures.clear()
    with TestClient(app, base_url='https://testserver') as c:
        c.headers['origin'] = 'https://testserver'
        yield c

def test_health_does_not_expose_secrets(client):
    assert client.get('/api/rep').json() == {'healthy': True, 'authenticated': False}
    assert client.post('/api/rep', json={'action':'key','installation':'a'*32}).status_code == 401

def test_verified_session_key_and_lock(client):
    r = client.post('/api/rep', json={'action':'unlock','password':os.environ['REP_PASSWORD']})
    assert r.status_code == 200
    assert 'HttpOnly' in r.headers['set-cookie'] and 'Secure' in r.headers['set-cookie']
    assert 'SameSite=strict' in r.headers['set-cookie']
    assert client.get('/api/rep').json()['authenticated'] is True
    a = client.post('/api/rep', json={'action':'key','installation':'a'*32})
    b = client.post('/api/rep', json={'action':'key','installation':'b'*32})
    assert a.status_code == 200 and a.json()['key'] != b.json()['key']
    assert a.headers['cache-control'] == 'no-store'
    assert os.environ['REP_VAULT_SECRET'] not in a.text
    assert client.post('/api/rep', json={'action':'lock'}).status_code == 200
    assert client.post('/api/rep', json={'action':'key','installation':'a'*32}).status_code == 401

def test_invalid_requests_csrf_config_and_rate_limits(client, monkeypatch):
    assert client.post('/api/rep', json={'action':'unlock','password':'wrong'}, headers={'origin':'https://other.example'}).status_code == 403
    assert client.post('/api/rep', json={'action':'unlock','password':'wrong','records':[]}).status_code == 422
    for _ in range(5):
        assert client.post('/api/rep', json={'action':'unlock','password':'wrong'}).status_code == 401
    assert client.post('/api/rep', json={'action':'unlock','password':'wrong'}).status_code == 429
    monkeypatch.delenv('REP_PASSWORD')
    assert client.post('/api/rep', json={'action':'unlock','password':'wrong'}).status_code == 503
    assert client.get('/api/rep').status_code == 200

def test_rejects_tampered_session_and_oversized_body(client):
    client.cookies.set('foc_rep', 'invalid')
    assert client.post('/api/rep', json={'action':'key','installation':'a'*32}).status_code == 401
    assert client.post('/api/rep', content='x'*5000, headers={'content-type':'application/json'}).status_code == 413
