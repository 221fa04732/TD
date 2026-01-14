# 📚 E-Learning Platform

A modern and interactive e-learning platform designed to provide users with seamless access to educational content.

---

## 💻 Local Setup

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/yourusername/e-learning-platform.git
cd e-learning-platform
```

---

### 2️⃣ Setup Frontend
```bash
cd frontend
npm install
npm start
```
Runs the frontend app in development mode.  
Open **http://localhost:3000** in your browser.

---

### 3️⃣ Setup Backend
```bash
cd backend
npm install
```

#### 3.1 Configure Environment Variables
In the `backend` folder, there is a `.env.example` file.  
Make a copy and rename it to `.env`:
```bash
cp .env.example .env
```
Then, fill in the required values inside `.env` before running the backend.

#### 3.2 Start the Backend Server
```bash
npm start
```
Backend runs on **http://localhost:${backend-port}** (or your configured port).

---

## 📂 Folder Structure
```
TD
├── frontend/     
├── backend/      
└── README.md
```
