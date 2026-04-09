# 📦 Dependency Reference Guide

This file contains all the package dependencies used in the School Management System.

---

## 🔙 Backend Dependencies

### Located in: `server/package.json`

#### Production Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| `express` | ^4.18.2 | Web framework for Node.js |
| `mongoose` | ^7.0.0 | MongoDB object modeling |
| `bcryptjs` | ^2.4.3 | Password hashing |
| `jsonwebtoken` | ^9.0.0 | JWT token generation & verification |
| `dotenv` | ^16.0.3 | Environment variable management |
| `cors` | ^2.8.5 | Cross-Origin Resource Sharing |
| `express-validator` | ^7.0.0 | Request validation middleware |

#### Development Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| `nodemon` | ^2.0.20 | Auto-restart server during development |

---

## 🎨 Frontend Dependencies

### Located in: `client/package.json`

#### Production Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| `react` | ^18.2.0 | UI library |
| `react-dom` | ^18.2.0 | React DOM rendering |
| `react-router-dom` | ^6.8.0 | Client-side routing |
| `axios` | ^1.3.0 | HTTP client for API calls |
| `react-scripts` | 5.0.1 | Create React App build scripts |
| `web-vitals` | ^2.1.4 | Performance metrics |

---

## 📋 What Each Package Does

### Backend Packages

**express**
- Minimalist web framework
- Handles routing and middleware
- Makes Node.js development easier

**mongoose**
- MongoDB object modeling toolkit
- Schema validation
- Data relationships and queries

**bcryptjs**
- Hashes passwords securely
- Salt rounds: 10 (default)
- Industry-standard security

**jsonwebtoken (JWT)**
- Creates authentication tokens
- Validates tokens on requests
- Expires after specified time

**dotenv**
- Loads environment variables from .env
- Keeps sensitive data out of code
- Different configs for dev/prod

**cors**
- Enables Cross-Origin Resource Sharing
- Allows frontend to call backend API
- Security headers management

**express-validator**
- Input validation middleware
- Sanitizes request data
- Provides validation error messages

**nodemon**
- Watches file changes
- Auto-restarts server
- Speeds up development

### Frontend Packages

**react**
- JavaScript library for UI
- Component-based architecture
- Hooks for state management

**react-dom**
- Renders React components to DOM
- Virtual DOM optimization
- Performance improvements

**react-router-dom**
- Client-side routing
- Navigate between pages
- Handles protected routes

**axios**
- Promise-based HTTP client
- Easier than fetch API
- Automatic JSON serialization
- Request/response interceptors

**react-scripts**
- Webpack bundler
- Babel transpiler
- Development server
- Build optimization

---

## 🚀 Installation Commands

### Backend Installation
```bash
cd server
npm install
```

This will install all packages from `server/package.json`:
- Creates `node_modules/` folder
- Generates `package-lock.json`
- Ready to run with `npm run dev`

### Frontend Installation
```bash
cd client
npm install
```

This will install all packages from `client/package.json`:
- Creates `node_modules/` folder
- Generates `package-lock.json`
- Ready to start with `npm start`

---

## 🔧 Alternative Installation

If you prefer to install packages individually:

### Backend
```bash
cd server
npm install express mongoose bcryptjs jsonwebtoken dotenv cors express-validator
npm install --save-dev nodemon
```

### Frontend
```bash
cd client
npm install react react-dom react-router-dom axios
npm install react-scripts web-vitals
```

---

## 📉 Version Information

- **Node version required**: v14 or higher
- **npm version required**: v6 or higher

Check your versions:
```bash
node --version
npm --version
```

---

## 🔄 Updating Packages

### Check for updates
```bash
npm outdated
```

### Update all packages
```bash
npm update
```

### Update specific package
```bash
npm install package-name@latest
```

---

## 🗑️ Removing Packages

### Remove a package
```bash
npm uninstall package-name
```

### Remove and save to devDependencies
```bash
npm uninstall --save-dev package-name
```

---

## 📊 Package Size Information

### Typical Backend Installation
- `node_modules/` size: ~350 MB
- `package-lock.json`: ~500 KB

### Typical Frontend Installation
- `node_modules/` size: ~1-2 GB (React takes space)
- `package-lock.json`: ~8 MB

---

## 🔍 Package Compatibility

All packages are compatible with each other:
- No version conflicts
- Production-tested versions
- Regular updates available

---

## 💡 Tips for Package Management

1. **Always commit `package.json` and `package-lock.json`**
   - Don't commit `node_modules/`

2. **Use exact versions in production**
   - Change `^` to exact version number
   - Example: `^4.18.2` → `4.18.2`

3. **Regular security updates**
   ```bash
   npm audit
   npm audit fix
   ```

4. **Clean reinstall if issues**
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

---

## 🚨 Common Installation Issues

### Issue: "npm: command not found"
- Solution: Install Node.js from nodejs.org
- This includes npm automatically

### Issue: "ERR! 404 Not Found"
- Solution: Check package name spelling
- Try: `npm cache clean --force`

### Issue: "EACCES: permission denied"
- Solution (macOS/Linux): Use `sudo npm install`
- Better: Configure npm to use a different directory

### Issue: Very slow installation
- Solution: Use `npm ci` instead of `npm install`
- Or use `yarn` as alternative package manager

---

## 🔄 Reinstalling Dependencies

### Complete clean install
```bash
# Backend
cd server
rm -rf node_modules package-lock.json
npm install

# Frontend
cd client
rm -rf node_modules package-lock.json
npm install
```

---

## 📚 Official Documentation

- **Express.js**: https://expressjs.com/
- **Mongoose**: https://mongoosejs.com/
- **React**: https://react.dev/
- **React Router**: https://reactrouter.com/
- **Axios**: https://axios-http.com/
- **JWT**: https://jwt.io/
- **npm**: https://docs.npmjs.com/

---

## ✅ Verification

After installation, verify everything is correct:

### Backend
```bash
cd server
npm list
```
Should show all installed packages

### Frontend
```bash
cd client
npm list
```
Should show all installed packages

---

## 🎯 Next Steps

1. ✅ Install dependencies
2. ✅ Verify installation with `npm list`
3. ✅ Check `node_modules` folder exists
4. ✅ Read SETUP.md to continue
5. ✅ Start the servers!

---

**All packages are production-ready and well-maintained!** 🚀
