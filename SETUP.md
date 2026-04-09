# 🚀 Quick Start Guide

Get the School Management System up and running in 5 minutes!

---

## ✅ Prerequisites Checklist

- [ ] **Node.js** v14+ installed (`node --version`)
- [ ] **npm** installed (`npm --version`)
- [ ] **MongoDB** running locally OR MongoDB Atlas account
- [ ] **Code Editor** (VS Code recommended)

---

## 📥 Step 1: Setup Backend

### 1.1 Navigate to server directory
```bash
cd server
```

### 1.2 Install dependencies
```bash
npm install
```

### 1.3 Create and configure `.env` file
```bash
# Copy example file
cp .env.example .env
```

Edit `.env` file:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/schoolmanagement
JWT_SECRET=your_super_secret_jwt_key_12345
JWT_EXPIRE=7d
NODE_ENV=development
```

**For MongoDB Atlas users:**
Replace `MONGODB_URI` with:
```
mongodb+srv://username:password@cluster.mongodb.net/schoolmanagement?retryWrites=true&w=majority
```

### 1.4 Start backend server
```bash
npm run dev
```

✅ You should see: `Server running on port 5000`

---

## 💻 Step 2: Setup Frontend

### 2.1 Open new terminal and navigate to client directory
```bash
cd client
```

### 2.2 Install dependencies
```bash
npm install
```

### 2.3 Create `.env` file (optional - defaults work)
```bash
cp .env.example .env
```

The `.env` file already contains:
```env
REACT_APP_API_URL=http://localhost:5000/api
```

### 2.4 Start frontend server
```bash
npm start
```

✅ Browser will automatically open at `http://localhost:3000`

---

## 🎯 Step 3: Start Using the App

### 3.1 Register as Admin
1. Click "Register" link on login page
2. Enter your email and password (min 6 characters)
3. Click "Register"

### 3.2 Login
1. Use your registered credentials
2. Click "Login"
3. You're now on the Dashboard

### 3.3 Add Your First Student
1. Go to "Students" tab
2. Fill in the form:
   - Student Name: `John Doe`
   - Class: `10-A`
   - Email: `john@example.com` (optional)
3. Click "Add Student"

### 3.4 Assign a Task
1. Go to "Tasks" tab
2. Fill in the form:
   - Task Title: `Math Assignment 1`
   - Description: `Solve pages 10-15` (optional)
   - Select Student: `John Doe (10-A)`
3. Click "Assign Task"

### 3.5 Mark Task as Completed
1. Find the task in the list
2. Click "Mark Complete" button

---

## 🛑 Stopping the Servers

### Stop Backend
In the backend terminal, press `Ctrl + C`

### Stop Frontend
In the frontend terminal, press `Ctrl + C`

---

## 🔧 MongoDB Setup (If Using Local)

### Windows
1. Download MongoDB from [mongodb.com](https://www.mongodb.com/try/download/community)
2. Follow the installer
3. MongoDB will start as a service automatically
4. Or start manually: Open Command Prompt and run `mongod`

### macOS
```bash
# Using Homebrew
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

### Linux (Ubuntu)
```bash
sudo apt-get install -y mongodb
sudo systemctl start mongodb
```

---

## 📊 MongoDB Atlas Setup (Cloud)

1. Create account at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster (free tier available)
3. Create a database user
4. Get connection string
5. Add your IP address to IP whitelist
6. Copy connection string to backend `.env`:
   ```
   mongodb+srv://username:password@cluster.mongodb.net/schoolmanagement?retryWrites=true&w=majority
   ```

---

## 🧪 Test the API (Optional)

### Using Postman

1. Download [Postman](https://www.postman.com/downloads/)
2. Create a new request:

**Register:**
```
POST http://localhost:5000/api/auth/register
Body (JSON):
{
  "email": "admin@test.com",
  "password": "password123"
}
```

**Login:**
```
POST http://localhost:5000/api/auth/login
Body (JSON):
{
  "email": "admin@test.com",
  "password": "password123"
}
```

Copy the `token` from response and use it in other requests:
```
Authorization: Bearer <your-token>
```

---

## 🐛 Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| "Cannot connect to MongoDB" | Ensure MongoDB is running: `mongod` |
| "Port 5000 already in use" | Kill process: `netstat -ano \| findstr :5000` then `taskkill /PID <PID> /F` |
| "Cannot find module" | Run `npm install` in the directory |
| "CORS error" | Check backend is running on port 5000 |
| "Blank page on frontend" | Check browser console (F12) for errors |
| "Cannot login" | Ensure backend is running and database is connected |

---

## 📱 Project URLs

Once everything is running:

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000/api
- **Health Check**: http://localhost:5000/api/health

---

## 🚀 Next Steps

After setup, check out:

1. **README.md** - Full project documentation
2. **API Endpoints** - Complete API reference
3. **Database Models** - Schema documentation
4. **Deployment** - Deploy to production

---

## 💡 Tips

- Use **VS Code** for best development experience
- Install **ES7 React/Redux/GraphQL** extension for shortcuts
- Install **MongoDB Compass** to visualize your database
- Use **Thunder Client** or **REST Client** extension in VS Code for API testing

---

## ✨ You're All Set!

Happy coding! 🎉

For detailed documentation, see [README.md](./README.md)
