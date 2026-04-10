# 🎤 Quick 5-Minute Demo Script

## Before Starting
✅ Backend running: `npm run dev` in backend folder
✅ Frontend running: `npm run dev` in frontend folder  
✅ Open: http://localhost:3002

---

## 1️⃣ Landing Page (30 seconds)
**Say:** "Ma'am, this is CareerNavigator - AI-powered career platform for students"
**Show:** Landing page, scroll through features

---

## 2️⃣ Registration (1 minute)
**Say:** "Let me register a new student"
**Do:**
- Click "Get Started"
- Fill: Name: `Shreshth Pandey`, Email: `shreshth@test.com`, Password: `Test@1234`
- Click "Create Account"
**Point out:** "Automatically logged in and redirected"

---

## 3️⃣ Dashboard (1.5 minutes)
**Say:** "This is personalized dashboard. Notice the welcome message shows actual name"
**Show:**
- "Welcome back, Shreshth Pandey! 👋"
- Profile stats
- Quick actions
**Say:** "This proves data is stored in database and retrieved correctly"

---

## 4️⃣ Technical Proof (1 minute)
**Press F12 → Application → Local Storage**
**Say:** "Here's the authentication token and user data in browser storage"
**Show:** token and user in localStorage

**Open File Explorer:**
`C:\Users\Shreshth\Documents\tracking game hand\CareerNavigator\backend\database.sqlite`
**Say:** "This is the actual database file where all data is permanently stored"

---

## 5️⃣ Key Feature Demo (1.5 minutes)
**Go to Applications page**
**Say:** "Students can track job applications"
**Do:**
- Click "View Details" → Show modal
- Click "Add Notes" → Add note → Save
- Click "Prepare Interview" → Show guide
**Say:** "Complete interview preparation with tips and questions"

---

## 6️⃣ Closing (30 seconds)
**Say:** 
> "Ma'am, this project demonstrates:
> - Secure user authentication with JWT
> - Database integration with SQLite
> - Professional UI with React and Tailwind
> - Full-stack development skills
> All code follows industry best practices"

---

## 🎯 Key Points to Remember

1. **Always mention:** "Data is stored in database"
2. **Show proof:** localStorage + database file
3. **Highlight:** User name in dashboard
4. **Demonstrate:** At least one interactive feature
5. **Be confident:** You built this!

---

## 💬 If Ma'am Asks Questions

**"How is data stored?"**
→ "In SQLite database file, with JWT tokens for authentication"

**"Show me the database"**
→ Open `database.sqlite` file in File Explorer

**"Is password secure?"**
→ "Yes ma'am, passwords are hashed using bcrypt before storing"

**"Can you show code?"**
→ Open VS Code, show auth.ts or any file

**"What if server restarts?"**
→ "Data persists in database file, users stay logged in via localStorage"

---

## ⚡ Emergency Backup

If something breaks:
1. Show screenshots
2. Explain architecture
3. Show code in VS Code
4. Walk through database schema

---

**You got this! 💪**
