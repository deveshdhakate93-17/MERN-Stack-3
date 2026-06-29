# 🚀 ProductHub — Modern Product Management Dashboard

A full-stack CRUD web application built with the MERN stack featuring a stunning glassmorphism UI, dark/light themes, animated backgrounds, and comprehensive product management.

![ProductHub](https://img.shields.io/badge/ProductHub-v1.0-6366F1?style=for-the-badge)
![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react)
![Node.js](https://img.shields.io/badge/Node.js-Express-339933?style=for-the-badge&logo=nodedotjs)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?style=for-the-badge&logo=mongodb)

## ✨ Features

- **Full CRUD Operations** — Create, Read, Update, Delete products
- **Dashboard Stats** — Total products, categories, revenue, avg price
- **Search & Filter** — Debounced search, category pills, sort options
- **Dark/Light Mode** — Persisted in localStorage
- **Glassmorphism UI** — Modern SaaS-style design with frosted glass cards
- **Animated Background** — 4 floating gradient orbs + grid overlay
- **Skeleton Loading** — Shimmer loading states (not spinners)
- **Form Validation** — Inline error messages with real-time clearing
- **Toast Notifications** — Success/error toasts for all operations
- **Spring Animations** — Framer Motion transitions throughout
- **Responsive Design** — Mobile, tablet, and desktop layouts
- **Indian Locale** — Prices displayed in ₹ with proper formatting

## 🛠️ Tech Stack

### Backend
- **Node.js** + **Express.js** — REST API server
- **MongoDB** + **Mongoose** — Database & ODM
- **CORS** + **dotenv** — Middleware

### Frontend
- **React 18** + **Vite** — UI framework & build tool
- **React Router DOM v6** — Client-side routing
- **Axios** — HTTP client with interceptors
- **Framer Motion** — Animations
- **React Icons** — Icon library (Feather icons)
- **React Toastify** — Notifications

## 📁 Project Structure

```
producthub/
├── backend/
│   ├── controllers/productController.js
│   ├── models/Product.js
│   ├── routes/productRoutes.js
│   ├── .env
│   ├── seed.js
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── BackgroundCanvas.jsx
│   │   │   ├── DeleteModal.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── ProductCard.jsx
│   │   │   ├── ProductForm.jsx
│   │   │   └── SkeletonGrid.jsx
│   │   ├── context/ThemeContext.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Products.jsx
│   │   │   ├── AddProduct.jsx
│   │   │   ├── EditProduct.jsx
│   │   │   └── ProductDetails.jsx
│   │   ├── services/api.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js v18+
- MongoDB (local or Atlas)

### Backend Setup

```bash
cd producthub/backend
npm install

# (Optional) Seed database with 18 demo products
node seed.js

# Start development server
npm run dev
# → http://localhost:5000
```

### Frontend Setup

```bash
cd producthub/frontend
npm install

# Start development server
npm run dev
# → http://localhost:3000
```

### Environment Variables

Edit `backend/.env`:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/producthub
```

For MongoDB Atlas, replace `MONGO_URI` with your connection string.

## 📡 API Endpoints

| Method | Endpoint                | Description          |
|--------|-------------------------|----------------------|
| GET    | `/api/products`         | All products (with query params) |
| GET    | `/api/products/stats`   | Dashboard statistics |
| GET    | `/api/products/:id`     | Single product       |
| POST   | `/api/products`         | Create product       |
| PUT    | `/api/products/:id`     | Update product       |
| DELETE | `/api/products/:id`     | Delete product       |

### Query Parameters (GET /api/products)
| Param    | Type   | Description              |
|----------|--------|--------------------------|
| search   | string | Search by name           |
| category | string | Filter by category       |
| sortBy   | string | Sort field (price, name, createdAt) |
| order    | string | asc or desc              |
| page     | number | Page number              |
| limit    | number | Items per page           |

## 🎨 Design System

- **Fonts**: Space Grotesk (display) + Inter (body)
- **Theme**: Glassmorphism with backdrop-filter blur
- **Colors**: Indigo/Purple/Cyan accent palette
- **Animations**: Floating orbs, card hover, spring modals
- **Responsive**: 3 breakpoints (mobile/tablet/desktop)

## 📝 License

MIT
