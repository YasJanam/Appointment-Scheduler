
import { WebSocketGateway, WebSocketServer,
     SubscribeMessage, MessageBody, 
     ConnectedSocket} from '@nestjs/websockets';

import { Server, Socket } from 'socket.io';



@WebSocketGateway({
    cors: {
        origin: '*',
        credentials: true
    }
})

export class EventGateway {
    @WebSocketServer()
    sever: Server

    @SubscribeMessage('message')
    handleMessage(@MessageBody() data:string) : string {
        console.log('Received:', data);
        return `Echo: ${data}`;
    }

    @SubscribeMessage('join')
    handleJoin(@MessageBody() room:string,@ConnectedSocket() client: Socket) {
        client.join(room); 
        //console.log(`Client ${client.id} joined room ${room}`);
    }

    handleConnection(client: Socket) {
        const userId = client.handshake.auth.userId;
        if(userId) {
            client.join(`userId_${userId}`)
        }
    }

    emitToRoom(room:string,event:string) {
        console.log('emit change event')
        //this.sever.to(room).emit(event);
    }






}

