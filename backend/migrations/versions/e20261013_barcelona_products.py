"""Add six Barcelona products, preserving existing catalog entries."""
from alembic import op
from app.barcelona_seed import add_barcelona_products

revision = 'e20261013'
down_revision = 'd20261013'
branch_labels = depends_on = None

def upgrade():
    add_barcelona_products(op.get_bind())

def downgrade():
    raise RuntimeError("Destructive downgrade is disabled; use a backup")
