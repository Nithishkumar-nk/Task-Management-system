# API Documentation — Task Management System

Base URL (development): `http://localhost:5000/api`

All request/response bodies are JSON. Protected routes require the header:

```
Authorization: Bearer <jwt_token>
```

---

## Health Check

### `GET /health`
Check if the API is running.

**Response 200**
```json
{
  "success": true,
  "message": "Task Management System API is running",
  "timestamp": "2026-07-09T10:00:00.000Z"
}
```

---

## Auth Routes — `/api/auth`

### `POST /auth/register`
Register a new user. Public.

**Body**
```json
{
  "name": "Jane Smith",
  "email": "jane@example.com",
  "password": "Password@123"
}
```

**Response 201**
```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbGciOi...",
  "user": {
    "id": "665f1c2e...",
    "name": "Jane Smith",
    "email": "jane@example.com",
    "role": "user",
    "avatar": "",
    "bio": "",
    "isActive": true,
    "createdAt": "...",
    "updatedAt": "..."
  }
}
```

**Errors:** `400` validation failed, `400` email already exists

---

### `POST /auth/login`
Authenticate and receive a JWT. Public.

**Body**
```json
{
  "email": "jane@example.com",
  "password": "Password@123"
}
```

**Response 200:** same shape as register, with `"message": "Login successful"`

**Errors:** `401` invalid credentials, `403` account deactivated

---

### `POST /auth/logout`
Logout current user (client discards token). Protected.

**Response 200**
```json
{ "success": true, "message": "Logged out successfully" }
```

---

### `GET /auth/me`
Get the currently authenticated user. Protected.

**Response 200**
```json
{ "success": true, "user": { "...": "..." } }
```

---

## Task Routes — `/api/tasks`
All routes below require authentication.

### `GET /tasks`
List tasks belonging to the current user (admins see all tasks).

**Query Parameters** (all optional)
| Param        | Type   | Description                                       |
|--------------|--------|---------------------------------------------------|
| `search`     | string | Matches title or description (case-insensitive)   |
| `status`     | string | `pending` \| `in-progress` \| `completed`          |
| `priority`   | string | `low` \| `medium` \| `high`                        |
| `dueDateFrom`| date   | ISO date, lower bound for due date                 |
| `dueDateTo`  | date   | ISO date, upper bound for due date                 |
| `sortBy`     | string | `createdAt` \| `dueDate` \| `priority` \| `title` \| `status` |
| `order`      | string | `asc` \| `desc` (default `desc`)                   |
| `page`       | number | Default `1`                                        |
| `limit`      | number | Default `10`, max `100`                            |

**Response 200**
```json
{
  "success": true,
  "count": 9,
  "total": 24,
  "page": 1,
  "pages": 3,
  "tasks": [ { "...": "..." } ]
}
```

---

### `POST /tasks`
Create a new task.

**Body**
```json
{
  "title": "Prepare release notes",
  "description": "Summarize changes for v1.2",
  "status": "pending",
  "priority": "high",
  "dueDate": "2026-07-20",
  "tags": ["release", "docs"],
  "assignedTo": null
}
```

**Response 201**
```json
{ "success": true, "message": "Task created successfully", "task": { "...": "..." } }
```

---

### `GET /tasks/:id`
Get a single task by id. Returns `403` if it belongs to another user (non-admin).

### `PUT /tasks/:id`
Update a task. Accepts any subset of: `title`, `description`, `status`, `priority`,
`dueDate`, `tags`, `assignedTo`, `isArchived`.

### `DELETE /tasks/:id`
Delete a task.

**Response 200**
```json
{ "success": true, "message": "Task deleted successfully" }
```

### `GET /tasks/stats/summary`
Get aggregate counts for the dashboard.

**Response 200**
```json
{
  "success": true,
  "stats": {
    "total": 24,
    "overdue": 3,
    "byStatus": { "pending": 10, "in-progress": 8, "completed": 6 },
    "byPriority": { "low": 5, "medium": 12, "high": 7 }
  }
}
```

---

## User Routes — `/api/users`
All routes require authentication.

### `PUT /users/profile`
Update the current user's `name`, `bio`, or `avatar`.

### `PUT /users/change-password`
**Body**
```json
{ "currentPassword": "OldPass1", "newPassword": "NewPass1" }
```

### `GET /users` — Admin only
List all users.

### `PUT /users/:id` — Admin only
Update a user's `role` or `isActive` status.

### `DELETE /users/:id` — Admin only
Delete a user (cannot delete your own account).

---

## Error Response Shape
All errors follow this shape:
```json
{
  "success": false,
  "message": "Human readable message",
  "errors": [ { "field": "email", "message": "Please provide a valid email address" } ]
}
```
(`errors` array is only present for validation failures.)

## HTTP Status Codes Used
| Code | Meaning                                |
|------|-----------------------------------------|
| 200  | Success                                 |
| 201  | Resource created                        |
| 400  | Validation error / bad request          |
| 401  | Not authenticated / invalid credentials |
| 403  | Authenticated but not authorized        |
| 404  | Resource not found                      |
| 500  | Server error                            |
