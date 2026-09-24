# 💬 RTChat: Real-Time Chat

A real-time messaging application with chat rooms, secure JWT authentication and message persistence in MongoDB (mongoose). Built with **React**, **Node.js**, **TailwindCSS**, **Express** and **Socket.io**, and fully containerized with **Docker Compose**.

![Node.js](https://img.shields.io/badge/Node.js-339933?logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?logo=express&logoColor=white)
![React](https://img.shields.io/badge/React-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![Socket.io](https://img.shields.io/badge/Socket.io-010101?logo=socketdotio&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?logo=mongodb&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?logo=docker&logoColor=white)

---

## 📑 Table of Contents

- [Demo](#-demo)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Architecture](#-architecture)
- [Project Structure](#-project-structure)
- [Prerequisites](#-prerequisites)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [Socket.io Events](#-socketio-events)
- [Security](#-security)
- [Roadmap](#-roadmap)
- [Author](#-author)

---

## 🎬 Demo


### Register screen

<!-- ![Register](./docs/images/register.png) -->
![Register](./assets/readmeImages/newAccDemo.png)

### Login screen
<!-- ![Login]()-->
![Login](./assets/readmeImages/loginDemo.png)

<br>

### Real-time chat between two users

<!-- ![Chat](./docs/images/chat.gif) -->
![Chat](./assets/readmeImages/chatroomDemonstration1.png)

### User logout
![Logout](./assets/readmeImages/logoutMessageDemonstration.png)

<br>

---

## ✨ Features

- 🔐 **User registration and login** with hashed passwords (bcrypt) and **JWT**-based sessions.
- ⚡ **Real-time messaging** over WebSockets with Socket.io.
- 🚪 **Chat rooms**: messages are delivered only to users in the same room.
- 💾 **Persistent history**: every message is stored in MongoDB along with its author and room.
- ✍️ **Typing indicator** ("X is writing...") in real time.
- 🔔 **System notices** when a user joins or leaves the room.
- 👥 **Live online-users counter** per room.
- 🐳 **Reproducible environment** with Docker Compose: a single command spins up the database, backend and frontend.

---

## 🛠️ Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Frontend** | JavaScript (ES6+), React, Vite | User interface and state management |
| **Real-time client** | socket.io-client | Authenticated WebSocket connection using the JWT |
| **Backend** | Node.js, Express | HTTP server and API |
| **Real-time** | Socket.io | Rooms, messages, typing indicator and presence |
| **Database** | MongoDB 7.0, Mongoose | Persistence of users and messages |
| **Authentication** | JSON Web Tokens (JWT) | User identification over HTTP and WebSockets |
| **Security** | bcrypt | Password hashing |
| **DevOps** | Docker, Docker Compose | Containerization and service orchestration |

---

## 🏗️ Architecture

```
┌──────────────┐    HTTP / WebSocket     ┌───────────────────┐        ┌──────────────┐
│   Frontend   │ ──────────────────────▶ │      Backend      │ ─────▶ │   MongoDB    │
│ React + Vite │ ◀────────────────────── │ Express+Socket.io │ ◀───── │     7.0      │
│  :5173       │                         │  :5000            │        │              │
└──────────────┘                         └───────────────────┘        └──────────────┘
```

1. The user authenticates and receives a **JWT**.
2. The client opens a Socket.io connection sending the token; the server validates it and attaches the user to the socket.
3. When a message is sent, the server **saves it to MongoDB**, **populates** it with the author's data and broadcasts it to every member of the room.

---

## 📁 Project Structure

> Adjust this tree to match your actual repository layout.

```
.
├── backend/
│   ├── src/
│   │   ├── config/
|   |   |   └── db.js
│   │   ├── controllers/
|   |   |   └── authController.js
│   │   ├── middlewares/
|   |   |   └── socketAuth.js
│   │   ├── models/
|   |   |   ├── Message.js
|   |   |   └── User.js
│   │   ├── routes/
|   |   |   └── authRoutes.js
│   │   ├── sockets/
|   |   |   └── socketHandler.js
│   │   ├── utils/
|   |   |   └── generateToken.js
|   |   ├──
│   ├── Dockerfile
|   ├── package.json
|   ├── server.js
├── frontend/
│   ├── src/
│   │   ├── components/
|   |   |   ├── Login.jsx
│   │   │   └── Chat.jsx
│   │   ├── services/
│   │   │   └── socket.js
│   │   └── App.jsx
│   ├── Dockerfile
│   └── package.json
├── docker-compose.yml
├── .env
└── README.md
```

---

## 📋 Prerequisites

- [Docker](https://docs.docker.com/get-docker/) and [Docker Compose](https://docs.docker.com/compose/install/)
- *(Optional, to run without Docker)* [Node.js](https://nodejs.org/) 18 or higher and a running MongoDB instance

---

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/JoaquinRuizJimenez/Realtime-Chat.git
cd realtime-chat
```

### 2. Configure environment variables

Create a `.env` file in the project root:

```env
JWT_SECRET=a_long_random_secret
```

> Generate a strong secret with: `node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"`

### 3. Start the services

```bash
docker compose up --build
```

### 4. Open the application

| Service | URL |
|---------|-----|
| Frontend | http://localhost:5173 |
| Backend  | http://localhost:5000 |

To try out the real-time features, open the app in **two browsers (or an incognito window)** and log in with two different accounts.

### Useful commands

```bash
docker compose up -d           # Run in the background
docker compose logs -f backend # Follow backend logs
docker compose down            # Stop the services
docker compose down -v         # Stop and also delete MongoDB data
```

---

## 🔧 Environment Variables

| Variable | Service | Description |
|----------|---------|-------------|
| `PORT` | Backend | Server port (defaults to `5000`) |
| `MONGO_URI` | Backend | MongoDB connection string |
| `JWT_SECRET` | Backend | Secret used to sign and verify JWTs |
| `VITE_BACKEND_URL` | Frontend | Backend URL the client connects to |

---

## 📡 Socket.io Events

### Client → Server

| Event | Payload | Description |
|-------|---------|-------------|
| `join_room` | `room` | Joins the user to a room |
| `send_message` | `{ room, content }` | Saves and broadcasts a message |
| `typing` | `{ room, isTyping }` | Signals that the user is typing |
| `disconnecting` | | Used for calculating new size, prevent memory leaks, etc

### Server → Client

| Event | Payload | Description |
|-------|---------|-------------|
| `receive_message` | Message with populated `sender` | New message in the room |
| `user_typing` | `{ username, isTyping }` | Another user is typing |
| `user_joined` | `{ username, message }` | A user joined the room |
| `user_left` | `{ username, message }` | A user left the room |
| `room_users_count` | `number` | Number of active connections in the room |

---

## 🔒 Security

- Passwords are **never stored in plain text**: they are hashed with **bcrypt**.
- WebSocket connections are **authenticated with JWT** before any event is allowed.
- Keys and secrets are managed through **environment variables**, outside the source code.

---

## 🗺️ Roadmap

- [ ] Load message history when entering a room
- [ ] Room selector and room creation from the UI
- [ ] Private messages between users
- [ ] Unique-user counter (instead of connection count)
- [ ] User avatars
- [ ] Automated tests
- [ ] Production deployment (optimized build and HTTPS)

---

## 👤 Author

**<Your Name>**

- GitHub: [My username](https://github.com/JoaquinRuizJimenez)
- LinkedIn: [My LinkedIn](https://www.linkedin.com/in/joaqu%C3%ADn-ruiz-jim%C3%A9nez-43a880343/)

---

<p align="center">&copy Joaquin Ruiz Jimenez - All rights reserved</p>