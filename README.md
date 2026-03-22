# DockerHW

A full-stack web application for managing people records, built with React, Node.js (Express), PostgreSQL, and Docker.


## Technologies

- **Frontend**: React 18 + Vite + React Router
- **Backend**: Node.js + Express
- **Database**: PostgreSQL 15
- **Containerization**: Docker + Docker Compose

## Setup & Run

### Prerequisites

- [Docker](https://www.docker.com/get-started) and Docker Compose installed

### Quick Start

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd person-management-system
   ```

2. (Optional) Copy and configure environment variables:
   ```bash
   cp .env.example .env
   ```

3. Build and start all services:
   ```bash
   docker compose up --build
   ```

4. Open the application:
   - **Frontend**: http://localhost:3000
   - **Backend API**: http://localhost:5000/api

5. To stop:
   ```bash
   docker compose down
   ```

## API Endpoints

| Method | Endpoint          | Description        | Status Codes        |
|--------|-------------------|--------------------|---------------------|
| GET    | `/api/people`     | Get all people     | 200                 |
| GET    | `/api/people/:id` | Get single person  | 200, 404            |
| POST   | `/api/people`     | Create new person  | 201, 400, 409       |
| PUT    | `/api/people/:id` | Update person      | 200, 400, 404, 409  |
| DELETE | `/api/people/:id` | Delete person      | 200, 404            |

### Request Body (POST/PUT)

```json
{
  "full_name": "John Doe",
  "email": "john@example.com"
}
```

### Error Response Format

```json
{
  "error": "EMAIL_ALREADY_EXISTS"
}
```

### Error Codes

| Code                  | HTTP Status | Description                  |
|-----------------------|-------------|------------------------------|
| FULL_NAME_REQUIRED    | 400         | Full name field is empty     |
| EMAIL_REQUIRED        | 400         | Email field is empty         |
| INVALID_EMAIL_FORMAT  | 400         | Email format is invalid      |
| PERSON_NOT_FOUND      | 404         | Person ID does not exist     |
| EMAIL_ALREADY_EXISTS  | 409         | Email is already registered  |
| SERVER_ERROR          | 500         | Internal server error        |

## Project Structure

```
project-root/
  docker-compose.yml      # Docker orchestration
  .env.example            # Environment variable template
  backend/
    Dockerfile            # Backend container config
    package.json
    src/
      index.js            # Express server entry point
      db.js               # PostgreSQL connection pool
      routes/
        people.js         # CRUD API routes
  frontend/
    Dockerfile            # Multi-stage build (Vite + nginx)
    nginx.conf            # nginx config with API proxy
    package.json
    src/
      App.jsx             # Router setup
      api.js              # API client functions
      pages/
        RegisterPage.jsx  # Registration form (/)
        PeoplePage.jsx    # People list (/people)
  db/
    init.sql              # Database initialization script
```

## Screenshots

### Registration Form (/)
![Register Page](screenshots/register.png)

### People List (/people)
![People List](screenshots/people-list.png)

### Edit Person
![Edit Modal](screenshots/edit.png)

### Delete Confirmation
![Delete Confirmation](screenshots/delete.png)
