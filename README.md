# Task Manager with Basic Authentication & Security

A simple yet secure REST API for managing tasks, built with Node.js and MongoDB. This project demonstrates essential security best practices including input validation, rate limiting, data sanitization, and protection against common web vulnerabilities.

## Features

- **CRUD Operations** – Create, read, update, and delete tasks with ease
- **Input Validation** – Express-validator ensures data integrity on all task fields
- **Rate Limiting** – Protect your API from abuse with configurable request limits
- **MongoDB Injection Prevention** – Custom sanitization middleware removes dangerous MongoDB operators
- **Security Headers** – Helmet.js provides comprehensive HTTP security headers
- **Error Handling** – Consistent error responses with meaningful status codes
- **Environment Configuration** – Sensitive data managed via dotenv
- **Async/Await** – Modern async patterns throughout the codebase

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js 5.2
- **Database:** MongoDB (via Mongoose 9.6)
- **Security:** Helmet, Express-rate-limit, Express-validator, Mongo-sanitize
- **Development:** Nodemon for hot-reloading

## Project Structure

```
.
├── app.js                      # Application entry point, server setup
├── config/
│   └── db.js                   # MongoDB connection configuration
├── models/
│   └── tasks.models.js         # Mongoose Task schema definition
├── controllers/
│   └── tasks.controllers.js    # Business logic for task operations
├── routes/
│   └── tasks.routes.js         # API endpoint definitions and validation rules
├── middleware/
│   └── tasks.middleware.js     # Security middleware (rate limiting, sanitization)
├── package.json                # Project dependencies
└── .env                        # Environment variables (not in repo)
```

### How It Works

1. **Request Flow:** Express server receives HTTP requests and applies security middleware (Helmet, rate limiting, sanitization)
2. **Validation:** Express-validator checks request body data against defined rules
3. **Business Logic:** Controllers handle CRUD operations using Mongoose models
4. **Database:** MongoDB stores task data with schema validation
5. **Response:** Data is returned as JSON with appropriate HTTP status codes

## Getting Started

### Prerequisites

- Node.js (v18+)
- MongoDB (local instance or connection string)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Lanzy1123/Task-manager-basic-auth.git
   cd Task-manager-basic-auth
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create a .env file**
   ```bash
   MONGODB_URI=mongodb://localhost:27017/task-manager
   PORT=3000
   ```

4. **Start the server**
   ```bash
   npm start
   ```
   
   Or for development with auto-reload:
   ```bash
   npm run dev
   ```

The server will start on `http://localhost:3000`

## API Endpoints

All endpoints are prefixed with `/tasks` and include rate limiting (200 requests per 15 minutes).

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/` | Get all tasks |
| `GET` | `/:id` | Get a specific task by ID |
| `POST` | `/` | Create a new task |
| `PUT` | `/:id` | Update a task |
| `DELETE` | `/:id` | Delete a task |

### Example Requests

**Create a Task:**
```bash
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": "Learn Express", "description": "Study Express framework"}'
```

**Get All Tasks:**
```bash
curl http://localhost:3000/tasks
```

**Update a Task:**
```bash
curl -X PUT http://localhost:3000/tasks/<task-id> \
  -H "Content-Type: application/json" \
  -d '{"title": "Updated Title", "description": "Updated description"}'
```

**Delete a Task:**
```bash
curl -X DELETE http://localhost:3000/tasks/<task-id>
```

## Task Schema

```javascript
{
  title: String (required, min 4 characters),
  description: String (default: "Task to be preformed today"),
  timestamps: { createdAt, updatedAt }
}
```

## Security Features

- **Helmet.js** – Sets secure HTTP headers (CSP, X-Frame-Options, etc.)
- **Rate Limiting** – 200 requests per 15 minutes per IP
- **MongoDB Sanitization** – Removes `$` and `.` characters from input to prevent injection attacks
- **Input Validation** – All POST/PUT requests validated with minimum length requirements
- **CORS Compatible** – Ready for frontend integration

## Development

### Running Tests
Currently no automated tests configured. Consider adding Jest or Mocha for test coverage.

### Linting & Formatting
Install ESLint or Prettier for code quality:
```bash
npm install --save-dev eslint prettier
```

## Environment Variables

Create a `.env` file in the root directory:

```
MONGODB_URI=mongodb://localhost:27017/task-manager
PORT=3000
NODE_ENV=development
```

**Note:** Never commit `.env` file to version control. Update `.gitignore` if needed.

## Future Enhancements

- Add user authentication (JWT-based)
- Implement task categories and priorities
- Add task due dates and reminders
- Database query optimization with indexing
- Comprehensive test coverage
- API documentation with Swagger/OpenAPI
- Logging and monitoring (Winston, Morgan)
- Docker containerization

## License

ISC

## Author

CodeWithGDK

## Support

For issues, questions, or contributions, please open an issue on GitHub or contact the repository owner.
