<<<<<<< HEAD
# CodePair
Real-Time Hackathon Partner Matching 
=======
# CodePair – Real-Time Hackathon Partner Matching Platform

## Overview
CodePair is a production-ready MERN stack application designed to help students find coding partners for live hackathons. It features real-time matching, a Tinder-style UI, and instant team creation.

## Tech Stack
- **Backend:** Node.js, Express.js, MongoDB (Mongoose), Socket.io, JWT
- **Frontend:** React (Vite), Tailwind CSS, Framer Motion, Socket.io-client
- **Real-time:** Socket.io for notifications, online status, and team chat.

## Installation

### Prerequisites
- Node.js (v16+)
- MongoDB (Running locally or MongoDB Atlas)

### Setup
1. **Clone the repository**
2. **Backend Setup:**
   ```bash
   cd backend
   npm install
   cp .env.example .env
   # Update MONGO_URI and JWT_SECRET in .env
   ```
3. **Frontend Setup:**
   ```bash
   cd frontend
   npm install
   ```
4. **Run Application:**
   From the root directory:
   ```bash
   npm run dev
   ```

## API Documentation
- `POST /api/auth/signup` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/matches/explore` - Get potential partners (Private)
- `POST /api/matches/swipe` - Swipe right/left (Private)
- `GET /api/teams/:id` - Get team details (Private)

## Key Features
- **Smart Matching:** Calculation based on skills (50%), contest (30%), and availability (20%).
- **Tinder UI:** Swipe cards to find your perfect partner.
- **Team Chat:** Real-time communication within teams.
- **Neon Aesthetic:** High-performance hacker-style dark theme.

## Deployment
- **Backend:** Deploy to Render.com with environment variables.
- **Frontend:** Deploy to Vercel with API URL configuration.
>>>>>>> 4ce6c1d (Commit Message)
