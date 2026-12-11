"""Reserved historical revision. Product data is loaded by app.seeds.seed_catalog."""
revision = 'k20261021'
down_revision = 'j20261019'
branch_labels = depends_on = None

def upgrade():
    # Сохраняем номер старой миграции для существующих баз.
    pass

def downgrade():
    raise RuntimeError("Destructive downgrade is disabled; use a backup")
