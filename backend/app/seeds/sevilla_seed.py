
from app.seeds.seed_helpers import add_products

PRODUCTS = [{'id': 'ba085adc-53a8-4360-bc4b-831f09b6ea5b',
  'title': 'Ветровка «Севилья» 2025 — белая и красная',
  'main_category': 'Форма по клубам',
  'country': 'Испания',
  'club': 'Севилья',
  'year': '2025',
  'type': 'Тренировочная',
  'price_num': 5400,
  'price_str': '5 400 ₽',
  'description': 'Ветровка клуба «Севилья»: на фотографиях показаны белая и красная расцветки. '
                 'Учебная карточка товара; цена указана для демонстрации магазина.',
  'image': 'sevilla2025vetrovka.png',
  'image_hover': 'sevilla2vetrovka2025.png'},
 {'id': 'd30939ea-1c7b-422e-96c3-44609aee4609',
  'title': 'Резервная футболка «Севилья»',
  'main_category': 'Форма по клубам',
  'country': 'Испания',
  'club': 'Севилья',
  'year': '',
  'type': 'Специальная коллекция',
  'price_num': 4900,
  'price_str': '4 900 ₽',
  'description': 'Футбольная экипировка клуба «Севилья». Учебная карточка товара; цена указана для '
                 'демонстрации магазина.',
  'image': 'sevillareserv.jpg',
  'image_hover': 'sevilla2reserv.jpg'},
 {'id': 'b3e928c2-bd04-4656-ab71-83cfad5a2013',
  'title': 'Домашняя футболка «Севилья» 2026',
  'main_category': 'Форма по клубам',
  'country': 'Испания',
  'club': 'Севилья',
  'year': '2026',
  'type': 'Домашняя',
  'price_num': 4900,
  'price_str': '4 900 ₽',
  'description': 'Футбольная экипировка клуба «Севилья». Учебная карточка товара; цена указана для '
                 'демонстрации магазина.',
  'image': 'sevilla2026.jpg',
  'image_hover': 'sevilla2back2026.jpg'}]

def add_sevilla_products(connection):
    return add_products(connection, PRODUCTS)
