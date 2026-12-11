"""Начальные товары. Запуск из backend: python -m app.seeds.seed_catalog."""
import asyncio

from app.seeds.catalog_seed import COUNTRY_PRODUCTS
from app.seeds.seed_helpers import add_products
from app.seeds.france_seed import PRODUCTS as FRANCE
from app.seeds.barcelona_seed import PRODUCTS as BARCELONA
from app.seeds.brazil_seed import PRODUCTS as BRAZIL
from app.seeds.portugal_seed import PRODUCTS as PORTUGAL
from app.seeds.norway_seed import PRODUCTS as NORWAY
from app.seeds.spanish_clubs_seed import PRODUCTS as SPANISH_CLUBS
from app.seeds.sevilla_seed import PRODUCTS as SEVILLA
from app.seeds.arsenal_seed import PRODUCTS as ARSENAL
from app.seeds.club_batch_seed import PRODUCTS as CLUB_BATCH


from app.seeds.bayern_city_seed import PRODUCTS as BAYERN_CITY

from app.seeds.dortmund_union_seed import PRODUCTS as DORTMUND_UNION

from app.seeds.inter_batch_seed import PRODUCTS as INTER_BATCH

from app.seeds.italy_batch_seed import PRODUCTS as ITALY_BATCH

from app.seeds.lyon_batch_seed import PRODUCTS as LYON_BATCH

from app.seeds.psg_batch_seed import PRODUCTS as PSG_BATCH

from app.seeds.monaco_batch_seed import PRODUCTS as MONACO_BATCH

def catalog_products():
    base = [product for group in COUNTRY_PRODUCTS for product in group]
    return base + FRANCE + BARCELONA + BRAZIL + PORTUGAL + NORWAY + SPANISH_CLUBS + SEVILLA + ARSENAL + CLUB_BATCH + MONACO_BATCH + PSG_BATCH + LYON_BATCH + ITALY_BATCH + INTER_BATCH + DORTMUND_UNION + BAYERN_CITY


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
