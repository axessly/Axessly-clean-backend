# Axessly Backend

A clean standalone Node.js + Express backend API for Axessly.

## Stack

- **Runtime:** Node.js 20
- **Framework:** Express 4
- **Language:** JavaScript (no TypeScript)
- **Data:** In-memory (no database)

## Project Structure

```
server.js           # Main entry point
routes/
  health.js         # GET /api/health
  users.js          # GET /api/users
  backoffice.js     # GET /api/backoffice/dashboard
data/
  users.js          # Sample user data
  dashboard.js      # Sample dashboard stats
```

## API Endpoints

| Method | Path                        | Description              |
|--------|-----------------------------|--------------------------|
| GET    | /api/health                 | Health check → { status: "ok" } |
| GET    | /api/users                  | List of sample users     |
| GET    | /api/backoffice/dashboard   | Basic dashboard stats    |

## Running

The server reads port from `process.env.PORT` (default: 3000).

```bash
PORT=5000 node server.js
```

## Workflow

- **Name:** Start application
- **Command:** `PORT=5000 node server.js`
- **Port:** 5000
