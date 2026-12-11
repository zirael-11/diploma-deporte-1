"""Локальный перенос администратора без публикации его хэша в Git."""
import asyncio
import json
import os
from pathlib import Path
from sqlalchemy import or_, select
from app.models import User

ACCOUNT_FILE = Path(__file__).with_name("admin_account.local.json")


async def ensure_admin(db, password_hash):
    if ACCOUNT_FILE.exists():
        data = json.loads(ACCOUNT_FILE.read_text(encoding="utf-8"))
        required = {"id", "username", "email", "name", "password", "role", "is_active", "is_verified"}
        if set(data) != required or data["role"] != "admin" or not data["password"].startswith("$argon2"):
            raise RuntimeError("Invalid local administrator file")
        existing = (await db.scalars(select(User).where(or_(User.id == data["id"], User.username == data["username"], User.email == data["email"])))).all()
        if existing:
            if len(existing) != 1 or existing[0].id != data["id"] or existing[0].role != "admin":
                raise RuntimeError("Administrator conflicts with an existing account; no password was changed")
            return
        db.add(User(**data))
    else:
        username = os.getenv("ADMIN_USERNAME", "admin")
        if await db.scalar(select(User).where(User.username == username)):
            return
        db.add(User(username=username, email=os.getenv("ADMIN_EMAIL", "admin@deporte.ru"),
                    name="Администратор", role="admin",
                    password=password_hash.hash(os.getenv("ADMIN_PASSWORD", "admin"))))
    await db.commit()


async def export_admin():
    from app.core.database import SessionLocal, engine
    try:
        async with SessionLocal() as db:
            username = os.getenv("ADMIN_USERNAME", "admin")
            user = await db.scalar(select(User).where(User.username == username, User.role == "admin"))
            if not user or not user.password.startswith("$argon2"):
                raise RuntimeError("Administrator with an Argon2 password was not found")
            fields = ["id", "username", "email", "name", "password", "role", "is_active", "is_verified"]
            data = {key: getattr(user, key) for key in fields}
            temp = ACCOUNT_FILE.with_suffix(".tmp")
            temp.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
            temp.chmod(0o600)
            temp.replace(ACCOUNT_FILE)
            print("Administrator exported to the local file. No credentials printed.")
    finally:
        await engine.dispose()


if __name__ == "__main__":
    asyncio.run(export_admin())
