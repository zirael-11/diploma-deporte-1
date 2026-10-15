"""Add four France products without changing existing merchandise."""
from alembic import op
from app.france_seed import add_france_products

revision = 'd20261013'
down_revision = 'c20261008'
branch_labels = depends_on = None

def upgrade():
    add_france_products(op.get_bind())

def downgrade():
    raise RuntimeError("Destructive downgrade is disabled; use a backup")
