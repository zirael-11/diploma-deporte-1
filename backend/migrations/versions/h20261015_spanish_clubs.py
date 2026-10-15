"""Add Atletico Madrid, Real Madrid and Girona products without replacing existing entries."""
from alembic import op
from app.spanish_clubs_seed import add_spanish_club_products

revision = 'h20261015'
down_revision = 'g20261015'
branch_labels = depends_on = None

def upgrade():
    add_spanish_club_products(op.get_bind())

def downgrade():
    raise RuntimeError("Destructive downgrade is disabled; use a backup")
