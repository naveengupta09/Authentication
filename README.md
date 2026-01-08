# 🔐 Authentication System (React.js + Node.js)

A full-stack **Login & Registration System** built using **React.js**, **Node.js**, **Express**, **MongoDB**, and **JWT Authentication**.  
This project fulfills all the given task requirements, including secure authentication, protected routes, and a user dashboard.

---

## 📌 Task Description

### Task:
Create a login and registration system using **React.js** and **Node.js**.

### Requirements Fulfilled:
- Login & Registration forms in React.js
- Backend APIs using Node.js & MongoDB
- JWT authentication
- Protected dashboard page
- User table displayed after login
- User cannot access dashboard without authentication

---

## ✅ Features Implemented

- 🔐 User Registration & Login
- 🧾 Fields: Name, Date of Birth, Email, Password
- 🔑 JWT-based Authentication
- 🍪 Token stored securely (HTTP-only cookies)
- 🛡️ Protected Routes
- 📊 Dashboard with static user table
- 🌙 Light & Dark Mode UI
- 🚫 Unauthorized access prevention

---

## 🖼️ Screenshots

### Login Page
![Login Page](screenshots/login.png)

### Register Page
![Register Page](screenshots/register.png)

### Dashboard (Light Mode)
![Dashboard Light](screenshots/dashboard.png)

### Dashboard (Dark Mode)
![Dashboard Dark](screenshots/dashboard-dark.png)

### Users Table
![Users Table](screenshots/users.png)

---

## 🏗️ Project Structure

```md
Authentication
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   └── userController.js
│   │   ├── middleware/
│   │   │   └── authMiddleware.js
│   │   ├── models/
│   │   │   └── User.js
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   └── userRoutes.js
│   │   ├── seeds/
│   │   │   └── user.js
│   │   ├── services/
│   │   ├── utils/
│   │   │   └── tokenUtils.js
│   │   └── server.js
│   ├── .env
│   ├── db.js
│   ├── index.js
│   ├── package-lock.json
│   └── package.json
├── frontend/
│   ├── public/
│   │   ├── avatar-alphabets/
│   │   └── vite.svg
│   ├── src/
│   │   ├── assets/
│   │   │   └── react.svg
│   │   ├── components/
│   │   │   ├── ui/
│   │   │   │   ├── alert.jsx
│   │   │   │   ├── avatar.jsx
│   │   │   │   ├── badge.jsx
│   │   │   │   ├── button.jsx
│   │   │   │   ├── card.jsx
│   │   │   │   ├── input.jsx
│   │   │   │   ├── label.jsx
│   │   │   │   ├── popover.jsx
│   │   │   │   ├── select.jsx
│   │   │   │   ├── sonner.jsx
│   │   │   │   ├── table.jsx
│   │   │   │   ├── tabs.jsx
│   │   │   │   └── tooltip.jsx
│   │   │   ├── AuthUserAvatar.jsx
│   │   │   ├── Header.jsx
│   │   │   ├── mode-toggle.jsx
│   │   │   ├── ProtectedRoute.jsx
│   │   │   ├── theme-provider.jsx
│   │   │   └── TooltipWrapper.jsx
│   │   ├── constant/
│   │   │   └── avatarPlaceholder.js
│   │   ├── lib/
│   │   │   └── utils.js
│   │   ├── pages/
│   │   │   ├── DashboardPage.jsx
│   │   │   ├── LoginPage.jsx
│   │   │   ├── NotFound.jsx
│   │   │   └── RegisterPage.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── stores/
│   │   │   ├── authStore.js
│   │   │   └── userStore.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .gitignore
│   ├── components.json
│   ├── eslint.config.js
│   ├── index.html
│   ├── jsconfig.json
│   ├── package-lock.json
│   ├── package.json
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   └── vite.config.js
├── screenshots/
│   ├── dashboard-dark.png
│   ├── dashboard.png
│   ├── login.png
│   ├── register.png
│   └── users.png
├── .gitignore
├── package.json
└── README.md
```

---

## 🔑 Authentication Routes (`/api/auth`)

| Method | Endpoint | Access | Description |
|------|--------|--------|-------------|
| POST | `/api/auth/register` | Public | Register a new user |
| POST | `/api/auth/login` | Public | Login user |
| POST | `/api/auth/logout` | Public | Logout user and clear auth cookie |
| GET  | `/api/auth/profile` | Protected | Get logged-in user profile |

### 📌 Notes
- JWT token is generated after successful login or registration
- Token is stored securely in **HTTP-only cookies**
- `/profile` route is protected using authentication middleware

---

## 👤 User Routes (`/api/user`)

> ⚠️ All user routes are **protected** and require authentication

| Method | Endpoint | Access | Description |
|------|--------|--------|-------------|
| GET | `/api/user` | Protected | Get all users |
| GET | `/api/user/:id` | Protected | Get user by ID |
| DELETE | `/api/user/:id` | Protected | Delete user by ID |

---

## 🛡️ Route Protection

- Protected routes use `authMiddleware`
- Requests without a valid JWT cookie are rejected
- Unauthorized users receive `401 Not Authorized`

---

## 🔐 Authentication Flow

1. User registers or logs in
2. Backend validates credentials
3. JWT token is generated
4. Token is stored in **HTTP-only cookie**
5. Protected routes verify token from cookies
6. Authorized users can access dashboard & user APIs

---

## 🧩 User Model Fields

| Field | Type | Required |
|----|----|---------|
| name | String | ✅ |
| dateOfBirth | Date | ✅ |
| email | String | ✅ |
| password | String (hashed) | ✅ |

## 🛠️ Tech Stack

### 🎨 Frontend (React + Vite)

| Category | Technology / Library | Purpose |
|-------|----------------------|--------|
| Framework | React.js (v19) | UI development |
| Build Tool | Vite | Fast development & bundling |
| Routing | React Router DOM | Client-side routing |
| State Management | Zustand | Global state management |
| Data Fetching | Axios | API communication |
| Forms | React Hook Form | Form handling & validation |
| UI Components | Radix UI | Accessible UI primitives |
| Icons | Lucide React | Icon library |
| Theme | Next Themes | Dark / Light mode |
| Notifications | Sonner | Toast notifications |
| Styling | Tailwind CSS | Utility-first CSS |
| Animation | tailwindcss-animate | UI animations |
| Utilities | clsx, class-variance-authority | Conditional styling |
| Dev Tools | ESLint | Code quality & linting |

---

### ⚙️ Backend (Node.js + Express)

| Category | Technology / Library | Purpose |
|-------|----------------------|--------|
| Runtime | Node.js | Server environment |
| Framework | Express.js | API & server framework |
| Database | MongoDB | NoSQL database |
| ODM | Mongoose | MongoDB object modeling |
| Authentication | JSON Web Token (JWT) | Secure authentication |
| Password Hashing | bcryptjs | Encrypt user passwords |
| Cookies | cookie-parser | Handle HTTP-only cookies |
| Security | CORS | Cross-origin resource sharing |
| Environment | dotenv | Environment variables |
| Logging | Ora | CLI logging & spinners |
| Dev Tool | Nodemon | Auto-restart server |

---

## 🧩 Architecture Overview

- Frontend communicates with backend via REST APIs
- JWT stored securely in HTTP-only cookies
- Protected routes enforced using middleware
- MongoDB stores user data securely
