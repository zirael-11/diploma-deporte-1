
from sqlalchemy import select
from app.models import Product

PRODUCTS = [{'id': '6527b499-261b-4609-a673-0d96571b1218', 'title': 'Ретро-футболка сборной Франции 1998', 'main_category': 'Форма сборных', 'country': 'Франция', 'club': None, 'year': '1998', 'type': 'Домашняя', 'price_num': 4900, 'price_str': '4 900 ₽', 'description': 'Футбольная экипировка сборной Франции. Учебная карточка товара; цена указана для демонстрации магазина.', 'image': 'francia1.png', 'image_hover': 'francia2.png'}, {'id': '657e8a97-0af9-401e-b559-809cec133f65', 'title': 'Спортивный костюм сборной Франции', 'main_category': 'Форма сборных', 'country': 'Франция', 'club': None, 'year': '', 'type': 'Тренировочная', 'price_num': 5900, 'price_str': '5 900 ₽', 'description': 'Футбольная экипировка сборной Франции. Учебная карточка товара; цена указана для демонстрации магазина.', 'image': 'franciasport.png', 'image_hover': 'franciasport2.png'}, {'id': '02d49c85-c3ba-40ba-b177-9c12f575d15f', 'title': 'Худи сборной Франции', 'main_category': 'Форма сборных', 'country': 'Франция', 'club': None, 'year': '', 'type': 'Специальная коллекция', 'price_num': 5400, 'price_str': '5 400 ₽', 'description': 'Футбольная экипировка сборной Франции. Учебная карточка товара; цена указана для демонстрации магазина.', 'image': 'franciahudi.png', 'image_hover': 'franciahudi.png'}, {'id': '7469b461-dd0c-4d82-af33-3f8dea556f2e', 'title': 'Тренировочный комплект сборной Франции', 'main_category': 'Форма сборных', 'country': 'Франция', 'club': None, 'year': '', 'type': 'Тренировочная', 'price_num': 4900, 'price_str': '4 900 ₽', 'description': 'Футбольная экипировка сборной Франции. Учебная карточка товара; цена указана для демонстрации магазина.', 'image': 'franciatren.jpg', 'image_hover': 'francia2tren.jpg'}]

def add_france_products(connection):
    table = Product.__table__
    existing = set(connection.scalars(select(table.c.id)))
    added = 0
    for product in PRODUCTS:
        if product['id'] in existing:
            continue
        connection.execute(table.insert().values(**product))
        existing.add(product['id'])
        added += 1
    return added
