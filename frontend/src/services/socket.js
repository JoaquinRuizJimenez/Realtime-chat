import { io } from 'socket.io-client';

const SOCKET_URL = import.meta.env.SOCKET_URL || "http://localhost:5000";

let socket = null;

export const connectSocket = (token) => {
    if(!socket){
        socket = io(SOCKET_URL, {
            auth: {token},
            autoConnect: true
        });
    };

    socket.on('connect',() => {
        console.log(`(temp) Connexion to Socket.io: ${socket.id}`);
    });

    socket.on('connect_error', (err) => {
        console.error(`Error connecting frontend with socker: ${err.message}`);
    });

    return socket;
};

export const getSocket = () => socket;

export const disconnectSocket = () => {
    if(socket){
        socket.disconnect();
        socket = null;
    }
};