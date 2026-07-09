# MongoDB Schema Documentation

Database name: `task_management_system`

## Collection: `users`

| Field       | Type      | Required | Default   | Notes                                      |
|-------------|-----------|----------|-----------|---------------------------------------------|
| `_id`       | ObjectId  | auto     | -         | Primary key                                 |
| `name`      | String    | Yes      | -         | 2–50 characters                             |
| `email`     | String    | Yes      | -         | Unique, lowercase, validated format         |
| `password`  | String    | Yes      | -         | Bcrypt hashed, min 6 chars, `select:false`  |
| `role`      | String    | No       | `"user"`  | Enum: `user`, `admin`                       |
| `avatar`    | String    | No       | `""`      | URL to profile image                        |
| `bio`       | String    | No       | `""`      | Max 300 characters                          |
| `isActive`  | Boolean   | No       | `true`    | Deactivated users cannot log in             |
| `createdAt` | Date      | auto     | -         | Timestamp                                   |
| `updatedAt` | Date      | auto     | -         | Timestamp                                   |

Indexes:
- `email` — unique index

## Collection: `tasks`

| Field         | Type       | Required | Default     | Notes                                          |
|---------------|------------|----------|-------------|--------------------------------------------------|
| `_id`         | ObjectId   | auto     | -           | Primary key                                     |
| `title`       | String     | Yes      | -           | 3–120 characters                                |
| `description` | String     | No       | `""`        | Max 1000 characters                             |
| `status`      | String     | No       | `"pending"` | Enum: `pending`, `in-progress`, `completed`     |
| `priority`    | String     | No       | `"medium"`  | Enum: `low`, `medium`, `high`                   |
| `dueDate`     | Date       | No       | `null`      | Optional due date                               |
| `owner`       | ObjectId   | Yes      | -           | References `users._id` (task creator)           |
| `assignedTo`  | ObjectId   | No       | `null`      | References `users._id` (assignee)               |
| `tags`        | [String]   | No       | `[]`        | Free-form labels                                |
| `isArchived`  | Boolean    | No       | `false`     | Soft-hide flag                                  |
| `createdAt`   | Date       | auto     | -           | Timestamp                                       |
| `updatedAt`   | Date       | auto     | -           | Timestamp                                       |

Indexes:
- Text index on `title` + `description` (search support)
- Compound index on `owner` + `status`
- Compound index on `owner` + `priority`
- Compound index on `owner` + `dueDate`

## Relationships

```
User (1) ───< owns >─── (many) Task.owner
User (1) ───< assigned >─── (many) Task.assignedTo
```

## Entity Relationship Diagram (text form)

```
┌────────────────────┐          ┌────────────────────────┐
│        User         │          │          Task            │
├────────────────────┤          ├────────────────────────┤
│ _id          ObjectId│◄────────┤ owner       ObjectId     │
│ name         String  │◄────────┤ assignedTo  ObjectId     │
│ email        String  │          │ _id         ObjectId     │
│ password     String  │          │ title       String       │
│ role         String  │          │ description String       │
│ avatar       String  │          │ status      String       │
│ bio          String  │          │ priority    String       │
│ isActive     Boolean │          │ dueDate     Date         │
│ createdAt    Date    │          │ tags        [String]     │
│ updatedAt    Date    │          │ isArchived  Boolean      │
└────────────────────┘          │ createdAt   Date         │
                                  │ updatedAt   Date         │
                                  └────────────────────────┘
```
