# مَسوَدة AI — تطبيق ملاحظات ذكي
# Maswada AI — Smart Note-Taking App

<p>
  <a href="#english">🇬🇧 English</a> &nbsp;|&nbsp;
  <a href="#arabic">🇸🇦 العربية</a>
</p>

---

<a name="english"></a>

## 🇬🇧 English

A full-stack note-taking web application with automatic Arabic RTL support, built with React 19 and Express.js.

### ✨ Features

- 🔐 **Authentication** — Secure sign-in and sign-up via Clerk
- 📝 **Notes Management** — Full CRUD: create, read, update, and delete notes
- ↔️ **Automatic RTL/LTR** — Detects Arabic text and switches direction automatically
- 💾 **Auto-Save** — Notes are saved automatically with a live status indicator
- 🎨 **Modern UI** — Dark-themed interface built with Tailwind CSS v4

---

### 🛠️ Tech Stack

#### Backend
| Technology | Role |
|------------|------|
| Node.js + TypeScript | Runtime |
| Express.js | API framework |
| SQLite + Sequelize ORM | Database |
| Clerk | Authentication & token verification |
| Zod | Request validation |

#### Frontend
| Technology | Role |
|------------|------|
| React 19 + TypeScript | UI framework |
| Vite | Build tool |
| React Router v7 | Client-side routing |
| Clerk | User authentication |
| Tailwind CSS v4 | Styling |
| Radix UI | Accessible UI components |

---

### 📁 Project Structure

```
maswada-ai/
├── backend/
│   ├── src/
│   │   ├── config/          # Environment configuration
│   │   ├── db/              # Database setup & sync script
│   │   ├── models/          # Sequelize models
│   │   ├── middlewares/     # Auth & error handling
│   │   ├── routes/          # API routes (notes, auth)
│   │   ├── services/        # Business logic layer
│   │   ├── validators/      # Zod schemas
│   │   ├── app.ts           # Express app setup
│   │   └── server.ts        # Server entry point
│   ├── .env.example         # ← copy this to .env (never commit .env)
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── App.tsx              # Main app with routing
│   │   │   ├── layout/              # Header, Footer, AppLayout
│   │   │   └── pages/               # HomePage, NoteDetailPage, SignIn/Up, NotFound
│   │   ├── components/
│   │   │   ├── common/              # GlassCard, DeleteDialog
│   │   │   ├── note/                # AutoSaveIndicator
│   │   │   └── ui/                  # Radix UI components
│   │   ├── hooks/
│   │   │   ├── useNotesAPI.ts       # Notes API calls
│   │   │   └── useAutoSave.ts       # Auto-save logic
│   │   ├── lib/
│   │   │   └── utils.ts             # cn(), detectTextDirection()
│   │   ├── types/                   # TypeScript definitions
│   │   ├── main.tsx
│   │   └── index.css
│   └── package.json
│
└── README.md
```

---

### 🚀 Quick Start

#### Prerequisites
- Node.js 18+
- A [Clerk](https://clerk.com) account (free tier)

#### Backend

```bash
cd backend
npm install
cp .env.example .env
# Fill in your keys in .env — do NOT commit this file
npm run db:sync
npm run dev
```

Server runs at: `http://localhost:3001`

#### Frontend

```bash
cd frontend
npm install
# Create .env from .env.example and add your keys — do NOT commit this file
npm run dev
```

App runs at: `http://localhost:5173`

---

### ⚙️ Environment Variables

> ⚠️ **Never commit `.env` files.** Copy `.env.example` and fill in your own values locally.

**`backend/.env.example`** — required keys:
```
PORT
NODE_ENV
FRONTEND_ORIGIN
CLERK_PUBLISHABLE_KEY
CLERK_SECRET_KEY
SQLITE_PATH
```

**`frontend/.env`** — required keys:
```
VITE_CLERK_PUBLISHABLE_KEY
VITE_API_BASE_URL
```

---

### 📡 API Endpoints

#### Public
```
GET  /health
```

#### Notes (requires Bearer token)
```
GET    /api/notes
POST   /api/notes
GET    /api/notes/:id
PATCH  /api/notes/:id
DELETE /api/notes/:id
```

---

### 🗄️ Data Model

```typescript
interface Note {
  id: string;           // UUID
  userId: string;       // Clerk user ID
  title: string;
  content: string;
  createdAt: Date;
  updatedAt: Date;
}
```

---

### 📜 License

MIT

---
---

<a name="arabic"></a>

## 🇸🇦 العربية

تطبيق ويب متكامل لإدارة الملاحظات مع دعم اتجاه النص العربي RTL تلقائياً، مبني على React 19 و Express.js.

### ✨ المميزات

- 🔐 **المصادقة** — تسجيل دخول وتسجيل حساب آمن عبر Clerk
- 📝 **إدارة الملاحظات** — CRUD كامل: إنشاء، قراءة، تعديل، وحذف الملاحظات
- ↔️ **RTL/LTR تلقائي** — يكشف النص العربي ويضبط الاتجاه تلقائياً
- 💾 **الحفظ التلقائي** — الملاحظات تُحفظ تلقائياً مع مؤشر حالة مباشر
- 🎨 **واجهة حديثة** — تصميم داكن مع Tailwind CSS v4

---

### 🛠️ التقنيات المستخدمة

#### Backend
| التقنية | الدور |
|---------|-------|
| Node.js + TypeScript | بيئة التشغيل |
| Express.js | إطار عمل الـ API |
| SQLite + Sequelize ORM | قاعدة البيانات |
| Clerk | المصادقة والتحقق من التوكن |
| Zod | التحقق من صحة البيانات |

#### Frontend
| التقنية | الدور |
|---------|-------|
| React 19 + TypeScript | إطار عمل الواجهة |
| Vite | أداة البناء |
| React Router v7 | التوجيه من جانب العميل |
| Clerk | مصادقة المستخدم |
| Tailwind CSS v4 | التنسيق |
| Radix UI | مكونات UI قابلة للوصول |

---

### 🚀 تشغيل المشروع

#### المتطلبات
- Node.js 18+
- حساب [Clerk](https://clerk.com) (مجاني)

#### Backend

```bash
cd backend
npm install
cp .env.example .env
# أضف مفاتيحك في .env — لا ترفع هذا الملف على GitHub أبداً
npm run db:sync
npm run dev
```

الخادم يعمل على: `http://localhost:3001`

#### Frontend

```bash
cd frontend
npm install
# أنشئ .env من .env.example وأضف مفاتيحك — لا ترفع هذا الملف على GitHub أبداً
npm run dev
```

التطبيق يعمل على: `http://localhost:5173`

---

### ⚙️ متغيرات البيئة

> ⚠️ **لا ترفع ملفات `.env` أبداً على GitHub.** انسخ `.env.example` وأضف قيمك الخاصة محلياً فقط.

**`backend/.env.example`** — المفاتيح المطلوبة:
```
PORT
NODE_ENV
FRONTEND_ORIGIN
CLERK_PUBLISHABLE_KEY
CLERK_SECRET_KEY
SQLITE_PATH
```

**`frontend/.env`** — المفاتيح المطلوبة:
```
VITE_CLERK_PUBLISHABLE_KEY
VITE_API_BASE_URL
```

---

### 📡 API Endpoints

#### عام
```
GET  /health
```

#### الملاحظات (يتطلب Bearer Token)
```
GET    /api/notes
POST   /api/notes
GET    /api/notes/:id
PATCH  /api/notes/:id
DELETE /api/notes/:id
```

---

### 🗄️ نموذج البيانات

```typescript
interface Note {
  id: string;           // UUID
  userId: string;       // Clerk user ID
  title: string;
  content: string;
  createdAt: Date;
  updatedAt: Date;
}
```

---

### 📜 الرخصة

MIT
