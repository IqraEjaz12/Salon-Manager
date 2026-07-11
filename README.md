# Lumière Salon — Beauty Salon Booking System

A full-stack beauty salon booking website built with React, Express, and PostgreSQL. Customers can browse services, book appointments, view their booking history, cancel, and reschedule. A built-in admin dashboard lets salon staff manage all appointments.

---

## Features

- **Service Listings** — Browse all available beauty treatments with images, duration, and pricing
- **Appointment Booking** — Pick a service, select a date, and fill in contact details
- **Booking Confirmation** — Dedicated confirmation page shown after a successful booking
- **My Bookings** — Look up past and upcoming appointments by email address
- **Cancel Appointments** — Cancel a pending or confirmed appointment
- **Reschedule Appointments** — Choose a new date and time for an existing appointment
- **Admin Dashboard** — View all bookings, filter by status, and confirm or cancel appointments

---

## Tech Stack

| Layer     | Technology                                      |
|-----------|-------------------------------------------------|
| Frontend  | React 18, TypeScript, Vite, Tailwind CSS, shadcn/ui |
| Backend   | Node.js, Express                                |
| Database  | PostgreSQL (via Drizzle ORM)                    |
| Routing   | Wouter (client-side)                            |
| Forms     | React Hook Form + Zod validation                |
| State     | TanStack Query (React Query v5)                 |
| Fonts     | Playfair Display (serif), Lato (sans-serif)     |

---

## Getting Started

### Prerequisites

- Node.js 18+
- A PostgreSQL database (connection string set as `DATABASE_URL`)

### Installation

```bash
# Install dependencies
npm install

# Push the database schema
npm run db:push

# Start the development server
npm run dev
```

The app runs on **port 5000** by default (frontend + backend on the same port).

### Build for Production

```bash
npm run build
npm start
```

---

## Project Structure

```
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # Shared UI components (Navbar, Footer, shadcn)
│   │   ├── hooks/          # TanStack Query hooks
│   │   ├── lib/            # QueryClient and utilities
│   │   └── pages/          # Route-level page components
│   └── index.html
├── server/                 # Express backend
│   ├── index.ts            # App entry point
│   ├── routes.ts           # API route handlers
│   ├── storage.ts          # Database access layer (Drizzle)
│   └── db.ts               # Database connection
├── shared/                 # Shared types and API contracts
│   ├── schema.ts           # Drizzle table definitions + Zod schemas
│   └── routes.ts           # Typed API route definitions
└── script/
    └── build.ts            # Production build script
```

---

## API Endpoints

| Method | Path                              | Description                          |
|--------|-----------------------------------|--------------------------------------|
| GET    | `/api/services`                   | List all services                    |
| GET    | `/api/services/:id`               | Get a single service                 |
| POST   | `/api/appointments`               | Create a new appointment             |
| GET    | `/api/appointments`               | List all appointments (admin)        |
| GET    | `/api/appointments/by-email`      | Get appointments by customer email   |
| PATCH  | `/api/appointments/:id/status`    | Update appointment status (admin)    |
| PATCH  | `/api/appointments/:id/cancel`    | Cancel an appointment                |
| PATCH  | `/api/appointments/:id/reschedule`| Reschedule an appointment            |

---

## Pages

| Route                  | Description                              |
|------------------------|------------------------------------------|
| `/`                    | Homepage with hero section and features  |
| `/services`            | All available services                   |
| `/booking`             | Book an appointment form                 |
| `/booking-confirmation`| Confirmation after a successful booking  |
| `/my-bookings`         | Look up bookings by email                |
| `/admin`               | Admin dashboard for managing bookings    |

---

## Environment Variables

| Variable       | Description                          |
|----------------|--------------------------------------|
| `DATABASE_URL`  | PostgreSQL connection string          |
| `SESSION_SECRET`| Secret for Express sessions          |
| `PORT`          | Server port (defaults to `5000`)     |

---

## Design

The UI uses an elegant spa-inspired aesthetic:

- **Color palette** — Soft cream background, muted gold/bronze primary, rose-gold accents
- **Typography** — Playfair Display for headings, Lato for body text
- **Animations** — Framer Motion for subtle entrance animations on the services grid and hero
