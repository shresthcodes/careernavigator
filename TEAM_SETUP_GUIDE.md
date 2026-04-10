# CareerNavigator - Team Setup Guide
## Ekdam Basic Step-by-Step

---

## STEP 1 - Node.js Install Karo (Sirf ek baar)

1. Browser mein jao: https://nodejs.org
2. "LTS" wala green button click karo (download hoga)
3. Download hone ke baad file open karo aur "Next Next Next Install" karo
4. Done. Verify karne ke liye Command Prompt kholo aur type karo:
   ```
   node --version
   ```
   Agar `v18.x.x` ya kuch aisa dikhaye toh Node.js install ho gaya ✅

---

## STEP 2 - ZIP Extract Karo

1. `CareerNavigator_Team_Share.zip` file pe Right Click karo
2. "Extract All" click karo
3. Koi bhi folder choose karo (Desktop pe extract karo easy rahega)
4. Extract hone ke baad ek folder milega - uske andar `frontend` aur `backend` folders honge

---

## STEP 3 - .env File Banao (Backend ke liye)

1. `backend` folder ke andar jao
2. Wahan ek nayi file banao naam: `.env`
3. Us file mein ye copy-paste karo:

```
PORT=5000
NODE_ENV=development
USE_SUPABASE=false
DATABASE_PATH=./database.sqlite
JWT_SECRET=career-navigator-super-secret-jwt-key-2024
FRONTEND_URL=http://localhost:3002
```

4. Save karo

> Windows tip: Notepad kholo, content paste karo, "Save As" mein jaake filename mein `.env` likho aur "Save as type" mein "All Files" select karo. Tab sahi save hoga.

---

## STEP 4 - 2 Command Prompt Windows Kholo

Windows key dabaao → `cmd` search karo → Command Prompt kholo.
Ek aur Command Prompt kholo (do windows chahiye).

---

## STEP 5 - Backend Chalao (Pehli CMD window mein)

```
cd Desktop\CareerNavigator_Team_Share\backend
```
(Agar alag jagah extract kiya hai toh woh path likhna)

```
npm install
```
Thoda time lega - packages download hote hain, wait karo ⏳

```
npm run dev
```

Agar ye dikhaye: `Server running on port 5000` toh backend chal gaya ✅

---

## STEP 6 - Frontend Chalao (Doosri CMD window mein)

```
cd Desktop\CareerNavigator_Team_Share\frontend
```

```
npm install
```

```
npm run dev -- --port 3002
```

Agar ye dikhaye: `Local: http://localhost:3002` toh frontend chal gaya ✅

---

## STEP 7 - Browser Mein Kholo

Chrome ya Edge mein jao aur type karo:

```
http://localhost:3002
```

CareerNavigator website khul jayegi 🎉

---

## Common Problems & Solutions

**Problem: `npm` command not found**
→ Node.js dobara install karo (Step 1)

**Problem: `cd` ke baad "path not found" error**
→ Sahi path check karo. ZIP kahan extract kiya tha woh dekho.

**Problem: Port already in use**
→ CMD band karo, dobara kholo aur commands run karo

**Problem: Backend start nahi ho raha**
→ `.env` file check karo - backend folder ke andar bani hai?

---

## Important Notes

- Dono CMD windows band mat karna jab tak website use karni hai
- Backend PEHLE start karo, frontend BAAD mein
- Sirf tumhare computer pe chalega (localhost) - internet nahi chahiye
- Naya account banana hai toh Register page pe jao

---

**Made by Shreshth | CareerNavigator Team**
