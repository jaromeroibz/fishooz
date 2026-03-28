from sqlalchemy.ext.asyncio import create_async_engine, AsyncSession, async_sessionmaker
from sqlalchemy.orm import DeclarativeBase
from sqlalchemy.pool import AsyncAdaptedQueuePool
from urllib.parse import quote_plus

from app.utils.logger import setup_logger
from app.config import get_settings

settings = get_settings()
logger = setup_logger(__name__)


def get_database_url() -> str:
    """
    Constructs the database URL based on configuration.
    Priority:
    1. TEST_DATABASE_URL (testing)
    2. PostgreSQL (if DB_NAME is provided)
    3. SQLite fallback (development)
    """

    # 1️⃣ Testing
    if settings.ENVIRONMENT == "testing" and settings.TEST_DATABASE_URL:
        return settings.TEST_DATABASE_URL

    # 2️⃣ PostgreSQL
    if settings.DB_NAME:
        password = quote_plus(settings.DB_PASSWORD) if settings.DB_PASSWORD else ""
        return (
            f"postgresql+asyncpg://{settings.DB_USER}:{password}"
            f"@{settings.DB_HOST}:{settings.DB_PORT}/{settings.DB_NAME}"
        )

    # 3️⃣ SQLite fallback (DEV)
    logger.warning("No PostgreSQL config found. Falling back to SQLite.")
    return "sqlite+aiosqlite:///./dev.db"


def create_engine_with_retry(database_url: str):
    connect_args = {}
    pooling_args = {
        "pool_pre_ping": True,
        "pool_recycle": 3600,
        "echo": False,
    }

    if database_url.startswith("sqlite"):
        connect_args["check_same_thread"] = False
    else:
        pooling_args.update(
            {
                "poolclass": AsyncAdaptedQueuePool,
                "pool_size": 20,
                "max_overflow": 10,
                "pool_timeout": 30,
            }
        )

    return create_async_engine(database_url, connect_args=connect_args, **pooling_args)


# Engine
engine = create_engine_with_retry(get_database_url())

# Session
AsyncSessionLocal = async_sessionmaker(
    engine,
    class_=AsyncSession,
    expire_on_commit=False,
    autocommit=False,
    autoflush=False,
)


class Base(DeclarativeBase):
    pass


async def get_db() -> AsyncSession:
    session = AsyncSessionLocal()
    try:
        yield session
    except Exception:
        await session.rollback()
        raise
    finally:
        await session.close()


async def init_db() -> None:
    logger.info("Initializing database")
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    logger.info("Database initialized successfully")
