# 🧪 Test Supabase Connection

## How to Test After Setup

Once you give me the connection string and I update the `.env` file, here's how we'll test:

### Step 1: Check Environment Variables

```bash
# Open backend/.env and verify:
USE_SUPABASE=true
DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@db.xxx.supabase.co:5432/postgres
```

### Step 2: Restart Backend Server

```bash
# Stop current backend (if running)
# Then start again:
cd "C:\Users\Shreshth\Documents\tracking game hand\CareerNavigator\backend"
npm run dev
```

You should see:
```
🚀 Using Supabase PostgreSQL database
✅ Connected to Supabase PostgreSQL database
Server running on port 5000
```

### Step 3: Test Registration

1. Go to: http://localhost:3002/register
2. Register a new user:
   - Name: Test User
   - Email: test@example.com
   - Password: test123
3. Should redirect to dashboard

### Step 4: Verify in Supabase

1. Go to Supabase dashboard
2. Click "Table Editor"
3. Select "users" table
4. You should see your test user!

### Step 5: Test Login

1. Logout from dashboard
2. Go to: http://localhost:3002/login
3. Login with:
   - Email: test@example.com
   - Password: test123
4. Should see "Welcome back, Test User!"

---

## What I'll Check

When you give me the connection string, I'll:

1. ✅ Update `.env` with your connection string
2. ✅ Set `USE_SUPABASE=true`
3. ✅ Restart backend server
4. ✅ Check connection logs
5. ✅ Test a registration
6. ✅ Verify data in Supabase
7. ✅ Confirm everything works

---

## Troubleshooting

### Error: "Connection refused"
- Check connection string is correct
- Verify password has no special characters
- Make sure Supabase project is active

### Error: "relation does not exist"
- Tables not created
- Run SQL again in Supabase SQL Editor

### Error: "Cannot find module 'pg'"
- Already installed! Just restart server

---

## Switch Back to SQLite

If you want to test locally again:

1. Open `backend/.env`
2. Change: `USE_SUPABASE=false`
3. Restart backend
4. Will use local SQLite database

---

## Current Status

```
✅ PostgreSQL package installed
✅ Supabase connection code ready
✅ Environment variables configured
✅ Test plan ready
⏳ Waiting for connection string
```

---

**Ready to test! Just give me the connection string!** 🚀
