import { Server, Socket } from 'socket.io';
export declare class InvitationGateway {
    server: Server;
    handleConnection(client: Socket): void;
    emitToRoom(room: string, event: string): void;
}
