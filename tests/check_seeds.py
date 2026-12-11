"""Проверяем заполнение каталога в отдельной базе SQLite."""
import ast
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'backend'))
from sqlalchemy import create_engine, select, func
from app.models import Product
from app.seeds.seed_catalog import catalog_products, seed_catalog
from alembic.config import Config
from alembic.script import ScriptDirectory

products = catalog_products()
assert len(products) == 144
assert len({p['id'] for p in products}) == 144
base = [p for p in products if p['country'] in ['Испания', 'Германия', 'Италия', 'Англия', 'Россия'] and p['main_category'] == 'Форма сборных']
assert len({(p['country'], p['image'], p['image_hover']) for p in base}) == len(base)
assert not any('Демонстрационная карточка' in p['description'] for p in products)
photos = {p.name for p in (ROOT / 'public/images').iterdir() if p.is_file()}
for product in products:
    for field in ['image', 'image_hover']:
        assert product[field] in photos, product[field]

engine = create_engine('sqlite://')
with engine.begin() as connection:
    connection.exec_driver_sql("ATTACH DATABASE ':memory:' AS catalog")
    Product.__table__.create(connection)
    assert connection.scalar(select(func.count()).select_from(Product)) == 0
    assert seed_catalog(connection) == 144
    assert seed_catalog(connection) == 0
    first = products[0]
    connection.execute(Product.__table__.update().where(Product.id == first['id']).values(title='Changed by admin', price_num=1234))
    custom = dict(first, id='custom', title='Custom product')
    connection.execute(Product.__table__.insert().values(**custom))
    assert seed_catalog(connection) == 0
    assert connection.scalar(select(Product.title).where(Product.id == first['id'])) == 'Changed by admin'
    assert connection.scalar(select(Product.price_num).where(Product.id == first['id'])) == 1234
    assert connection.scalar(select(func.count()).select_from(Product)) == 145

config = Config(str(ROOT / 'backend/alembic.ini'))
config.set_main_option('script_location', str(ROOT / 'backend/migrations'))
scripts = ScriptDirectory.from_config(config)
assert scripts.get_heads() == ['k20261021']
assert len(list(scripts.walk_revisions())) == 11
for path in (ROOT / 'backend/migrations/versions').glob('*.py'):
    tree = ast.parse(path.read_text(encoding='utf-8'))
    for node in ast.walk(tree):
        if isinstance(node, ast.ImportFrom):
            assert 'seed' not in (node.module or ''), path.name
        if isinstance(node, ast.Call) and isinstance(node.func, ast.Name):
            assert node.func.id != 'fill_catalog', path.name
print('PASS: empty schema before seed, 144 products, repeat seed, admin changes, custom products, public photos and 11 migrations without seed imports.')
print('SQLite checks passed. PostgreSQL migrations are not executed by this test.')
