# ⚡ Cyberpunk Blog API

Secure, production-ready RESTful blogging platform built with **Node.js, Express, MongoDB** following **Clean Architecture** principles.

> Designed as a secure backend system with a cyberpunk-inspired admin console frontend.

---

## 🚀 Tech Stack

**Backend**
- Node.js + Express
- MongoDB + Mongoose
- JWT Authentication (HttpOnly Cookies)
- bcrypt
- express-validator
- Rate Limiting
- Clean Architecture

**Frontend**
- Vanilla JavaScript (SPA-style)
- Cyberpunk Console UI
- Fetch API
- State-based UI rendering

**DevOps**
- Docker
- Docker Compose

---

## 🔐 Security Features

- Password hashing (bcrypt)
- JWT authentication
- HttpOnly cookies
- Role-based access control
- Ownership-based authorization
- Input validation & sanitization
- Rate limiting
- No sensitive data exposure

---

## 📡 API Overview

### Auth
| Method | Endpoint | Description |
|------|--------|------------|
| POST | /auth/register | Register user |
| POST | /auth/login | Login |
| POST | /auth/logout | Logout |
| GET | /auth/me | Current user |

### Blogs
| Method | Endpoint | Access |
|------|--------|-------|
| GET | /blogs | Public |
| GET | /blogs/:id | Public |
| POST | /blogs | Auth |
| PUT | /blogs/:id | Owner |
| DELETE | /blogs/:id | Owner |

---

## 🐳 Docker

```bash
docker-compose up --build
