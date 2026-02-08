# Secure Task Manager API (Assignment 4)

## Project Overview
This project is a backend Task Manager API built using Node.js, Express.js, and MongoDB.
It extends Assignment 3 by adding authentication and authorization using JSON Web Tokens (JWT).

## Features
- User registration and login
- Secure password hashing using bcrypt
- JWT-based authentication
- Protected task APIs
- Users can access and manage only their own tasks
- Full CRUD operations on tasks

## Tech Stack
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcrypt

## Setup Instructions
1. Clone the repository
2. Run `npm install`
3. Create a `.env` file with the following:
   - PORT
   - MONGO_URI
   - JWT_SECRET
4. Start the server using `npm start`

## API Endpoints

### Authentication
- POST `/api/auth/register`
- POST `/api/auth/login`

### Tasks (Protected Routes)
- GET `/api/tasks`
- POST `/api/tasks`
- PUT `/api/tasks/:id`
- DELETE `/api/tasks/:id`

## Authentication Flow
- User logs in and receives a JWT token
- Token is sent in the Authorization header as a Bearer token
- Middleware verifies the token before allowing access to task APIs
- Each task is linked to the logged-in user