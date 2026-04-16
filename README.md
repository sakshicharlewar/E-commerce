# E-Commerce Platform (Amazon Clone)

A full-stack, "Amazon-like" e-commerce application built with the MERN stack.

## Features
- **User Authentication**: Secure sign-up/login with JWT.
- **Product Catalog**: Amazon-style homepage and detailed product views.
- **Shopping Cart**: Fully functional cart with persistent state.
- **Checkout**: Secure checkout flow with Stripe integration.
- **Premium UI**: Dense, functional Amazon-style redesign.

## Tech Stack
- **Frontend**: React (Vite), CSS Modules, Lucide-React.
- **Backend**: Node.js, Express.js.
- **Database**: MongoDB (Mongoose).
- **Payment**: Stripe.

## Setup
### Backend
1. `cd backend`
2. `npm install`
3. Create `.env` with `MONGODB_URI` and `JWT_SECRET`.
4. `node seeder.js`
5. `npm start`

### Frontend
1. `cd frontend`
2. `npm install`
3. `npm run dev`
