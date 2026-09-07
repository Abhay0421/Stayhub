# StayHub

StayHub is a full-stack property-booking platform. Guests can discover stays, search by location and dates, save favourites, book and review properties. Property owners can publish listings and track bookings and earnings.

## Features

- Browse apartments, houses, resorts, villas, hotels, cottages, and hostels
- Search by city or map location, distance, amenities, property type, and availability dates
- Create guest or owner accounts and manage profiles
- Save properties to a wishlist
- Create Razorpay payment orders and confirm bookings after payment verification
- Leave reviews for completed bookings
- Give owners a dashboard for listings, booked properties, and earnings
- Paginate property results and use geocoding for location-based search

## Built with

| Area | Technology |
| --- | --- |
| Frontend | React 18, Vite, React Router, Redux Toolkit / RTK Query, Axios |
| Backend | Node.js, Express, Mongoose |
| Database | MongoDB |
| Payments | Razorpay |
| Location services | Geoapify and Leaflet |

## Project structure

```text
stayhub/
├── frontend/                # Vite + React single-page application
│   └── src/
│       ├── features/        # Auth, bookings, profile, rooms, wishlist
│       ├── api/             # RTK Query API client
│       ├── components/      # Reusable UI components
│       └── store/           # Redux state
├── backend/                 # Express API
│   ├── features/            # Auth, rooms, bookings, and address endpoints
│   ├── models/              # Mongoose models
│   ├── middleware/          # Authentication middleware
│   └── config/              # Database connection
└── .github/workflows/       # Deployment workflow
```

## Prerequisites

- Node.js 18 or later
- npm
- A MongoDB database (local or Atlas)
- A [Geoapify](https://www.geoapify.com/) API key for geocoding and location search
- Razorpay test or live credentials to use payments

## Getting started

1. Clone the repository and enter it.

   ```bash
   git clone <your-repository-url>
   cd stayhub
   ```

2. Install dependencies for both applications.

   ```bash
   cd backend
   npm install
   cd ../frontend
   npm install
   ```

3. Create `backend/.env` with your local configuration. Never commit this file.

   ```env
   PORT=5000
   MONGO_URI=mongodb+srv://<username>:<password>@<cluster>/<database>
   JWT_SECRET=replace-with-a-long-random-secret
   GEOAPIFY_API_KEY=your_geoapify_key
   RAZORPAY_KEY_ID=your_razorpay_key_id
   RAZORPAY_KEY_SECRET=your_razorpay_key_secret
   ```

4. Start the API in one terminal.

   ```bash
   cd backend
   npm start
   ```

   The API starts at `http://localhost:5000`.

5. Start the frontend in another terminal.

   ```bash
   cd frontend
   npm run dev
   ```

   Open `http://localhost:5173` in your browser. Vite forwards `/api` requests to the local backend automatically.

## Available scripts

| Directory | Command | Description |
| --- | --- | --- |
| `backend` | `npm start` | Start the Express API |
| `frontend` | `npm run dev` | Start the Vite development server |
| `frontend` | `npm run build` | Create a production frontend build |
| `frontend` | `npm run preview` | Preview the production frontend build |

## API overview

The API base URL is `/api`.

| Area | Endpoints | Purpose |
| --- | --- | --- |
| Authentication | `/auth/register`, `/auth/login`, `/auth/me`, `/auth/profile`, `/auth/logout` | Account access and profile management |
| Wishlist | `/auth/wishlist` | View and update saved properties |
| Rooms | `/rooms`, `/rooms/:id`, `/rooms/cities/list`, `/rooms/mine` | Browse, search, and manage listings |
| Bookings | `/bookings`, `/bookings/razorpay/*`, `/bookings/reviews/*` | Payments, reservations, earnings, and reviews |
| Address | `/address/reverse-geocode` | Resolve coordinates into address information |

Protected endpoints require an authenticated session. Owner-only screens also require an owner account.

## Environment and security notes

- Keep `.env` files and all provider credentials out of Git. The repository already ignores `.env`.
- Use Razorpay test keys while developing. Switch to live keys only in a properly secured production environment.
- Set a unique `JWT_SECRET` in every deployed environment; do not rely on a development fallback.
- The backend currently returns the Geoapify public key to the browser for map and geocoding features. Restrict that key by domain in Geoapify before deploying.

## Deployment

This repository includes a GitHub Actions workflow that deploys pushes to `main` to an EC2 host using repository secrets. Configure `EC2_HOST`, `EC2_USER`, and `EC2_SSH_KEY` in GitHub before enabling it, then adjust the workflow paths if your server directory layout differs from the workflow defaults.

## License

No license has been specified. Add a `LICENSE` file before publishing if you want to define how others may use this project.
