# Практична частина модульного контролю

## Тема
Професійна практика програмної інженерії з використанням AI

## Опис проєкту
У цьому репозиторії виконано практичні завдання з контейнеризації, автентифікації, авторизації, тестування та AI-assisted code review.

Проєкт реалізовано на Node.js та Express.

## Виконані завдання

### Завдання 1. Docker та контейнеризація
Було створено:
- Dockerfile
- docker-compose.yml
- .dockerignore

Застосунок запускається через Docker Compose разом із PostgreSQL.

### Завдання 2. JWT + RBAC
Було реалізовано:
- endpoint POST /login
- middleware authenticate
- middleware authorize(role)
- захищений endpoint GET /admin

Паролі користувачів хешуються за допомогою bcryptjs.  
JWT містить userId, email та role.

### Завдання 3. Jest-тести
Було створено функцію calculateDiscount та unit-тести для неї.

Тести перевіряють:
- знижку для vip клієнта;
- знижку для regular клієнта;
- відсутність знижки для невідомого типу клієнта;
- price = 0;
- помилку при від’ємній ціні.

### Завдання 4. AI code review та рефакторинг
Було виконано аналіз legacy-коду, знайдено code smells та створено покращену версію функції.

## Структура проєкту

```text
ai-practice-module/
│
├── src/
│   ├── app.js
│   ├── discount.js
│   └── refactor.js
│
├── tests/
│   └── discount.test.js
│
├── Dockerfile
├── docker-compose.yml
├── .dockerignore
├── package.json
├── package-lock.json
└── README.md