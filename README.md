# Task Management System

A full stack Task Management System built with **React (Vite)** on the frontend and
**Node.js / Express / MongoDB** on the backend. Includes authentication, role-based
access control, full task CRUD, search & filtering, and a responsive UI.

## Tech Stack

**Frontend:** React.js (Vite), React Router DOM, Axios, plain CSS, responsive design
**Backend:** Node.js, Express.js, MongoDB (Mongoose), JWT, bcrypt, dotenv, CORS, Helmet, Morgan
**Database:** MongoDB

## Features

- User registration, login, logout (JWT-based auth)
- Protected routes on both frontend and backend
- Role-based access (`user` / `admin`)
- Dashboard with live task statistics
- Task CRUD: create, read, update, delete
- Search tasks by title/description
- Filter by status, priority, and due date range
- Sort by created date, due date, priority, or title
- Pagination
- User profile management + password change
- Centralized error handling & input validation
- Fully responsive UI (mobile, tablet, desktop)

## Folder Structure

```
task-management-system/
├── client/                     # React frontend (Vite)
│   ├── src/
│   │   ├── api/                # Axios instance & API service functions
│   │   ├── components/         # Reusable UI components
│   │   ├── context/             # Auth context/provider
│   │   ├── pages/                # Route-level pages
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   ├── package.json
│   └── .env.example
├── server/                     # Express backend
│   ├── config/                  # DB connection
│   ├── controllers/             # Route handlers
│   ├── middleware/              # Auth, validation, error handling
│   ├── models/                  # Mongoose schemas
│   ├── routes/                  # Express routers
│   ├── seed/                    # Sample data seeder
│   ├── utils/                    # Helper functions (JWT signing)
│   ├── server.js
│   ├── package.json
│   └── .env.example
├── docs/
│   ├── API_DOCUMENTATION.md
│   └── DATABASE_SCHEMA.md
├── package.json                # Root convenience scripts
├── .gitignore
└── README.md
```

## Prerequisites

- Node.js 18+
- MongoDB running locally, or a MongoDB Atlas connection string
- npm 9+

## Setup Instructions

### 1. Clone / extract the project
```bash
cd task-management-system
```

### 2. Configure environment variables

**Backend** — copy `server/.env.example` to `server/.env` and fill in values:
```bash
cp server/.env.example server/.env
```
```
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://127.0.0.1:27017/task_management_system
JWT_SECRET=replace_this_with_a_long_random_secret_string
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

**Frontend** — copy `client/.env.example` to `client/.env`:
```bash
cp client/.env.example client/.env
```
```
VITE_API_BASE_URL=http://localhost:5000/api
```

### 3. Install dependencies

From the project root, using the convenience scripts:
```bash
npm run install:all
```
Or manually:
```bash
cd server && npm install
cd ../client && npm install
```

### 4. (Optional) Seed sample data
```bash
cd server
npm run seed
```
This creates 3 users and 8 sample tasks. Demo credentials:
```
Admin: admin@example.com / Admin@123
User:  john@example.com  / Password@123
User:  jane@example.com  / Password@123
```

### 5. Run the app

**Option A — run both servers with one command (from project root):**
```bash
npm run dev
```

**Option B — run separately:**
```bash
# Terminal 1
cd server
npm run dev

# Terminal 2
cd client
npm run dev
```

- Backend runs on `http://localhost:5000`
- Frontend runs on `http://localhost:5173`

### 6. Build for production
```bash
cd client
npm run build
```
The production build is output to `client/dist`. Serve it with any static host,
and point `VITE_API_BASE_URL` at your deployed backend URL before building.

## API Documentation

See [`docs/API_DOCUMENTATION.md`](docs/API_DOCUMENTATION.md) for the full endpoint reference.

## Database Schema

See [`docs/DATABASE_SCHEMA.md`](docs/DATABASE_SCHEMA.md) for collection structures and relationships.

## Security Notes

- Passwords are hashed with bcrypt (10 salt rounds) before being stored.
- JWTs are signed with a server-side secret and expire after `JWT_EXPIRES_IN`.
- `helmet` sets secure HTTP headers; `cors` restricts allowed origins to `CLIENT_URL`.
- All task and user-modifying routes are protected by JWT middleware; task ownership
  and admin role are enforced at the controller level.
- Never commit your real `.env` files — only `.env.example` files are tracked in git.

## License

MIT
