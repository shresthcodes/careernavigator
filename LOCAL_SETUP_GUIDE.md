# 🚀 Local Development Setup Guide
## CareerNavigator - Run on Localhost

---

## ✅ Prerequisites (Install These First)

### 1. Node.js (v18 or higher)
- Download: https://nodejs.org/
- Check version: `node --version`
- Should show: v18.x.x or higher

### 2. PostgreSQL Database
**Option A: Install Locally (Recommended for development)**
- Download: https://www.postgresql.org/download/
- Install with default settings
- Remember the password you set!

**Option B: Use Free Cloud Database (Easier)**
- Supabase: https://supabase.com (Free tier)
- Neon: https://neon.tech (Free tier)
- No installation needed!

### 3. Git (Optional but recommended)
- Download: https://git-scm.com/
- Check: `git --version`

---

## 📦 Step 1: Install Dependencies

### Backend Setup
```bash
# Navigate to backend folder
cd "tracking game hand/CareerNavigator/backend"

# Install all packages
npm install

# This will install:
# - express (web server)
# - typescript (type safety)
# - pg (PostgreSQL client)
# - bcryptjs (password hashing)
# - jsonwebtoken (authentication)
# - and more...
```

### Frontend Setup
```bash
# Navigate to frontend folder (open new terminal)
cd "tracking game hand/CareerNavigator/frontend"

# Install all packages
npm install

# This will install:
# - react (UI library)
# - vite (build tool)
# - tailwindcss (styling)
# - framer-motion (animations)
# - and more...
```

---

## 🗄️ Step 2: Setup Database

### Option A: Local PostgreSQL

**1. Start PostgreSQL service**
- Windows: Search "Services" → Find "PostgreSQL" → Start
- Mac: `brew services start postgresql`
- Linux: `sudo systemctl start postgresql`

**2. Create database**
```bash
# Open PostgreSQL command line
psql -U postgres

# Create database
CREATE DATABASE careernavigator;

# Exit
\q
```

**3. Run schema**
```bash
# Navigate to CareerNavigator folder
cd "tracking game hand/CareerNavigator"

# Run database schema
psql -U postgres -d careernavigator -f database-schema.sql
```

### Option B: Cloud Database (Supabase/Neon)

**1. Sign up for free**
- Go to https://supabase.com or https://neon.tech
- Create account (free)

**2. Create new project**
- Click "New Project"
- Choose region (closest to you)
- Set password
- Wait 2 minutes for setup

**3. Get connection string**
- Go to Settings → Database
- Copy "Connection String" (URI format)
- Example: `postgresql://user:pass@host.supabase.co:5432/postgres`

**4. Update .env file**
```bash
# Edit backend/.env
DATABASE_URL=your-connection-string-here
```

**5. Run schema**
- Go to SQL Editor in Supabase/Neon
- Copy content from `database-schema.sql`
- Paste and run

---

## ⚙️ Step 3: Configure Environment Variables

### Backend (.env)
File location: `backend/.env` (already created)

```env
# Database - Update this with your database URL
DATABASE_URL=postgresql://postgres:password@localhost:5432/careernavigator

# JWT Secret - Change this to something random
JWT_SECRET=your-super-secret-jwt-key-change-this

# Server Port
PORT=5000

# Environment
NODE_ENV=development

# CORS - Frontend URL
CORS_ORIGIN=http://localhost:5173
```

**Important:** Change `JWT_SECRET` to a random string!

### Frontend (.env)
File location: `frontend/.env` (already created)

```env
# Backend API URL
VITE_API_URL=http://localhost:5000/api
```

---

## 🚀 Step 4: Run the Application

### Terminal 1: Start Backend
```bash
# Navigate to backend
cd "tracking game hand/CareerNavigator/backend"

# Start development server
npm run dev

# You should see:
# ✓ Server running on http://localhost:5000
# ✓ Database connected successfully
```

### Terminal 2: Start Frontend
```bash
# Navigate to frontend (open NEW terminal)
cd "tracking game hand/CareerNavigator/frontend"

# Start development server
npm run dev

# You should see:
# ➜  Local:   http://localhost:5173/
# ➜  Network: use --host to expose
```

---

## 🌐 Step 5: Open in Browser

1. Open browser (Chrome/Firefox/Edge)
2. Go to: **http://localhost:5173**
3. You should see CareerNavigator landing page!

---

## ✅ Verify Everything Works

### Test Backend API
Open browser and go to:
```
http://localhost:5000/api/health
```
Should show: `{"status":"ok","message":"Server is running"}`

### Test Frontend
1. Go to http://localhost:5173
2. Click "Get Started" or "Sign Up"
3. Try registering a new account
4. Check if pages load properly

---

## 🐛 Troubleshooting

### Problem 1: "npm: command not found"
**Solution:** Install Node.js from https://nodejs.org/

### Problem 2: "Port 5000 already in use"
**Solution:** 
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:5000 | xargs kill -9
```

Or change PORT in backend/.env to 5001

### Problem 3: "Database connection failed"
**Solution:**
- Check if PostgreSQL is running
- Verify DATABASE_URL in backend/.env
- Check username/password
- Try using cloud database (Supabase/Neon)

### Problem 4: "Cannot find module"
**Solution:**
```bash
# Delete node_modules and reinstall
rm -rf node_modules
npm install
```

### Problem 5: Frontend shows blank page
**Solution:**
- Check browser console (F12)
- Verify backend is running
- Check VITE_API_URL in frontend/.env
- Clear browser cache (Ctrl+Shift+Delete)

### Problem 6: CORS errors
**Solution:**
- Check CORS_ORIGIN in backend/.env matches frontend URL
- Restart backend server

---

## 📝 Quick Commands Reference

### Backend Commands
```bash
cd "tracking game hand/CareerNavigator/backend"
npm install          # Install dependencies
npm run dev          # Start development server
npm run build        # Build for production
npm start            # Run production build
```

### Frontend Commands
```bash
cd "tracking game hand/CareerNavigator/frontend"
npm install          # Install dependencies
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
```

### Database Commands
```bash
# Create database
psql -U postgres -c "CREATE DATABASE careernavigator;"

# Run schema
psql -U postgres -d careernavigator -f database-schema.sql

# Connect to database
psql -U postgres -d careernavigator

# List tables
\dt

# Exit
\q
```

---

## 🎯 Development Workflow

1. **Start both servers** (backend + frontend)
2. **Make changes** to code
3. **Auto-reload** happens automatically
4. **Test in browser** at http://localhost:5173
5. **Check backend logs** in terminal
6. **Debug** using browser DevTools (F12)

---

## 📚 Project Structure

```
CareerNavigator/
├── backend/
│   ├── src/
│   │   ├── routes/          # API endpoints
│   │   ├── middleware/      # Auth, validation
│   │   └── server.ts        # Main server file
│   ├── .env                 # Environment variables
│   └── package.json         # Dependencies
│
├── frontend/
│   ├── src/
│   │   ├── components/      # Reusable components
│   │   ├── pages/           # Page components
│   │   ├── services/        # API calls
│   │   └── App.tsx          # Main app
│   ├── .env                 # Environment variables
│   └── package.json         # Dependencies
│
└── database-schema.sql      # Database structure
```

---

## 🔥 Hot Tips

1. **Keep both terminals open** - One for backend, one for frontend
2. **Check logs** - Errors will show in terminal
3. **Use browser DevTools** - F12 to see network requests
4. **Database GUI** - Use pgAdmin or DBeaver to view database
5. **API Testing** - Use Postman or Thunder Client
6. **Code Editor** - VS Code recommended with extensions

---

## 🎉 Success Checklist

- [ ] Node.js installed (v18+)
- [ ] PostgreSQL running (local or cloud)
- [ ] Backend dependencies installed (`npm install`)
- [ ] Frontend dependencies installed (`npm install`)
- [ ] Database created and schema loaded
- [ ] .env files configured
- [ ] Backend running on http://localhost:5000
- [ ] Frontend running on http://localhost:5173
- [ ] Can access website in browser
- [ ] Can register/login

---

## 📞 Need Help?

If stuck:
1. Check error messages in terminal
2. Look at browser console (F12)
3. Verify all steps above
4. Check database connection
5. Restart both servers

---

**Happy Coding! 🚀**

Your CareerNavigator is now running locally!
