import { Server, Socket } from 'socket.io';
export declare class EventGateway {
    sever: Server;
    handleMessage(data: string): string;
    handleJoin(room: string, client: Socket): void;
    handleConnection(client: Socket): void;
    emitToRoom(room: string, event: string): void;
}
