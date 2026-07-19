# vasuproject

Interactive learning website for children aged 3–4.

## Technology

- Python Flask
- HTML, CSS and JavaScript
- SQLite for local development
- Neon PostgreSQL on Vercel
- Password hashing with Werkzeug

## Local run

```cmd
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python app.py
```

Open:

```text
http://127.0.0.1:5000
```

Checks:

```text
http://127.0.0.1:5000/ping
http://127.0.0.1:5000/health
```

## Vercel

The repository root must contain `app.py` and `requirements.txt`.

Do not upload `venv`, `.env`, SQLite databases or secret keys.

Connect a Neon database to the Vercel project and add a `SECRET_KEY`
environment variable. Vercel automatically supplies `DATABASE_URL` and
`DATABASE_URL_UNPOOLED` after Neon is connected.
