const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");
const connectDB = require("./src/config/db");
const authRoutes = require("./src/routes/authRoutes");
const socketAuth = require("./src/middlewares/socketAuth");
const socketHandler = require("./src/sockets/socketHandler");
require('dotenv').config();

const app = express(); //Express aplication

// Connect to DB
connectDB();

app.use(cors());
app.use(express.json()); //Middleware for parsing JSON

// API routes
app.use('/api/auth', authRoutes);

const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"]
    }
}); // New server allowing traffic from anywhere using post and get methods

// Apply middleware for using the JWT on all socket conections
io.use(socketAuth);
// Load socket event handler
socketHandler(io);

app.get("/api/health", (req,res) => {
    res.json({status: "ok", message: "Backend server working correctly"});
});

// Socket connection (log when connects/disconnects)
io.on('connection', (socket) => {
    console.log("New client connected", socket.id);

    socket.on(('disconnect'), () => {
        console.log("Client disconnected", socket.id);
    });
});

// Not sure if we want to use the process.env.PORT, but for now it's ok
const PORT = process.env.PORT || 5000;
server.listen((PORT), () => {
    console.log("Server running on port ", PORT);
});