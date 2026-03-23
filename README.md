# 🚨 Smart Emergency Platform

A full-stack web application that connects users in emergency situations with verified service providers. Users can book emergency services, make payments, and rate their experience — all in one platform.

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19, Vite, Bootstrap 5, React Router v7 |
| Backend | ASP.NET Core Web API (.NET 9) |
| Database | SQL Server (Entity Framework Core) |
| Auth | JWT Bearer Tokens |
| Payment | Razorpay |

---

## ✨ Features

- 🔐 **Authentication** — Register & login with JWT-based auth
- 👤 **Role-based Access** — Three roles: `USER`, `SERVICE_PROVIDER`, `ADMIN`
- 📋 **Service Booking** — Book emergency services with location and notes
- 💳 **Payment Integration** — Razorpay payment gateway
- ⭐ **Ratings & Reviews** — Users can rate completed bookings
- 📊 **Dashboards** — Separate dashboards for Users, Service Providers, and Admins
- 📬 **Contact Us** — Users can send messages via contact form

---

## 📁 Project Structure

```
Smart Emergency Platform/
├── Smart Emergency Platform Backend/
│   ├── SmartEmergency.API/          # ASP.NET Core Web API
│   │   ├── Controllers/             # API endpoints
│   │   ├── Models/                  # Entity models
│   │   ├── DTOs/                    # Data Transfer Objects
│   │   ├── Services/                # Business logic
│   │   ├── Data/                    # DbContext
│   │   ├── Migrations/              # EF Core migrations
│   │   └── Program.cs               # App entry point
│   └── Smart Emergency Platform UI/ # React Frontend
│       ├── src/
│       │   ├── components/          # Reusable UI components
│       │   ├── pages/               # Page components
│       │   └── main.jsx             # App entry point
│       └── index.html
```

---

## 🚀 Getting Started

### Prerequisites

- [.NET 9 SDK](https://dotnet.microsoft.com/download)
- [Node.js v18+](https://nodejs.org/)
- [SQL Server](https://www.microsoft.com/en-us/sql-server) or SQL Server LocalDB

---

### 🔧 Backend Setup

```bash
cd "Smart Emergency Platform Backend/SmartEmergency.API"

# Restore packages
dotnet restore

# Apply database migrations
dotnet ef database update

# Run the API
dotnet run
```

API runs at: `http://localhost:5030`  
Swagger UI: `http://localhost:5030/swagger`

---

### 💻 Frontend Setup

```bash
cd "Smart Emergency Platform Backend/Smart Emergency Platform UI"

# Install dependencies
npm install

# Start development server
npm run dev
```

Frontend runs at: `http://localhost:5173`

---

## 🔑 Environment Configuration

Update `appsettings.json` in the API project with your own values:

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Server=(localdb)\\mssqllocaldb;Database=SmartEmergencyDb;Trusted_Connection=True;"
  },
  "Jwt": {
    "Key": "<your-secret-key>",
    "Issuer": "SmartEmergencyAPI",
    "Audience": "SmartEmergencyFE"
  },
  "Razorpay": {
    "KeyId": "<your-razorpay-key-id>",
    "KeySecret": "<your-razorpay-key-secret>"
  }
}
```

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login and get JWT token |
| GET | `/api/booking` | Get all bookings |
| POST | `/api/booking` | Create a new booking |
| PUT | `/api/booking/{id}` | Update booking status |
| GET | `/api/service` | Get all services |
| POST | `/api/payment` | Initiate payment |
| POST | `/api/contact` | Submit contact message |

---

## 👥 User Roles

| Role | Access |
|------|--------|
| `USER` | Book services, make payments, rate bookings |
| `SERVICE_PROVIDER` | View & manage assigned bookings |
| `ADMIN` | Full access — manage users, services, bookings |

---

## 📄 License

This project is for educational purposes.

---

> Built with ❤️ by [AkankshaPuri](https://github.com/AkankshaPuri)
