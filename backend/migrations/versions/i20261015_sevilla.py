"""Add three Sevilla products without replacing existing entries."""
from alembic import op
from app.sevilla_seed import add_sevilla_products

revision = 'i20261015'
down_revision = 'h20261015'
branch_labels = depends_on = None

def upgrade():
    add_sevilla_products(op.get_bind())

def downgrade():
    raise RuntimeError("Destructive downgrade is disabled; use a backup")
