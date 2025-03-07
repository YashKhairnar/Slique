import { createServer } from "node:http";
import next from "next";
import { Server } from "socket.io";
import {prisma} from "./lib/prisma"

const dev = process.env.NODE_ENV !== "production";
const hostname = "localhost";
const port = 3000;
// when using middleware `hostname` and `port` must be provided below
const app = next({ dev, hostname, port });
const handler = app.getRequestHandler();

app.prepare().then(() => {
  const httpServer = createServer(handler);

  const io = new Server(httpServer, {
    cors: {
      origin: "http://localhost:3000",
      methods: ["GET", "POST"],
    },
  });

  //when the user opens chat
  io.on("connection", (socket) => {
    console.log(`user connected: ${socket.id}`)

    //join the chat room based on the conversation id
    socket.on("join-room", (conversationId)=>{
      socket.join(conversationId);
      console.log(`User joined room : ${conversationId}`)
    })

    //event to send a message
    socket.on("send-message", async({conversationId,senderId, receiverId, content})=>{
      try{
        const msg = await prisma.message.create({
          data : { 
                   conversationId : conversationId,
                   senderId :  senderId, 
                   receiverId: receiverId,
                   content : content,
                   read: false
                  }
        })
        io.to(conversationId).emit("receive-message", msg); //send to that specific user
      }
      catch(error){
        console.log("Error sending message:", error)
      }
    })

    //event to read notific,ations
    socket.on("read-message",async({conversationId})=>{
      await prisma.message.updateMany({
        where: {
          conversationId: conversationId,
          read: false,
        },
        data: {
          read: true,
        },
      });
    })


    socket.on("disconnect",()=>{
      console.log(`user disconnected: ${socket.id}`)
    })
  });

  httpServer
    .once("error", (err) => {
      console.error(err);
      process.exit(1);
    })
    .listen(port, () => {
      console.log(`> Ready on http://${hostname}:${port}`);
    });
});