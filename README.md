# Internselite Internship Projects — Aditya Khakare

This repository contains three projects built during the internship:

1. **password-generator** — Minor Project 1: a vanilla HTML/CSS/JS password generator.
2. **task-manager-basic** — Minor Project 2: a vanilla HTML/CSS/JS task manager (no backend).
3. **mern-task-manager** — Major Project: a full-stack MERN task manager with JWT authentication.

---

## 1. Password Generator (`password-generator/`)

A simple web app to generate random passwords based on user-selected criteria (length, uppercase, lowercase, numbers, symbols).

**Tech stack:** HTML, CSS, JavaScript (no frameworks)

**Setup:** Open `password-generator/index.html` directly in any browser. No installation needed.

---

## 2. Task Manager (Basic) (`task-manager-basic/`)

A simple to-do list app: add, complete, and delete tasks, all handled with vanilla DOM manipulation (no backend, no persistence).

**Tech stack:** HTML, CSS, JavaScript (no frameworks)

**Setup:** Open `task-manager-basic/index.html` directly in any browser. No installation needed.

---

## 3. MERN Task Manager (`mern-task-manager/`)

A full-stack task manager with user authentication, where each user has a private workspace of tasks with priority, due dates, filtering, searching, sorting, and live statistics.

**Tech stack:** MongoDB, Express.js, React.js, Node.js, JWT, bcrypt

### Setup Instructions

#### Backend
```
cd mern-task-manager/backend
npm install
```
Create a `.env` file in `backend/` based on `.env.example`:
```
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=7d
```
Run it:
```
npm run dev
```

#### Frontend
```
cd mern-task-manager/frontend
npm install
```
Create a `.env` file in `frontend/` based on `.env.example`:
```
REACT_APP_API_URL=http://localhost:5000/api
```
Run it:
```
npm start
```

### API Documentation

**Base URL:** `/api`

#### Auth Routes (`/api/auth`)
| Method | Endpoint | Description | Auth required |
|---|---|---|---|
| POST | `/register` | Register a new user (name, email, password) | No |
| POST | `/login` | Log in and receive a JWT | No |
| GET | `/me` | Get the currently logged-in user's info | Yes |

#### Task Routes (`/api/tasks`)
All task routes require header: `Authorization: Bearer <token>`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Get all tasks for the logged-in user. Supports query params: `status` (all/pending/completed), `search`, `sortBy` (newest/oldest/priority/dueDate) |
| GET | `/:id` | Get a single task by ID (must be owned by the user) |
| POST | `/` | Create a new task (title required; description, priority, dueDate optional) |
| PUT | `/:id` | Update a task's details |
| PATCH | `/:id/toggle` | Toggle a task's completed status |
| DELETE | `/:id` | Delete a single task |
| DELETE | `/completed/all` | Delete all completed tasks for the logged-in user |
| GET | `/stats/summary` | Get task statistics: total, completed, pending, overdue |

### Deployment
- **Frontend:** Deployed on Vercel
- **Backend:** Deployed on Render
- **Database:** MongoDB Atlas

Live URLs and the GitHub repository link will be added here once deployment is complete.
