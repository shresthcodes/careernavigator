# 🚀 START HERE - Quick Setup

## 3-Step Quick Start

### Step 1: Install Dependencies (5 minutes)
```bash
# Double-click this file (Windows)
QUICK_START.bat

# OR manually:
cd backend
npm install

cd ../frontend
npm install
```

### Step 2: Setup Database (5 minutes)
**Option A: Use Free Cloud Database (Easiest)**
1. Go to https://supabase.com
2. Sign up (free)
3. Create new project
4. Copy connection string
5. Paste in `backend/.env` → `DATABASE_URL`
6. Run schema in SQL Editor

**Option B: Local PostgreSQL**
1. Install PostgreSQL
2. Create database: `careernavigator`
3. Run: `psql -U postgres -d careernavigator -f database-schema.sql`

### Step 3: Run Application (1 minute)
**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

**Open Browser:**
```
http://localhost:5173
```

---

## ✅ Files Created for You

- ✅ `backend/.env` - Backend configuration
- ✅ `frontend/.env` - Frontend configuration
- ✅ `LOCAL_SETUP_GUIDE.md` - Detailed setup instructions
- ✅ `QUICK_START.bat` - Automated installation script

---

## 🆘 Need Help?

Read: `LOCAL_SETUP_GUIDE.md` for detailed instructions

---

**That's it! You're ready to go! 🎉**
