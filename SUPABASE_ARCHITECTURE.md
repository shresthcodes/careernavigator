# 🏗️ Supabase Architecture - How It Works

## 📊 Current Architecture (SQLite)

```
┌─────────────────────────────────────────────────────────────┐
│                     Your Computer                            │
│                                                              │
│  ┌──────────────┐      ┌──────────────┐      ┌──────────┐  │
│  │   Frontend   │─────▶│   Backend    │─────▶│  SQLite  │  │
│  │ (Port 3002)  │      │ (Port 5000)  │      │   File   │  │
│  │   React      │◀─────│   Express    │◀─────│ database │  │
│  └──────────────┘      └──────────────┘      └──────────┘  │
│                                                              │
│  Location: C:\Users\Shreshth\Documents\...                  │
│  Access: Only from this computer                            │
└─────────────────────────────────────────────────────────────┘
```

---

## 🌐 New Architecture (Supabase)

```
┌─────────────────────────────────────────────────────────────┐
│                     Your Computer                            │
│                                                              │
│  ┌──────────────┐      ┌──────────────┐                     │
│  │   Frontend   │─────▶│   Backend    │                     │
│  │ (Port 3002)  │      │ (Port 5000)  │                     │
│  │   React      │◀─────│   Express    │                     │
│  └──────────────┘      └──────────────┘                     │
│                               │                              │
│                               │ Internet                     │
└───────────────────────────────┼──────────────────────────────┘
                                │
                                ▼
                    ┌───────────────────────┐
                    │   Supabase Cloud      │
                    │   (Singapore)         │
                    │                       │
                    │  ┌─────────────────┐  │
                    │  │   PostgreSQL    │  │
                    │  │    Database     │  │
                    │  │                 │  │
                    │  │  • users        │  │
                    │  │  • profiles     │  │
                    │  │  • jobs         │  │
                    │  │  • applications │  │
                    │  │  • assessments  │  │
                    │  └─────────────────┘  │
                    │                       │
                    │  • Auto Backup        │
                    │  • 24/7 Available     │
                    │  • Free 500MB         │
                    └───────────────────────┘

Access: From anywhere with internet!
```

---

## 🔄 How Data Flows

### Registration Flow:

```
1. User fills form
   ↓
2. Frontend sends POST /api/auth/register
   ↓
3. Backend receives request
   ↓
4. Backend checks USE_SUPABASE in .env
   ↓
5a. If false → Save to SQLite file
5b. If true → Save to Supabase cloud
   ↓
6. Backend sends response
   ↓
7. Frontend shows success
```

### Login Flow:

```
1. User enters credentials
   ↓
2. Frontend sends POST /api/auth/login
   ↓
3. Backend receives request
   ↓
4. Backend checks USE_SUPABASE in .env
   ↓
5a. If false → Query SQLite file
5b. If true → Query Supabase cloud
   ↓
6. Backend verifies password
   ↓
7. Backend generates JWT token
   ↓
8. Frontend stores token
   ↓
9. User logged in!
```

---

## 🔧 Configuration System

### Environment Variables (.env):

```
┌─────────────────────────────────────────────────────────┐
│  USE_SUPABASE=false                                     │
│       ↓                                                 │
│  Uses SQLite                                            │
│  Location: ./database.sqlite                           │
│  Access: Local only                                     │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│  USE_SUPABASE=true                                      │
│  DATABASE_URL=postgresql://...                          │
│       ↓                                                 │
│  Uses Supabase                                          │
│  Location: Cloud (Singapore)                            │
│  Access: Anywhere with internet                         │
└─────────────────────────────────────────────────────────┘
```

---

## 📁 File Structure

```
CareerNavigator/
├── backend/
│   ├── src/
│   │   ├── utils/
│   │   │   ├── db.ts              ← Switcher (checks USE_SUPABASE)
│   │   │   └── db-supabase.ts     ← PostgreSQL connection
│   │   ├── routes/
│   │   │   ├── auth.ts            ← Uses query() function
│   │   │   ├── profile.ts         ← Uses query() function
│   │   │   ├── jobs.ts            ← Uses query() function
│   │   │   └── applications.ts    ← Uses query() function
│   │   └── server.ts
│   ├── .env                       ← Configuration
│   ├── database.sqlite            ← Local database (if USE_SUPABASE=false)
│   └── package.json               ← Has 'pg' package
└── frontend/
    └── src/
        ├── pages/
        ├── components/
        └── store/
```

---

## 🔀 Switching Logic

### In db.ts:

```typescript
// Check environment variable
const USE_SUPABASE = process.env.USE_SUPABASE === 'true'

if (USE_SUPABASE) {
  // Export Supabase connection
  const supabase = require('./db-supabase')
  module.exports = supabase
} else {
  // Use SQLite connection
  // ... SQLite code ...
}
```

### Result:

```
All routes use: import { query } from '../utils/db'

↓

If USE_SUPABASE=false → query() from db.ts (SQLite)
If USE_SUPABASE=true → query() from db-supabase.ts (PostgreSQL)

↓

No code changes needed in routes!
```

---

## 🌍 Deployment Scenarios

### Scenario 1: Local Development
```
USE_SUPABASE=false
DATABASE_PATH=./database.sqlite

✅ Fast (no internet needed)
✅ Easy to reset
✅ Good for testing
❌ Data only on your computer
```

### Scenario 2: Cloud Development
```
USE_SUPABASE=true
DATABASE_URL=postgresql://...

✅ Data in cloud
✅ Access from anywhere
✅ Automatic backups
✅ Professional setup
❌ Needs internet
```

### Scenario 3: Production
```
USE_SUPABASE=true
DATABASE_URL=postgresql://...
NODE_ENV=production

✅ Production-ready
✅ SSL enabled
✅ Connection pooling
✅ Scalable
```

---

## 🔐 Security Layers

```
┌─────────────────────────────────────────────────────────┐
│  Layer 1: Frontend                                      │
│  • Form validation                                      │
│  • Input sanitization                                   │
└─────────────────────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────────────────────┐
│  Layer 2: Backend                                       │
│  • JWT authentication                                   │
│  • Password hashing (bcrypt)                            │
│  • Request validation                                   │
└─────────────────────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────────────────────┐
│  Layer 3: Database                                      │
│  • Connection string in .env (not in code)              │
│  • SSL encryption (production)                          │
│  • Supabase security rules                              │
└─────────────────────────────────────────────────────────┘
```

---

## 📊 Performance Comparison

### SQLite (Local):
```
Query Speed: ⚡⚡⚡⚡⚡ (Very Fast)
Network: None needed
Scalability: ⭐ (Single user)
Backup: Manual
Access: Local only
```

### Supabase (Cloud):
```
Query Speed: ⚡⚡⚡⚡ (Fast)
Network: Internet required
Scalability: ⭐⭐⭐⭐⭐ (Unlimited users)
Backup: Automatic daily
Access: Anywhere
```

---

## 🎯 Use Cases

### Use SQLite When:
- ✅ Developing locally
- ✅ Testing features
- ✅ No internet available
- ✅ Quick prototyping
- ✅ Demo on same computer

### Use Supabase When:
- ✅ Demo from different computers
- ✅ Showing to ma'am
- ✅ Building portfolio
- ✅ Production deployment
- ✅ Multiple users
- ✅ Need backups

---

## 🔄 Migration Path

### From SQLite to Supabase:

```
Step 1: Export data from SQLite
  ↓
Step 2: Create Supabase project
  ↓
Step 3: Create tables in Supabase
  ↓
Step 4: Import data (if needed)
  ↓
Step 5: Update .env (USE_SUPABASE=true)
  ↓
Step 6: Restart backend
  ↓
Done! Now using cloud database
```

### From Supabase to SQLite:

```
Step 1: Update .env (USE_SUPABASE=false)
  ↓
Step 2: Restart backend
  ↓
Done! Now using local database
```

---

## 💡 Key Benefits

### For You:
- ✅ Learn cloud database
- ✅ Professional experience
- ✅ Resume point
- ✅ Portfolio project

### For Demo:
- ✅ Show from any computer
- ✅ Impress ma'am
- ✅ Real-time data viewer
- ✅ Professional setup

### For Future:
- ✅ Scalable architecture
- ✅ Production-ready
- ✅ Easy to deploy
- ✅ Industry standard

---

## 🎓 Learning Points

### Technologies Used:
- ✅ PostgreSQL (Industry standard database)
- ✅ Connection pooling (Performance optimization)
- ✅ Environment variables (Configuration management)
- ✅ Cloud infrastructure (Modern deployment)
- ✅ RESTful API (Backend architecture)

### Skills Gained:
- ✅ Database design
- ✅ Cloud services
- ✅ Backend development
- ✅ Security best practices
- ✅ Production deployment

---

## 📞 Ready to Switch?

**Current:** SQLite (Local)
**After Setup:** Supabase (Cloud)

**Just need:** Your Supabase connection string!

**Time:** 8 minutes to create account + 2 minutes to switch

**Let's do it!** 🚀
