# 📂 CAREEERNAVIGATOR — HAR FILE KA MATLAB
### (Hinglish mein — Frontend + Backend dono)

---

## PEHLE SAMJHO — PROJECT STRUCTURE KYA HAI

```
CareerNavigator/
│
├── frontend/          ← Jo browser mein dikhta hai (React)
│   └── src/
│       ├── main.tsx         ← App ka starting point
│       ├── App.tsx          ← Routing — kaunsa URL pe kaunsa page
│       ├── index.css        ← Global styling
│       ├── pages/           ← Saare pages (Landing, Dashboard, etc.)
│       ├── components/      ← Reusable parts (Navbar, Footer)
│       ├── store/           ← Login state store karta hai
│       └── services/        ← Backend se baat karta hai (API calls)
│
└── backend/           ← Server (Node.js)
    └── src/
        ├── server.ts        ← Server start hota hai yahan se
        ├── routes/          ← API endpoints (kaunsa URL pe kya hoga)
        ├── middleware/      ← Request ke beech mein check karta hai
        └── utils/           ← Helper functions (DB connection)
```

---

# FRONTEND FILES

---

## 1. `frontend/src/main.tsx`
**Kya karta hai:** Ye poori React app ka ENTRY POINT hai — sabse pehle yahi file chalti hai.

```tsx
ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
```

**Simple explanation:**
- `document.getElementById('root')` — HTML mein ek `<div id="root">` hota hai, React apni poori website usi div ke andar inject karta hai
- `<React.StrictMode>` — development mein extra warnings dikhata hai taaki bugs jaldi pakde
- `<App />` — poori application yahan se shuru hoti hai

**Website pe asar:** Bina is file ke React app browser mein load hi nahi hogi. Ye foundation hai.

---

## 2. `frontend/src/App.tsx`
**Kya karta hai:** Ye file decide karti hai ki **kaunse URL pe kaunsa page dikhega** — isko Routing kehte hain.

```tsx
<Routes>
  <Route path="/" element={<LandingPage />} />
  <Route path="/login" element={<Login />} />
  <Route path="/register" element={<Register />} />
  <Route path="/dashboard" element={
    <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>
  } />
  <Route path="/career-dna" element={
    <ProtectedRoute>
      <CareerDNA />
    </ProtectedRoute>
  } />
</Routes>
```

**Simple explanation:**
- `path="/"` → Home page dikhao
- `path="/dashboard"` → Dashboard dikhao, lekin sirf tab jab user logged in ho (`ProtectedRoute`)
- `ProtectedRoute` ek wrapper hai — agar token nahi hai toh `/login` pe bhej do
- `AnimatePresence` — pages ke beech smooth animation hoti hai

**Website pe asar:** Agar ye file nahi hoti toh koi bhi URL kaam nahi karta. Ye poori navigation ka brain hai.

---

## 3. `frontend/src/index.css`
**Kya karta hai:** Global CSS styles — poori website ka base design yahan define hota hai.

**Website pe asar:** Fonts, colors, button styles, card styles — sab yahan se aata hai. Tailwind CSS ke custom classes bhi yahan define hoti hain.

---

## 4. `frontend/src/store/authStore.ts`
**Kya karta hai:** User ka **login state** store karta hai — Zustand library use karta hai.

```typescript
export const useAuthStore = create<AuthState>((set) => ({
  ...loadAuthFromStorage(),   // Page reload pe bhi login bana rahe
  
  login: (user, token) => {
    set({ user, token, isAuthenticated: true })
    localStorage.setItem('token', token)      // Browser mein save karo
    localStorage.setItem('user', JSON.stringify(user))
  },
  
  logout: () => {
    set({ user: null, token: null, isAuthenticated: false })
    localStorage.removeItem('token')          // Browser se delete karo
    localStorage.removeItem('user')
  },
}))
```

**Simple explanation:**
- Jab user login karta hai → `login()` function call hota hai → token aur user data `localStorage` mein save hota hai
- Jab user logout karta hai → `logout()` function → sab kuch delete
- `loadAuthFromStorage()` — page refresh karo toh bhi login bana rahe, kyunki localStorage se data wapas load hota hai
- Koi bhi component `useAuthStore()` call karke user ka naam, email, login status le sakta hai

**Website pe asar:**
- Navbar mein user ka naam dikhta hai — `authStore` se aata hai
- Dashboard pe "Welcome back, Shreshth!" — `authStore` se aata hai
- Logout button kaam karta hai — `authStore` ka `logout()` call hota hai
- Page refresh karo toh bhi logged in raho — `localStorage` ki wajah se

---

## 5. `frontend/src/services/api.ts`
**Kya karta hai:** Frontend aur Backend ke beech **communication** handle karta hai — Axios library use karta hai.

```typescript
const api = axios.create({
  baseURL: 'http://localhost:5000/api',  // Backend ka address
})

// Har request mein automatically token lagao
api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token
  if (token) {
    config.headers.Authorization = `Bearer ${token}`  // Token attach karo
  }
  return config
})

// Agar 401 error aaye (token expired) toh logout karo
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      useAuthStore.getState().logout()
      window.location.href = '/login'   // Login page pe bhejo
    }
  }
)
```

**Exported functions:**
```typescript
authAPI.register(data)        // Register API call
authAPI.login(data)           // Login API call
careerAPI.getCareerPaths()    // Career paths fetch karo
skillGapAPI.analyzeGap(role)  // Skill gap analyze karo
jobAPI.getJobs()              // Jobs list fetch karo
applicationAPI.getApplications() // Applications fetch karo
```

**Simple explanation:**
- `interceptors` — middleware ki tarah kaam karta hai. Har API call se pehle token automatically attach ho jaata hai — manually nahi karna padta
- Agar server 401 (Unauthorized) return kare → automatically logout aur login page

**Website pe asar:** Bina is file ke frontend backend se baat hi nahi kar sakta. Ye translator hai dono ke beech.

---

## 6. `frontend/src/components/Navbar.tsx`
**Kya karta hai:** Top navigation bar — website ke upar jo menu dikhta hai.

```tsx
const navLinks = isAuthenticated
  ? [
      { name: 'Dashboard', path: '/dashboard' },
      { name: 'Career DNA', path: '/career-dna' },
      { name: 'Skill Gap', path: '/skill-gap' },
      { name: 'Jobs', path: '/jobs' },
    ]
  : [
      { name: 'Features', path: '/features' },
      { name: 'How It Works', path: '/how-it-works' },
      { name: 'About', path: '/about' },
    ]
```

**Simple explanation:**
- Agar user **logged in hai** → Dashboard, Career DNA, Jobs wale links dikhao
- Agar user **logged out hai** → Features, About, Login/Register dikhao
- `useAuthStore()` se check karta hai ki logged in hai ya nahi
- Mobile mein hamburger menu (3 lines) dikhta hai — click karo toh slide-in menu aata hai
- `motion.nav` — Framer Motion se navbar upar se slide down karta hai page load pe

**Website pe asar:** Ye wo top bar hai jo har page pe dikhti hai. Navigation ka main control yahan hai.

---

## 7. `frontend/src/pages/LandingPage.tsx`
**Kya karta hai:** Home page — `/` URL pe jo dikhta hai.

**Sections:**
- Hero section — purple gradient background, animated heading, "Start Free Trial" button
- Stats cards — 10K+ students, 500+ companies, 95% success rate
- Features section — 6 feature cards (AI Assessment, Skill Gap, Job Matching, etc.)
- How It Works — 4 steps timeline
- Testimonials — auto-rotating (har 5 seconds mein change hota hai)
- CTA section — "Get Started for Free" button

```tsx
// Testimonials auto-rotate
useEffect(() => {
  const interval = setInterval(() => {
    setActiveTestimonial((prev) => (prev + 1) % testimonials.length)
  }, 5000)  // Har 5 second mein change
  return () => clearInterval(interval)
}, [])
```

**Website pe asar:** Ye pehla page hai jo user dekhta hai. Agar user logged in hai toh "Go to Dashboard" dikhta hai, nahi toh "Start Free Trial".

---

## 8. `frontend/src/pages/Login.tsx`
**Kya karta hai:** Login form — email aur password enter karo.

**Flow:**
1. User email + password enter karta hai
2. `authAPI.login()` call hota hai → backend ko request jaati hai
3. Backend token return karta hai
4. `authStore.login(user, token)` call hota hai → localStorage mein save
5. `/dashboard` pe redirect

**Website pe asar:** Bina is page ke user login nahi kar sakta. Authentication ka frontend part yahan hai.

---

## 9. `frontend/src/pages/Register.tsx`
**Kya karta hai:** Registration form — naam, email, password.

**Flow:**
1. User details fill karta hai
2. `authAPI.register()` call → backend pe new user create hota hai
3. Token milta hai → auto-login → dashboard pe redirect

**Website pe asar:** Naye users yahan se account banate hain.

---

## 10. `frontend/src/pages/Dashboard.tsx`
**Kya karta hai:** Login ke baad ka main page — user ka overview.

**Kya dikhata hai:**
- Welcome message with user name (`useAuthStore` se)
- 4 stat cards: Profile Completion %, Jobs Applied, Interviews Scheduled, Skills Added
- Quick Actions: 4 buttons — Profile, Jobs, Assessment, Resume Builder
- Recent Activity feed

```tsx
const user = useAuthStore((state) => state.user)
// user.name se "Welcome back, Shreshth!" dikhta hai
```

**Website pe asar:** Ye user ka personal homepage hai. Sab kuch yahan se navigate hota hai.

---

## 11. `frontend/src/pages/CareerDNA.tsx`
**Kya karta hai:** Career assessment tool — 3 questions, phir career match results.

**3 States:**
- `intro` → Start Assessment button dikhao
- `assessment` → Questions ek ek karke dikhao with progress bar
- `results` → Career paths with match % dikhao

```tsx
const [step, setStep] = useState<'intro' | 'assessment' | 'results'>('intro')

// Results mein ye dikhta hai:
{ title: 'Backend Developer', match: 85, salary: { min: 600000, max: 1200000 } }
```

**Website pe asar:** User 3 questions answer karta hai → system career paths suggest karta hai with salary range aur required skills. "View Skill Gap Analysis" button skill gap page pe le jaata hai.

---

## 12. `frontend/src/pages/SkillGap.tsx`
**Kya karta hai:** Skill gap analysis — kaunsi skills missing hain.

**Kya dikhata hai:**
- Role selection (Full Stack, Backend, Frontend, Data Analyst)
- Har skill ke liye: priority badge (critical/important), current level → target level, estimated hours, progress bar
- Learning resources (free links)
- Learning roadmap — week by week plan

```tsx
// Progress calculation
const totalHours = skillGaps.reduce((sum, gap) => sum + gap.estimatedHours, 0)
// reduce() — array ke saare numbers add karta hai
// 40 + 30 + 20 + 25 = 115 total hours
```

**Website pe asar:** Student ko exactly pata chalta hai ki kya seekhna hai, kitna time lagega, aur kahan se seekhna hai.

---

## 13. `frontend/src/pages/Jobs.tsx`
**Kya karta hai:** Job listings page — available jobs browse karo.

**Features:**
- Job cards with company, location, salary range
- Match score (85%, 78%) — kitna suitable hai user ke liye
- Filter by location, job type, experience level
- "Apply Now" button

**Website pe asar:** Students relevant jobs dekh sakte hain aur apply kar sakte hain.

---

## 14. `frontend/src/pages/Applications.tsx`
**Kya karta hai:** Applied jobs ka tracker.

**Status tracking:**
- Applied → Interview → Offer → Rejected
- Notes add kar sakte hain har application pe
- Date tracking — kab apply kiya

**Website pe asar:** User apni saari applications ek jagah track kar sakta hai.

---

## 15. `frontend/src/pages/ResumeBuilder.tsx`
**Kya karta hai:** Professional resume banao directly platform pe.

**Sections:**
- Personal info, Education, Experience, Skills, Projects
- Live preview — right side mein real-time dikhta hai
- Download as PDF

**Website pe asar:** Student ko alag resume tool nahi chahiye — yahan se hi professional resume ban jaata hai.

---

## 16. `frontend/src/pages/Profile.tsx`
**Kya karta hai:** User profile edit karo — skills, education, experience add karo.

**Website pe asar:** Profile complete karne se better job matches milte hain. Dashboard pe profile completion % yahan se aata hai.

---

# BACKEND FILES

---

## 17. `backend/src/server.ts`
**Kya karta hai:** Backend server ka MAIN FILE — server start hota hai yahan se.

```typescript
const app = express()
const PORT = 5000

// CORS — frontend ko allow karo backend se baat karne ke liye
app.use(cors({
  origin: ['http://localhost:5173'],  // React app ka address
  credentials: true,
}))

app.use(express.json())  // JSON data parse karo

// Routes register karo
app.use('/api/auth', authRoutes)         // /api/auth/login, /api/auth/register
app.use('/api/career', careerRoutes)     // /api/career/paths
app.use('/api/skill-gap', skillGapRoutes)
app.use('/api/jobs', jobRoutes)
app.use('/api/applications', applicationRoutes)

app.listen(5000, () => console.log('Server running on port 5000'))
```

**Simple explanation:**
- `cors` — Cross-Origin Resource Sharing. Browser security rule hai ki ek domain dusre domain se data nahi le sakta. CORS se hum explicitly allow karte hain ki `localhost:5173` (React) `localhost:5000` (backend) se baat kar sake
- `express.json()` — incoming JSON data ko JavaScript object mein convert karta hai
- Har `app.use('/api/...')` ek route group register karta hai

**Website pe asar:** Bina server.ts ke backend exist hi nahi karta. Ye poore backend ka starting point hai.

---

## 18. `backend/src/routes/auth.ts`
**Kya karta hai:** Login aur Register ke API endpoints.

### Register endpoint (`POST /api/auth/register`):
```typescript
router.post('/register', async (req, res) => {
  const { name, email, password } = req.body

  // 1. Check karo — email already registered toh nahi?
  const existingUser = await query('SELECT * FROM users WHERE email = $1', [email])
  if (existingUser.rows.length > 0) {
    return res.status(400).json({ message: 'User already exists' })
  }

  // 2. Password hash karo (plain text store mat karo — security!)
  const hashedPassword = await bcrypt.hash(password, 10)
  // "mypassword123" → "$2a$10$xyz..." (unreadable)

  // 3. Database mein save karo
  await query('INSERT INTO users (name, email, password) VALUES ($1, $2, $3)',
    [name, email, hashedPassword])

  // 4. JWT token generate karo
  const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET!, { expiresIn: '7d' })

  // 5. User data + token return karo
  res.status(201).json({ user, token })
})
```

### Login endpoint (`POST /api/auth/login`):
```typescript
router.post('/login', async (req, res) => {
  const { email, password } = req.body

  // 1. Database mein user dhundo
  const result = await query('SELECT * FROM users WHERE email = $1', [email])

  // 2. Password verify karo (hashed password se compare)
  const isValidPassword = await bcrypt.compare(password, user.password)
  // "mypassword123" ko hash karke stored hash se compare karta hai

  // 3. Token generate karo
  const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '7d' })

  res.json({ user, token })
})
```

**Simple explanation:**
- `bcrypt.hash(password, 10)` — password ko 10 rounds mein hash karta hai. "10" = saltRounds, jitna zyada utna secure lekin slow
- `jwt.sign()` — ek encrypted token banata hai jisme user ka ID hota hai. 7 din baad expire hota hai
- `bcrypt.compare()` — plain password ko hash se compare karta hai bina unhash kiye

**Website pe asar:** Register aur Login buttons yahan se kaam karte hain. Security ka core yahan hai.

---

## 19. `backend/src/middleware/auth.ts`
**Kya karta hai:** Har protected API call pe **token verify** karta hai.

```typescript
export const authMiddleware = (req, res, next) => {
  // Request header se token nikalo
  const token = req.headers.authorization?.split(' ')[1]
  // "Bearer eyJhbGci..." → "eyJhbGci..."

  if (!token) {
    return res.status(401).json({ message: 'No token provided' })
  }

  // Token verify karo
  const decoded = jwt.verify(token, process.env.JWT_SECRET!)
  req.userId = decoded.userId  // User ID request mein attach karo

  next()  // Aage jaane do
}
```

**Simple explanation:**
- Ye ek **gatekeeper** hai. Har protected route pe pehle ye check karta hai
- `Authorization: Bearer <token>` header mein token aata hai
- `split(' ')[1]` — "Bearer " hata ke sirf token nikalta hai
- `jwt.verify()` — token valid hai ya nahi check karta hai
- `next()` — sab theek hai, aage jaane do

**Website pe asar:** Bina login ke koi bhi `/api/jobs`, `/api/career` etc. access nahi kar sakta. Security layer hai ye.

---

## 20. `backend/src/utils/db.ts`
**Kya karta hai:** Database connection manage karta hai — SQLite ya Supabase choose karta hai.

```typescript
const USE_SUPABASE = process.env.USE_SUPABASE === 'true'

export const query = USE_SUPABASE ? supabaseQuery : sqliteQuery
```

**Simple explanation:**
- `.env` file mein `USE_SUPABASE=true` set karo → Supabase (cloud database) use hoga
- `USE_SUPABASE=false` → SQLite (local file database) use hoga
- Ye smart switch hai — ek line change karo, database change ho jaata hai

**Website pe asar:** Saare database queries yahan se jaati hain. Development mein SQLite, production mein Supabase.

---

## 21. `backend/src/routes/career.ts`
**Kya karta hai:** Career paths API — Career DNA page ke liye data deta hai.

```typescript
router.get('/paths', authMiddleware, (req, res) => {
  const careerPaths = [
    {
      title: 'Backend Developer',
      matchPercentage: 85,
      salaryRange: { min: 600000, max: 1200000 },
      growthPotential: 'High',
      requiredSkills: ['Node.js', 'Python', 'Databases', 'APIs'],
    },
    // ...more paths
  ]
  res.json(careerPaths)
})
```

**Website pe asar:** Career DNA page pe jo career matches dikhte hain (Backend Developer 85%, Full Stack 78%) — ye data yahan se aata hai.

---

## 22. `backend/src/routes/jobs.ts`
**Kya karta hai:** Job listings API.

```typescript
router.get('/', authMiddleware, (req, res) => {
  const jobs = [
    {
      id: '1',
      title: 'Backend Developer',
      company: 'TechCorp',
      location: 'Bangalore',
      salary: { min: 600000, max: 1000000 },
      matchScore: 85,
      skills: ['Node.js', 'MongoDB', 'Express'],
    },
  ]
  res.json(jobs)
})

router.post('/:id/apply', authMiddleware, (req, res) => {
  res.json({ message: 'Application submitted successfully' })
})
```

**Website pe asar:** Jobs page pe jo listings dikhti hain — yahan se aati hain. "Apply Now" button click karo → `POST /api/jobs/:id/apply` call hota hai.

---

## 23. `backend/src/routes/applications.ts`
**Kya karta hai:** Applied jobs ka data deta hai.

```typescript
router.get('/', authMiddleware, (req, res) => {
  const applications = [
    {
      id: '1',
      job: { title: 'Backend Developer', company: 'TechCorp' },
      status: 'interview',  // applied → interview → offer → rejected
      appliedDate: '2024-01-15',
      notes: 'Interview scheduled for next week',
    },
  ]
  res.json(applications)
})
```

**Website pe asar:** Applications page pe jo list dikhti hai — yahan se aati hai.

---

## 24. `backend/src/routes/profile.ts`
**Kya karta hai:** User profile data — skills, education, experience.

**Endpoints:**
- `GET /api/profile` → Profile data fetch karo
- `PUT /api/profile` → Profile update karo
- `POST /api/profile/skills` → Skill add karo
- `DELETE /api/profile/skills/:id` → Skill remove karo

**Website pe asar:** Profile page pe jo data dikhta hai aur edit hota hai — yahan se handle hota hai.

---

# FLOW SAMJHO — EK REQUEST KA SAFAR

Jab user **Login** karta hai, exactly kya hota hai:

```
1. User email+password type karta hai → Login button click
       ↓
2. frontend/services/api.ts → authAPI.login() call
       ↓
3. HTTP POST request jaati hai → http://localhost:5000/api/auth/login
       ↓
4. backend/routes/auth.ts → /login endpoint receive karta hai
       ↓
5. Database mein user dhundha jaata hai
       ↓
6. bcrypt.compare() se password verify hota hai
       ↓
7. jwt.sign() se token generate hota hai
       ↓
8. { user, token } response wapas aata hai frontend pe
       ↓
9. frontend/store/authStore.ts → login(user, token) call
       ↓
10. localStorage mein token save hota hai
       ↓
11. /dashboard pe redirect
```

---

# QUICK REFERENCE TABLE

| File | Location | Kya karta hai | Website pe asar |
|------|----------|---------------|-----------------|
| `main.tsx` | frontend | App start karta hai | Bina iske kuch nahi chalega |
| `App.tsx` | frontend | URL routing | Kaunsa page kab dikhega |
| `authStore.ts` | frontend | Login state | User logged in hai ya nahi |
| `api.ts` | frontend | Backend se baat | Saari API calls |
| `Navbar.tsx` | frontend | Top menu | Navigation |
| `LandingPage.tsx` | frontend | Home page | Pehla page |
| `Dashboard.tsx` | frontend | User overview | Login ke baad ka page |
| `CareerDNA.tsx` | frontend | Career assessment | Career match results |
| `SkillGap.tsx` | frontend | Skill analysis | Missing skills + roadmap |
| `Jobs.tsx` | frontend | Job listings | Browse jobs |
| `server.ts` | backend | Server start | Poora backend |
| `auth.ts` (route) | backend | Login/Register API | Authentication |
| `auth.ts` (middleware) | backend | Token verify | Security gatekeeper |
| `db.ts` | backend | Database connection | Data store/fetch |
| `career.ts` | backend | Career paths API | Career DNA data |
| `jobs.ts` | backend | Jobs API | Job listings data |

---

*Ye file padh ke tu har file ka matlab confidently explain kar sakta hai! 💪*
