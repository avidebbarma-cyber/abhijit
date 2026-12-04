from app.config import Settings


def test_database_url_gets_psycopg_driver():
    for url in ("postgres://u:p@h/db", "postgresql://u:p@h/db"):
        assert Settings(database_url=url).database_url == "postgresql+psycopg://u:p@h/db"


def test_cors_origins_are_split_and_trimmed():
    s = Settings(cors_origins="https://a.com/, https://b.com")
    assert s.cors_origin_list == ["https://a.com", "https://b.com"]
