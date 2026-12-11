"""Совместимость со старой командой заполнения каталога."""
import asyncio
from app.seeds.seed_catalog import main

if __name__ == '__main__':
    asyncio.run(main())
