# Task Management App

A modern, full-stack Task Management application built with **Next.js**, **Node.js**, **Express**, **Prisma**, and **PostgreSQL**. The project features a beautiful, animated UI using **Framer Motion** and **Glassmorphism** aesthetics, running seamlessly in a Dockerized environment.

## 🚀 Features

### Frontend (Next.js + TypeScript)

- **Modern UI/UX**: Custom design system with a vibrant Indigo/Violet theme and Glassmorphism effects.
- **Animations**: Smooth page transitions, staggered list animations, and interactive elements using `framer-motion`.
- **Authentication**: Secure Login and Registration pages with JWT storage and automatic token refreshing.
- **Dashboard**:
  - Responsive task grid/list view.
  - Real-time search and filtering (by status).
  - Pagination support.
  - Interactive CRUD operations (Add, Edit, Delete, Toggle Status).
- **Feedback**: Instant toast notifications for all user actions (via `sonner`).

### Backend (Node.js + Express)

- **Secure API**: JWT-based authentication with Access (15m) and Refresh (7d) tokens.
- **Database**: PostgreSQL database managed via **Prisma ORM**.
- **Validation**: Robust request validation using **Zod**.
- **Endpoints**:
  - Auth: Register, Login, Refresh Token, Logout.
  - Tasks: Create, Read (with pagination/filter/search), Update, Delete, Toggle Status.

---

## 🛠️ Tech Stack

### Frontend

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS, CSS Modules
- **Animations**: Framer Motion
- **State Management**: React Hooks (Context API)
- **Icons**: Lucide React
- **Components**: Shadcn UI (Radix Primitives)

### Backend

- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Auth**: JSON Web Tokens (JWT), Bcrypt

### DevOps

- **Containerization**: Docker, Docker Compose

---

## 📦 Prerequisites

- **Docker Desktop** (Recommended for easiest setup)
- **Node.js** (v20+) and **npm/pnpm** (if running locally without Docker)

---

## 🏁 Getting Started (Docker - Recommended)

1.  **Clone the repository**

    ```bash
    git clone <repository-url>
    cd task-management-app
    ```

2.  **Start the application**

    ```bash
    docker-compose up --build
    ```

    _This command will build the frontend and backend images, start the PostgreSQL database, run migrations, and launch the services._

3.  **Access the App**
    - **Frontend**: [http://localhost:3000](http://localhost:3000)
    - **Backend API**: [http://localhost:5000](http://localhost:5000)
    - **Database**: `localhost:5432` (User: `user`, Pass: `password`, DB: `taskdb`)

---

## 🏃 Getting Started (Local Development)

If you prefer to run services individually without Docker:

### 1. Database Setup

Ensure you have a PostgreSQL database running. Update the `.env` file in `backend/` with your credentials:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/taskdb?schema=public"
JWT_SECRET="your-super-secret-key"
PORT=5000
```

### 2. Backend Setup

```bash
cd backend
npm install
npx prisma db push  # Push schema to database
npm start           # or 'npm run dev' for watch mode
```

### 3. Frontend Setup

```bash
# In the root directory
npm install         # or pnpm install
npm run dev
```

Access the frontend at `http://localhost:3000`.

---

## 📂 Project Structure

```
├── app/                    # Next.js App Router (Frontend)
│   ├── (auth)/             # Authentication Routes (Login/Register)
│   ├── dashboard/          # Protected Dashboard Route
│   ├── globals.css         # Global Styles & Tailwind Config
│   └── page.tsx            # Landing Page
├── backend/                # Express Backend
│   ├── prisma/             # Database Schema
│   ├── src/
│   │   ├── controllers/    # Route Logic
│   │   ├── middleware/     # Auth Middleware
│   │   └── routes/         # API Routes
│   └── Dockerfile          # Backend Docker config
├── components/             # Reusable UI Components
├── lib/                    # Utilities (API Client, Auth Context)
├── docker-compose.yml      # Docker Orchestration
└── Dockerfile              # Frontend Docker config
```

## 🔐 API Documentation

### Authentication

- `POST /api/auth/register`: Create a new account.
- `POST /api/auth/login`: Login and receive Access/Refresh tokens.
- `POST /api/auth/refresh`: Get a new Access Token using a Refresh Token.
- `POST /api/auth/logout`: Invalidate the current session.

### Tasks

- `GET /api/tasks`: Get all tasks (Supports `?page=1&limit=10&status=TODO&search=query`).
- `POST /api/tasks`: Create a new task.
- `GET /api/tasks/:id`: Get a specific task.
- `PATCH /api/tasks/:id`: Update a task.
- `DELETE /api/tasks/:id`: Delete a task.
- `PATCH /api/tasks/:id/toggle`: Toggle task status.
