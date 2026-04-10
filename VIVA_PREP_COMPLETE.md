# 🔥 VIVA PREP — DHER SAARE QUESTIONS WITH ANSWERS
### (CareerNavigator — Hinglish mein, Confidence ke saath!)

---

# SECTION 1 — PROJECT BASICS

**Q1: Apna project ek line mein explain karo.**
> CareerNavigator ek AI-powered career guidance web application hai jo students ko unka perfect career path dhundhne mein help karta hai — skill gap analysis, job matching, aur resume building ke through.

**Q2: Is project ki zaroorat kyun padi? Problem kya thi?**
> Engineering students ko pata nahi hota ki kaunsa career choose karein, kaunsi skills missing hain, aur kahan apply karein. Sab kuch alag alag platforms pe scattered tha — LinkedIn pe jobs, YouTube pe learning, alag jagah resume. Humne sab ek jagah laane ki koshish ki.

**Q3: Is project ka target user kaun hai?**
> Engineering students — especially 3rd aur 4th year wale jo placement ki taiyari kar rahe hain ya career decide karne mein confused hain.

**Q4: Project mein kaunse main features hain?**
> 5 main features hain:
> 1. Career DNA Analyzer — AI assessment se career match
> 2. Skill Gap Analysis — missing skills identify karo
> 3. Job Matching — relevant jobs browse karo
> 4. Application Tracker — applied jobs track karo
> 5. Resume Builder — professional resume banao

**Q5: Project abhi kitna complete hai aur kyun?**
> 40% complete hai. Core features — authentication, UI, basic functionality — implement ho gayi hain. Baaki 60% mein real AI integration, actual job APIs (LinkedIn/Naukri), email notifications, aur production deployment hai jo next phase mein hoga. Minor project ke liye foundation ready hai.

---

# SECTION 2 — TECH STACK

**Q6: Frontend mein kya use kiya?**
> React.js with TypeScript. Routing ke liye React Router, state management ke liye Zustand, styling ke liye Tailwind CSS, animations ke liye Framer Motion.

**Q7: React kya hai? Kyun use kiya?**
> React ek JavaScript library hai UI banane ke liye. Isko isliye use kiya kyunki ye component-based hai — ek baar component banao, baar baar reuse karo. Virtual DOM ki wajah se fast hai. Industry standard hai — Google, Facebook, Amazon sab use karte hain.

**Q8: TypeScript kya hai? JavaScript se alag kaise?**
> TypeScript JavaScript ka superset hai. Isme type safety hoti hai — matlab variable ka type pehle se declare karna padta hai. Agar galat type diya toh compile time pe hi error aa jaata hai, runtime pe nahi. Code zyada reliable aur maintainable hota hai.
> Example: `const name: string = "Shreshth"` — ye string hi hoga, number nahi.

**Q9: Backend mein kya use kiya?**
> Node.js with Express.js. Node.js JavaScript ko server pe run karne deta hai. Express.js ek framework hai jo REST API banane ko easy karta hai.

**Q10: Node.js kya hai?**
> Node.js ek JavaScript runtime hai jo browser ke bahar — server pe — JavaScript run karne deta hai. Non-blocking, event-driven architecture hai isliye fast hai. Ek hi language (JavaScript) frontend aur backend dono mein use kar sakte hain.

**Q11: Express.js kya hai?**
> Express.js Node.js ka framework hai. Bina Express ke server banana bahut verbose hota hai. Express se routes, middleware, error handling sab easily manage hota hai. Ye Node.js ka most popular framework hai.

**Q12: Database kaunsa use kiya?**
> PostgreSQL use kiya — ye ek relational database hai. Development mein SQLite (local file) aur production mein Supabase (cloud PostgreSQL) use kiya. `db.ts` file mein ek smart switch hai jo environment variable ke basis pe decide karta hai kaunsa database use karna hai.

**Q13: Tailwind CSS kya hai? Normal CSS se alag kaise?**
> Tailwind CSS ek utility-first CSS framework hai. Normal CSS mein alag `.css` file mein classes likhte hain. Tailwind mein directly HTML/JSX mein pre-defined classes lagate hain jaise `bg-blue-500`, `text-white`, `p-4`. Faster development hoti hai, consistent design milta hai.

**Q14: Framer Motion kya hai?**
> Framer Motion ek React animation library hai. Isse smooth page transitions, hover effects, fade-in animations implement ki hain. Example: Navbar page load pe upar se slide down karta hai — ye Framer Motion se hai.

**Q15: Zustand kya hai? Redux se alag kaise?**
> Zustand ek lightweight state management library hai. Redux bahut complex aur boilerplate-heavy hai. Zustand simple hai — ek `create()` function se store ban jaata hai. Humne isko login state manage karne ke liye use kiya — user logged in hai ya nahi, token kya hai.

---

# SECTION 3 — AUTHENTICATION

**Q16: Authentication kaise implement ki?**
> JWT — JSON Web Token use kiya. User login karta hai → server token generate karta hai → token browser ke localStorage mein save hota hai → har API call mein token header mein bheja jaata hai → server verify karta hai.

**Q17: JWT kya hota hai? Explain karo.**
> JWT ek encrypted string hoti hai jisme user ka data hota hai. Ye 3 parts mein hoti hai — Header (algorithm), Payload (user data jaise userId), Signature (secret key se sign kiya hua). Example: `eyJhbGci...` — ye base64 encoded hota hai. Server secret key se verify karta hai ki token tamper toh nahi hua.

**Q18: Password database mein kaise store kiya?**
> Plain text mein nahi — bcrypt se hash karke. `bcrypt.hash(password, 10)` — 10 salt rounds mein hash hota hai. "mypassword123" → "$2a$10$xyz..." (unreadable string). Verify karte waqt `bcrypt.compare()` use karte hain — plain password ko hash se compare karta hai bina unhash kiye.

**Q19: bcrypt kya hai? MD5 se alag kaise?**
> bcrypt ek password hashing algorithm hai. MD5 fast hai isliye brute force attacks easy hain. bcrypt intentionally slow hai — salt rounds ki wajah se. Har hash unique hota hai even same password ke liye — salt ki wajah se. Password storage ke liye bcrypt industry standard hai.

**Q20: Protected Routes kya hoti hain?**
> Ek React component hai `ProtectedRoute` jo check karta hai ki user logged in hai ya nahi. Agar `localStorage` mein token nahi hai → automatically `/login` page pe redirect. Agar token hai → requested page dikhao. Bina login ke koi bhi `/dashboard`, `/career-dna` etc. access nahi kar sakta.

**Q21: Token expire hone ke baad kya hota hai?**
> Token 7 din mein expire hota hai (`expiresIn: '7d'`). Agar expired token se API call ki → server 401 Unauthorized return karta hai → `api.ts` mein interceptor catch karta hai → automatically logout aur `/login` pe redirect.

**Q22: localStorage vs sessionStorage — kya difference hai?**
> localStorage — browser band karo, data bana rehta hai. sessionStorage — tab band karo, data delete. Humne localStorage use kiya taaki user baar baar login na kare — page refresh pe bhi logged in rahe.

---

# SECTION 4 — BACKEND / API

**Q23: REST API kya hoti hai?**
> REST — Representational State Transfer. Ek standard way hai frontend aur backend ke beech communicate karne ka. HTTP methods use karta hai:
> - GET — data fetch karo
> - POST — naya data create karo
> - PUT — existing data update karo
> - DELETE — data delete karo
> Response JSON format mein aata hai.

**Q24: CORS kya hai? Kyun zaroori hai?**
> CORS — Cross-Origin Resource Sharing. Browser security rule hai ki ek domain dusre domain se data nahi le sakta. `localhost:5173` (React) aur `localhost:5000` (backend) alag origins hain. Server pe CORS configure kiya taaki React app backend se baat kar sake. Bina CORS ke browser request block kar deta.

**Q25: Middleware kya hota hai?**
> Middleware ek function hai jo request aur response ke beech mein execute hota hai. Humara `authMiddleware` har protected route pe pehle run hota hai — token check karta hai. Agar valid → `next()` call karo, aage jaane do. Agar invalid → 401 return karo.

**Q26: `next()` function kya karta hai Express mein?**
> `next()` call karne se request agle middleware ya route handler pe jaati hai. Agar `next()` nahi call kiya toh request wahan ruk jaati hai aur response nahi milta.

**Q27: HTTP status codes kya hote hain? Kaunse use kiye?**
> - 200 — OK (success)
> - 201 — Created (naya resource bana)
> - 400 — Bad Request (galat data)
> - 401 — Unauthorized (login nahi hai)
> - 404 — Not Found
> - 500 — Internal Server Error
> Humne register mein 201, login success mein 200, already exists mein 400, invalid token mein 401 use kiya.

**Q28: Axios kya hai? Fetch se alag kaise?**
> Axios ek HTTP client library hai. Native `fetch` se better hai kyunki:
> - Automatically JSON parse karta hai
> - Interceptors support karta hai (token automatically attach)
> - Error handling better hai
> - Request/response transform kar sakte hain

**Q29: Interceptors kya hote hain?**
> Interceptors ek mechanism hai jisse har request ya response ke beech mein kuch kaam kar sako. Humne do interceptors use kiye:
> 1. Request interceptor — har API call se pehle token automatically header mein lagao
> 2. Response interceptor — agar 401 aaye toh logout karo

---

# SECTION 5 — FRONTEND CONCEPTS

**Q30: React mein Component kya hota hai?**
> Component ek reusable UI piece hai — ek JavaScript function jo JSX return karta hai. Jaise `Navbar`, `Dashboard`, `CareerDNA` — ye sab components hain. Ek baar banao, baar baar use karo. Props se data pass kar sakte hain.

**Q31: useState kya hai?**
> React hook hai jo component ke andar state manage karta hai. State change hone pe component re-render hota hai.
> Example: `const [step, setStep] = useState('intro')` — CareerDNA mein step track karta hai. `setStep('assessment')` call karo → component re-render → assessment screen dikhti hai.

**Q32: useEffect kya hai?**
> React hook hai jo side effects handle karta hai — API calls, timers, event listeners. Component render hone ke baad run hota hai.
> Example: LandingPage mein testimonials auto-rotate ke liye `setInterval` useEffect mein hai. Cleanup function se interval clear hota hai jab component unmount ho.

**Q33: Props kya hote hain?**
> Props — Properties. Parent component se child component ko data pass karne ka tarika. Read-only hote hain — child change nahi kar sakta.
> Example: `<Dashboard user={currentUser} />` — user prop pass kiya.

**Q34: React Router kya hai?**
> React Router ek library hai jo Single Page Application mein routing handle karta hai. Browser URL change hoti hai lekin page reload nahi hota — sirf component change hota hai. `<Route path="/dashboard" element={<Dashboard />} />` — ye define karta hai ki `/dashboard` pe Dashboard component dikhao.

**Q35: SPA (Single Page Application) kya hota hai?**
> Traditional websites mein har page pe server se naya HTML aata hai — full page reload. SPA mein ek hi HTML file hoti hai, JavaScript dynamically content change karta hai. React SPA banata hai. Faster feel hoti hai, smooth transitions hoti hain.

**Q36: Virtual DOM kya hai?**
> React ek Virtual DOM maintain karta hai — actual DOM ka lightweight copy. Jab state change hoti hai, React pehle Virtual DOM update karta hai, phir actual DOM se compare karta hai (diffing), aur sirf jo changes hain wahi actual DOM mein apply karta hai. Ye process fast hai.

**Q37: JSX kya hai?**
> JSX — JavaScript XML. React mein HTML-like syntax JavaScript ke andar likhte hain. Browser directly JSX nahi samajhta — Babel tool isko regular JavaScript mein convert karta hai. `<div className="card">` → `React.createElement('div', {className: 'card'})`.

---

# SECTION 6 — DATABASE

**Q38: Database mein kaunsi tables hain?**
> 5 main tables hain:
> - `users` — id, name, email, password (hashed), created_at
> - `profiles` — user_id, skills, education, experience, bio
> - `jobs` — id, title, company, location, salary, requirements
> - `applications` — user_id, job_id, status, applied_at, notes
> - `skill_gaps` — user_id, skill_name, current_level, target_level, progress

**Q39: SQL query kaise likhte hain? Example do.**
> ```sql
> -- User dhundo email se
> SELECT * FROM users WHERE email = 'shreshth@gmail.com'
>
> -- Naya user insert karo
> INSERT INTO users (name, email, password) VALUES ('Shreshth', 'email', 'hashedpwd')
>
> -- User update karo
> UPDATE users SET profile_complete = true WHERE id = 1
> ```

**Q40: Parameterized queries kyun use ki? SQL injection kya hai?**
> SQL injection ek attack hai jisme user malicious SQL code input mein deta hai. Example: email field mein `' OR '1'='1` dalo → poora users table expose ho jaata hai. Parameterized queries mein `$1`, `$2` placeholders use karte hain — input automatically sanitize hota hai. Ye security best practice hai.

**Q41: SQLite aur PostgreSQL mein kya difference hai?**
> SQLite — file-based database, koi server nahi chahiye, development ke liye perfect. PostgreSQL — full-featured relational database server, production ke liye, concurrent users handle kar sakta hai, cloud pe deploy ho sakta hai. Humne dono support kiya — `db.ts` mein switch hai.

**Q42: Foreign Key kya hota hai?**
> Foreign key ek column hai jo dusri table ke primary key ko reference karta hai. Example: `applications` table mein `user_id` foreign key hai jo `users` table ke `id` ko reference karta hai. Ye tables ke beech relationship define karta hai — referential integrity maintain hoti hai.

---

# SECTION 7 — SECURITY

**Q43: Project mein kaunsi security measures implement ki hain?**
> 4 main security measures:
> 1. Password hashing — bcrypt se, plain text store nahi
> 2. JWT authentication — stateless, secure tokens
> 3. Protected routes — frontend pe
> 4. Auth middleware — backend pe har protected API pe
> 5. Parameterized SQL queries — SQL injection se bachao
> 6. CORS configuration — sirf allowed origins se requests

**Q44: HTTPS kyun zaroori hai?**
> HTTP mein data plain text mein jaata hai — koi bhi intercept kar sakta hai (Man-in-the-Middle attack). HTTPS mein SSL/TLS encryption hoti hai — data encrypted form mein jaata hai. Production mein HTTPS mandatory hai.

**Q45: Environment variables kya hote hain? Kyun use kiye?**
> Sensitive data jaise database password, JWT secret, API keys — code mein hardcode nahi karte. `.env` file mein store karte hain. `.gitignore` mein add karte hain taaki GitHub pe upload na ho. `process.env.JWT_SECRET` se access karte hain. Security best practice hai.

---

# SECTION 8 — ARCHITECTURE

**Q46: Client-Server architecture kya hai?**
> Client (browser/React app) server se data maangta hai. Server data process karke response deta hai. Dono alag alag machines pe ho sakte hain. Humara React frontend client hai, Node.js backend server hai.

**Q47: MVC pattern kya hai? Project mein use kiya?**
> MVC — Model, View, Controller.
> - Model — data aur business logic (database queries)
> - View — UI (React components)
> - Controller — request handle karna (Express routes)
> Humara project loosely MVC follow karta hai — routes controllers ki tarah kaam karte hain, React views hain, database queries models hain.

**Q48: Frontend aur Backend alag kyun rakhe?**
> Separation of Concerns — har part apna kaam kare. Frontend UI handle kare, backend data aur logic handle kare. Dono independently scale ho sakte hain. Frontend kisi bhi backend se connect ho sakta hai. Multiple frontends (web + mobile) ek hi backend use kar sakte hain.

**Q49: API kya hoti hai?**
> API — Application Programming Interface. Ek defined way hai do systems ke beech communicate karne ka. Humara backend REST API expose karta hai — `/api/auth/login`, `/api/jobs` etc. Frontend in endpoints ko call karta hai data lene ke liye.

**Q50: Port number kya hota hai?**
> Port ek virtual channel hai jisse specific service identify hoti hai. Frontend port 5173 pe run hota hai (Vite default), backend port 5000 pe. Ek hi machine pe multiple services alag alag ports pe run kar sakti hain.

---

# SECTION 9 — FEATURES DEEP DIVE

**Q51: Career DNA feature kaise kaam karta hai?**
> User 3 questions answer karta hai — work environment preference, skills preference, motivation. Based on answers, system predefined career paths se match karta hai aur percentage calculate karta hai. Results mein career title, match %, salary range, required skills dikhate hain. Abhi rule-based logic hai, next phase mein ML model integrate karenge.

**Q52: Skill Gap Analysis kaise kaam karta hai?**
> User target role select karta hai (e.g., Full Stack Developer). System ek predefined skill matrix se compare karta hai — is role ke liye kaunsi skills chahiye. Jo skills user ke paas nahi hain unhe identify karta hai. Har skill ke liye priority (critical/important/nice-to-have), estimated hours, aur free learning resources suggest karta hai.

**Q53: `reduce()` function kya karta hai? SkillGap mein kahan use kiya?**
> `reduce()` array ke saare elements pe ek operation apply karke ek single value return karta hai.
> ```javascript
> const totalHours = skillGaps.reduce((sum, gap) => sum + gap.estimatedHours, 0)
> // 40 + 30 + 20 + 25 = 115
> ```
> Accumulator (sum) start hota hai 0 se, har iteration mein current gap ke hours add hote hain.

**Q54: Testimonials auto-rotate kaise implement kiya?**
> `setInterval` use kiya `useEffect` mein — har 5000ms (5 seconds) mein `activeTestimonial` state increment hoti hai. State change hone pe component re-render hota hai aur naya testimonial dikhta hai. `clearInterval` cleanup function mein call kiya taaki component unmount hone pe memory leak na ho.

**Q55: Navbar mein logged in/out state kaise handle kiya?**
> `useAuthStore()` hook se `isAuthenticated` value li. Agar true → Dashboard, Career DNA wale links dikhao. Agar false → Features, About, Login/Register dikhao. Ye conditional rendering hai — `isAuthenticated ? loggedInLinks : publicLinks`.

---

# SECTION 10 — TRICKY QUESTIONS

**Q56: Agar JWT token kisi ne steal kar liya toh kya hoga?**
> Ye valid concern hai. Solutions:
> 1. Token expiry short rakho (7 days → 1 hour)
> 2. HTTPS use karo — token intercept nahi hoga
> 3. HttpOnly cookies use karo (localStorage se safer) — next phase mein implement karenge
> 4. Refresh token mechanism — short-lived access token + long-lived refresh token

**Q57: Project scale kaise hoga agar 10,000 users aaye?**
> - Database connection pooling
> - Caching (Redis) — frequently accessed data cache karo
> - Load balancer — multiple server instances
> - CDN — static assets ke liye
> - Database indexing — queries fast karni hain
> Abhi minor project hai, ye future scope mein hai.

**Q58: Real AI kab integrate karoge?**
> Next phase mein OpenAI API ya custom ML model integrate karenge. Career assessment ke answers se natural language processing karenge. Skill gap ke liye user ke GitHub profile analyze karenge. Job matching ke liye collaborative filtering algorithm use karenge.

**Q59: Testing kaise karoge?**
> Unit testing ke liye Jest use karenge — individual functions test karenge. Integration testing ke liye Supertest — API endpoints test karenge. Frontend ke liye React Testing Library. Abhi manual testing ho rahi hai.

**Q60: Deployment kaise karoge?**
> Frontend — Vercel pe deploy karenge (React apps ke liye best). Backend — Railway ya Render pe (Node.js hosting). Database — Supabase already cloud pe hai. CI/CD ke liye GitHub Actions use karenge — push karo, automatically deploy ho jaaye.

**Q61: React mein `key` prop kyun zaroori hai?**
> Jab list render karte hain (`.map()`), React ko har element uniquely identify karna hota hai. `key` prop se React efficiently update karta hai — sirf changed elements re-render hote hain, poori list nahi. Bina `key` ke performance issues aur bugs aa sakte hain.

**Q62: `async/await` kya hai?**
> Asynchronous operations (database queries, API calls) ko synchronous style mein likhne ka tarika. `await` lagao → JavaScript wait karta hai result ke liye, baaki code block nahi hota. `async` function ke andar hi `await` use kar sakte hain. `try/catch` se errors handle karte hain.

**Q63: `?.` (optional chaining) kya hai?**
> `req.headers.authorization?.split(' ')[1]` — agar `authorization` undefined hai toh error nahi aayega, sirf `undefined` return hoga. Bina `?.` ke `Cannot read property 'split' of undefined` error aata. Null safety ke liye use karte hain.

**Q64: TypeScript mein `interface` kya hota hai?**
> Interface ek blueprint hai — object ka shape define karta hai. 
> ```typescript
> interface User {
>   id: string
>   name: string
>   email: string
> }
> ```
> Agar koi User object banao aur `name` missing ho → compile time error. Type safety ensure karta hai.

**Q65: `export default` vs `export` mein kya difference hai?**
> `export default` — ek file se ek hi default export ho sakta hai. Import karte waqt koi bhi naam de sakte hain.
> `export` (named) — multiple exports ho sakte hain. Import karte waqt exact naam use karna padta hai curly braces mein.
> Example: `export default function Dashboard()` → `import Dashboard from './Dashboard'`
> `export const authAPI = {...}` → `import { authAPI } from './api'`

---

# SECTION 11 — GENERAL CS CONCEPTS

**Q66: HTTP aur HTTPS mein kya difference hai?**
> HTTP — HyperText Transfer Protocol — data plain text mein jaata hai, insecure. HTTPS — HTTP Secure — SSL/TLS encryption use karta hai, data encrypted hota hai. Production websites pe HTTPS mandatory hai — Google bhi HTTPS sites ko prefer karta hai SEO mein.

**Q67: GET aur POST mein kya difference hai?**
> GET — data fetch karne ke liye, data URL mein jaata hai (query params), bookmark ho sakta hai, cache hota hai. POST — data create/send karne ke liye, data request body mein jaata hai, URL mein nahi dikhta, sensitive data ke liye better.

**Q68: JSON kya hai?**
> JSON — JavaScript Object Notation. Data exchange format hai — human readable aur machine parseable. Key-value pairs mein data store hota hai. Frontend aur backend ke beech data JSON format mein jaata aata hai. `JSON.stringify()` — object to string. `JSON.parse()` — string to object.

**Q69: Version control kya hai? Git use kiya?**
> Git ek distributed version control system hai. Code ka history track karta hai. Multiple developers ek saath kaam kar sakte hain. `git commit` — changes save karo. `git push` — GitHub pe upload karo. `git branch` — alag feature pe kaam karo. Humne GitHub use kiya project store karne ke liye.

**Q70: npm kya hai?**
> npm — Node Package Manager. JavaScript libraries (packages) install karne ka tool. `npm install react` — React install karo. `package.json` mein saari dependencies listed hoti hain. `node_modules` folder mein actual code hota hai. `npm run dev` — development server start karo.

---

# BONUS — AGAR MAM BAHUT DEEP POOCHE

**Q71: React mein reconciliation kya hai?**
> Jab state change hoti hai, React naya Virtual DOM banata hai, purane se compare karta hai (diffing algorithm), aur sirf jo changes hain wahi actual DOM mein apply karta hai. Ye process reconciliation hai. Isse performance optimize hoti hai.

**Q72: Closure kya hai JavaScript mein?**
> Closure tab banta hai jab inner function outer function ke variables access kare even after outer function return ho jaaye. Example: `authStore` mein `login` function `set` function access karta hai jo `create()` ke andar define hai — ye closure hai.

**Q73: Event loop kya hai Node.js mein?**
> Node.js single-threaded hai lekin non-blocking I/O operations handle kar sakta hai event loop ki wajah se. Jab async operation (database query) hoti hai, Node.js usse background mein bhej deta hai aur agle request handle karta hai. Jab operation complete hoti hai, callback event queue mein aata hai aur execute hota hai.

**Q74: Middleware chain kya hoti hai?**
> Express mein multiple middlewares ek chain mein run hote hain. `app.use(cors())` → `app.use(express.json())` → `authMiddleware` → route handler. Har middleware `next()` call karta hai agle pe jaane ke liye. Agar koi middleware `next()` nahi call karta, chain rok jaati hai.

**Q75: `Promise` kya hai?**
> Promise ek object hai jo future mein complete hone wali async operation represent karta hai. 3 states: pending, fulfilled, rejected. `async/await` internally Promises use karta hai — cleaner syntax deta hai. `Promise.all()` — multiple promises parallel mein run karo.

---

## LAST MINUTE YAAD RAKHO

| Concept | Ek Line Answer |
|---------|----------------|
| React | UI banane ki JavaScript library |
| TypeScript | JavaScript + type safety |
| Node.js | Server pe JavaScript run karo |
| Express.js | Node.js ka web framework |
| JWT | Encrypted login token |
| bcrypt | Password hashing algorithm |
| REST API | Frontend-backend communication standard |
| CORS | Cross-origin requests allow karna |
| Middleware | Request-response ke beech ka gatekeeper |
| Zustand | Lightweight state management |
| Tailwind | Utility-first CSS framework |
| Framer Motion | React animation library |
| PostgreSQL | Relational database |
| localStorage | Browser mein data store karna |
| Protected Route | Login check karne wala wrapper |

---

*75 questions padh liye? Tu ready hai! Kal dhoom macha! 💪🔥*
