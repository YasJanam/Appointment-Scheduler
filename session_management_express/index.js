const path = require('path')

const express = require('express');
const http = require('http');
const { dbConnection } = require('./database/config');
const cors = require('cors');
const socketIo = require('socket.io');
const { getUserEventTypes  } = require('./services/event_types')

require('dotenv').config();
const app = express();

const server = http.createServer(app);


const io = socketIo(server,{
    cors:{
        origin:'http://localhost:3000',
        
        methods: ['GET', 'POST'],
        //allowedHeaders: ['Content-Type', 'x-token' ],
        credentials :true,
    }
});

app.set('io',io);




// DataBase
dbConnection();

//CORS
app.use(cors({
    origin:'http://localhost:3000',
    credentials :true,
    methods: ['GET', 'POST', 'PUT', 'PATCH' ,'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'x-token' ]
}))



app.use(express.static('public'));
app.use(express.json());




app.use('/auth', require('./routes/auth'));
app.use('/events', require('./routes/events'));
app.use('/event-types', require('./routes/event_types'));
app.use('/slots', require('./routes/slotes'));
app.use('/voters', require('./routes/voters'));
app.use('/rules',require('./routes/rules'));
app.use('/invitations',require('./routes/invitations'));





io.on('connection', async (socket) => {
  console.log('🔥🔥🔥 user connected ! socketId :', socket.id);

  
  /*socket.on('join-room', (uid) => {
    socket.join(`user_${uid}`);
  });*/
  
  /*socket.on('disconnect', () => {
    console.log('user disconnected :', socket.id);
  });*/

  /*socket.on('book_session',(data) => {
    io.emit('book_session',data);
  })*/

  


  const userId = socket.handshake.auth.userId;
  socket.join(`user_${userId}`);
  //console.log(`user_${userId}`);

  /*
  const userEventTypes = await getUserEventTypes(userId);
  const types = Array.from(userEventTypes);
  types.forEach(type => {
    socket.join(`event_type_${type}`);
  });
  */

  socket.on('event_type_join',(data) => {
    console.log('data.event_type:', data.event_type);

     const roomName = `event_type_${data.event_type}`;
     if(!socket.rooms.has(roomName)){
        socket.join(roomName)
        console.log(`join ${roomName}`);
      }
  })
});

/*
io.on('event_type_join',async(socket) => {
  
  const event_type = socket.handshake.data.event_type;
  socket.join(`event_type_${event_type}`);
  console.log('join event type !');
})
*/


server.listen(4000, () => {
    console.log(`Server running on ${process.env.PORT}`);
});

