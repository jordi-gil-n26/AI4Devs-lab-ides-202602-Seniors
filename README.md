# LTI - Talent Tracking System

Full-stack applicant tracking system (ATS) built with React, Express, Prisma, and PostgreSQL.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, TypeScript, Create React App |
| Backend | Express 4, TypeScript |
| ORM | Prisma 5 |
| Database | PostgreSQL (Docker) |
| API Docs | Swagger |
| Testing | Jest, React Testing Library, Supertest |

## Project Structure

```
├── frontend/                # React application (port 3000)
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── services/        # API client functions
│   │   ├── types/           # TypeScript interfaces
│   │   ├── App.tsx          # Root component
│   │   └── App.css          # Global styles
│   └── public/
├── backend/                 # Express API (port 3010)
│   ├── src/
│   │   ├── controllers/     # Request handlers
│   │   ├── services/        # Business logic
│   │   ├── routes/          # Express routers
│   │   ├── middleware/       # Multer upload, etc.
│   │   └── index.ts         # Entry point
│   └── prisma/
│       └── schema.prisma    # Database schema
├── docker-compose.yml       # PostgreSQL container
└── README.md
```

## Getting Started

### Prerequisites

- Node.js (v16+)
- Docker & Docker Compose
- npm

### 1. Install dependencies

```sh
cd frontend
npm install

cd ../backend
npm install
```

### 2. Start the database

```sh
# From project root
docker-compose up -d
```

### 3. Run database migrations

```sh
cd backend
npx prisma migrate dev
```

### 4. Start the backend

```sh
cd backend
npm run dev
```

The backend will be running at http://localhost:3010.

### 5. Start the frontend (new terminal)

```sh
cd frontend
npm start
```

The frontend will be available at http://localhost:3000.

### Stopping the database

```sh
docker-compose down
```

## Useful Commands

| Command | Location | Description |
|---------|----------|-------------|
| `npm run dev` | backend/ | Start backend with hot reload |
| `npm run build` | backend/ | Compile TypeScript |
| `npm test` | backend/ | Run backend tests |
| `npm start` | frontend/ | Start frontend dev server |
| `npm run build` | frontend/ | Production build |
| `npm test` | frontend/ | Run frontend tests |
| `npx prisma generate` | backend/ | Regenerate Prisma client |
| `npx prisma migrate dev` | backend/ | Create and apply migrations |
| `npx prisma studio` | backend/ | Open Prisma database GUI |

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/candidates` | List all candidates |
| POST | `/api/candidates` | Create a new candidate (multipart/form-data) |
| GET | `/api/candidates/:id` | Get candidate by ID |
| GET | `/api/candidates/:id/cv` | Download candidate's CV |

---

## Changelog

### Ticket 1: Add Candidates to the System

**User Story:** As a recruiter, I want to add candidates to the ATS system so I can manage their data and selection processes efficiently.

#### What was implemented:

**Backend:**
- `Candidate` Prisma model with fields: firstName, lastName, email (unique), phone, address, education, experience, CV file (binary storage in PostgreSQL)
- REST API with 4 endpoints: create candidate, list candidates, get candidate by ID, download CV
- File upload support via Multer (PDF/DOCX, max 5MB)
- Input validation (required fields, email format, file type/size)
- CORS support for frontend-backend communication
- Swagger JSDoc annotations for API documentation
- Proper error handling (validation errors, duplicate email, server errors)

**Frontend:**
- Recruiter dashboard with candidate list table
- "Add Candidate" button with modal form
- Form fields: firstName, lastName, email, phone, address, education (textarea), experience (textarea), CV upload
- Client-side validation (required fields, email format, file type)
- Loading, empty, and error states
- Success/error notification messages
- Responsive design (mobile and desktop)
- Clean, professional CSS styling

**New files created:**
- `backend/src/services/candidateService.ts`
- `backend/src/controllers/candidateController.ts`
- `backend/src/routes/candidateRoutes.ts`
- `backend/src/middleware/upload.ts`
- `frontend/src/types/Candidate.ts`
- `frontend/src/services/candidateService.ts`
- `frontend/src/components/Dashboard.tsx`
- `frontend/src/components/AddCandidateForm.tsx`
