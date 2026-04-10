# CareerNavigator - Har File Ka Code Samjho
## (Bilkul Zero se - Jaise Pehli Baar Code Dekh Rahe Ho)

---

# PEHLE YE SAMJHO - FILE STRUCTURE KYA HAI?

```
CareerNavigator/
│
├── frontend/          ← Jo SCREEN PE DIKHTA HAI
│   └── src/
│       ├── App.tsx           ← MAIN FILE - Traffic Police
│       ├── pages/            ← Har PAGE ki file
│       │   ├── Login.tsx     ← Login page
│       │   ├── Register.tsx  ← Register page
│       │   ├── Dashboard.tsx ← Dashboard page
│       │   └── ...
│       ├── components/       ← Reusable PARTS
│       │   ├── Navbar.tsx    ← Top navigation bar
│       │   └── Footer.tsx    ← Bottom footer
│       ├── services/
│       │   └── api.ts        ← Backend se BAAT karne wali file
│       └── store/
│           └── authStore.ts  ← Login info YAAD rakhne wali file
│
├── backend/           ← JO ANDAR KAAM KARTA HAI
│   └── src/
│       ├── server.ts         ← MAIN FILE - Backend ka dil
│       ├── routes/           ← Kaun sa kaam kaun karega
│       │   ├── auth.ts       ← Login/Register ka kaam
│       │   ├── jobs.ts       ← Jobs ka kaam
│       │   └── career.ts     ← Career DNA ka kaam
│       └── utils/
│           └── db-sqlite.ts  ← Database se baat karne wali file
│
└── database-schema.sql  ← Database ki BLUEPRINT
```

---

# FILE 1: `backend/src/server.ts` - Backend Ka Dil

## Ye file kya karti hai?

Ye poore backend ki **main file** hai. Jaise ek building ka main gate hota hai - sab log yahan se andar jaate hain.

## Real Code:

```typescript
import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import authRoutes from './routes/auth'
```

### Line by Line Samjho:

**`import express from 'express'`**
- Express ek tool hai jo website banane mein help karta hai
- Jaise tum ghar banane ke liye cement import karte ho
- Bina express ke backend banana bahut mushkil hota

**`import cors from 'cors'`**
- CORS = Cross Origin Resource Sharing
- Simple matlab: Frontend (port 3002) aur Backend (port 5000) alag alag hain
- CORS permission deta hai ki "haan, ye dono baat kar sakte hain"
- Bina CORS ke browser block kar deta hai

**`import authRoutes from './routes/auth'`**
- auth.ts file se login/register ka kaam import kar raha hai
- Jaise manager apne team members ko kaam assign karta hai

---

```typescript
const app = express()
const PORT = process.env.PORT || 5000
```

**`const app = express()`**
- Ek naya Express application bana rahe hain
- Jaise naya restaurant khol rahe hain

**`process.env.PORT || 5000`**
- Pehle environment variable mein PORT dhundho
- Agar nahi mila toh 5000 use karo
- Production mein Vercel/Railway apna PORT deta hai

---

```typescript
app.use(cors({
  origin: 'http://localhost:3002',
  credentials: true,
}))
app.use(express.json())
```

**`app.use(cors(...))`**
- Sirf localhost:3002 (frontend) ko permission de raha hai
- Koi aur website directly backend access nahi kar sakti

**`app.use(express.json())`**
- Frontend se jo data aata hai (JSON format mein) use samajhne ki permission
- Jaise translator hire kiya - JSON language samjhega

---

```typescript
app.use('/api/auth', authRoutes)
app.use('/api/jobs', jobRoutes)
```

**Ye kya hai?**
- Traffic routing hai
- Jab koi `/api/auth` pe aaye → auth.ts file handle karegi
- Jab koi `/api/jobs` pe aaye → jobs.ts file handle karegi

**Real Life Example:**
```
Hospital mein:
- OPD ke liye → Room 1 jao
- Emergency ke liye → Room 5 jao
- Lab ke liye → Basement jao

Website mein:
- /api/auth ke liye → auth.ts jao
- /api/jobs ke liye → jobs.ts jao
```

---

```typescript
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})
```

**`app.listen(PORT)`**
- Server shuru karo PORT number pe
- Jaise dukan kholo - "ab customers aa sakte hain"
- Ye line chalte hi server ready ho jaata hai

---

# FILE 2: `backend/src/routes/auth.ts` - Login/Register Ka Kaam

## Ye file kya karti hai?

Jab user register ya login karta hai - ye file sab handle karti hai.

## REGISTER WALA CODE:

```typescript
router.post('/register', async (req, res) => {
  const { name, email, password } = req.body
```

**`router.post('/register')`**
- POST request aane pe ye function chalega
- POST = data bhejne wali request (form submit karna)

**`req.body`**
- req = request (jo user ne bheja)
- body = form ka data
- Matlab: user ne jo naam, email, password bhara - wo yahan milega

---

```typescript
  const existingUser = await query(
    'SELECT * FROM users WHERE email = $1', 
    [email]
  )
  if (existingUser.rows.length > 0) {
    return res.status(400).json({ message: 'User already exists' })
  }
```

**Kya ho raha hai?**
- Database mein check karo - kya ye email pehle se registered hai?
- `SELECT * FROM users WHERE email = $1` = "users table mein dhundho jahan email match kare"
- Agar mila → "User already exists" error bhejo
- Agar nahi mila → aage badho

**Real Life Example:**
```
Jaise school mein admission ke time:
"Kya is naam ka student pehle se hai?"
Agar haan → "Already enrolled"
Agar nahi → "Theek hai, aage badho"
```

---

```typescript
  const hashedPassword = await bcrypt.hash(password, 10)
```

**Ye kya hai?**
- Password ko directly store NAHI karte
- bcrypt se "hash" karte hain - ek aisa process jo password ko unreadable bana deta hai
- `10` = kitni baar process karo (zyada = zyada secure)

**Example:**
```
Original:  "rahul123"
Hashed:    "$2b$10$xK9mN2pLqR8vT3..."

Koi bhi hashed version se original nahi nikaal sakta
Ye ONE-WAY process hai
```

**Mam ko bolna:**
> "Ma'am, password ko bcrypt algorithm se hash karte hain. Ye one-way encryption hai - original password se hash ban sakta hai, but hash se original password wapas nahi ban sakta. Ye industry standard security practice hai."

---

```typescript
  await query(
    'INSERT INTO users (name, email, password) VALUES ($1, $2, $3)',
    [name, email, hashedPassword]
  )
```

**Kya ho raha hai?**
- Database mein naya user add karo
- `INSERT INTO users` = users table mein daalo
- `VALUES ($1, $2, $3)` = ye teen values daalo
- `[name, email, hashedPassword]` = ye hain wo teen values

---

```typescript
  const token = jwt.sign(
    { userId: user.id }, 
    process.env.JWT_SECRET!, 
    { expiresIn: '7d' }
  )
```

**JWT Token kya hai?**
- Login ke baad ek "pass" milta hai
- Jaise cinema ticket - ek baar liya, andar jaate raho
- `userId: user.id` = token mein user ka ID store hai
- `expiresIn: '7d'` = 7 din baad expire ho jayega

**Real Life:**
```
Login kiya → Token mila: "eyJhbGciOiJIUzI1NiJ9..."
Har request ke saath ye token bhejte hain
Server check karta hai - "haan ye valid token hai"
7 din baad token expire → dobara login karo
```

---

## LOGIN WALA CODE:

```typescript
router.post('/login', async (req, res) => {
  const { email, password } = req.body

  const result = await query(
    'SELECT * FROM users WHERE email = $1', 
    [email]
  )
  
  const isValidPassword = await bcrypt.compare(password, user.password)
  if (!isValidPassword) {
    return res.status(401).json({ message: 'Invalid credentials' })
  }
```

**Step by step:**
1. Email aur password lo form se
2. Database mein email dhundho
3. `bcrypt.compare` - jo password user ne diya, usse stored hash se compare karo
4. Agar match nahi → "Invalid credentials"
5. Agar match → token banao aur bhejo

---

# FILE 3: `backend/src/utils/db-sqlite.ts` - Database Se Baat

## Ye file kya karti hai?

Ye file database se baat karti hai - data save karna, data nikalna sab yahan hota hai.

## Important Code:

```typescript
db.run(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`)
```

**Line by Line:**

**`CREATE TABLE IF NOT EXISTS users`**
- "users" naam ki table banao
- "IF NOT EXISTS" = agar pehle se hai toh mat banao

**`id INTEGER PRIMARY KEY AUTOINCREMENT`**
- id = har user ka unique number
- AUTOINCREMENT = automatically 1, 2, 3, 4... badhta jaata hai
- Jaise roll number - automatically assign hota hai

**`name TEXT NOT NULL`**
- name column - text type
- NOT NULL = ye field khali nahi chhod sakte

**`email TEXT UNIQUE NOT NULL`**
- UNIQUE = do users ka same email nahi ho sakta
- Jaise Aadhar card - ek email ek hi insaan ka

**`DEFAULT CURRENT_TIMESTAMP`**
- Automatically current time save ho jaata hai
- Jaise receipt pe automatically time print hota hai

---

```typescript
export const query = async (text: string, params?: any[]) => {
  if (text.trim().toUpperCase().startsWith('SELECT')) {
    // Data nikalna
    const stmt = db!.prepare(sqliteQuery)
    const rows: any[] = []
    while (stmt.step()) {
      rows.push(stmt.getAsObject())
    }
    return { rows }
  } else {
    // Data daalna/update karna
    db!.run(sqliteQuery, params)
    saveDb()
  }
}
```

**Kya ho raha hai?**
- SELECT se shuru hota hai → data nikalna hai
- Baaki sab → data daalna/update karna hai
- `saveDb()` = database file mein save karo

---

# FILE 4: `database-schema.sql` - Database Ki Blueprint

## Ye file kya hai?

Ye file batati hai database kaisa dikhega - kaun kaun si tables hain, unke columns kya hain.

## Code Samjho:

```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**`UUID`** = Universally Unique Identifier
- Ek bahut lamba unique ID: "550e8400-e29b-41d4-a716-446655440000"
- Normal numbers se zyada secure

**`VARCHAR(255)`** = Variable Character - maximum 255 characters

---

```sql
CREATE TABLE profiles (
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  college VARCHAR(255),
  cgpa DECIMAL(3,2),
  ...
);
```

**`REFERENCES users(id)`** = Foreign Key
- profiles table ka user_id, users table ke id se connected hai
- Jaise ek form mein "Roll Number" hota hai jo student se link hota hai

**`ON DELETE CASCADE`**
- Agar user delete ho → uska profile bhi automatically delete ho
- Orphan data nahi bachega

---

```sql
CREATE INDEX idx_users_email ON users(email);
```

**Index kya hai?**
- Book mein index hota hai - seedha page number milta hai
- Database mein index = fast search
- Bina index: 1 lakh users mein email dhundho = slow
- Index ke saath: turant milega

---

# FILE 5: `frontend/src/App.tsx` - Frontend Ka Traffic Police

## Ye file kya karti hai?

Ye decide karti hai - kaunsa URL pe kaunsa page dikhega.

## Code:

```typescript
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
```

**`BrowserRouter`** = URL management system
**`Routes`** = Saare routes ka container
**`Route`** = Ek specific route

---

```typescript
<Routes>
  <Route path="/" element={<LandingPage />} />
  <Route path="/login" element={<Login />} />
  <Route path="/register" element={<Register />} />
  <Route path="/dashboard" element={
    <ProtectedRoute><Dashboard /></ProtectedRoute>
  } />
</Routes>
```

**Kya ho raha hai?**

```
URL: /          → LandingPage dikhao
URL: /login     → Login page dikhao
URL: /register  → Register page dikhao
URL: /dashboard → Dashboard dikhao (but sirf logged in users ko)
```

**`ProtectedRoute`** kya hai?
- Guard ki tarah kaam karta hai
- Agar login nahi kiya → /login pe bhej do
- Agar login kiya hai → dashboard dikhao

**Real Life:**
```
Office building mein:
- Lobby: Koi bhi aa sakta hai (LandingPage)
- Cafeteria: Koi bhi aa sakta hai (Features page)
- Server Room: Sirf employees (ProtectedRoute - Dashboard)
```

---

```typescript
const hideNavbarFooter = ['/login', '/register'].includes(location.pathname)
```

**Kya ho raha hai?**
- Login aur Register page pe Navbar aur Footer mat dikhao
- Kyunki wahan clean design chahiye
- Baaki sab pages pe dikhao

---

# FILE 6: `frontend/src/pages/Login.tsx` - Login Page

## Ye file kya karti hai?

Login page ka poora design aur logic yahan hai.

## Important Code:

```typescript
const [formData, setFormData] = useState({
  email: '',
  password: ''
})
```

**`useState`** kya hai?
- React mein data store karne ka tarika
- Jaise ek box hai jisme email aur password rakhte hain
- Jab user type karta hai → box update hota hai → screen update hoti hai

---

```typescript
const validateForm = () => {
  if (!formData.email.trim()) 
    newErrors.email = 'Email is required'
  else if (!/\S+@\S+\.\S+/.test(formData.email)) 
    newErrors.email = 'Email is invalid'
  
  if (!formData.password) 
    newErrors.password = 'Password is required'
}
```

**Validation kya hai?**
- Form submit karne se pehle check karo - sab sahi hai?
- Email khali hai? → Error dikhao
- Email format galat hai? → Error dikhao
- Password khali hai? → Error dikhao

**`/\S+@\S+\.\S+/`** = Regular Expression
- Ye check karta hai email format sahi hai ya nahi
- `\S+` = kuch characters
- `@` = @ hona chahiye
- `.` = dot hona chahiye
- Example: "rahul@gmail.com" ✅, "rahulgmail" ❌

---

```typescript
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault()
  
  const response = await api.post('/auth/login', formData)
  login(response.data.user, response.data.token)
  navigate('/dashboard')
}
```

**`e.preventDefault()`**
- Form submit hone pe page reload hota hai by default
- Ye rokta hai page reload ko
- Hum khud handle karenge

**`await api.post('/auth/login', formData)`**
- Backend ko request bhejo
- `/auth/login` = ye URL pe
- `formData` = email aur password bhejo
- `await` = response aane ka wait karo

**`login(response.data.user, response.data.token)`**
- Backend ne user info aur token bheja
- authStore mein save karo

**`navigate('/dashboard')`**
- Dashboard page pe le jao

---

# FILE 7: `frontend/src/services/api.ts` - Backend Se Baat Karne Wali File

## Ye file kya karti hai?

Ye ek "messenger" hai - frontend aur backend ke beech.

## Code:

```typescript
const api = axios.create({
  baseURL: 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
})
```

**`axios`** kya hai?
- HTTP requests bhejne ka tool
- Jaise WhatsApp - messages bhejta aur receive karta hai

**`baseURL`**
- Har request ke aage ye URL automatically lag jaata hai
- `api.post('/auth/login')` → actually `http://localhost:5000/api/auth/login` pe jaata hai

---

```typescript
api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})
```

**Interceptor kya hai?**
- Har request bhejne se PEHLE ye code chalta hai
- Token hai? → Header mein add karo
- Jaise har letter mein automatically apna address print ho jaata hai

**`Bearer ${token}`**
- Standard format hai token bhejne ka
- "Bearer" matlab "ye token le jao"

---

```typescript
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      useAuthStore.getState().logout()
      window.location.href = '/login'
    }
  }
)
```

**Response Interceptor:**
- Har response aane ke BAAD ye code chalta hai
- 401 error = "Unauthorized" = token expire ho gaya
- Automatically logout karo aur login page pe bhejo

---

```typescript
export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
}

export const jobAPI = {
  getJobs: (filters) => api.get('/jobs', { params: filters }),
  applyJob: (jobId) => api.post(`/jobs/${jobId}/apply`),
}
```

**Organized APIs:**
- authAPI = login/register se related
- jobAPI = jobs se related
- Sab ek jagah organized hain

---

# FILE 8: `frontend/src/store/authStore.ts` - Login Info Yaad Rakhne Wali File

## Ye file kya karti hai?

Login ke baad user ki info aur token yaad rakhti hai - poori website mein.

## Code:

```typescript
export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  isAuthenticated: false,
  
  login: (user, token) => {
    set({ user, token, isAuthenticated: true })
    localStorage.setItem('token', token)
    localStorage.setItem('user', JSON.stringify(user))
  },
  
  logout: () => {
    set({ user: null, token: null, isAuthenticated: false })
    localStorage.removeItem('token')
    localStorage.removeItem('user')
  },
}))
```

**`localStorage`** kya hai?
- Browser ki memory - page close hone ke baad bhi data rehta hai
- Jaise notebook - band karo, kholo - data wahi rehta hai

**Login function:**
1. State mein user aur token save karo
2. localStorage mein bhi save karo (browser band hone pe bhi rahe)

**Logout function:**
1. State se user aur token hatao
2. localStorage se bhi hatao

**Kisi bhi page pe use karna:**
```typescript
const user = useAuthStore((state) => state.user)
// Ab user.name, user.email sab available hai
```

---

# FILE 9: `frontend/src/pages/Dashboard.tsx` - Dashboard Page

## Ye file kya karti hai?

Login ke baad jo page dikhta hai - wo yahan bana hai.

## Code:

```typescript
const user = useAuthStore((state) => state.user)
```

**authStore se user info lo** - naam, email sab available

---

```typescript
const [stats] = useState({
  profileCompletion: 60,
  jobsApplied: 5,
  interviewsScheduled: 2,
  skillsAdded: 8
})
```

**Stats cards ke liye data** - abhi hardcoded hai (placeholder)
- Real mein ye database se aayega

---

```typescript
<h1>Welcome back, {user?.name || 'User'}! 👋</h1>
```

**`{user?.name}`** = user ka naam dikhao
**`|| 'User'`** = agar naam nahi mila toh "User" dikhao
**`?`** = agar user null hai toh crash mat karo

---

```typescript
<div style={{width: `${stats.profileCompletion}%`}}></div>
```

**Progress bar:**
- Width dynamically set hoti hai percentage ke hisaab se
- 60% → bar 60% bhari dikhegi

---

# POORA FLOW EK BAAR MEIN - CODE KE SAATH

```
USER: Login button dabata hai
         ↓
Login.tsx: handleSubmit() function chalta hai
         ↓
api.ts: api.post('/auth/login', {email, password}) bhejta hai
         ↓
[HTTP Request: POST http://localhost:5000/api/auth/login]
         ↓
server.ts: Request aati hai, /api/auth pe route karta hai
         ↓
auth.ts: router.post('/login') function chalta hai
         ↓
db-sqlite.ts: query('SELECT * FROM users WHERE email = ?')
         ↓
Database: User dhundha, mila
         ↓
auth.ts: bcrypt.compare(password, hashedPassword) - match kiya
         ↓
auth.ts: jwt.sign({userId}) - token banaya
         ↓
[HTTP Response: {user: {...}, token: "eyJ..."}]
         ↓
api.ts: Response interceptor check karta hai - sab theek
         ↓
Login.tsx: login(user, token) - authStore mein save
         ↓
Login.tsx: navigate('/dashboard') - dashboard pe le jao
         ↓
App.tsx: /dashboard route match kiya
         ↓
ProtectedRoute: token check kiya - valid hai
         ↓
Dashboard.tsx: user ka naam dikhao, stats dikhao
         ↓
USER: Dashboard dikhta hai! ✅
```

---

# MAM KO CODE DIKHATE WAQT KYA BOLNA HAI

## server.ts dikhate waqt:
> "Ma'am, ye backend ki main file hai. Yahan Express framework use kiya hai. Ye sab routes register karta hai - auth ke liye, jobs ke liye, career ke liye. Port 5000 pe server start hota hai."

## auth.ts dikhate waqt:
> "Ma'am, ye registration aur login handle karta hai. Register mein pehle email check karte hain duplicate ke liye, phir bcrypt se password hash karte hain, phir database mein save karte hain, phir JWT token generate karte hain."

## database-schema.sql dikhate waqt:
> "Ma'am, ye database ki blueprint hai. 7 tables hain - users, profiles, skills, jobs, applications, career_dna, projects. Sab properly related hain foreign keys se. Indexes bhi add kiye hain performance ke liye."

## App.tsx dikhate waqt:
> "Ma'am, ye frontend ka routing file hai. React Router use kiya hai. Har URL ke liye alag component hai. Dashboard aur baaki protected pages ke liye ProtectedRoute component hai jo check karta hai user logged in hai ya nahi."

## api.ts dikhate waqt:
> "Ma'am, ye Axios library use karta hai HTTP requests ke liye. Interceptors add kiye hain - request interceptor automatically JWT token add karta hai har request mein, response interceptor 401 error pe automatically logout karta hai."

## authStore.ts dikhate waqt:
> "Ma'am, ye Zustand library use karta hai state management ke liye. Login ke baad user info aur token localStorage mein save hota hai taaki page refresh pe bhi login state bani rahe."

---

# VIVA MEIN CODE SE RELATED SAWAAL

**Q: Kaunsi language use ki?**
> "Ma'am, TypeScript use ki hai - jo JavaScript ka superset hai. Type safety milti hai isse - runtime errors kam hote hain."

**Q: `.tsx` extension kya hai?**
> "Ma'am, TypeScript + JSX. JSX matlab HTML-like syntax JavaScript mein likh sakte hain. React components isi mein likhte hain."

**Q: `async/await` kya hai?**
> "Ma'am, asynchronous operations ke liye. Database query ya API call time leta hai. `await` matlab - response aane ka wait karo, tab aage badho. Bina await ke code aage badh jaata aur response miss ho jaata."

**Q: `export default` kya hai?**
> "Ma'am, ye file ko doosri files mein use karne ke liye export karta hai. Jaise ek module banaya aur doosron ko use karne diya."

**Q: `interface` kya hai TypeScript mein?**
> "Ma'am, interface ek blueprint hai - batata hai kisi object mein kya kya hona chahiye. Jaise User interface mein id, name, email hona zaroori hai."

---

**Ye file padh ke code samajh aao, phir mam ke sawaalon ka jawab confidently dena! 💪**
