
from sqlalchemy import select, func
from app.models import Product

def add_products(connection, products, minimum=None):
    table = Product.__table__
    existing = set(connection.scalars(select(table.c.id)))
    count = connection.scalar(select(func.count()).select_from(table))
    added = 0
    for product in products:
        if minimum is not None and count >= minimum:
            break
        if product['id'] in existing:
            continue
        connection.execute(table.insert().values(**product))
        existing.add(product['id'])
        count += 1
        added += 1
    return added
