from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    app_name: str = "ReWave Nexus AI"
    database_url: str = "sqlite:///./rewave.db"
    secret_key: str = "replace_with_a_secure_random_secret"
    gemini_api_key: str = ""
    frontend_url: str = "http://localhost:5173"
    tesseract_cmd: str = ""

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        case_sensitive=False,
        extra="ignore",
    )


settings = Settings()
