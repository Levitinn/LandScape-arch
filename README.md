# Landscape CRM MVP

MVP-приложение для учета ландшафтных/строительных объектов: клиенты, объекты, задачи, этапы, материалы, файлы и CSV-отчеты.

## Стек

- Frontend: React + TypeScript + Vite + TanStack Query
- Backend: NestJS + Prisma + PostgreSQL
- Dev DB: Docker Compose (PostgreSQL 16)

## Требования

- Node.js 20 (`.nvmrc`: `v20.20.2`)
- Docker Desktop

## Быстрый старт

1. Переключиться на Node 20:
   - `nvm use`
2. Установить зависимости:
   - `npm install`
3. Поднять БД:
   - `npm run db:up`
4. Настроить env:
   - `cp backend/.env.example backend/.env`
   - `cp frontend/.env.example frontend/.env`
5. Сгенерировать Prisma Client и миграцию:
   - `npm run prisma:generate -w backend`
   - `npm run prisma:migrate -w backend`
6. Запустить backend и frontend:
   - `npm run dev:backend`
   - `npm run dev:frontend`

## Скрипты

- `npm run lint` — линтеры backend/frontend
- `npm run build` — сборка backend/frontend
- `npm run test` — тесты backend/frontend
- `npm run db:up` / `npm run db:down` — управление локальным Postgres

## API (MVP)

- `GET/POST/PATCH/DELETE /clients`
- `GET/POST/PATCH/DELETE /project-objects`
- `GET /project-objects/:id/report/csv`
- `GET/POST/PATCH/DELETE /tasks`
- `GET/POST/PATCH/DELETE /milestones`
- `GET/POST/PATCH/DELETE /material-costs`
- `GET/POST/PATCH/DELETE /attachments`

## Git workflow

- Основная ветка: `main`
- Feature-ветки: `feat/...`, `fix/...`
- Сообщения коммитов: Conventional Commits (`feat:`, `fix:`, `chore:`)
