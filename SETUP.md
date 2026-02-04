# Full-Stack Task Management Application

A complete task management application built with Next.js (frontend) and Express (backend).

## Architecture Overview

### Frontend
- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Components**: shadcn/ui
- **State Management**: React Context + React Hooks
- **HTTP Client**: Native Fetch API with custom wrapper
- **Notifications**: Sonner Toast
- **Forms**: React Hook Form (optional for advanced validation)

### Backend
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: JWT (Access + Refresh tokens)
- **Password Security**: bcrypt
- **Validation**: Zod

## Setup Instructions

### Prerequisites
- Node.js 18+ 
- PostgreSQL database
- npm or pnpm

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file from `.env.example`:
```bash
cp .env.example .env
```

4. Configure your database connection in `.env`:
```
DATABASE_URL="postgresql://user:password@localhost:5432/task_management"
JWT_SECRET="your-secret-key-change-this-in-production"
PORT=5000
NODE_ENV="development"
```

5. Run database migrations:
```bash
npm run prisma:migrate
```

6. Start the backend server:
```bash
npm run dev
```

The API will be available at `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory (root):
```bash
cd ..
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env.local` file from `.env.example`:
```bash
cp frontend/.env.example .env.local
```

4. Update `.env.local` if your API is running on a different address:
```
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

5. Start the development server:
```bash
npm run dev
```

The frontend will be available at `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Create new account
- `POST /api/auth/login` - Login with credentials
- `POST /api/auth/refresh` - Refresh access token
- `POST /api/auth/logout` - Logout user

### Tasks
- `GET /api/tasks` - Get all tasks (with pagination, filtering, searching)
- `GET /api/tasks/:id` - Get single task
- `POST /api/tasks` - Create new task
- `PATCH /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task
- `PATCH /api/tasks/:id/toggle` - Toggle task status (TODO → IN_PROGRESS → COMPLETED → TODO)

## Features

### Authentication
- User registration with email and password
- Secure login with JWT tokens
- Automatic token refresh
- Session management with localStorage

### Task Management
- Create, read, update, delete tasks
- Toggle task status (TODO → IN_PROGRESS → COMPLETED)
- Filter tasks by status
- Search tasks by title and description
- Pagination with configurable page size
- Responsive design for mobile and desktop

## Project Structure

### Frontend (`/`)
```
/app
  /(auth)/
    login/page.tsx
    register/page.tsx
    layout.tsx
  /dashboard/
    page.tsx
    layout.tsx
  layout.tsx
  page.tsx
/components
  /ui (shadcn components)
  dashboard-header.tsx
  task-list.tsx
  task-filters.tsx
  task-form-modal.tsx
  task-pagination.tsx
/lib
  api.ts (API client wrapper)
  auth-context.tsx (Authentication context)
  utils.ts (Utility functions)
```

### Backend (`/backend`)
```
/src
  index.ts (Main server file)
  /middleware
    auth.ts (JWT verification)
  /routes
    auth.ts (Authentication endpoints)
    tasks.ts (Task endpoints)
/prisma
  schema.prisma (Database schema)
```

## Environment Variables

### Backend
- `DATABASE_URL` - PostgreSQL connection string
- `JWT_SECRET` - Secret key for JWT tokens
- `PORT` - Server port (default: 5000)
- `NODE_ENV` - Environment (development/production)

### Frontend
- `NEXT_PUBLIC_API_URL` - Backend API base URL (must start with NEXT_PUBLIC_ to be available in browser)

## Authentication Flow

1. User registers/logs in via frontend
2. Backend returns `accessToken` (15 minutes) and `refreshToken` (7 days)
3. Frontend stores both tokens in localStorage
4. Frontend includes `accessToken` in Authorization header for protected requests
5. When access token expires, frontend automatically uses `refreshToken` to get a new one
6. If refresh fails, user is redirected to login

## Database Schema

### User
- `id` - Unique identifier
- `email` - User email (unique)
- `password` - Hashed password
- `name` - User display name (optional)
- `createdAt` - Account creation timestamp
- `updatedAt` - Last update timestamp

### Task
- `id` - Unique identifier
- `title` - Task title
- `description` - Task description (optional)
- `status` - Task status (TODO, IN_PROGRESS, COMPLETED)
- `userId` - Foreign key to User
- `createdAt` - Task creation timestamp
- `updatedAt` - Last update timestamp

## Development Notes

### Adding New Features

1. **Backend**: Add endpoint in `/src/routes/`
2. **API Client**: Add method in `/lib/api.ts`
3. **Frontend**: Create component and integrate with auth context
4. **Testing**: Test with curl or Postman

### Password Security
- All passwords are hashed with bcrypt (10 salt rounds)
- Never store plain text passwords
- Use HTTPS in production

### Token Management
- Access tokens are short-lived (15 minutes)
- Refresh tokens are long-lived (7 days)
- Tokens are validated on each protected request
- In production, consider using httpOnly cookies instead of localStorage

## Troubleshooting

### Backend won't start
- Check PostgreSQL is running
- Verify DATABASE_URL in `.env`
- Run `npm run prisma:migrate` to setup database

### Frontend can't connect to backend
- Check backend is running on correct port
- Verify `NEXT_PUBLIC_API_URL` in `.env.local`
- Check CORS is enabled in backend

### Token refresh fails
- Clear localStorage and login again
- Check JWT_SECRET matches in `.env`
- Verify token expiration times

## Production Considerations

1. Use environment variables for sensitive data
2. Enable HTTPS for all API calls
3. Use httpOnly cookies instead of localStorage for tokens
4. Implement rate limiting
5. Add request validation and sanitization
6. Set up proper error logging
7. Use database connection pooling
8. Implement API pagination with max limits
9. Add request timeout limits
10. Use CORS whitelist instead of allowing all origins

## License

MIT
