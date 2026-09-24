// Handle the socket, recive the message and save in the database
const Message = require("../models/Message");

const socketHandler = (io) => {
    const emitRoomUserCount = (room) => {
        const count = io.sockets.adapter.rooms.get(room)?.size || 0;
        io.to(room).emit('room_users_count', count);
    };

    io.on('connection', (socket) => {
        console.log(`Connected user: ${socket.user.username}, ${socket.id}`)

        socket.on('join_room', async (room) => {
            if (socket.currentRoom && socket.currentRoom !== room) {
                const prev = socket.currentRoom;
                socket.to(prev).emit('user_left', {
                    username: socket.user.username,
                    message: `${socket.user.username} left the room.`
                });
                await socket.leave(prev);
                emitRoomUserCount(prev);
            }

            const alreadyIn = socket.rooms.has(room);
            await socket.join(room);
            socket.currentRoom = room;

            if (!alreadyIn) {
                socket.to(room).emit('user_joined', {
                    username: socket.user.username,
                    message: `${socket.user.username} joined the room.`
                });
            }

            emitRoomUserCount(room);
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
        socket.on('disconnecting', () => {
            const room = socket.currentRoom;
            if (room) {
                socket.to(room).emit('user_left', {
                    username: socket.user.username,
                    message: `${socket.user.username} disconnected from the room.`
                });

                // Calculate new size
                const currentSize = io.sockets.adapter.rooms.get(room)?.size || 1;
                const newSize = Math.max(0, currentSize - 1);
                socket.to(room).emit('room_users_count', newSize);
            }
        });
    });
};

module.exports = socketHandler;