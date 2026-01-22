# 🚀 Task Manager – Frontend (Angular)

A **modern Angular Task Manager frontend** built using **Angular Standalone Components**.
This application handles **authentication, route protection, JWT handling, and task CRUD UI** and connects to a backend via REST APIs.

---

## ✨ Features (Frontend)

### 🔐 Authentication UI

* Login & Signup pages
* Form validation (required, minlength)
* JWT token storage
* Logout functionality

### 🛡 Route Protection

* Angular `AuthGuard` to protect dashboard
* Unauthorized users redirected to login

### 📋 Task Management UI

* Create tasks
* View task list
* Edit tasks inline
* Delete tasks
* Empty state handling
* Real-time UI refresh after actions

### 🎨 UI & UX

* Clean & professional dashboard
* Responsive layout
* Edit / Cancel task flow
* Minimal & readable design

---

## 🛠 Tech Stack (Frontend Only)

* **Angular 17+**
* Standalone Components
* Angular Router
* HttpClient
* FormsModule (ngModel)
* JWT HTTP Interceptor
* SCSS Styling

---

## 📂 Folder Structure

```txt
src/app
│
├── auth
│   ├── login
│   │   ├── login.component.ts
│   │   ├── login.component.html
│   │   └── login.component.scss
│   │
│   ├── signup
│   │   ├── signup.component.ts
│   │   ├── signup.component.html
│   │   └── signup.component.scss
│   │
│   └── auth.service.ts
│
├── core
│   ├── guards
│   │   └── auth.guard.ts
│   │
│   └── interceptors
│       └── jwt.interceptor.ts
│
├── tasks
│   ├── task.service.ts
│   └── dashboard
│       ├── dashboard.component.ts
│       ├── dashboard.component.html
│       └── dashboard.component.scss
│
├── app.routes.ts
├── app.config.ts
└── app.component.html
```

---

## 🔄 Frontend Application Flow

1. User lands on **Login / Signup**
2. On successful login:

   * JWT token stored in `localStorage`
3. HTTP Interceptor attaches token to API calls
4. User redirected to **Dashboard**
5. User performs task CRUD actions
6. Logout clears token & redirects to login

---

## 🔐 Authentication Handling

* Token stored using `AuthService`
* `HttpInterceptorFn` attaches token:

  ```
  Authorization: Bearer <token>
  ```
* `AuthGuard` prevents unauthorized route access

---

## 🧭 Routing Overview

| Route      | Access    |
| ---------- | --------- |
| /login     | Public    |
| /signup    | Public    |
| /dashboard | Protected |

---

## ▶️ Running Frontend Locally

```bash
npm install
ng serve
```

Application runs at:

```
http://localhost:4200
```

---

## ⚙️ Environment Assumption

The frontend expects backend APIs running at:

```
http://localhost:8081
```

(Only API URLs are used — backend implementation is not part of this repo.)

---

## 🧪 Frontend Validations

* Empty input prevention
* Minimum password length
* Required fields check
* UI error messages
* Route access protection

---

## 🚀 Possible Improvements (Frontend)

* Loading spinners
* Toast notifications
* Task status toggle
* Pagination & search
* Dark mode
* Confirmation modal for delete

---

## 👨‍💻 Author

**Kunal Pal**
Frontend & Full Stack Developer

---
