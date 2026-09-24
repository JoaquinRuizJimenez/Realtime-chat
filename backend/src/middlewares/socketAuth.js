const jwt = require("jsonwebtoken");
const User = require("../models/User");

const socketAuth = async (socket, next) => {
    try {
        // Extract the token from the handshake
        // Value migth be null if no token
        const token = socket.handshake.auth?.token;
        if(!token){
            return next(new Error("No token found or null"));
        }
        // Verify the token (jwt.verify)
        const decodedToken = jwt.verify(token, process.env.JWT_SECRET);
        const user = await User.findById(decodedToken.id).select('-password');
        if(!user){
            return next(new Error('Failed auth. User not found'));
        }
        // Add user to socket conexion
        socket.user = user;
        next();
    } catch (error) {
        next(new Error("Failed auth. Token not found or invalid."));
    }
    
};

module.exports = socketAuth;