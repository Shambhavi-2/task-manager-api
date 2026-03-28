# 🚀 Task Manager API

A fully functional backend REST API for managing tasks with secure user authentication built using Node.js, Express, and MongoDB.

---

## 🛠️ Tech Stack

* Node.js
* Express.js
* MongoDB (Mongoose)
* JSON Web Token (JWT)
* Bcrypt.js

---

## ✨ Features

* 🔐 User Registration & Login
* 🔑 Secure Authentication using JWT
* 🔒 Password Hashing with Bcrypt
* 📋 Create, Read, Update, Delete Tasks
* 🛡️ Protected Routes with Middleware
* 🌐 RESTful API design

---

## 📁 Project Structure

task-manager-api/
┣ controllers/
┣ models/
┣ routes/
┣ middleware/
┣ config/
┣ .env
┣ app.js

---

## ⚙️ Setup Instructions

### 1️⃣ Clone the repository

git clone https://github.com/Shambhavi-2/task-manager-api.git

---

### 2️⃣ Install dependencies

npm install

---

### 3️⃣ Create `.env` file

PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/taskmanager
JWT_SECRET=shambhavi123

---

### 4️⃣ Run the server

npx nodemon app.js

---

## 📌 API Endpoints

### 🔐 Auth Routes

POST /api/auth/register → Register user
POST /api/auth/login → Login user

---

### 📋 Task Routes (Protected)

GET /api/tasks → Get all tasks
POST /api/tasks → Create task
PUT /api/tasks/:id → Update task
DELETE /api/tasks/:id → Delete task

---

## 🧪 Testing

Test APIs using tools like Postman.

---

## 👩‍💻 Author

Shambhavi
B.Tech IT Student

---

## 🌟 Future Improvements

* Add frontend (React)
* Add task deadlines & priority
* Deploy on cloud (Render / Railway)
