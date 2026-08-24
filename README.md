# 🏋️ Gym Reborn

> A full-stack gym management platform built to simplify membership management, workout planning, communication, and day-to-day gym operations.

[![Live Demo](https://img.shields.io/badge/Live-Demo-success?style=for-the-badge)](https://gym-reborn.vercel.app/)
[![Frontend](https://img.shields.io/badge/Frontend-React%2019-blue?style=for-the-badge\&logo=react)](https://react.dev/)
[![Backend](https://img.shields.io/badge/Backend-Node.js%20%2B%20Express-black?style=for-the-badge\&logo=node.js)](https://nodejs.org/)
[![Database](https://img.shields.io/badge/Database-PostgreSQL-316192?style=for-the-badge\&logo=postgresql)](https://www.postgresql.org/)

---

## 🚀 Overview

**Gym Reborn** is a full-stack web application designed to provide a centralized platform for managing gym operations and member activities.

The application follows a modern **client-server architecture**, with a React-based frontend communicating with a RESTful Express backend and PostgreSQL database.

The project focuses on building a practical production-style application with:

* Secure authentication
* User management
* Gym-related workflows
* REST API integration
* PostgreSQL database connectivity
* Email communication
* Scheduled background tasks
* Input validation
* Security middleware
* Responsive frontend UI

---

## ✨ Key Features

### 🔐 Authentication & Security

* User authentication using JWT
* Password hashing using bcrypt
* HTTP cookie handling
* Protected backend resources
* Request validation
* Helmet security middleware
* CORS configuration

### 👤 User Management

* User registration and authentication
* User profile management
* Secure session handling
* Role-based application workflows

### 🏋️ Gym Management

* Gym-focused user workflows
* Workout and fitness-related functionality
* Structured application pages
* Organized frontend components

### 📧 Email & Notifications

The backend integrates email functionality using:

* Nodemailer
* Brevo

This allows the application to support transactional communication and automated notifications.

### ⏰ Scheduled Tasks

The backend uses `node-cron` for scheduled/background operations.

This provides a foundation for automating recurring application tasks such as notifications, reminders, and maintenance jobs.

### 🛡️ Backend Validation

API requests are validated using **Express Validator** to help prevent invalid data from reaching the application logic.

---

# 🏗️ System Architecture

```text
                        ┌──────────────────────────┐
                        │      User / Browser       │
                        └────────────┬─────────────┘
                                     │
                                     ▼
                        ┌──────────────────────────┐
                        │      React Frontend      │
                        │                          │
                        │ React 19                 │
                        │ React Router             │
                        │ Axios                    │
                        │ Bootstrap                │
                        └────────────┬─────────────┘
                                     │
                                REST API
                                     │
                                     ▼
                        ┌──────────────────────────┐
                        │     Express Backend      │
                        │                          │
                        │ Authentication           │
                        │ Controllers              │
                        │ Routes                   │
                        │ Middleware               │
                        │ Validation               │
                        │ Security                 │
                        └────────────┬─────────────┘
                                     │
                                     ▼
                        ┌──────────────────────────┐
                        │       PostgreSQL         │
                        │         Database         │
                        └──────────────────────────┘

                              External Services
                                     │
                     ┌───────────────┴───────────────┐
                     ▼                               ▼
                  Brevo                         Nodemailer
               Email Service                  Email Delivery
```

---

# 🛠️ Tech Stack

## Frontend

| Technology      | Purpose                |
| --------------- | ---------------------- |
| React 19        | User interface         |
| Vite            | Frontend build tool    |
| React Router    | Client-side routing    |
| Axios           | REST API communication |
| Bootstrap       | Responsive UI          |
| Bootstrap Icons | UI icons               |

The current frontend dependencies are defined in the project's `client/package.json`.

## Backend

| Technology        | Purpose                   |
| ----------------- | ------------------------- |
| Node.js           | JavaScript runtime        |
| Express 5         | REST API framework        |
| PostgreSQL        | Relational database       |
| pg                | PostgreSQL client         |
| JWT               | Authentication            |
| bcrypt            | Password hashing          |
| Express Validator | Request validation        |
| Helmet            | HTTP security             |
| CORS              | Cross-origin requests     |
| Morgan            | HTTP request logging      |
| Nodemailer        | Email delivery            |
| Brevo             | Email service             |
| node-cron         | Scheduled jobs            |
| dotenv            | Environment configuration |

These dependencies are present in the current server configuration.

---

# 📁 Project Structure

```text
gym-reborn/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── styles/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── jobs/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── database.sql
│   ├── hashPassword.js
│   ├── server.js
│   └── package.json
│
└── .gitignore
```

The repository currently separates the application into `client` and `server`, with the backend organized into controllers, routes, middleware, models, configuration, jobs and utilities.

---

# ⚙️ Installation

## Prerequisites

Make sure you have installed:

* Node.js 18+
* npm
* PostgreSQL
* Git

---

## 1. Clone the Repository

```bash
git clone https://github.com/DevineniPhanindra/gym-reborn.git

cd gym-reborn
```

---

# 🎨 Frontend Setup

Open a terminal:

```bash
cd client
```

Install dependencies:

```bash
npm install
```

Create your environment file:

```text
.env
```

Configure the backend API URL according to your local setup.

Start the development server:

```bash
npm run dev
```

The frontend is powered by Vite.

---

# 🖥️ Backend Setup

Open another terminal:

```bash
cd server
```

Install dependencies:

```bash
npm install
```

Create:

```text
.env
```

Configure your PostgreSQL connection and application secrets.

Example:

```env
PORT=5000
DATABASE_URL=your_postgresql_connection_string
JWT_SECRET=your_secure_secret
```

Run the database SQL script from:

```text
server/database.sql
```

Start the backend:

```bash
node server.js
```

For development, you can also configure a Nodemon workflow.

---

# 🔑 Environment Variables

Never commit secrets to GitHub.

Typical server configuration includes:

```env
PORT=
DATABASE_URL=
JWT_SECRET=
BREVO_API_KEY=
EMAIL_USER=
EMAIL_PASSWORD=
```

Use your project's actual required variable names when configuring production or deployment environments.

---

# 🔄 Application Flow

```text
User
  │
  ▼
React Application
  │
  │ Axios
  ▼
Express REST API
  │
  ├── Authentication
  ├── Validation
  ├── Authorization
  ├── Business Logic
  └── Scheduled Jobs
  │
  ▼
PostgreSQL
  │
  ▼
Application Data
```

For email-based functionality:

```text
Application
     │
     ▼
Email Service
     │
 ┌───┴────────┐
 ▼            ▼
Brevo     Nodemailer
```

---

# 🔐 Security

Security was considered across the application stack.

### Authentication

JWT is used for authentication, while bcrypt handles password hashing.

### HTTP Security

Helmet is included to provide common HTTP security headers.

### Validation

Express Validator is used to validate incoming API data.

### CORS

The backend includes CORS configuration for controlled communication between the frontend and API.

### Environment Secrets

Sensitive credentials should be stored in environment variables rather than committed to source control.

---

# 📧 Email System

Gym Reborn includes an email layer using:

```text
Application
     │
     ▼
Email Utility
     │
     ├── Nodemailer
     │
     └── Brevo
```

This architecture allows the application to send automated communications without tightly coupling email logic to individual controllers.

---

# ⏱️ Background Jobs

The server includes `node-cron`, allowing recurring jobs to execute automatically.

Potential use cases include:

* Membership reminders
* Scheduled notifications
* Expiration alerts
* Recurring maintenance tasks
* Automated email workflows

---

# 🧪 Development

### Frontend

```bash
cd client
npm run dev
```

### Production Build

```bash
cd client
npm run build
```

### Preview Production Build

```bash
npm run preview
```

The available frontend scripts are defined in the repository's package configuration.

---

# 🌐 Live Demo

### 🚀 Gym Reborn

**https://gym-reborn.vercel.app/**

The live application is linked directly from the GitHub repository.

---

# 📸 Screenshots

Add screenshots here to make the repository more attractive to recruiters.

Recommended screenshots:

```text
docs/
├── home.png
├── login.png
├── dashboard.png
├── profile.png
└── gym-management.png
```

Then add them to this section:

```markdown
## 📸 Screenshots

### Home

![Home](docs/home.png)

### Dashboard

![Dashboard](docs/dashboard.png)

### Login

![Login](docs/login.png)
```

---

# 📚 What I Learned

Building Gym Reborn helped strengthen practical experience in:

* Full-stack web application development
* React component architecture
* REST API development
* PostgreSQL integration
* JWT authentication
* Password security
* API validation
* Middleware design
* HTTP security
* Email integration
* Background job scheduling
* Frontend/backend communication
* Environment-based configuration
* Production deployment

---

# 🚀 Future Improvements

Possible future enhancements include:

* 💳 Online membership payments
* 📱 Mobile-responsive improvements
* 📊 Advanced analytics dashboard
* 📈 Member progress tracking
* 🏆 Fitness challenges and achievements
* 🔔 Real-time notifications
* 💬 Real-time trainer/member messaging
* 📅 Advanced workout scheduling
* 🧪 Automated unit and integration tests
* 🐳 Docker deployment
* ⚙️ CI/CD pipeline
* 📖 Swagger/OpenAPI documentation

---

# 👨‍💻 Author

## Phanindra Devineni

**Full-Stack Developer | Software Engineer**

* GitHub: https://github.com/DevineniPhanindra
* LinkedIn: https://www.linkedin.com/in/phanindra-devineni-a28197299

---

# ⭐ Support

If you find this project useful or interesting, consider giving the repository a ⭐.

---

<p align="center">

### 🏋️ Built with React, Node.js, Express & PostgreSQL

**Gym Reborn — Building better gym management experiences.**

</p>
