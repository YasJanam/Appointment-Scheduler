import { WebSocketGateway, SubscribeMessage,
    MessageBody, WebSocketServer, ConnectedSocket
 } from "@nestjs/websockets";

import { Server, Socket} from 'socket.io';


@WebSocketGateway({
    cors: {
        origin: '*',
        credentials: true
    }
})

export class InvitationGateway {
    @WebSocketServer()
    server: Server


    handleConnection(client: Socket) {
        const userId = client.handshake.auth.userId;
        if(userId) {
            client.join(`userId_${userId}`)
        }
    }
    
    emitToRoom(room:string,event:string) {
        console.log('emit')
        this.server.to(room).emit(event)
    }
}