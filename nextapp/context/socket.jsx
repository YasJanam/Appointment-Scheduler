
import { io } from 'socket.io-client';

let socket = null;

export const initSocket = (token) => {
    if (!socket) {
        console.log('🟢 Creating new socket connection...');
        
        socket = io('http://localhost:4000', {
            transports: [ 'polling'], 
            auth: { token },
            reconnection: true,
            reconnectionAttempts: 5,
            reconnectionDelay: 1000
        });
        
        socket.on('connect', () => {
            console.log('✅ Socket connected! ID:', socket.id);
        });
        
        socket.on('connect_error', (err) => {
            console.log('❌ Socket connection error:', err.message);
        });
        
        socket.on('disconnect', (reason) => {
            console.log('❌ Socket disconnected:', reason);
        });
    }
    return socket;
};


export const getSocket = () => socket;


export const disConnectSocket = () => {
    if(socket){
        socket.disconnect();
        socket = null;
    }
};