# 🎵 MiniSpotify

A personalized music streaming application built using the **MERN stack**, allowing users to discover music, manage their libraries, and track their listening habits through an interactive interface.

## ✨ Features

- **User Authentication** – User registration and login with password hashing using bcrypt.
- **Music Search** – Search for songs by title, artist, and genre.
- **Music Playback** – Play songs with an integrated audio player.
- **Liked Songs** – Add and remove songs from your personal library.
- **Recently Played** – Keep track of your recently played songs.
- **Most Played Songs** – Discover your top 3 most-played songs based on listening history.
- **Personalized Dashboard** – A user-specific dashboard with music recommendations and listening information.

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

### Database
- MongoDB
- Mongoose (ODM)

### Authentication & Security
- bcrypt – Password hashing and secure password verification.

### Development Tools
- Git & GitHub
- Postman – API testing
- Vite – Frontend development server
- MongoDB Atlas – Cloud database

## 🏗️ Architecture

MiniSpotify follows a client-server architecture:

- **React frontend** handles the user interface and interactions.
- **Express.js and Node.js backend** handle API requests and application logic.
- **MongoDB** stores user credentials, song information, liked songs, play counts, and listening history.
- **Axios** connects the frontend with backend REST APIs.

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
```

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

To build a personalized music streaming platform while gaining practical experience in full-stack development, REST API integration, database management, and secure password handling.

---

**Built with ❤️ using the MERN Stack**
