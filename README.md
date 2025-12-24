# Investment Tracker

A full-stack web application for tracking and managing investment portfolios with real-time market data integration.

## 📋 Table of Contents

- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Features](#features)
- [API Documentation](#api-documentation)
- [Scalability](#scalability)
- [Contributing](#contributing)
- [License](#license)

## 🎯 Overview

Investment Tracker is a comprehensive application designed to help users manage and monitor their investment portfolios. The application provides user authentication, real-time market data, and a dashboard for viewing investment performance.

## 🛠 Tech Stack

### Backend
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB
- **Authentication:** JWT (JSON Web Tokens)
- **Security:** Helmet, bcryptjs
- **Validation:** Joi
- **Environment:** dotenv

### Frontend
- **Framework:** React 18
- **Build Tool:** Vite
- **Routing:** React Router v6
- **HTTP Client:** Axios
- **Styling:** CSS

## 📁 Project Structure

```
InvestmentTracker/
├── backend/
│   ├── src/
│   │   ├── server.js              # Main server entry point
│   │   ├── config/
│   │   │   └── db.js              # Database configuration
│   │   ├── controllers/
│   │   │   ├── authController.js  # Authentication logic
│   │   │   └── investmentController.js  # Investment management logic
│   │   ├── middlewares/
│   │   │   ├── authMiddleware.js  # JWT verification
│   │   │   └── errorMiddleware.js # Error handling
│   │   ├── models/
│   │   │   ├── User.js            # User schema
│   │   │   └── Investment.js      # Investment schema
│   │   ├── routes/
│   │   │   ├── authRoutes.js      # Auth endpoints
│   │   │   └── investmentRoutes.js # Investment endpoints
│   │   └── services/
│   │       └── marketService.js   # Market data integration
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── main.jsx               # React entry point
│   │   ├── App.jsx                # Main app component
│   │   ├── index.css              # Global styles
│   │   ├── components/
│   │   │   ├── Dashboard.jsx      # Main dashboard
│   │   │   └── Login.jsx          # Login component
│   │   └── context/
│   │       └── AuthContext.jsx    # Authentication context
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── Scalability.md                 # Architecture and scalability guide
└── README.md                       # This file
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- MongoDB (local or cloud instance)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd InvestmentTracker
   ```

2. **Install Backend Dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install Frontend Dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

### Environment Setup

Create a `.env` file in the `backend` directory with the following variables:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/investment-tracker
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRE=7d
NODE_ENV=development
```

### Running the Application

**Development Mode:**

Terminal 1 - Backend:
```bash
cd backend
npm run dev
```

Terminal 2 - Frontend:
```bash
cd frontend
npm run dev
```

**Production Mode:**

Backend:
```bash
cd backend
npm start
```

Frontend:
```bash
cd frontend
npm run build
npm run preview
```

## ✨ Features

- **User Authentication**
  - Sign up and login with email/password
  - Password hashing with bcryptjs
  - JWT-based token authentication

- **Investment Management**
  - Add, update, and delete investments
  - Track portfolio performance
  - Real-time market data integration

- **Dashboard**
  - View portfolio summary
  - Track investment metrics
  - Interactive UI with React

- **Security**
  - Helmet for HTTP headers
  - Input validation with Joi
  - CORS configuration

## 📡 API Documentation

### Authentication Endpoints

**POST /api/auth/register**
- Register a new user
- Body: `{ email, password, name }`

**POST /api/auth/login**
- Authenticate user
- Body: `{ email, password }`
- Returns: JWT token

### Investment Endpoints

**GET /api/investments**
- Get all investments for authenticated user
- Headers: `Authorization: Bearer <token>`

**POST /api/investments**
- Create new investment
- Headers: `Authorization: Bearer <token>`
- Body: `{ symbol, quantity, purchasePrice, ... }`

**PUT /api/investments/:id**
- Update investment
- Headers: `Authorization: Bearer <token>`

**DELETE /api/investments/:id**
- Delete investment
- Headers: `Authorization: Bearer <token>`

## 🏗 Scalability

For detailed information about scalability, microservices readiness, and architecture decisions, please refer to [Scalability.md](./Scalability.md).

### Key Scalability Features
- **Microservices Ready:** Modular architecture allows easy extraction into separate services
- **Horizontal Scaling:** Stateless JWT authentication enables load balancing
- **Caching Strategy:** Ready for Redis integration for market data and user sessions
- **Database:** MongoDB supports horizontal scaling through sharding

## 🤝 Contributing

1. Create a feature branch (`git checkout -b feature/AmazingFeature`)
2. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
3. Push to the branch (`git push origin feature/AmazingFeature`)
4. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 📧 Support

For support, email support@investmenttracker.com or open an issue in the repository.

---

**Last Updated:** December 2025
