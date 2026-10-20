"""Add Arsenal products without replacing existing entries."""
from alembic import op
from app.arsenal_seed import add_arsenal_products

revision = 'j20261019'
down_revision = 'i20261015'
branch_labels = depends_on = None

def upgrade():
    add_arsenal_products(op.get_bind())

def downgrade():
    raise RuntimeError("Destructive downgrade is disabled; use a backup")
