"""Проверка ответов об ошибках без подключения к рабочей базе и Redis."""
import asyncio
import sys
from pathlib import Path
from unittest.mock import patch

import httpx
from fastapi import FastAPI, HTTPException
from fastapi.exceptions import RequestValidationError
from pydantic import BaseModel, Field
from starlette.exceptions import HTTPException as StarletteHTTPException

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'backend'))
from app.core.errors import (BadRequestError, UnauthorizedError, ForbiddenError,
                             NotFoundError, ConflictError, InvalidDataError,
                             register_error_handlers, request_error_handler,
                             server_error_handler, logger)
from app.main import app as shop_app


async def run():
    assert shop_app.exception_handlers[StarletteHTTPException] is request_error_handler
    assert shop_app.exception_handlers[RequestValidationError] is request_error_handler
    assert shop_app.exception_handlers[Exception] is server_error_handler
    app = FastAPI()
    register_error_handlers(app)
    errors = {400: BadRequestError, 401: UnauthorizedError, 403: ForbiddenError,
              404: NotFoundError, 409: ConflictError, 422: InvalidDataError}

    @app.get('/expected/{code}')
    async def expected(code: int):
        raise errors[code]('Понятное сообщение', headers={'X-Error-Test': 'kept'})

    @app.get('/challenge')
    async def challenge():
        raise HTTPException(401, 'Войдите в аккаунт', headers={'WWW-Authenticate': 'Bearer'})

    class LoginForm(BaseModel):
        password: str = Field(min_length=8)

    @app.post('/validate')
    async def validate(form: LoginForm):
        return {'ok': True}

    @app.get('/broken')
    async def broken():
        raise RuntimeError('private database connection information')

    transport = httpx.ASGITransport(app=app, raise_app_exceptions=False)
    async with httpx.AsyncClient(transport=transport, base_url='http://test') as client:
        for code in errors:
            response = await client.get(f'/expected/{code}')
            assert response.status_code == code
            assert response.json() == {'status_code': code, 'message': 'Понятное сообщение',
                                       'detail': 'Понятное сообщение'}
            assert response.headers['X-Error-Test'] == 'kept'
        assert (await client.get('/challenge')).headers['WWW-Authenticate'] == 'Bearer'
        for method, url, code in [('GET', '/missing', 404), ('POST', '/challenge', 405)]:
            response = await client.request(method, url)
            assert response.status_code == code and response.json()['status_code'] == code
            assert response.json()['message']
            if code == 405:
                assert 'GET' in response.headers['allow']
        response = await client.post('/validate', json={'password': 's3cr3t'})
        assert response.status_code == response.json()['status_code'] == 422
        assert response.json()['message'] == 'Проверьте заполнение полей'
        detail = response.json()['detail']
        assert detail[0]['loc'] == ['body', 'password']
        assert detail[0]['msg'] and detail[0]['type']
        assert 'input' not in detail[0] and 'ctx' not in detail[0]
        assert 's3cr3t' not in response.text
        response = await client.post('/validate', content='{invalid', headers={'Content-Type': 'application/json'})
        assert response.status_code == response.json()['status_code'] == 422
        with patch.object(logger, 'error') as log:
            response = await client.get('/broken')
            assert response.status_code == response.json()['status_code'] == 500
            assert response.json()['message'] == response.json()['detail']
            assert 'private database' not in response.text and 'RuntimeError' not in response.text
            log.assert_called_once()
        assert (await client.post('/validate', json={'password': 'valid-password'})).json() == {'ok': True}
    print('PASS: 400/401/403/404/409/422, automatic 404/405, validation and malformed JSON, preserved headers, safe 500 and server logging; handlers connected to the shop.')


if __name__ == '__main__':
    asyncio.run(run())
