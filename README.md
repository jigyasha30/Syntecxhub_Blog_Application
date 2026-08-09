# 📝 The Journal - Blog Application Backend

A RESTful backend API for **The Journal**, a full-stack Blog Application built with Node.js, Express.js, MongoDB, and JWT Authentication.

The backend provides authentication, blog CRUD operations, protected routes, and MongoDB database integration.

---

## 🚀 Features

- User Registration
- User Login
- JWT Authentication
- Protected Blog Routes
- Create Blog
- Get All Blogs
- Get Single Blog
- Update Blog
- Delete Blog
- MongoDB Atlas Database
- Password Hashing
- CORS Support
- Environment Variables
- REST API Architecture

---

## 🛠️ Technologies Used

- Node.js
- Express.js
- MongoDB
- MongoDB Atlas
- Mongoose
- JWT (JSON Web Token)
- bcryptjs
- dotenv
- CORS

---

## 📁 Project Structure

```text
blog-backend/
│
├── config/
│   └── db.js
│
├── controllers/
│
├── middleware/
│   └── authMiddleware.js
│
├── models/
│
├── routes/
│   ├── authRoutes.js
│   └── blogRoutes.js
│
├── .env
├── .gitignore
├── package.json
├── package-lock.json
└── server.js
