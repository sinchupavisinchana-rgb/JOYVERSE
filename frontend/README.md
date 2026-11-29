# 🌌 JOYVERSE
### Explore. Play. Laugh. Relax.

**JOYVERSE** is an interactive entertainment platform that brings games, AI companions, creative tools, storytelling, relaxation and social communities together in one digital universe.

Our goal is to create one place where users can have fun, express creativity, relax and connect with others.

---

## ✨ Features

### 🎮 PLAYVERSE
- Interactive memory matching game
- Track moves and scores
- Restart and play again

### 🤖 FRIENDVERSE
- Chat with AI-style virtual companions
- Choose from different companion personalities
- Interactive conversation experience

### 😂 LAUGHVERSE
- Explore jokes and funny content
- Browse different joke categories
- Like your favourite jokes

### 📖 DREAMVERSE
- Interactive storytelling experience
- Make choices and explore different story paths
- Discover different endings

### 🎨 CREATEVERSE
- Create personalized wallpapers
- Customize text, colours and backgrounds
- Download your creations

### 🧘 CALMVERSE
- Guided breathing exercises
- Multiple relaxation sessions
- Timer and progress tracking

### 🌍 TOGETHERVERSE
- Discover communities
- Join and leave groups
- Create posts
- Like and comment on posts

### 🏆 REWARDVERSE
- Designed for achievements, rewards and progress tracking
- Planned for future development

---

## 🛠️ Tech Stack

**Frontend**
- React.js
- Vite
- JavaScript
- CSS
- Axios
- Framer Motion
- Lucide React

**Backend**
- Python
- FastAPI
- REST API

**Database**
- PostgreSQL
- SQLAlchemy

---

## 📁 Project Structure

```text
JOYVERSE/
│
├── backend/
│   └── app/
│       ├── api/
│       ├── core/
│       ├── database/
│       ├── models/
│       ├── schemas/
│       ├── services/
│       ├── ai/
│       ├── games/
│       ├── websocket/
│       └── main.py
│
├── frontend/
│   ├── public/
│   └── src/
│       ├── App.jsx
│       ├── App.css
│       ├── Dreamverse.jsx
│       ├── Createverse.jsx
│       ├── Calmverse.jsx
│       ├── Friendverse.jsx
│       └── Togetherverse.jsx
│
├── docs/
└── README.md
```

---

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/sinchupavisinchana-rgb/JOYVERSE.git
cd JOYVERSE
```

### 2. Run the frontend

```bash
cd frontend
npm install
npm install axios lucide-react framer-motion
npm run dev
```

Open the local URL displayed in your terminal.

### 3. Run the backend

Open another terminal:

```bash
cd backend
python -m venv .venv
```

Activate the virtual environment on Windows:

```powershell
.\.venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
pip install fastapi "uvicorn[standard]" sqlalchemy "psycopg[binary]" pydantic-settings python-dotenv pyjwt "pwdlib[argon2]" python-multipart
```

Start the backend:

```bash
cd app
python -m uvicorn main:app --reload
```

Backend API:

```text
http://127.0.0.1:8000
```

API documentation:

```text
http://127.0.0.1:8000/docs
```

---

## 🔮 Future Enhancements

- Real AI-powered companions
- Multiplayer games
- Real-time chat using WebSockets
- User registration and authentication
- PostgreSQL-backed social communities
- Global leaderboards and XP system
- Achievement