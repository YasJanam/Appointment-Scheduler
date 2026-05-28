import { Server, Socket } from 'socket.io';
export declare class UserGateway {
    server: Server;
    handleConnection(client: Socket): void;
    emitToRoom(room: string, event: string, data: any): void;
}
