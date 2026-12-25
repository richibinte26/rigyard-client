<div align="center">

# 🚜 RigYard

### Rent the gear. Get the job done.

A full-stack equipment rental marketplace where owners list their equipment, customers book and pay online, and admins keep the platform running.

[**Live Site**]https://rigyard-client.vercel.app/ · [**Server Repository**]https://github.com/richibinte26/rigyard-server · [**Live API**]https://rigyard-server.vercel.app/

</div>

---

## 📌 Purpose

RigYard connects equipment owners with people who need equipment for a short time. Owners list construction tools, cameras, vehicles, farm machinery, electronics and event gear. Customers search, book for a chosen period and pay securely with Stripe. Admins approve listings and monitor everything from one dashboard.

## ✨ Key Features

**For everyone**
- Responsive design for mobile, tablet and desktop, with a dark and light theme saved in the browser
- Animated home page built with Framer Motion: banner, featured equipment, categories, reviews
- All Equipment page with server-side search, filters (category, rental type, price range, availability) and sorting
- Loading page, error page and a custom 404 page

**Customers**
- Equipment details, favorites list, and a booking dialog with automatic price calculation and an availability check
- Secure payment with Stripe Checkout, then a payment success page
- Dashboard: My Rentals, Favorites, Profile with photo upload, and spending analytics

**Owners**
- Add, update and delete equipment, with image upload through imgbb
- See every rental of their equipment, with customer details and payment status
- Earnings analytics with a monthly chart

**Admins**
- Approve or reject equipment, edit or delete any listing
- Change user roles, and block or unblock users
- Monitor all rentals and change booking status
- Platform analytics: users, equipment, bookings, pending approvals, completed rentals, revenue and monthly bookings

## 🔐 Authentication and Roles

- Email and password registration, with a password rule check (uppercase, lowercase, at least 6 characters)
- Google social login (new Google users become Customers)
- Better Auth sessions with JWT tokens, verified by the Express server
- Roles: **Customer**, **Owner**, **Admin**. Register lets you choose Customer or Owner, and the Admin role can only be given by an admin
- Role-based middleware protects every API route: `verifyToken`, `verifyRenter`, `verifyOwner`, `verifyAdmin`

## 🧰 Tech Stack

| Area | Tools |
|---|---|
| Frontend | Next.js (App Router), React, Tailwind CSS, shadcn/ui, Framer Motion, Recharts |
| Authentication | Better Auth, MongoDB adapter, JWT, Google OAuth |
| Backend | Express.js, MongoDB (native driver) |
| Payments | Stripe Checkout |
| Images | imgbb |
| Hosting | Vercel |

## 📦 npm Packages (client)

`next` · `react` · `react-dom` · `tailwindcss` · `tw-animate-css` · `shadcn` (shadcn/ui) · `framer-motion` · `better-auth` · `@better-auth/mongo-adapter` · `mongodb` · `@vercel/functions` · `recharts` · `lucide-react` · `react-icons` · `sonner`

## 🔑 Environment Variables

Create a `.env.local` file in the project root. Never commit it. The values are your own keys.

```env
NEXT_PUBLIC_API_URL=
NEXT_PUBLIC_IMGBB_KEY=
MONGODB_URI=
DB_NAME=
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
BETTER_AUTH_SECRET=
BETTER_AUTH_URL=
```

## 🚀 Run Locally

```bash
git clone https://github.com/richibinte26/rigyard-client.git
cd rigyard-client
npm install
npm run dev
```

Open `http://localhost:3000`. The client needs the [RigYard server](https://github.com/YOUR-USERNAME/rigyard-server) running as well.

**Test payment:** use card `4242 4242 4242 4242`, any future expiry date and any CVC.

## 🗂️ Project Structure

```text
src/
├── app/                  # Pages: home, equipment, details, login, register, payment, dashboard
│   └── dashboard/        # Customer, owner and admin pages
├── components/           # Header, Footer, cards, booking dialog, filters, tables, home sections
└── lib/                  # Better Auth setup, API helper, image upload helper
```

## 🎯 Assignment Challenges

| Challenge | Where |
|---|---|
| 1. Server-side search and filter | `GET /api/equipment` with the All Equipment page filters |
| 2. JWT verification and role middleware | Express middleware on every protected route |
| 3. Admin and owner analytics | Dashboard analytics with charts |

---

<div align="center">
Built for the equipment rental assignment · Next.js, Express, MongoDB, Stripe
</div>