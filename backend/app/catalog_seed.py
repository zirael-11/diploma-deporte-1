
from sqlalchemy import select, func
from app.models import Product
from app.seed_helpers import add_products
from app.spain_seed import PRODUCTS as SPAIN
from app.germany_seed import PRODUCTS as GERMANY
from app.italy_seed import PRODUCTS as ITALY
from app.england_seed import PRODUCTS as ENGLAND
from app.russia_seed import PRODUCTS as RUSSIA

COUNTRY_PRODUCTS = (SPAIN, GERMANY, ITALY, ENGLAND, RUSSIA)
# These five original cards are included by app.seed_catalog before the other products.
INITIAL_PRODUCT_IDS = {'1', '2', '3', '4', '5'}

def demo_products():
    for products in COUNTRY_PRODUCTS:
        for product in products:
            if product['id'] not in INITIAL_PRODUCT_IDS:
                yield dict(product)

def fill_catalog(connection, minimum=120):
    count = connection.scalar(select(func.count()).select_from(Product.__table__))
    return count + add_products(connection, demo_products(), minimum=minimum)
