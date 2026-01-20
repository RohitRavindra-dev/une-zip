# Setup Instructions

## Prerequisites

- Node.js 18+ and npm/yarn/pnpm
- PostgreSQL database (local or cloud)
- Git

## Installation

### 1. Clone the repository

```bash
git clone <repository-url>
cd une-zip
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` directory:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/unezip"
PORT=3001
NODE_ENV=development
```

Set up the database:

```bash
npx prisma generate
npx prisma migrate dev
```

Start the backend server:

```bash
npm run dev
```

The backend API will run on `http://localhost:3001`

### 3. Frontend Setup

```bash
cd frontend
npm install
```

Create a `.env.local` file in the `frontend` directory:

```env
NEXT_PUBLIC_API_URL=http://localhost:3001
```

Start the frontend development server:

```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

### 4. Open your browser

Navigate to [http://localhost:3000](http://localhost:3000)

## Development Workflow

1. Backend and frontend run separately
2. Backend API runs on port 3001
3. Frontend runs on port 3000 and connects to backend API
4. Make changes to either backend or frontend
5. Hot reload will automatically refresh the application

## Database Migrations

When making changes to the database schema:

```bash
cd backend
npx prisma migrate dev --name migration_name
```

## Environment Variables

### Backend (.env)
- `DATABASE_URL` - PostgreSQL connection string
- `PORT` - Backend server port (default: 3001)
- `NODE_ENV` - Environment (development/production)

### Frontend (.env.local)
- `NEXT_PUBLIC_API_URL` - Backend API URL

## Production Deployment

### Backend Deployment

1. Set up PostgreSQL database (Vercel Postgres, Supabase, or other)
2. Set environment variables in deployment platform
3. Run migrations: `npx prisma migrate deploy`
4. Deploy backend application

### Frontend Deployment

1. Set `NEXT_PUBLIC_API_URL` to production backend URL
2. Deploy to Vercel or other hosting platform
3. Configure environment variables in deployment platform

## Troubleshooting

### Database Connection Issues

- Verify `DATABASE_URL` is correct
- Ensure PostgreSQL is running
- Check database credentials

### API Connection Issues

- Verify `NEXT_PUBLIC_API_URL` matches backend URL
- Check CORS settings on backend
- Ensure backend server is running

### Port Conflicts

- Change `PORT` in backend `.env` if 3001 is taken
- Update `NEXT_PUBLIC_API_URL` in frontend if backend port changes
