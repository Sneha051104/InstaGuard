from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    DATABASE_URL: str = "sqlite:///./instaguard.db"
    USER_AGENT: str = "Mozilla/5.0"
    DEBUG: bool = True

    APP_HOST: str = "0.0.0.0"
    APP_PORT: int = 8000
    RATE_LIMIT: int = 30

    class Config:
        env_file = ".env"

settings = Settings()
