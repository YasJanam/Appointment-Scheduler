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

export class UserGateway {
    @WebSocketServer()
    server: Server


    handleConnection(client: Socket) {
        const userId = client.handshake.auth.userId;
        if(userId) {
            client.join(`userId_${userId}`)
        }
    }
    
    emitToRoom(room:string,event:string,data:any) {
        console.log('emit')
        this.server.to(room).emit(event,data)
        
    }
}