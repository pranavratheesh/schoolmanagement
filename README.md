# 🎓 School Management Mini System

A comprehensive, production-ready **Full-Stack Web Application** built with the **MERN Stack** (MongoDB, Express.js, React, Node.js) for managing students and assignments in an educational institution.

## 📋 Table of Contents

- [Project Overview](#project-overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation & Setup](#installation--setup)
- [Environment Configuration](#environment-configuration)
- [Running the Application](#running-the-application)
- [API Endpoints](#api-endpoints)
- [Database Models](#database-models)
- [Usage Guide](#usage-guide)
- [Deployment](#deployment)
- [Troubleshooting](#troubleshooting)
- [License](#license)

---

## 🎯 Project Overview

This School Management System provides a centralized platform for administrators to:
- Manage student records (Create, Read, Update, Delete)
- Assign and track tasks/assignments
- Monitor task completion status
- Secure authentication using JWT tokens

The application features a clean, modern UI with a responsive design and follows production-ready best practices including proper error handling, input validation, and security measures.

---

## ✨ Features

### 🔐 Authentication & Security
- **JWT-Based Authentication**: Secure token-based authentication system
- **Admin Registration & Login**: Create new admin accounts or login with existing credentials
- **Protected Routes**: Only authenticated users can access dashboard and APIs
- **Password Hashing**: Passwords are hashed using bcryptjs for security

### 👨‍🎓 Student Management (CRUD)
- **Add Students**: Create new student records with name, class, and optional email
- **View Students**: Display all students in a clean table format
- **Edit Students**: Update student information (name, class, email)
- **Delete Students**: Remove student records from the system
- **Search & Filter**: Find students quickly

### 📚 Task/Assignment Management
- **Assign Tasks**: Create and assign tasks to specific students
- **Task Details**: Add title and description for each task
- **Status Tracking**: Mark tasks as Pending or Completed
- **View Tasks**: Display all tasks with filtering options
- **Update Tasks**: Modify task status and details
- **Delete Tasks**: Remove completed or outdated tasks
- **Task Statistics**: View count of pending and completed tasks

### 🖥️ User Interface
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Login Page**: Secure login/registration interface
- **Dashboard**: Organized interface with two main sections
- **Tab Navigation**: Easy switching between Students and Tasks sections
- **Real-time Updates**: Instant UI updates after CRUD operations
- **Error Handling**: Clear error messages and validation feedback
- **Loading States**: Visual indicators for async operations

---

## 🛠️ Tech Stack

### Backend
- **Node.js**: JavaScript runtime environment
- **Express.js**: Fast and minimalist web application framework
- **MongoDB**: NoSQL database for data persistence
- **Mongoose**: MongoDB object modeling toolkit
- **JWT**: JSON Web Tokens for authentication
- **bcryptjs**: Password hashing library
- **CORS**: Cross-Origin Resource Sharing middleware

### Frontend
- **React**: JavaScript library for building user interfaces
- **React Router DOM**: Client-side routing solution
- **Axios**: Promise-based HTTP client for API calls
- **CSS Modules**: Scoped CSS styling

### Development Tools
- **nodemon**: Auto-restart Node.js during development
- **dotenv**: Environment variable management

---

## 📁 Project Structure

```
schoolmanagement/
│
├── server/                          # Backend (Node.js + Express)
│   ├── models/
│   │   ├── Admin.js                # Admin schema with JWT support
│   │   ├── Student.js              # Student schema
│   │   └── Task.js                 # Task schema
│   │
│   ├── controllers/
│   │   ├── authController.js       # Auth logic (login, register)
│   │   ├── studentController.js    # Student CRUD operations
│   │   └── taskController.js       # Task CRUD operations
│   │
│   ├── routes/
│   │   ├── authRoutes.js           # Auth endpoints
│   │   ├── studentRoutes.js        # Student endpoints
│   │   └── taskRoutes.js           # Task endpoints
│   │
│   ├── middleware/
│   │   └── auth.js                 # JWT protection middleware
│   │
│   ├── server.js                   # Main server file
│   ├── package.json                # Backend dependencies
│   ├── .env.example                # Environment variables template
│   └── .gitignore                  # Git ignore file
│
└── client/                          # Frontend (React)
    ├── public/
    │   └── index.html              # Main HTML file
    │
    ├── src/
    │   ├── components/
    │   │   ├── StudentForm.js       # Add student form
    │   │   ├── StudentForm.module.css
    │   │   ├── StudentList.js       # Student list table
    │   │   ├── StudentList.module.css
    │   │   ├── TaskForm.js          # Create task form
    │   │   ├── TaskForm.module.css
    │   │   ├── TaskList.js          # Task cards list
    │   │   ├── TaskList.module.css
    │   │   └── ProtectedRoute.js    # Route protection wrapper
    │   │
    │   ├── pages/
    │   │   ├── LoginPage.js         # Login/Register page
    │   │   ├── LoginPage.module.css
    │   │   ├── Dashboard.js         # Main dashboard page
    │   │   └── Dashboard.module.css
    │   │
    │   ├── services/
    │   │   └── api.js               # Axios API service
    │   │
    │   ├── context/
    │   │   └── AuthContext.js       # Authentication context
    │   │
    │   ├── App.js                   # Main App component
    │   ├── index.js                 # React entry point
    │   └── index.html               # Main HTML template
    │
    ├── package.json                # Frontend dependencies
    ├── .env.example                # Environment variables template
    └── .gitignore                  # Git ignore file

```

---

## 📦 Prerequisites

Before you begin, ensure you have the following installed on your system:

- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**
- **MongoDB** (v4 or higher) - [Download](https://www.mongodb.com/try/download/community)
  - Or use MongoDB Atlas cloud database: [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- **Git** - [Download](https://git-scm.com/)

### Verify Installation

```bash
# Check Node.js version
node --version

# Check npm version
npm --version

# Check MongoDB (if installed locally)
mongod --version
```

---

## 🚀 Installation & Setup

### Step 1: Clone or Download the Project

```bash
# If using git
git clone <repository-url>
cd schoolmanagement

# Or navigate to your downloaded folder
cd schoolmanagement
```

### Step 2: Backend Setup

```bash
# Navigate to server directory
cd server

# Install dependencies
npm install

# Create .env file from template
cp .env.example .env

# Edit .env file with your configuration (see next section)
```

### Step 3: Frontend Setup

```bash
# Navigate to client directory (from root)
cd client

# Install dependencies
npm install

# Create .env file from template
cp .env.example .env

# Edit .env file if needed (usually defaults work)
```

---

## 🔧 Environment Configuration

### Backend (.env)

Create a `.env` file in the `server` directory:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# MongoDB Configuration
# Option 1: Local MongoDB
MONGODB_URI=mongodb://localhost:27017/schoolmanagement

# Option 2: MongoDB Atlas (Cloud)
# MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/schoolmanagement?retryWrites=true&w=majority

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production_12345
JWT_EXPIRE=7d
```

### Frontend (.env)

Create a `.env` file in the `client` directory:

```env
# API Configuration
REACT_APP_API_URL=http://localhost:5000/api
```

**Note**: For production deployment, update these URLs to your deployed backend URL.

---

## ▶️ Running the Application

### Option 1: Run Both Servers Separately

**Terminal 1 - Start MongoDB** (if using local MongoDB):
```bash
# On Windows
mongod

# On macOS/Linux
brew services start mongodb-community
```

**Terminal 2 - Start Backend Server**:
```bash
cd server
npm run dev
```

You should see: `Server running on port 5000`

**Terminal 3 - Start Frontend Server**:
```bash
cd client
npm start
```

The application will automatically open in your browser at `http://localhost:3000`

### Option 2: Using npm Concurrently (Optional)

From the root directory, you can install concurrently:
```bash
npm install -g concurrently
cd server && npm install concurrently
```

Then update `package.json` scripts to run both servers simultaneously.

---

## 📡 API Endpoints

### Base URL
```
http://localhost:5000/api
```

### Health Check
```http
GET /health
```

---

### Authentication Endpoints

#### Register Admin
```http
POST /auth/register
Content-Type: application/json

Body:
{
  "email": "admin@example.com",
  "password": "password123"
}

Response (201):
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "admin": {
    "id": "507f1f77bcf86cd799439011",
    "email": "admin@example.com"
  }
}
```

#### Login Admin
```http
POST /auth/login
Content-Type: application/json

Body:
{
  "email": "admin@example.com",
  "password": "password123"
}

Response (200):
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "admin": {
    "id": "507f1f77bcf86cd799439011",
    "email": "admin@example.com"
  }
}
```

#### Get Current Admin
```http
GET /auth/me
Authorization: Bearer {token}

Response (200):
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "email": "admin@example.com",
    "createdAt": "2024-01-15T10:30:00.000Z"
  }
}
```

---

### Student Endpoints

All student endpoints require authentication header:
```
Authorization: Bearer {token}
```

#### Create Student
```http
POST /students
Content-Type: application/json
Authorization: Bearer {token}

Body:
{
  "name": "John Doe",
  "class": "10-A",
  "email": "john@example.com"
}

Response (201):
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439012",
    "name": "John Doe",
    "class": "10-A",
    "email": "john@example.com",
    "createdBy": "507f1f77bcf86cd799439011",
    "createdAt": "2024-01-15T10:35:00.000Z"
  }
}
```

#### Get All Students
```http
GET /students
Authorization: Bearer {token}

Response (200):
{
  "success": true,
  "count": 5,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439012",
      "name": "John Doe",
      "class": "10-A",
      "email": "john@example.com",
      ...
    }
  ]
}
```

#### Get Single Student
```http
GET /students/:id
Authorization: Bearer {token}

Response (200):
{
  "success": true,
  "data": { ... }
}
```

#### Update Student
```http
PUT /students/:id
Content-Type: application/json
Authorization: Bearer {token}

Body:
{
  "name": "Jane Doe",
  "class": "10-B",
  "email": "jane@example.com"
}

Response (200):
{
  "success": true,
  "data": { ... }
}
```

#### Delete Student
```http
DELETE /students/:id
Authorization: Bearer {token}

Response (200):
{
  "success": true,
  "message": "Student deleted successfully"
}
```

---

### Task Endpoints

All task endpoints require authentication header:
```
Authorization: Bearer {token}
```

#### Create Task
```http
POST /tasks
Content-Type: application/json
Authorization: Bearer {token}

Body:
{
  "title": "Math Assignment 1",
  "description": "Solve chapters 5-7 exercises",
  "assignedStudent": "507f1f77bcf86cd799439012"
}

Response (201):
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439013",
    "title": "Math Assignment 1",
    "description": "Solve chapters 5-7 exercises",
    "assignedStudent": {
      "_id": "507f1f77bcf86cd799439012",
      "name": "John Doe"
    },
    "status": "Pending",
    "createdAt": "2024-01-15T10:40:00.000Z"
  }
}
```

#### Get All Tasks
```http
GET /tasks
Authorization: Bearer {token}

Response (200):
{
  "success": true,
  "count": 3,
  "data": [ ... ]
}
```

#### Get Single Task
```http
GET /tasks/:id
Authorization: Bearer {token}

Response (200):
{
  "success": true,
  "data": { ... }
}
```

#### Update Task Status
```http
PUT /tasks/:id
Content-Type: application/json
Authorization: Bearer {token}

Body:
{
  "status": "Completed"
}

Response (200):
{
  "success": true,
  "data": { ... }
}
```

#### Delete Task
```http
DELETE /tasks/:id
Authorization: Bearer {token}

Response (200):
{
  "success": true,
  "message": "Task deleted successfully"
}
```

---

## 📊 Database Models

### Admin Schema
```javascript
{
  email: String (unique, required),
  password: String (hashed, required),
  createdAt: Date,
  updatedAt: Date
}
```

### Student Schema
```javascript
{
  name: String (required),
  class: String (required),
  email: String (optional),
  createdBy: ObjectId (reference to Admin),
  createdAt: Date,
  updatedAt: Date
}
```

### Task Schema
```javascript
{
  title: String (required),
  description: String (optional),
  assignedStudent: ObjectId (reference to Student, required),
  status: String (enum: ['Pending', 'Completed'], default: 'Pending'),
  createdBy: ObjectId (reference to Admin),
  createdAt: Date,
  updatedAt: Date
}
```

---

## 📖 Usage Guide

### First Time Setup

1. **Register as Admin**
   - Open http://localhost:3000
   - Click "Register" link
   - Enter email and password (min 6 characters)
   - Click "Register" button

2. **Login to Dashboard**
   - Use your registered credentials
   - Click "Login"

### Managing Students

1. **Add a Student**
   - Go to "Students" tab
   - Fill in the form with student details
   - Click "Add Student"

2. **Edit a Student**
   - Locate the student in the list
   - Click "Edit" button
   - Modify the fields
   - Click "Save"

3. **Delete a Student**
   - Locate the student in the list
   - Click "Delete" button
   - Confirm the action

### Managing Tasks

1. **Assign a Task**
   - Go to "Tasks" tab
   - Fill in task title and description
   - Select student from dropdown
   - Click "Assign Task"

2. **Mark Task as Completed**
   - Find task in the list
   - Click "Mark Complete" button
   - Status changes to "Completed"

3. **Filter Tasks**
   - Use filter buttons: All, Pending, Completed
   - View taskstatistics at the top

4. **Delete a Task**
   - Find task in the list
   - Click "Delete" button
   - Confirm action

---

## 🌍 Deployment

### Deploy Backend (Render or Railway)

#### Option 1: Deploy on Render

1. **Push code to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

2. **Create Render account** at [render.com](https://render.com/)

3. **Create New Web Service**
   - Connect GitHub repository
   - Select `server` directory as root
   - Set Environment variables:
     - `MONGODB_URI`: Your MongoDB connection string
     - `JWT_SECRET`: Your JWT secret key
     - `JWT_EXPIRE`: `7d`
     - `NODE_ENV`: `production`
     - `PORT`: `5000`

4. **Deploy**
   - Click "Create Web Service"
   - Wait for deployment to complete
   - Copy the deployed URL

#### Option 2: Deploy on Railway

1. **Create Railway account** at [railway.app](https://railway.app/)

2. **Connect GitHub repository**

3. **Create PostgreSQL or MongoDB plugin**

4. **Set Environment variables**

5. **Deploy**

### Deploy Frontend (Vercel or Netlify)

#### Option 1: Deploy on Vercel

1. **Create Vercel account** at [vercel.com](https://vercel.com/)

2. **Import GitHub repository**

3. **Set Environment variables**
   - `REACT_APP_API_URL`: Your deployed backend URL

4. **Deploy**

#### Option 2: Deploy on Netlify

1. **Build the frontend**
   ```bash
   cd client
   npm run build
   ```

2. **Create Netlify account** at [netlify.com](https://netlify.com/)

3. **Deploy build folder**
   - Drag and drop `build` folder onto Netlify
   - Or connect GitHub for automatic deployments

4. **Set environment variables in Netlify settings**

---

## 🐛 Troubleshooting

### Backend Issues

**Problem: "Cannot connect to MongoDB"**
- Solution: Ensure MongoDB is running (`mongod` on Windows, or `brew services start mongodb-community` on macOS)
- Or use MongoDB Atlas cloud database

**Problem: "Port 5000 already in use"**
- Solution: Kill the process using port 5000
  ```bash
  # Windows
  netstat -ano | findstr :5000
  taskkill /PID <PID> /F
  
  # macOS/Linux
  lsof -i :5000
  kill -9 <PID>
  ```

**Problem: JWT token errors**
- Solution: Clear localStorage on frontend and login again

### Frontend Issues

**Problem: "Cannot reach API endpoint"**
- Solution: Verify backend is running and `REACT_APP_API_URL` in `.env` is correct

**Problem: "CORS error"**
- Solution: Ensure backend `CORS` middleware is enabled in `server.js`

**Problem: "Blank page or white screen"**
- Solution: 
  - Check browser console for errors (F12)
  - Clear browser cache and localStorage
  - Restart development server

### Database Issues

**Problem: "Mongoose connection refused"**
- Solution: 
  - Check MongoDB URI in `.env`
  - Verify MongoDB is running
  - Check MongoDB credentials for Atlas

**Problem: "Cannot find collection"**
- Solution: Collections are created automatically by Mongoose on first insert

---

## 📝 Sample Login Credentials

After registering, use your credentials. Here's a sample:

```
Email: admin@school.com
Password: password123
```

---

## 🔒 Security Notes

- Never commit `.env` files with real credentials
- Change `JWT_SECRET` in production to a strong, random value
- Use HTTPS in production
- Enable rate limiting for APIs in production
- Validate all inputs on both frontend and backend
- Keep dependencies updated

---

## 📄 License

This project is open source and available for educational purposes.

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

---

## 📧 Support

For issues or questions:
- Check the Troubleshooting section
- Review the API documentation
- Check logs for error messages

---

## 🎓 Educational Purpose

This project is designed for learning MERN stack development and best practices. Feel free to modify and extend it according to your needs!

---

**Happy Coding! 🚀**
