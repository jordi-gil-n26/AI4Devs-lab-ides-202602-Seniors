# LTI - Talent Tracking System

## Project Overview
Full-stack applicant tracking system (ATS) for an AI Master program. The project will evolve over multiple exercises adding new features.

## Architecture
- **Monorepo** with two independent apps: `frontend/` and `backend/`
- Frontend communicates with backend via REST API
- PostgreSQL database managed via Docker

## Tech Stack

### Frontend (`frontend/`)
- React 18, TypeScript 4.9, Create React App
- Jest + React Testing Library
- Port: 3000

### Backend (`backend/`)
- Express 4, TypeScript 4.9
- Prisma 5 ORM, PostgreSQL
- Swagger for API docs
- Jest + Supertest
- ESLint + Prettier
- Port: 3010

### Infrastructure
- PostgreSQL via Docker Compose (`docker-compose.yml`)
- Environment config via dotenv (`.env` files)

## Common Commands

### Backend
```sh
cd backend
npm run dev          # Start dev server (hot reload)
npm run build        # Compile TypeScript
npm test             # Run tests
npx prisma generate  # Regenerate Prisma client
npx prisma migrate dev # Create and apply migrations
```

### Frontend
```sh
cd frontend
npm start            # Start dev server
npm run build        # Production build
npm test             # Run tests
```

### Database
```sh
docker-compose up -d    # Start PostgreSQL
docker-compose down     # Stop PostgreSQL
```

## Agent Delegation
- Always delegate frontend tasks to the `frontend` agent and backend tasks to the `backend` agent, even without an explicit `/agent` command
- For full-stack tasks, delegate to both agents in parallel when possible
- Agent definitions: `.claude/agents/frontend.md`, `.claude/agents/backend.md`

## Conventions
- TypeScript strict mode is enabled in both projects
- Use functional React components with hooks
- Follow RESTful API conventions on the backend
- Write tests for new features
- Keep Swagger docs updated for API endpoints
- Use services/controllers pattern for backend business logic
- Validate inputs at API boundaries
- Use environment variables for configuration (never hardcode secrets)

## File Structure
```
├── frontend/          # React app
│   ├── src/           # Source code
│   ├── public/        # Static assets
│   └── package.json
├── backend/           # Express API
│   ├── src/           # Source code
│   ├── prisma/        # Schema & migrations
│   └── package.json
├── docker-compose.yml # PostgreSQL
└── CLAUDE.md          # This file
```
