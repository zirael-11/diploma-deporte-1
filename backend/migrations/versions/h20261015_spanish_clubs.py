"""Reserved historical revision. Product data is loaded by app.seeds.seed_catalog."""
revision = 'h20261015'
down_revision = 'g20261015'
branch_labels = depends_on = None

def upgrade():
    # Сохраняем номер старой миграции для существующих баз.
    pass

def downgrade():
    raise RuntimeError("Destructive downgrade is disabled; use a backup")
