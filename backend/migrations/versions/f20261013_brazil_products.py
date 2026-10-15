"""Add six Brazil products, preserving existing catalog entries."""
from alembic import op
from app.brazil_seed import add_brazil_products

revision = 'f20261013'
down_revision = 'e20261013'
branch_labels = depends_on = None

def upgrade():
    add_brazil_products(op.get_bind())

def downgrade():
    raise RuntimeError("Destructive downgrade is disabled; use a backup")
