🌐 Blog To Go — MERN Full-Stack Blog Platform

A modern and fully functional MERN Stack Blogging Application with user authentication, admin controls, blog posting, likes, comments, banning system, and a beautiful gradient UI.

This project provides a complete end-to-end blogging platform where users can create accounts, publish blogs, interact with posts, and admins can manage users.

🚀 Features
👤 Authentication

Register & Login with JWT

Password hashing using bcrypt

Role-based access: User / Admin

Banned user protection

📝 Blog Features

Create / Edit / Delete blog posts

Like / Unlike posts

Add comments

Search blogs by:

Title

Author

Tags

📊 User Dashboard

Total posts

Total likes

Total comments

Personalized stats cards

🛠 Admin Panel

View all users

Promote user → Admin

Demote admin → User

Ban / Unban users

Delete users

🎨 UI/UX

Fully responsive

Modern gradient UI

Tailwind CSS

Polished Navbar, Footer, Cards

Smooth hover & transition effects

🖥 Tech Stack
Frontend

React.js

React Router

Tailwind CSS

Axios

Backend

Node.js

Express.js

MongoDB Atlas

JWT Authentication

Mongoose ORM

📁 Project Structure
📦 MERN-Blog-App
├── 📁 backend
│   ├── controllers
│   ├── models
│   ├── routes
│   ├── middleware
│   ├── config
│   └── server.js
│
├── 📁 frontend
│   ├── src
│   │   ├── components
│   │   ├── pages
│   │   ├── context
│   │   ├── api
│   │   └── App.js
│   └── tailwind.config.js
│
└── README.md

⚙️ Environment Variables

Create a .env file inside backend:

MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
PORT=5000


🛠️ Installation & Setup
1️⃣ Clone the repository
git clone https://github.com/yourusername/blog-to-go.git
cd blog-to-go

🔧 Backend Setup
cd backend
npm install
npm start


The backend will run on:
📌 http://localhost:5000

🎨 Frontend Setup
cd frontend
npm install
npm start


Runs on:
📌 http://localhost:3000

🔐 Default Admin Setup

Create an Admin manually from MongoDB:

{
  "name": "Admin",
  "email": "admin@gmail.com",
  "password": "hashedPassword",
  "role": "admin"
}

🧪 API Routes Overview
🔑 Auth
POST /api/auth/register
POST /api/auth/login

📝 Posts
GET /api/posts
POST /api/posts
PUT /api/posts/:id
DELETE /api/posts/:id
POST /api/posts/:id/like
POST /api/posts/:id/comment

🛠 Admin
GET /api/admin/users
PUT /api/admin/ban/:id
PUT /api/admin/promote/:id
PUT /api/admin/demote/:id
DELETE /api/admin/delete/:id


Admin ID and Password:

email : adminParshav@gmail.com  
password : 123456


⭐ If you like this project, give it a star!

Your stars motivate me to build more awesome projects ⭐

👨‍💻 Developed By

Parshav & Team


