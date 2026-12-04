# Samyak Dere — Editorial Portfolio (MERN Stack)

A Behance lookbook-inspired personal portfolio web application for **Samyak Dere** (UI/UX Designer, Product Design Enthusiast & MERN Stack Developer), powered by React, Tailwind CSS, Framer Motion, Node.js, Express.js, and MongoDB.

## Architecture

- **`backend/`**: Node.js + Express.js REST API + Mongoose schemas (`Project`, `Skill`, `Extracurricular`, `Contact`) with a seed script (`npm run seed`) and graceful fallback if local MongoDB is not running.
- **`frontend/`**: React.js + Vite + Tailwind CSS + Lucide Icons + Framer Motion editorial UI with an interactive 10-step Case Study Modal.

## Quick Start

### 1. Backend Setup
```bash
cd backend
npm install
# Optional: seed MongoDB if mongod is running locally
npm run seed
npm run dev
```
The API runs on `http://localhost:5000`.

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
The frontend runs on `http://localhost:5173` and proxies `/api/*` requests to `http://localhost:5000`.

## API Endpoints
- `GET /api/health` — Service & MongoDB connection status
- `GET /api/projects?category=...&featured=true` — Filterable project lookbook
- `GET /api/projects/:id` — Detailed 10-step case study
- `GET /api/skills` — Categorized skills matrix
- `GET /api/extracurriculars` — Extracurricular roles, certifications & hobbies
- `POST /api/contact` — Store recruiter/collaborator inquiries
