import logging
import os
import smtplib
from email.message import EmailMessage

logger = logging.getLogger(__name__)


def send_registration_email(recipient: str) -> None:
    send_email(recipient, "Добро пожаловать в DEPORTE!",
               "Вы успешно зарегистрировались. Теперь вы можете войти в магазин.")


def send_email(recipient: str, subject: str, body: str) -> None:
    host = os.getenv("SMTP_HOST")
    if not host:
        return

    try:
        message = EmailMessage()
        message["From"] = "shop@deporte.test"
        message["To"] = recipient
        message["Subject"] = subject
        message.set_content(body)
        with smtplib.SMTP(host, 1025, timeout=5) as smtp:
            smtp.send_message(message)
    except (OSError, smtplib.SMTPException, ValueError) as error:
        logger.warning("Не удалось отправить письмо: %s", type(error).__name__)


def send_reset_email(recipient: str, link: str) -> None:
    send_email(recipient, "Восстановление пароля DEPORTE",
               f"Чтобы задать новый пароль, откройте ссылку в течение 15 минут:\n{link}\n"
               "Если вы не запрашивали восстановление, просто проигнорируйте письмо.")
