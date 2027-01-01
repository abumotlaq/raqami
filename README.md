# Raqami (رَقْمي)

**A Digital Products Store**

Raqami is a digital commerce platform designed for selling downloadable products, including ebooks, templates, source code, and sound effects.

Unlike traditional e-commerce platforms, Raqami focuses exclusively on digital products. There is no physical inventory or shipping. Customers can access and download their purchased products directly from their personal library after completing a purchase.

Raqami is a completed graduation project developed collaboratively by a team of four, featuring a React-based frontend and a Node.js backend.

## Project Overview

Raqami provides a platform for browsing digital products, managing shopping carts, purchasing products, and accessing purchased downloads.

The system is organized into distinct frontend, backend, and database layers, with dedicated functionality for authentication, product management, order processing, and digital product delivery.

## Team

| Member | Role |
|---|---|
| Osama Abdelwahab Abu Motlaq | Frontend Developer |
| Mousa Sameer Dababsh | Backend Developer |
| Yousef Harab | Backend Developer |
| Ahlam Ibrahim Saadat | UI/UX Designer |

## Tech Stack

### Frontend — `client/`

- **React** — Component-based user interface development.
- **TypeScript** — Static typing and improved code reliability.
- **Vite** — Development server and build tooling.
- **Tailwind CSS v4** — Utility-first styling with centralized theme tokens.
- **React Router** — Client-side routing.
- **React Context + useReducer** — Authentication and shopping cart state management.

### Backend — `server/`

- **Node.js** — JavaScript runtime.
- **Express.js** — HTTP server and API routing.
- **TypeScript** — Type-safe backend development.
- **Drizzle ORM** — Database queries and schema management.
- **PostgreSQL** — Relational database.
- **Zod** — Request validation.
- **JWT (jsonwebtoken)** — Token-based authentication.
- **bcryptjs** — Password hashing.
- **Multer** — File upload handling.
- **Swagger UI** — Interactive API documentation.

### Database & Infrastructure

- **PostgreSQL 17** — Relational data storage.
- **Docker & Docker Compose** — Local database infrastructure.

### Development Tools

- **pnpm** — Package management.
- **Git & GitHub** — Version control and collaborative development.
- **Figma** — UI/UX design and interface prototyping.

## Architecture

The project follows a layered architecture that separates frontend responsibilities, API access, business logic, and data persistence.

The main architectural layers include:

1. **Storefront Client** — User interfaces, routing, authentication state, and shopping cart management.
2. **API and Access** — HTTP application, account routes, and authentication checks.
3. **Commerce Services** — Product browsing, cart operations, order processing, administration, and digital downloads.
4. **Persistence and Files** — Database connectivity, response serialization, and private product files.
5. **Database** — PostgreSQL data storage and schema management.

This separation helps organize application responsibilities and maintain clear boundaries between different parts of the system.

## Repository Structure

```text
raqami/
├── client/                 # React frontend
│   ├── design/             # Storefront pages, layouts, and styles
│   ├── src/
│   └── ...
│
├── server/                 # Express backend
│   ├── src/
│   ├── migrations/
│   ├── docker-compose.yml
│   └── README.md
│
└── README.md
```

## Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js
- pnpm
- Docker Desktop or Docker Engine (for the backend database)

### Frontend Setup

Navigate to the client directory:

```bash
cd client
```

Install dependencies:

```bash
pnpm install
```

Configure the backend API URL.

Create `client/.env.local` using `client/.env.example` as a reference:

```env
VITE_API_URL=http://localhost:3000/api/v1
```

Use the API address provided by the backend configuration.

Start the development server:

```bash
pnpm dev
```

The frontend will be available at:

http://localhost:5173

### Backend Setup

For complete backend installation and configuration instructions, including:

- Docker and PostgreSQL setup.
- Environment variables.
- Database migrations.
- Database seeding.

See the backend documentation:

[server/README.md](server/README.md)

## API Documentation

The backend provides interactive API documentation through Swagger UI.

With the backend running, access:

http://localhost:3000/api/docs

The approved graduation project report contains the API contract and frontend specifications.

## Development & Collaboration

The project was developed collaboratively using Git and GitHub.

The team followed a pull-request-based workflow to organize changes and review contributions.

Security practices include keeping environment variables and sensitive credentials out of version control.

## Project Status

**Completed — Graduation Project**

Raqami was developed as a collaborative graduation project by a team of four, bringing together frontend development, backend engineering, database integration, and UI/UX design.

---

**Built with React, TypeScript, Node.js, Express, and PostgreSQL.**
