# Food Delivery App (MERN Stack)

A full-stack **Food Delivery Web Application** built with the **MERN Stack** (MongoDB, Express.js, React, Node.js). The project features three separate modules: a **User Frontend**, an **Admin Dashboard**, and a **RESTful Backend API**.

> **Note:** The backend is hosted on Render's free tier, so the first request may take ~30–50 seconds to wake up from sleep mode.

---

## Live Links

- **User App (Frontend):** [food-del-frontend-kappa.vercel.app](https://food-del-frontend-kappa.vercel.app)
- **Admin Panel:** [food-delivery-admin-nu-liart.vercel.app](https://food-delivery-admin-nu-liart.vercel.app/)
- **Backend API:** [food-delivery-app-2-qkai.onrender.com](https://food-delivery-app-2-qkai.onrender.com)
- **GitHub Repository:** [github.com/shivamyadav-techy/food-delivery-app](https://github.com/shivamyadav-techy/food-delivery-app)

---

## Features

### User Panel (`frontend`)
- Browse food menu and filter items by category
- User authentication (Sign Up / Login with JWT)
- Add, update, and remove items from the shopping cart
- Place orders and track order status

### Admin Panel (`admin`)
- Add new food items with images and categories
- View and manage all listed food items
- View customer orders and update order status

### Backend API (`backend`)
- RESTful API built with Express.js and Node.js
- MongoDB Atlas database integration using Mongoose
- Secure authentication middleware and password hashing
- Image upload handling via Multer

---

## Tech Stack

- **Frontend:** React, Vite, React Router, Axios
- **Backend:** Node.js, Express.js, Mongoose, JWT
- **Database:** MongoDB Atlas
- **Deployment:** Vercel (Frontend & Admin), Render (Backend)

---

## Project Structure

```text
FOOD_DEL/
├── frontend/     # Customer-facing React application
├── admin/        # Admin dashboard React application
└── backend/      # Node.js / Express REST API server
    ├── config/       # Database configuration (db.js)
    ├── controllers/  # Route controllers
    ├── middleware/   # Authentication & upload middleware
    ├── models/       # Mongoose schemas
    ├── routes/       # API route definitions
    └── server.js     # Entry point
