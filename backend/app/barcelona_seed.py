
from sqlalchemy import select
from app.models import Product

PRODUCTS = [{'id': 'a48f4ef0-52c7-48f6-9584-dddaa652e732',
  'title': 'Футболка «Барселона» — пастельная коллекция',
  'main_category': 'Форма по клубам',
  'country': 'Испания',
  'club': 'Барселона',
  'year': '',
  'type': 'Специальная коллекция',
  'price_num': 4900,
  'price_str': '4 900 ₽',
  'description': 'Футбольная экипировка клуба «Барселона». Учебная карточка товара; цена указана '
                 'для демонстрации магазина.',
  'image': 'barcelonacorto.jpg',
  'image_hover': 'barcelonacorta2.jpg'},
 {'id': 'd501b3ec-a0cf-470c-90bd-661e2b222596',
  'title': 'Спортивный костюм «Барселона»',
  'main_category': 'Форма по клубам',
  'country': 'Испания',
  'club': 'Барселона',
  'year': '',
  'type': 'Тренировочная',
  'price_num': 5900,
  'price_str': '5 900 ₽',
  'description': 'Футбольная экипировка клуба «Барселона». Учебная карточка товара; цена указана '
                 'для демонстрации магазина.',
  'image': 'barcelonasport.jpg',
  'image_hover': 'barcelonasport2.jpg'},
 {'id': '06b81e7e-5574-4f05-bc02-d97feffc32a1',
  'title': 'Футболка «Барселона» — Паук',
  'main_category': 'Форма по клубам',
  'country': 'Испания',
  'club': 'Барселона',
  'year': '',
  'type': 'Специальная коллекция',
  'price_num': 5400,
  'price_str': '5 400 ₽',
  'description': 'Футбольная экипировка клуба «Барселона». Учебная карточка товара; цена указана '
                 'для демонстрации магазина.',
  'image': 'barcelonapauk.jpg',
  'image_hover': 'barcelonapauk2.jpg'},
 {'id': 'de098ea2-edfc-469a-9bc2-8ff520c33dcd',
  'title': 'Гостевая футболка «Барселона»',
  'main_category': 'Форма по клубам',
  'country': 'Испания',
  'club': 'Барселона',
  'year': '',
  'type': 'Гостевая',
  'price_num': 4900,
  'price_str': '4 900 ₽',
  'description': 'Футбольная экипировка клуба «Барселона». Учебная карточка товара; цена указана '
                 'для демонстрации магазина.',
  'image': 'barcelonagost.jpg',
  'image_hover': 'barcelonagost2.jpg'},
 {'id': '45b4761e-e763-4ee7-9822-ab0ec293bd14',
  'title': 'Домашняя футболка «Барселона» 2026',
  'main_category': 'Форма по клубам',
  'country': 'Испания',
  'club': 'Барселона',
  'year': '2026',
  'type': 'Домашняя',
  'price_num': 4900,
  'price_str': '4 900 ₽',
  'description': 'Футбольная экипировка клуба «Барселона». Учебная карточка товара; цена указана '
                 'для демонстрации магазина.',
  'image': 'barcelona2026.jpg',
  'image_hover': 'barcelona20262.jpg'},
 {'id': 'ca6fab04-d9f8-4b2b-b2e8-9a1296ea6404',
  'title': 'Домашняя футболка «Барселона» с длинным рукавом',
  'main_category': 'Форма по клубам',
  'country': 'Испания',
  'club': 'Барселона',
  'year': '',
  'type': 'Домашняя',
  'price_num': 5200,
  'price_str': '5 200 ₽',
  'description': 'Футбольная экипировка клуба «Барселона». Учебная карточка товара; цена указана '
                 'для демонстрации магазина.',
  'image': 'barcelonahome1.jpg',
  'image_hover': 'barcelonahome2.jpg'}]

def add_barcelona_products(connection):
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
