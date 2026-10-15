
from sqlalchemy import select
from app.models import Product

PRODUCTS = [{'id': '94fbec8d-3827-4ce9-99a0-1b9c2a1f1d39',
  'title': 'Гостевая футболка сборной Бразилии 2025',
  'main_category': 'Форма сборных',
  'country': 'Бразилия',
  'club': None,
  'year': '2025',
  'type': 'Гостевая',
  'price_num': 4900,
  'price_str': '4 900 ₽',
  'description': 'Футбольная экипировка сборной Бразилии. Учебная карточка товара; цена указана '
                 'для демонстрации магазина.',
  'image': 'brasilgost2025.jpg',
  'image_hover': 'brasil2gost2025.jpg'},
 {'id': 'ad445326-08a8-4225-b7f5-f128f1f3799a',
  'title': 'Вратарский комплект сборной Бразилии',
  'main_category': 'Форма сборных',
  'country': 'Бразилия',
  'club': None,
  'year': '',
  'type': 'Вратарская',
  'price_num': 5400,
  'price_str': '5 400 ₽',
  'description': 'Футбольная экипировка сборной Бразилии. Учебная карточка товара; цена указана '
                 'для демонстрации магазина.',
  'image': 'brasilvratar.jpg',
  'image_hover': 'brasilvratar2.jpg'},
 {'id': '1c62fb1d-ed1e-44e8-be3c-64373c73daa1',
  'title': 'Поло сборной Бразилии 2026',
  'main_category': 'Форма сборных',
  'country': 'Бразилия',
  'club': None,
  'year': '2026',
  'type': 'Специальная коллекция',
  'price_num': 4400,
  'price_str': '4 400 ₽',
  'description': 'Футбольная экипировка сборной Бразилии. Учебная карточка товара; цена указана '
                 'для демонстрации магазина.',
  'image': 'brasilpolo2026.jpg',
  'image_hover': 'brasil2polo2026.jpg'},
 {'id': 'cc77c540-aecc-4411-be35-4c691880c9e8',
  'title': 'Красная футболка сборной Бразилии — специальная коллекция',
  'main_category': 'Форма сборных',
  'country': 'Бразилия',
  'club': None,
  'year': '',
  'type': 'Специальная коллекция',
  'price_num': 5400,
  'price_str': '5 400 ₽',
  'description': 'Футбольная экипировка сборной Бразилии. Учебная карточка товара; цена указана '
                 'для демонстрации магазина.',
  'image': 'brasilfifa.jpg',
  'image_hover': 'brasil2fifa.jpg'},
 {'id': '58500743-4cbe-4b7a-9a87-b362a5166caf',
  'title': 'Домашняя футболка сборной Бразилии 2026 с длинным рукавом',
  'main_category': 'Форма сборных',
  'country': 'Бразилия',
  'club': None,
  'year': '2026',
  'type': 'Домашняя',
  'price_num': 5200,
  'price_str': '5 200 ₽',
  'description': 'Футбольная экипировка сборной Бразилии. Учебная карточка товара; цена указана '
                 'для демонстрации магазина.',
  'image': 'brasilhome2026long.jpg',
  'image_hover': 'brasil2home2026long.jpg'},
 {'id': '7b7ff562-d588-47c7-b372-7bf52891b197',
  'title': 'Домашняя футболка сборной Бразилии 2026',
  'main_category': 'Форма сборных',
  'country': 'Бразилия',
  'club': None,
  'year': '2026',
  'type': 'Домашняя',
  'price_num': 4900,
  'price_str': '4 900 ₽',
  'description': 'Футбольная экипировка сборной Бразилии. Учебная карточка товара; цена указана '
                 'для демонстрации магазина.',
  'image': 'brasilhome2026.jpg',
  'image_hover': 'brasil2home2026.jpg'}]

def add_brazil_products(connection):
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
