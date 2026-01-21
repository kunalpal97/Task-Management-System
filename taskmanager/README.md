# Task Manager Backend (Spring Boot + JWT)

A secure **Task Management REST API** built using **Spring Boot**, **JWT authentication**, and **H2 database**. Users can sign up, log in, and manage their own tasks (create, read, update, delete). Each task is **user-isolated** and protected via JWT.

---

## 🚀 Features

- User Signup & Login
- JWT-based Authentication (Stateless)
- Secure Task CRUD (Create / Read / Update / Delete)
- User-wise Data Isolation (one user cannot access another user’s tasks)
- Logout endpoint (client-side token removal)
- In-memory H2 Database
- Clean layered architecture (Controller → Service → Repository)

---

## 🛠️ Tech Stack

- **Backend:** Java 17, Spring Boot
- **Security:** Spring Security, JWT (jjwt)
- **Database:** H2 (in-memory)
- **ORM:** Spring Data JPA / Hibernate
- **Build Tool:** Maven
- **Testing:** Postman

---

## 📁 Project Structure

```
com.intellectsia.taskmanager
 ├── controller
 │    ├── AuthController.java
 │    └── TaskController.java
 ├── service
 │    ├── UserService.java
 │    ├── TaskService.java
 │    └── CustomUserDetailsService.java
 ├── repository
 │    ├── UserRepository.java
 │    └── TaskRepository.java
 ├── entity
 │    ├── User.java
 │    └── Task.java
 ├── dto
 │    ├── SignupRequest.java
 │    ├── LoginRequest.java
 │    └── TaskRequest.java
 ├── security
 │    ├── SecurityConfig.java
 │    ├── JwtUtil.java
 │    └── JwtAuthenticationFilter.java
 └── TaskmanagerApplication.java
```

---

## 🔐 Authentication Flow (JWT)

1. User logs in with email & password
2. Server generates a **JWT token**
3. Client stores the token (e.g., localStorage)
4. For protected APIs, client sends:
   
   ```
   Authorization: Bearer <JWT_TOKEN>
   ```

5. Backend validates token and identifies the user

> **Note:** JWT is stateless; logout is handled by deleting the token on the client side.

---

## 🔑 API Endpoints

### 🧑 Auth APIs

#### Signup
```
POST /api/auth/register
```
```json
{
  "name": "Kunal",
  "email": "kunal@gmail.com",
  "password": "123456"
}
```

#### Login
```
POST /api/auth/login
```
```json
{
  "email": "kunal@gmail.com",
  "password": "123456"
}
```
Response:
```json
{
  "token": "<JWT_TOKEN>"
}
```

#### Logout
```
POST /api/auth/logout
```
Response:
```
Logout successful
```

---

### 📝 Task APIs (Protected)

> All task APIs require:
```
Authorization: Bearer <JWT_TOKEN>
```

#### Create Task
```
POST /api/tasks
```
```json
{
  "title": "Learn Spring Boot",
  "description": "JWT + Security"
}
```

#### Get All Tasks (Logged-in User)
```
GET /api/tasks
```

#### Update Task
```
PUT /api/tasks/{id}
```
```json
{
  "title": "Updated Title",
  "description": "Updated Description"
}
```

#### Delete Task
```
DELETE /api/tasks/{id}
```

---

## 🗄️ Database (H2)

- In-memory SQL database
- Tables auto-created using JPA/Hibernate
- Each task stores a `user_id` foreign key

Optional (if enabled):
```
http://localhost:8081/h2-console
```

---

## ▶️ How to Run the Project

1. Clone the repository
2. Open project in VS Code / IntelliJ
3. Ensure Java 17 and Maven are installed
4. Run the application:
   ```
   mvn spring-boot:run
   ```
5. Server starts on:
   ```
   http://localhost:8081
   ```

---

## 🧠 Key Design Decisions

- **JWT Authentication:** Chosen for stateless, scalable security
- **Client-side Logout:** Industry-standard approach for JWT
- **Service Layer Validation:** Ownership checks prevent unauthorized access
- **DTOs:** Used to keep API contracts clean and secure

---
<!-- ## 🎯 Interview Explanation (Short)

> "I built a Spring Boot backend with JWT-based authentication where users can manage their own tasks. All task APIs are secured and user-isolated. JWT is validated on every request using a custom filter, and authorization checks ensure users cannot access or modify others’ data."

--- -->

## 👤 Author

**Kunal Pal**

---

