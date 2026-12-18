# E-todo

A to-do list web app: users create an account, sign in with a JSON Web Token and organise their tasks on a drag-and-drop board.

![To-do board](docs/screenshot-board.png)

![Login page](docs/screenshot-login.png)

## Features

- Sign-up with required-field and duplicate-email checks, passwords hashed with bcrypt
- Sign-in that returns a JWT (HS256, 1 h expiry), stored by the front end and checked against a protected endpoint
- Protected API routes (Bearer token): the signed-in user's profile (`GET /user`, never the password hash) and their tasks (`GET /todos`)
- Task board with drag-and-drop between "To do" and "Done" columns (dnd-kit), plus a light/dark mode
- MySQL schema for users and tasks (status, due date, foreign key with cascade delete), loaded automatically on first start
- One-command setup with Docker Compose: MySQL with a healthcheck, the API, and the front end served as a static build

## Tech stack

| Part | Technologies |
|---|---|
| Front end | React 19, TypeScript, Vite, React Router, dnd-kit |
| Back end | Node.js, Express 5, mysql2, jsonwebtoken, bcryptjs |
| Database | MySQL |
| Infrastructure | Docker, Docker Compose |

## Run locally

Requirements: Docker with Docker Compose.

```bash
git clone https://github.com/seanmesman/Etodo-website.git
cd Etodo-website/etodo
cp .env.example .env      # then set SECRET to a long random string
docker compose up --build
```

- Front end: http://localhost:5173
- API: http://localhost:8888

Without Docker, you need a MySQL server loaded with `etodo/e-todo.sql`, then:

```bash
cd etodo/backend && npm install && node src/index.js     # set MYSQL_HOST=127.0.0.1 in etodo/backend/.env
cd etodo/frontend && npm install && npm run dev
```

## Project structure

```
etodo/
├── docker-compose.yml   # db + backend + frontend
├── e-todo.sql           # database schema
├── backend/src/         # Express API: config, auth middleware, routes (auth, user, todos)
└── frontend/src/        # React pages: login, register, user, to-do board
```

## Status

Epitech school project. Tasks on the board are kept in the browser for now: the API can list a user's tasks, but creating and updating them through the API is not written yet.
