# My Second Home

English-language room, studio and apartment rental marketplace inspired by [Kamernet](https://kamernet.nl/en). Built with the **MERN** stack.

## Stack

- **MongoDB** + Mongoose
- **Express** REST API
- **React** (Vite) frontend
- **Node.js** backend
- JWT authentication

## Features

- Kamernet-style homepage with hero search, popular cities, and how-it-works
- Search & filter by city, property type, max rent, min size, furnished
- Listing detail pages with photo gallery and landlord contact
- Auth (register / login), favourites, messages
- Place free adverts and manage them from your dashboard

## Prerequisites

- Node.js 18+ (20 recommended)
- A MongoDB connection string (MongoDB Atlas or any MongoDB host)

## Setup

1. Put your MongoDB URI in `server/.env`:

```env
PORT=5000
MONGODB_URI=mongodb+srv://USER:PASS@cluster.mongodb.net/my-second-home?retryWrites=true&w=majority
JWT_SECRET=change-me-to-a-long-random-string
CLIENT_URL=http://localhost:5173
```

2. Install and run:

```bash
# From project root
npm install
npm install --prefix server
npm install --prefix client

# Seed demo listings + accounts (uses MONGODB_URI from server/.env)
npm run seed

# Run API + React together
npm run dev
```

- Frontend: http://localhost:5173  
- API: http://localhost:5000  

## Demo accounts (after seeding)

| Role     | Email                 | Password     |
|----------|-----------------------|--------------|
| Landlord | landlord@example.com  | password123  |
| Seeker   | seeker@example.com    | password123  |

## Scripts

| Command         | Description                   |
|-----------------|-------------------------------|
| `npm run dev`   | Start API + client            |
| `npm run seed`  | Reset DB with sample listings |
| `npm run build` | Build client for production   |
