# ☁️ Supabase Setup Guide - Step by Step

## 🎯 What You'll Get

- ✅ Cloud PostgreSQL database (free 500MB)
- ✅ Automatic backups
- ✅ Live link to share
- ✅ Professional setup for resume
- ✅ Works from anywhere with internet

---

## 📝 Step 1: Create Supabase Account (2 minutes)

1. **Go to:** https://supabase.com
2. **Click:** "Start your project"
3. **Sign up with:** GitHub account (easiest)
4. **Verify email** if asked

---

## 🚀 Step 2: Create New Project (3 minutes)

1. **Click:** "New Project"
2. **Fill details:**
   ```
   Name: CareerNavigator
   Database Password: [Create a strong password - SAVE THIS!]
   Region: Southeast Asia (Singapore) - closest to India
   Pricing Plan: Free
   ```
3. **Click:** "Create new project"
4. **Wait 2-3 minutes** for database to be ready

---

## 🔑 Step 3: Get Database Credentials (1 minute)

1. **Go to:** Project Settings (gear icon bottom left)
2. **Click:** Database (in left sidebar)
3. **Scroll down to:** "Connection string"
4. **Select:** "URI" tab
5. **Copy the connection string** - looks like:
   ```
   postgresql://postgres:[YOUR-PASSWORD]@db.xxx.supabase.co:5432/postgres
   ```
6. **Replace** `[YOUR-PASSWORD]` with the password you created

---

## 📊 Step 4: Create Database Tables (2 minutes)

1. **Go to:** SQL Editor (in left sidebar)
2. **Click:** "New query"
3. **Copy-paste this SQL:**

```sql
-- Users table
CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL,
  profile_complete INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id SERIAL PRIMARY KEY,
  user_id INTEGER UNIQUE NOT NULL,
  phone TEXT,
  location TEXT,
  bio TEXT,
  skills TEXT,
  experience TEXT,
  education TEXT,
  resume_url TEXT,
  linkedin_url TEXT,
  github_url TEXT,
  portfolio_url TEXT,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Jobs table
CREATE TABLE IF NOT EXISTS jobs (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  company TEXT NOT NULL,
  location TEXT NOT NULL,
  type TEXT NOT NULL,
  description TEXT NOT NULL,
  requirements TEXT NOT NULL,
  salary_range TEXT,
  posted_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  status TEXT DEFAULT 'active'
);

-- Applications table
CREATE TABLE IF NOT EXISTS applications (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL,
  status TEXT DEFAULT 'pending',
  job_id INTEGER NOT NULL,
  cover_letter TEXT,
  applied_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (job_id) REFERENCES jobs(id) ON DELETE CASCADE
);

-- Career assessments table
CREATE TABLE IF NOT EXISTS career_assessments (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL,
  assessment_type TEXT NOT NULL,
  results TEXT NOT NULL,
  completed_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
```

4. **Click:** "Run" button (or press Ctrl+Enter)
5. **Verify:** Should see "Success. No rows returned"

---

## 💻 Step 5: Install PostgreSQL Package (1 minute)

Open terminal in backend folder:

```bash
cd "C:\Users\Shreshth\Documents\tracking game hand\CareerNavigator\backend"
npm install pg
```

---

## 🔧 Step 6: Update Backend Code

I'll update the files for you. Just tell me when you have the Supabase connection string!

---

## 📋 What I Need From You:

**After completing Steps 1-4, give me:**

1. ✅ Supabase connection string (from Step 3)
   - Format: `postgresql://postgres:PASSWORD@db.xxx.supabase.co:5432/postgres`

2. ✅ Confirm tables created (from Step 4)
   - Go to Table Editor in Supabase
   - Should see: users, profiles, jobs, applications, career_assessments

---

## 🎯 What Happens Next:

Once you give me the connection string, I'll:

1. ✅ Create new `db-supabase.ts` file
2. ✅ Update `.env` file with your credentials
3. ✅ Add environment variable to switch between SQLite/Supabase
4. ✅ Test the connection
5. ✅ You'll be ready to use cloud database!

---

## 🔐 Security Note:

**NEVER share your connection string publicly!**
- Don't commit to GitHub
- Don't share in screenshots
- Keep it in `.env` file only

---

## 🆘 Troubleshooting:

### Issue: Can't create account
**Solution:** Use GitHub login, it's fastest

### Issue: Project creation stuck
**Solution:** Wait 5 minutes, refresh page

### Issue: SQL query fails
**Solution:** Make sure you copied the entire SQL, run again

### Issue: Can't find connection string
**Solution:** Settings → Database → Connection string → URI tab

---

## 📞 Ready?

**Do these steps:**
1. Create Supabase account
2. Create project
3. Get connection string
4. Run SQL to create tables
5. Give me the connection string

**Then I'll handle the rest!** 🚀

---

## 💡 Benefits You'll Get:

✅ **Resume:** "Implemented cloud database with Supabase"
✅ **Demo:** Can show ma'am from any computer with internet
✅ **Portfolio:** Live link to share with recruiters
✅ **Learning:** Real production database experience
✅ **Backup:** Data automatically backed up daily

---

**Start now! Go to https://supabase.com and create account!** 🎉
