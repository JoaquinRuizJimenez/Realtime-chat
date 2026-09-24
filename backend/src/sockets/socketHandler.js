// Handle the socket, recive the message and save in the database
const Message = require("../models/Message");

const socketHandler = (io) => {
    io.on('connection', (socket) => {
        console.log(`Connected user: ${socket.user.username}, ${socket.id}`)

        socket.on("join_room", (room) => {
            socket.join(room);
            console.log(`User (${socket.user.username}) joined room: ${room}`)
        });
        // Handling sending messages
        socket.on("send_message", async ({ room, content }) => {
            try {
                const newMessage = await Message.create({
                    sender: socket.user._id,
                    room,
                    content
                });
                // Populate message
                const populatedMessage = await newMessage.populate('sender', 'username avatar');
                
                io.to(room).emit("receive_message", populatedMessage);
            } catch (error) {
                console.error('Error saving/sending message: ', error);
            }
        });
        // Handling typing indicator
        socket.on('typing', ({ room, isTyping }) => {
            socket.to(room).emit("user_typing", {
                username: socket.user.username,
                isTyping
            });
        });
        // Disconnect from socket
        socket.on('disconnect', () => {
            console.log(`Disconnected user: ${socket.user.username}`);
        })
    });
};

module.exports = socketHandler;