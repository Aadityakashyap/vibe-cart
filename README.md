# 🛒 Mock E-Commerce Cart – Vibe Commerce

## 📦 Overview

This is a full-stack shopping cart application. It demonstrates core e-commerce flows including product listing, cart management, and mock checkout. The app integrates a React+Vite frontend with a Node/Express backend and MongoDB for data persistence.

---

## 🧰 Tech Stack

| Layer    | Technology        |
| -------- | ----------------- |
| Frontend | React + Vite      |
| Backend  | Node.js + Express |
| Database | MongoDB           |
| APIs     | REST              |

---

## 🚀 Features

### 🔙 Backend APIs

- `GET /api/products` – Fetch 5–10 mock products (`id`, `name`, `price`)
- `POST /api/cart` – Add item to cart `{ productId, qty }`
- `DELETE /api/cart/:id` – Remove item from cart
- `GET /api/cart` – Retrieve cart items and total
- `POST /api/checkout` – Submit cart and return mock receipt `{ total, timestamp }`

### 🖥️ Frontend (React)

- Product grid with “Add to Cart” buttons
- Cart view with item list, quantity controls, remove buttons, and total price
- Checkout form with name/email input and receipt modal on submission
- Persistent cart and mock user data, error handling across UI and API

---

## 🛠️ Setup Instructions

### 1. Clone the Repo

```bash
git clone CURRENT DIRECTORY
cd vibe-cart
```

### 2. Backend Setup

```bash
cd backend
npm install
# Configure MongoDB in .env and other .env variable
npm start
```

### 3. Frontend Setup

```bash
cd frontend
npm install
npm start
```

### 4. API Endpoints

Ensure the backend is running on `http://localhost:5000` and frontend on `http://localhost:5173`. APIs are prefixed with `/api`.
