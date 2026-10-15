"""Add five Portugal and five Norway products, preserving existing entries."""
from alembic import op
from app.portugal_seed import add_portugal_products
from app.norway_seed import add_norway_products

revision = 'g20261015'
down_revision = 'f20261013'
branch_labels = depends_on = None

def upgrade():
    connection = op.get_bind()
    add_portugal_products(connection)
    add_norway_products(connection)

def downgrade():
    raise RuntimeError("Destructive downgrade is disabled; use a backup")
