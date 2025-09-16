# User CRUD API

A simple Node.js/Express REST API for user management with full CRUD operations.

## 🚀 Features
- Create, Read, Update, Delete users
- Input validation
- Error handling
- RESTful endpoints
- Health check endpoint

## 📋 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | API documentation |
| GET | `/health` | Health check |
| GET | `/api/users` | Get all users |
| GET | `/api/users/:id` | Get user by ID |
| POST | `/api/users` | Create new user |
| PUT | `/api/users/:id` | Update user |
| DELETE | `/api/users/:id` | Delete user |

## 🛠️ Installation

```bash
# Clone repository
git clone https://github.com/your-username/user-crud-app.git
cd user-crud-app

# Install dependencies
npm install

# Start development server
npm run dev

## Usage
Server runs on: http://localhost:3000

## Example Requests:
Create User:

curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"John Doe\",\"email\":\"john@example.com\"}"

Get All Users:

curl http://localhost:3000/api/users


🏗️ Project Structure

user-crud-app/
├── server.js          # Main server file
├── routes/           # API routes
├── controllers/      # Business logic
├── models/          # Data models
├── middleware/      # Custom middleware
└── package.json     # Dependencies