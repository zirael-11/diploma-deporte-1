"""Reserved historical revision. Product data is loaded by app.seeds.seed_catalog."""
revision = 'f20261013'
down_revision = 'e20261013'
branch_labels = depends_on = None

def upgrade():
    # Сохраняем номер старой миграции для существующих баз.
    pass

def downgrade():
    raise RuntimeError("Destructive downgrade is disabled; use a backup")
