"""Начальные товары. Запуск из backend: python -m app.seed_catalog."""
import asyncio
from itertools import islice

from app.catalog_seed import COUNTRY_PRODUCTS, INITIAL_PRODUCT_IDS, demo_products
from app.seed_helpers import add_products
from app.france_seed import PRODUCTS as FRANCE
from app.barcelona_seed import PRODUCTS as BARCELONA
from app.brazil_seed import PRODUCTS as BRAZIL
from app.portugal_seed import PRODUCTS as PORTUGAL
from app.norway_seed import PRODUCTS as NORWAY
from app.spanish_clubs_seed import PRODUCTS as SPANISH_CLUBS
from app.sevilla_seed import PRODUCTS as SEVILLA
from app.arsenal_seed import PRODUCTS as ARSENAL
from app.club_batch_seed import PRODUCTS as CLUB_BATCH


def catalog_products():
    initial = [product for group in COUNTRY_PRODUCTS for product in group
               if product['id'] in INITIAL_PRODUCT_IDS]
    # Сохраняем те же 120 начальных карточек, которые были в каталоге раньше.
    base = initial + list(islice(demo_products(), 120 - len(initial)))
    return base + FRANCE + BARCELONA + BRAZIL + PORTUGAL + NORWAY + SPANISH_CLUBS + SEVILLA + ARSENAL + CLUB_BATCH


def seed_catalog(connection):
    # Существующие товары и изменения администратора не перезаписываем.
    return add_products(connection, catalog_products())


async def main():
    from app.core.database import engine
    try:
        async with engine.begin() as connection:
            added = await connection.run_sync(seed_catalog)
        print(f'Catalog ready. Added products: {added}')
    finally:
        await engine.dispose()


if __name__ == '__main__':
    asyncio.run(main())
