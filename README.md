# 🎵 MiniSpotify

A personalized music streaming application built using the **MERN stack**, allowing users to discover music, manage their libraries, and track their listening habits through an interactive interface.

## ✨ Features

- **User Authentication** – User registration and login with password hashing using bcrypt and JWT-based authentication.
- **Secure Authorization** – Verified user identity through JWT middleware to ensure users can access only their own resources.
- **Protected Routes** – Secure backend API endpoints and frontend dashboard routes.
- **Music Search** – Search for songs by title, artist, and genre.
- **Music Playback** – Play songs with an integrated audio player.
- **Liked Songs** – Add and remove songs from your personal library.
- **Recently Played** – Keep track of your recently played songs.
- **Most Played Songs** – Discover your top 3 most-played songs based on listening history.
- **Personalized Dashboard** – A user-specific dashboard with music information and listening history.
- **Token Management** – Handle JWT expiration and unauthorized requests with automatic logout and redirection.

## 🛠️ Tech Stack

### Frontend
- React.js
- JavaScript (ES6+)
- HTML5
- CSS3
- Axios
- React Router DOM

### Backend
- Node.js
- Express.js
- REST APIs
- JSON Web Token (JWT)
- Authentication Middleware

### Database
- MongoDB
- Mongoose (ODM)

### Authentication & Security
- **bcrypt** – Password hashing and secure password verification.
- **JWT** – Token-based authentication with expiration.
- **Authentication Middleware** – Verifies JWT signatures and extracts authenticated user information using `req.user.userId`.
- **Authorization** – Uses verified user identity instead of trusting client-provided user IDs.
- **Protected Routes** – Restricts access to private backend APIs and frontend routes.
- **Axios Request Interceptors** – Automatically attach JWTs to outgoing API requests.
- **Axios Response Interceptors** – Handle unauthorized responses, remove invalid or expired tokens, and redirect users to login.
- **Local Storage** – Persist authentication tokens across browser refreshes.

### Development Tools
- Git & GitHub
- Postman – API testing
- Vite – Frontend development server
- MongoDB Atlas – Cloud database

## 🏗️ Architecture

MiniSpotify follows a client-server architecture:

- **React frontend** handles the user interface, interactions, and client-side routing.
- **Express.js and Node.js backend** handle API requests, authentication, authorization, and application logic.
- **MongoDB** stores user credentials, song information, liked songs, play counts, and listening history.
- **Axios** connects the frontend with backend REST APIs and manages authentication headers through interceptors.
- **JWT middleware** verifies authentication tokens and identifies users before granting access to protected endpoints.

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone <your-repository-url>
cd MiniSpotify
```

### 2. Install dependencies

For the backend:

```bash
cd backend
npm install
```

For the frontend:

```bash
cd frontend
npm install
```

### 3. Configure environment variables

Create a `.env` file in the backend directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_strong_secret_key
```

Keep your `.env` file private and never commit it to GitHub.

### 4. Run the application

Start the backend:

```bash
npm run dev
```

Start the frontend in another terminal:

```bash
npm run dev
```

## 🎯 Project Goal

To build a personalized music streaming platform while gaining practical experience in full-stack development, REST API integration, database management, authentication, authorization, and application security.

---

**Built with ❤️ using the MERN Stack**
