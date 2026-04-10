# CareerNavigator - Team Setup Guide

## Requirements
- Node.js v18+ installed
- npm installed

## Step 1: Backend Setup
```
cd backend
npm install
```
Create a `.env` file in backend folder with this content:
```
PORT=5000
FRONTEND_URL=http://localhost:5173
JWT_SECRET=careernavigator_secret_key_2024
NODE_ENV=development
DATABASE_PATH=./database.sqlite
```
Run backend:
```
npx ts-node-dev --respawn --transpile-only src/server.ts
```

## Step 2: Frontend Setup (new terminal)
```
cd frontend
npm install
```
Create a `.env` file in frontend folder with this content:
```
VITE_API_URL=http://localhost:5000/api
```
Run frontend:
```
npx vite --port 5173
```

## Step 3: Open Browser
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000/api/health

Register a new account and start using CareerNavigator!
