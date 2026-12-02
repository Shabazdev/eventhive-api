# EventHive API - Event & Ticket Booking Platform

A scalable, modular backend platform for managing community events, ticket reservations with seat-count inventory, and role-based event organization.

## 🚀 Live Deployment

**Live URL:** https://eventhive-api.onrender.com

**Documentation URL:** https://eventhive-api.onrender.com/api-docs

## 📋 Environment Variables

Create a `.env` file based on `.env.example`:

```env
DATABASE_URL=postgresql://user:password@host:port/database
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRES_IN=7d
PORT=3000
NODE_ENV=development
```

## 🛠️ Setup Instructions

### Prerequisites
- Node.js LTS (22.x or 24.x)
- PostgreSQL database (NeonDB, Supabase, or Aiven)

### Installation

```bash
# Clone the repository
git clone https://github.com/Shabazdev/eventhive-api.git
cd eventhive-api

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env with your database URL and JWT secret

# Initialize database
npm run db:init

# Start development server
npm run dev

# Or start production server
npm run build
npm start
```

## 📚 API Documentation

### Authentication

#### POST /api/v1/auth/signup
Register a new user. Role defaults to `attendee`.

**Request:**
```json
{
  "name": "Sarah Connor",
  "email": "sarah@eventhive.com",
  "password": "securePassword123",
  "role": "organizer"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "id": 1,
    "name": "Sarah Connor",
    "email": "sarah@eventhive.com",
    "role": "organizer",
    "created_at": "2026-11-15T09:00:00.000Z",
    "updated_at": "2026-11-15T09:00:00.000Z"
  }
}
```

#### POST /api/v1/auth/login
Authenticate and receive JWT token.

**Request:**
```json
{
  "email": "sarah@eventhive.com",
  "password": "securePassword123"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": 1,
      "name": "Sarah Connor",
      "email": "sarah@eventhive.com",
      "role": "organizer"
    }
  }
}
```

### Events

#### POST /api/v1/events
Create an event (organizer only). Requires Authorization header.

**Request:**
```json
{
  "title": "TypeScript Advanced Architecture",
  "description": "Deep dive into enterprise TS patterns",
  "category": "tech",
  "date": "2026-12-10T10:00:00.000Z",
  "location": "Dhaka Tech Hub",
  "total_seats": 50,
  "price": 1500.00
}
```

#### GET /api/v1/events
Get all events (public). Optional `?search=` query parameter.

#### GET /api/v1/events/:id
Get single event by ID with organizer details (public).

#### PATCH /api/v1/events/:id
Update an event (organizer owner only). Requires Authorization header.

#### DELETE /api/v1/events/:id
Delete an event (organizer owner only). Requires Authorization header.

### Bookings

#### POST /api/v1/bookings
Book tickets for an event (attendee or organizer). Requires Authorization header.

**Request:**
```json
{
  "event_id": 1,
  "tickets_booked": 2
}
```

#### GET /api/v1/bookings
Get user's bookings (authenticated). Requires Authorization header.

#### PATCH /api/v1/bookings/:id/cancel
Cancel a booking (booking owner). Requires Authorization header.

## 📊 Database Schema

Three tables: `users`, `events`, `bookings` with proper constraints.

## 🎤 Interview Video

**Video Link:** https://youtu.be/example

**Questions Answered:**
1. JWT Authentication Flow
2. Role-Based Authorization

## 📦 Tech Stack

- Node.js LTS (24.x)
- TypeScript (strict mode)
- Express 5.x
- PostgreSQL with native pg driver (no ORM)
- bcrypt for password hashing
- jsonwebtoken for authentication
- Zod for validation (optional)

**Repository:** https://github.com/Shabazdev/eventhive-api
**Live Deployment:** https://eventhive-api.onrender.com
**Interview Video:** https://drive.google.com/drive/folders/11rEqZQk-hrzMb-B845zdJ8r_DCI-bO8E?usp=drive_link
