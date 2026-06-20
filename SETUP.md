# Maswada AI — Setup Instructions

## Quick Start Guide

### 1. Get API Credentials

#### Clerk (Required for Authentication)
1. Go to [clerk.com](https://clerk.com) and create a free account
2. Create a new application
3. From the [Clerk Dashboard](https://dashboard.clerk.com), copy both keys:
   - **Publishable Key** (starts with `pk_test_`) → used in both backend and frontend
   - **Secret Key** (starts with `sk_test_`) → used in backend only

---

### 2. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Configure environment
cp .env.example .env
```

Open `backend/.env` and fill in your values:
```env
PORT=3001
NODE_ENV=development
FRONTEND_ORIGIN=http://localhost:5173
CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...
SQLITE_PATH=./data/maswada.db
```

```bash
# Initialize the database
npm run db:sync

# Start development server
npm run dev
```

Backend runs at → **http://localhost:3001**

---

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install
```

Create a `frontend/.env` file (no `.env.example` here, create it manually):
```env
VITE_CLERK_PUBLISHABLE_KEY=pk_test_...
VITE_API_BASE_URL=http://localhost:3001
```

```bash
# Start development server
npm run dev
```

Frontend runs at → **http://localhost:5173**

---

## Verification

### Test Backend
```bash
curl http://localhost:3001/health
```

Expected response:
```json
{
  "status": "ok",
  "timestamp": "...",
  "service": "maswada-ai-backend"
}
```

### Test Frontend
Open **http://localhost:5173** — you should see the Maswada AI sign-in page.

---

## Project Status

✅ **Backend** — Production ready
- Express.js + TypeScript
- SQLite database with Sequelize ORM
- Notes CRUD API (protected with Clerk auth)
- Zod validation on all endpoints
- Centralized error handling middleware

✅ **Frontend** — Production ready
- React 19 + Vite + TypeScript
- Tailwind CSS v4
- React Router v7 with protected routes
- Clerk authentication integrated
- Auto-save with status indicator
- Automatic RTL/LTR detection for Arabic text

---

## Common Issues

### Backend won't start
- Make sure `CLERK_SECRET_KEY` is set in `backend/.env`
- Make sure you ran `npm run db:sync` at least once
- Check that port 3001 is not already in use

### Frontend won't start
- Make sure `VITE_CLERK_PUBLISHABLE_KEY` is set in `frontend/.env`
- Check that port 5173 is not already in use
- Try deleting `node_modules` and running `npm install` again

### Notes not loading
- Make sure the backend is running on port 3001
- Make sure `VITE_API_BASE_URL=http://localhost:3001` is in `frontend/.env`
- Check the browser console for CORS or auth errors

---

## Development Workflow

1. **Start backend**: `cd backend && npm run dev`
2. **Start frontend**: `cd frontend && npm run dev`
3. Both support hot-reload — changes apply instantly
4. Backend restarts automatically on file changes (tsx watch)

---

## Security Reminders

- ❌ Never commit `.env` files — they are in `.gitignore`
- ❌ Never put real keys in `.env.example`
- ✅ Only share `.env.example` with placeholder values
- ✅ Regenerate any keys that were accidentally exposed
