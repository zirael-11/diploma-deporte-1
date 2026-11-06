"""Общие ошибки API и два обработчика ответов для клиента"""
import logging

from fastapi import FastAPI, HTTPException, Request, status
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse
from starlette.exceptions import HTTPException as StarletteHTTPException

logger = logging.getLogger(__name__)


class AppError(HTTPException):
    status_code = status.HTTP_400_BAD_REQUEST
    message = "Некорректный запрос урод"

    def __init__(self, message: str | None = None, headers: dict[str, str] | None = None):
        self.message = message if message is not None else self.message
        super().__init__(status_code=self.status_code, detail=self.message, headers=headers)


class BadRequestError(AppError):
    status_code = status.HTTP_400_BAD_REQUEST
    message = "Некорректный запрос урод"


class UnauthorizedError(AppError):
    status_code = status.HTTP_401_UNAUTHORIZED
    message = "Войдите в аккаунт ало"


class ForbiddenError(AppError):
    status_code = status.HTTP_403_FORBIDDEN
    message = "Недостаточно прав ало"


class NotFoundError(AppError):
    status_code = status.HTTP_404_NOT_FOUND
    message = "Товар не найден епт"


class ConflictError(AppError):
    status_code = status.HTTP_409_CONFLICT
    message = "Такая запись уже существует епт"


class InvalidDataError(AppError):
    status_code = 422
    message = "Проверь заполнение полей лох"


async def request_error_handler(request: Request, exc: StarletteHTTPException | RequestValidationError) -> JSONResponse:
    """1. Ожидаемые HTTP ошибки и ошибки проверки входящих данных"""
    if isinstance(exc, RequestValidationError):
        code = InvalidDataError.status_code
        message = InvalidDataError.message
        # Не возвращаем input и ctx: там могут находиться пароль и другие данные формы.
        detail = [{"loc": list(error["loc"]), "msg": error["msg"], "type": error["type"]}
                  for error in exc.errors()]
        headers = None
    else:
        code = exc.status_code
        message = exc.detail if isinstance(exc.detail, str) else "Ошибка запроса"
        detail = exc.detail
        headers = exc.headers
    return JSONResponse(status_code=code, headers=headers,
                        content={"status_code": code, "message": message, "detail": detail})


async def server_error_handler(request: Request, exc: Exception) -> JSONResponse:
    """2. Непредвиденный сбой: подробности в журнале, челику понятное сообщение"""
    logger.error("Непредвиденная ошибка сервера", exc_info=(type(exc), exc, exc.__traceback__))
    message = "Не удалось выполнить запрос. Попробуйте позже."
    return JSONResponse(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                        content={"status_code": 500, "message": message, "detail": message})


def register_error_handlers(app: FastAPI) -> None:
    app.add_exception_handler(StarletteHTTPException, request_error_handler)
    app.add_exception_handler(RequestValidationError, request_error_handler)
    app.add_exception_handler(Exception, server_error_handler)
