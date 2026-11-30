# Sakhi Care AI

## Multilingual AI-Powered Maternal Healthcare Platform

A production-quality, responsive maternal healthcare web application supporting Kannada, Hindi, Tamil, Telugu, and English.

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- MongoDB Atlas account (or local MongoDB)
- Google Gemini API key (optional — app runs in demo mode without it)

### 1. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your MONGODB_URI and GEMINI_API_KEY
npm run dev
```

Backend runs on: `http://localhost:5000`

### 2. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on: `http://localhost:5173`

---

## 🔑 Demo Accounts

| Role | Email | Password |
|------|-------|----------|
| **User** | vijaya@example.com | User@123 |
| **Admin** | admin@sakhicare.ai | Admin@123 |

---

## 📁 Project Structure

```
SakhiAI/
├── frontend/        # Vite + React + Tailwind CSS
│   └── src/
│       ├── pages/
│       │   ├── public/    # Home, About, Features, etc.
│       │   ├── user/      # Dashboard, AI, Symptoms, etc.
│       │   └── admin/     # Admin dashboard
│       ├── components/    # Reusable UI components
│       └── context/       # Auth & Language contexts
│
└── backend/         # Node.js + Express + MongoDB
    └── src/
        ├── models/        # Mongoose schemas
        ├── routes/        # API endpoints
        └── middleware/    # Auth, admin, error handling
```

---

## 🌐 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login |
| GET | `/api/auth/me` | Get current user |
| POST | `/api/ai/chat` | AI chat with Gemini |
| GET | `/api/ai/conversations` | Chat history |
| POST | `/api/symptoms/check` | Symptom checker |
| GET | `/api/symptoms/list` | List all symptoms |
| POST | `/api/claims/check` | Misinformation check |
| GET | `/api/resources` | List resources |
| POST | `/api/resources` | Create resource (admin) |
| GET | `/api/admin/stats` | Admin statistics |
| GET | `/api/admin/analytics` | Usage analytics |
| GET | `/api/admin/users` | List users (admin) |

---

## 🏥 Medical Disclaimer

Sakhi Care AI is an educational health information platform. It does not provide medical diagnosis or replace professional healthcare advice. Always consult a qualified healthcare provider for medical decisions.

**Emergency:** Call **108** (India) for obstetric emergencies.

---

## 🌸 Design System

- **Primary:** Cream `#FFF8F0` + Pink `#F9C7DB`
- **Accent:** Rose Mauve `#C77BA7` + Deep Rose `#A84E78`
- **Nature:** Sage Green `#88A989` + Beige `#FCEFD9`
- **Headings:** Playfair Display
- **Body:** Inter
