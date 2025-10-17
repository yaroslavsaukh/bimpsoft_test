# Fastify Chat API

REST API чат на Node.js (Fastify) з використанням PostgreSQL та Prisma.

## Основні можливості

- Реєстрація та логін користувача (Basic Auth)
- Створення текстових та файлових повідомлень
- Перегляд списку повідомлень з пагінацією
- Отримання змісту повідомлення (текст/файл)

## Швидкий старт у Docker

1. Встановіть Docker та Docker Compose.
2. Клонуйте репозиторій та перейдіть у папку проекту.
3. Запустіть команду:

```sh
docker-compose up --build
```

4. API буде доступне на http://localhost:3000

## Додатково

- Для роботи потрібен pnpm (але в контейнері він встановлюється автоматично)
- Файли завантажуються у папку `uploads/`
- Конфігурація бази — у `docker-compose.yml`

## Документація

- OpenAPI/Swagger: (додайте, якщо реалізовано)

## API Routes

Короткий перелік доступних маршрутів:

- POST /account/register — реєстрація користувача.
  - Body (JSON): { "login": string, "password": string }
  - Response: 201 with user info (uuid, login, createdAt)

- POST /account/login — логін користувача.
  - Body (JSON): { "login": string, "password": string }
  - Response: token and user info

- POST /message/text — створити текстове повідомлення (вимагає Basic Auth).
  - Body (JSON): { "content": string }
  - Response: 201 with message record

- POST /message/file — завантажити файл (вимагає Basic Auth, multipart/form-data).
  - Form field: file (type: file)
  - Response: 201 with message record

- GET /message/list?skip=0&take=20 — отримати список повідомлень з пагінацією (вимагає Basic Auth).

- GET /message/content?uuid=<message_uuid> — отримати вміст повідомлення.
  - Якщо текстове — повертається text/plain.
  - Якщо файлове — повертається вміст файлу з відповідним Content-Type.

Приклади (curl):

```bash
# реєстрація
curl -X POST http://localhost:3000/account/register -H "Content-Type: application/json" \
	-d '{"login":"alice","password":"secret"}'

# логін (отримаєте токен Basic або використовуєте Basic-auth заголовок для наступних запитів)
curl -X POST http://localhost:3000/account/login -H "Content-Type: application/json" \
	-d '{"login":"alice","password":"secret"}'

# завантаження файлу (приклад, з Basic Auth заголовком)
curl -X POST http://localhost:3000/message/file \
	-H "Authorization: Basic $(echo -n 'alice:secret' | base64)" \
	-F "file=@/path/to/file.png"
```
