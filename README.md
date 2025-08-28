# Task Management System

A full-stack task management application built with modern technologies, featuring comprehensive testing and clean architecture.

## Features

- 🔐 **Authentication**: User registration and login with JWT
- 📝 **Task Management**: Create, read, update, and delete tasks
- 🏷️ **Task Organization**: Status tracking (Pending, In Progress, Completed, Cancelled)
- 🔍 **Filtering & Sorting**: Filter by status and sort by various criteria
- 📱 **Responsive Design**: Beautiful UI that works on all devices
- 🧪 **Comprehensive Testing**: Backend and frontend test suites with coverage reports
- 🔒 **Security**: JWT authentication with middleware protection

## Tech Stack

### Backend
- **Node.js** with **Express** (TypeScript)
- **Prisma ORM** for database management
- **PostgreSQL** as the database
- **JWT** for authentication
- **Zod** for validation
- **bcryptjs** for password hashing
- **Jest** + **Supertest** for testing

### Frontend
- **React** with **Vite** for fast development
- **TailwindCSS** for styling
- **Redux Toolkit** for state management
- **Axios** for API calls
- **React Hook Form** + **Zod** for form validation
- **React Hot Toast** for notifications
- **Lucide React** for icons
- **Jest** + **React Testing Library** for testing

## Local Setup Instructions

### Prerequisites
- **Node.js** (v18 or higher)
- **PostgreSQL** database (v12 or higher)
- **npm** or **yarn** package manager
- **Git** for version control

### 🔧 Complete Setup Guide

#### 1. Clone the Repository
```bash
git clone <repository-url>
cd taskManagementSystem
```

#### 2. Backend Setup

Navigate to the backend directory:
```bash
cd backend
```

Install dependencies:
```bash
npm install
```

Create environment file:
```bash
cp .env.example .env
```

Configure your `.env` file with the following variables:
```env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/task_management"

# JWT Secret (use a strong random string)
JWT_SECRET="your-super-secret-jwt-key-here"

# Server Port
PORT=5000

# Node Environment
NODE_ENV=development
```

Set up the database:
```bash
# Generate Prisma client
npm run db:generate

# Push schema to database (creates tables)
npm run db:push
```

#### 3. Frontend Setup

Open a new terminal and navigate to the frontend directory:
```bash
cd frontend
```

Install dependencies:
```bash
npm install
```

Create environment file:
```bash
cp .env.example .env
```

Configure your `.env` file:
```env
VITE_API_BASE_URL=http://localhost:5000/api
```

## How to Run the Application

### 🚀 Development Mode

#### Start Backend Server
```bash
cd backend
npm run dev
```
✅ Backend will be running on `http://localhost:5000`

#### Start Frontend Server (in a new terminal)
```bash
cd frontend  
npm run dev
```
✅ Frontend will be running on `http://localhost:5173`

### 🏗️ Production Mode

#### Build and Start Backend
```bash
cd backend
npm run build
npm start
```

#### Build and Preview Frontend
```bash
cd frontend
npm run build
npm run preview
```

### 📱 Access the Application
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5000/api
- **Database Studio**: `npm run db:studio` (from backend directory)

## 🧪 How to Run Tests and View Coverage

### Backend Tests (Jest + Supertest)

Run all tests:
```bash
cd backend
npm test
```

Run tests in watch mode:
```bash
npm run test:watch
```

Generate coverage report:
```bash
npm run test:coverage
```

**Current Backend Coverage: 89.79%**
- ✅ 48 tests passing (3 test suites)
- ✅ Authentication logic (85.71% coverage)
- ✅ Task CRUD operations (84% coverage)  
- ✅ Authorization middleware (96.87% coverage)

### Frontend Tests (Jest + React Testing Library)

Run all tests:
```bash
cd frontend
npm test
```

Run tests in watch mode:
```bash
npm run test:watch
```

Generate coverage report:
```bash
npm run test:coverage
```

**Current Frontend Coverage: 21.35%**
- ✅ 52 tests passing (3 test suites)
- ✅ Component rendering and behavior
- ✅ Form validation and submission
- ✅ User interactions and events

### Coverage Reports Location
- **Backend**: `backend/coverage/lcov-report/index.html`
- **Frontend**: `frontend/coverage/lcov-report/index.html`

## 📚 API Endpoint Documentation

**Base URL**: `http://localhost:5000/api`

### 🔐 Authentication Endpoints

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "username": "string (3+ chars)",
  "password": "string (6+ chars)"
}
```

**Response**: 
```json
{
  "message": "User registered successfully",
  "user": {
    "id": "string",
    "username": "string",
    "createdAt": "datetime"
  },
  "token": "jwt_token"
}
```

#### Login User
```http
POST /api/auth/login
Content-Type: application/json

{
  "username": "string",
  "password": "string"
}
```

**Response**:
```json
{
  "message": "Login successful",
  "user": {
    "id": "string",
    "username": "string"
  },
  "token": "jwt_token"
}
```

#### Get User Profile
```http
GET /api/auth/profile
Authorization: Bearer <jwt_token>
```

**Response**:
```json
{
  "user": {
    "id": "string",
    "username": "string",
    "createdAt": "datetime"
  }
}
```

### 📝 Task Management Endpoints

#### Get All Tasks
```http
GET /api/tasks?status=PENDING&sortBy=createdAt&sortOrder=desc
Authorization: Bearer <jwt_token>
```

**Query Parameters**:
- `status` (optional): PENDING | IN_PROGRESS | COMPLETED | CANCELLED
- `sortBy` (optional): title | status | createdAt | updatedAt
- `sortOrder` (optional): asc | desc

**Response**:
```json
{
  "tasks": [
    {
      "id": "string",
      "title": "string",
      "description": "string",
      "status": "PENDING|IN_PROGRESS|COMPLETED|CANCELLED",
      "userId": "string",
      "createdAt": "datetime",
      "updatedAt": "datetime"
    }
  ]
}
```

#### Create New Task
```http
POST /api/tasks
Authorization: Bearer <jwt_token>
Content-Type: application/json

{
  "title": "string (required, max 200 chars)",
  "description": "string (optional, max 1000 chars)"
}
```

**Response**:
```json
{
  "message": "Task created successfully",
  "task": {
    "id": "string",
    "title": "string",
    "description": "string",
    "status": "PENDING",
    "userId": "string",
    "createdAt": "datetime",
    "updatedAt": "datetime"
  }
}
```

#### Update Task
```http
PUT /api/tasks/:id
Authorization: Bearer <jwt_token>
Content-Type: application/json

{
  "title": "string (optional)",
  "description": "string (optional)",
  "status": "PENDING|IN_PROGRESS|COMPLETED|CANCELLED (optional)"
}
```

#### Delete Task
```http
DELETE /api/tasks/:id
Authorization: Bearer <jwt_token>
```

**Response**:
```json
{
  "message": "Task deleted successfully"
}
```

### 🔒 Authentication Requirements

All task endpoints require JWT authentication. Include the token in the Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

### ❌ Error Responses

```json
{
  "error": "Error message",
  "details": "Additional error details (optional)"
}
```

**Common Status Codes**:
- `200` - Success
- `201` - Created
- `400` - Bad Request (validation errors)
- `401` - Unauthorized (invalid/missing token)
- `403` - Forbidden (access denied)
- `404` - Not Found
- `500` - Internal Server Error

## 🗄️ Database Schema

### Users Table
```sql
model User {
  id        String   @id @default(cuid())
  username  String   @unique
  password  String
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
  tasks     Task[]
}
```

### Tasks Table
```sql
model Task {
  id          String     @id @default(cuid())
  title       String
  description String?
  status      TaskStatus @default(PENDING)
  userId      String
  user        User       @relation(fields: [userId], references: [id], onDelete: Cascade)
  createdAt   DateTime   @default(now())
  updatedAt   DateTime   @updatedAt
}

enum TaskStatus {
  PENDING
  IN_PROGRESS
  COMPLETED
  CANCELLED
}
```

## 🛠️ Development Scripts

### Backend Scripts
```bash
# Development
npm run dev              # Start development server with hot reload
npm run build            # Build TypeScript for production
npm start               # Start production server

# Database
npm run db:generate     # Generate Prisma client
npm run db:push         # Push schema to database
npm run db:migrate      # Run database migrations  
npm run db:studio       # Open Prisma Studio (GUI)

# Testing
npm test               # Run all tests
npm run test:watch     # Run tests in watch mode
npm run test:coverage  # Generate coverage report
```

### Frontend Scripts  
```bash
# Development
npm run dev            # Start development server (Vite)
npm run build          # Build for production
npm run preview        # Preview production build
npm run lint           # Run ESLint

# Testing
npm test              # Run all tests
npm run test:watch    # Run tests in watch mode
npm run test:coverage # Generate coverage report
```

## 🚀 Deployment

### Backend Deployment
```bash
# 1. Set up PostgreSQL database on your hosting service
# 2. Configure environment variables
DATABASE_URL="your-production-database-url"
JWT_SECRET="your-production-jwt-secret"
NODE_ENV="production"
PORT=5000

# 3. Build and deploy
npm run build
npm run db:migrate
npm start
```

### Frontend Deployment
```bash
# 1. Build the application
npm run build

# 2. Configure production environment
VITE_API_BASE_URL="https://your-api-domain.com/api"

# 3. Deploy the dist/ folder to your hosting service
# (Vercel, Netlify, AWS S3, etc.)
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Make your changes
4. Run tests: `npm test` (both backend and frontend)
5. Ensure coverage reports pass
6. Commit your changes: `git commit -m 'Add amazing feature'`
7. Push to the branch: `git push origin feature/amazing-feature`
8. Submit a pull request

### Development Guidelines
- Write tests for new features
- Maintain test coverage above 80%
- Follow TypeScript best practices
- Use conventional commit messages
- Update documentation as needed

## 📄 License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

## 📞 Support

For questions or issues:
1. Check existing [Issues](https://github.com/your-repo/issues)
2. Create a new issue with detailed description
3. Include steps to reproduce any bugs
4. Provide system information and logs

---