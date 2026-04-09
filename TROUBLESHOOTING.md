# 🐛 Troubleshooting Guide - Quick Reference

## 🔴 Critical Issues

### Issue: Backend won't start
```
Error: Cannot find module 'express'
```
**Solution:**
```bash
cd server
npm install
npm run dev
```

### Issue: Frontend won't start
```
Error: Cannot find module 'react'
```
**Solution:**
```bash
cd client
npm install
npm start
```

### Issue: Can't connect to MongoDB
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solutions:**
```bash
# Windows: Start MongoDB
mongod

# macOS: Start MongoDB service
brew services start mongodb-community

# Or use MongoDB Atlas (cloud)
# Update MONGODB_URI in server/.env
```

---

## 🟡 API Issues

### Issue: "CORS error" / "Blocked by CORS"
```
Access to XMLHttpRequest has been blocked by CORS policy
```
**Causes & Fixes:**
- ✅ Backend is not running → Start it
- ✅ Wrong API URL → Check `REACT_APP_API_URL` in client/.env
- ✅ CORS not enabled → Restart server

```bash
# Restart backend
cd server && npm run dev
```

### Issue: "401 Unauthorized" / "Invalid token"
```
{success: false, message: "Not authorized to access this route"}
```
**Solution:**
- Clear localStorage and login again
```javascript
# In browser console
localStorage.clear()
# Then login again
```

### Issue: "404 Not Found"
```
{success: false, message: "Route not found"}
```
**Check:**
- Backend is running on port 5000
- API URL is correct in frontend
- Endpoint path is correct

---

## 🟡 Frontend Issues

### Issue: Blank white screen
**Solutions:**
```bash
# 1. Check browser console for errors
# Press F12 → Console tab

# 2. Clear cache and restart
cd client
npm start

# 3. Hard refresh browser
Ctrl + Shift + Delete (Windows)
Cmd + Shift + Delete (Mac)
```

### Issue: "TypeError: Cannot read property 'length' of undefined"
**Solution:**
- Usually a data loading issue
- Check if backend is running
- Check API responses in Network tab (F12)

### Issue: Form not submitting
**Check:**
- ✅ Validate required fields are filled
- ✅ No validation errors showing
- ✅ Browser console for JavaScript errors (F12)

### Issue: Student/Task list not loading
**Solution:**
```bash
# Check backend is running
# Port 5000 should be open

# Clear localStorage
localStorage.clear()

# Login again
```

---

## 🟡 Backend Issues

### Issue: "Port 5000 already in use"
```
Error: listen EADDRINUSE: address already in use :::5000
```
**Solution:**

**Windows:**
```bash
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

**macOS/Linux:**
```bash
lsof -i :5000
kill -9 <PID>
```

Or use a different port in `.env`:
```env
PORT=5001
```

### Issue: "ValidationError: name is required"
```
error.response.data.message: "Please provide name and class"
```
**Solution:**
- Send required fields in request body
- Check form validation on frontend

### Issue: Database operation fails silently
**Debug:**
```bash
# 1. Check MongoDB connection
# Look for "MongoDB connected" in console

# 2. Check .env file has correct MONGODB_URI
# cat server/.env

# 3. Check MongoDB is running
# mongod should show in another terminal
```

---

## 🟡 Authentication Issues

### Issue: Login fails with "Invalid credentials"
**Check:**
- ✅ Email is registered
- ✅ Password is correct
- ✅ No typos in email

### Issue: Can't register - "Admin already exists"
**Solution:**
- Use a different email address
- Or login if you already have account

### Issue: Token invalid after restart
**This is normal!** Tokens are in localStorage
```bash
# Backend files can be updated while token is valid
# Just continue using the app
# Token expires after 7 days (see JWT_EXPIRE in .env)
```

---

## 🟡 Database Issues

### Issue: "Cannot read documents from collection"
**Check:**
- ✅ MongoDB is running
- ✅ MONGODB_URI is correct
- ✅ Database name is correct

### Issue: "Duplicate key error"
```
E11000 duplicate key error collection: schoolmanagement.admins
```
**Solution:**
- Email already exists
- Use different email to register

### Issue: Data not persisting
**Check:**
- ✅ MongoDB is running
- ✅ Collections exist in database
- ✅ No errors in backend console

---

## 🟠 Performance Issues

### Issue: Application is very slow
**Solutions:**
```bash
# 1. Restart servers
cd server && npm run dev
cd client && npm start

# 2. Check MongoDB performance
# Use MongoDB Compass to check

# 3. Clear browser cache
Ctrl + Shift + Delete
```

### Issue: Memory leak / memory increasing
**Solution:**
```bash
# Restart backend
# Restart frontend
```

---

## 🔧 Environment Issues

### Issue: ".env file not found"
**Solution:**
```bash
# Copy example file
cp .env.example .env

# Edit .env with correct values

# For Mac/Linux, use:
cp server/.env.example server/.env
```

### Issue: "Environment variable not working"
**Solution:**
```bash
# 1. Make sure .env file exists
ls -la server/.env

# 2. Restart server after changing .env
# npm run dev

# 3. Check variable is used correctly
# process.env.VARIABLE_NAME
```

---

## 📋 Pre-Check Checklist

Before troubleshooting, verify:

- [ ] Node.js installed (`node --version` → v14+)
- [ ] npm installed (`npm --version` → v6+)
- [ ] MongoDB running (`mongod` or service)
- [ ] NO errors in terminal during startup
- [ ] Browser console is clear (F12)
- [ ] Correct port numbers
  - Backend: 5000
  - Frontend: 3000
  - MongoDB: 27017

---

## 🧪 Testing Endpoints with Curl

### Test Backend Health
```bash
curl http://localhost:5000/api/health
```

Expected response:
```json
{"success": true, "message": "Server is running"}
```

### Test Register
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"password123"}'
```

### Test Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"password123"}'
```

Get the token from response, then:

### Test Protected Route
```bash
curl http://localhost:5000/api/students \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

## 🔍 Debug Tools

### 1. Browser Developer Tools (F12)
- **Console**: JavaScript errors
- **Network**: HTTP requests/responses
- **Storage**: localStorage inspection

### 2. VS Code
- **Debug Console**: Backend logs
- **Terminal**: Watch npm scripts output

### 3. MongoDB Compass
- Visual database inspector
- Download: https://www.mongodb.com/products/compass
- Connect to `mongodb://localhost:27017`

### 4. Postman
- API testing tool
- Download: https://www.postman.com/downloads/
- Test API endpoints directly

### 5. Thunder Client (VS Code Extension)
- Built-in REST client
- No download needed
- Search "Thunder Client" in Extension marketplace

---

## 🚨 Emergency Fixes

### Full Reset
```bash
# Kill all servers
# Ctrl + C in each terminal

# Clear everything
cd server
rm -rf node_modules package-lock.json
npm install
npm run dev

# New terminal
cd client
rm -rf node_modules package-lock.json
npm install
npm start
```

### Database Reset
```bash
# Stop backend and MongoDB

# Delete database collections:
# In MongoDB Compass:
# 1. Right-click collection
# 2. Select "Drop Collection"
# 3. Repeat for all collections

# Or via MongoDB CLI:
# mongo
# > use schoolmanagement
# > db.adminsdropDatabase()
# Then restart and register new admin
```

---

## 📞 When All Else Fails

1. **Read the error message carefully** - usually tells you the issue
2. **Check the console** (F12 on frontend, terminal on backend)
3. **Restart everything** - servers, MongoDB, browser
4. **Check prerequisites** - Node, npm, MongoDB installed
5. **Review SETUP.md** - step-by-step setup guide
6. **Check .env files** - configuration is correct
7. **Google the error** - usually someone has solved it

---

## ✅ Verification Commands

Run these to verify setup:

```bash
# Check Node.js
node --version

# Check npm
npm --version

# Check dependencies installed
cd server && npm list
cd client && npm list

# Check MongoDB running
mongod --version

# Test backend
curl http://localhost:5000/api/health

# Test API connection
curl http://localhost:5000/api
```

All should respond without errors!

---

## 💾 Quick Fixes Summary

| Problem | Quick Fix |
|---------|-----------|
| Backend won't start | `npm install` in server folder |
| Frontend won't start | `npm install` in client folder |
| MongoDB error | Run `mongod` in new terminal |
| Port in use | Kill process or change PORT in .env |
| CORS error | Restart backend |
| Blank page | F12 → Console for errors |
| Login fails | Clear localStorage, try again |
| Slow app | Restart servers |
| Data not saving | Check MongoDB is running |

---

**Still stuck? Check these files:**
- 📖 **README.md** - Full documentation
- 📋 **SETUP.md** - Step-by-step setup
- 📦 **DEPENDENCIES.md** - Package info

---

**Remember: Most issues have simple fixes! Check logs first.** 🔍
