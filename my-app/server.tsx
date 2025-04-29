import { createServer } from "node:http";
import next from "next";
import { Server } from "socket.io";
import { prisma } from "./lib/prisma";

const dev = process.env.NODE_ENV !== "production"; // Correctly detect the environment
const hostname = dev ? "localhost" :  "gluck-connect.vercel.app";
const port =  3000;
const allowedOrigins = dev ? "http://localhost:3000" : "https://gluck-connect.vercel.app";

const app = next({ dev, hostname, port });
const handler = app.getRequestHandler();

app.prepare().then(() => {
  const httpServer = createServer(handler);

  const io = new Server(httpServer, {
    cors: {
      origin: allowedOrigins,
      methods: ["GET", "POST"],
    },
  });

  io.on("connection", (socket) => {
    console.log(`User connected: ${socket.id}`);

    // Join a chat room based on the conversation ID
    socket.on("join-room", (conversationId) => {
      socket.join(conversationId);
      console.log(`User joined room: ${conversationId}`);
    });

    // Event to send a message
    socket.on("send-message", async ({ conversationId, senderId, receiverId, content }) => {
      try {
        const msg = await prisma.message.create({
          data: {
            conversationId: conversationId,
            senderId: senderId,
            receiverId: receiverId,
            content: content,
            read: false,
          },
        });
        io.to(conversationId).emit("receive-message", msg); // Send the message to the specific room
      } catch (error) {
        console.error("Error sending message:", error);
        socket.emit("error", "Failed to send message");
      }
    });

    // Event to mark messages as read
    socket.on("read-message", async ({ conversationId }) => {
      try {
        await prisma.message.updateMany({
          where: {
            conversationId: conversationId,
            read: false,
          },
          data: {
            read: true,
          },
        });
        console.log(`Messages marked as read in conversation: ${conversationId}`);
      } catch (error) {
        console.error("Error marking messages as read:", error);
      }
    });

    // Handle disconnection
    socket.on("disconnect", () => {
      console.log(`User disconnected: ${socket.id}`);
    });
  });

  httpServer
    .once("error", (err) => {
      console.error("Server error:", err);
      process.exit(1);
    })
    .listen(port, () => {
      console.log(`> Ready on ${dev ? `http://localhost:${port}` : `https://${hostname}:${port}`}`);
    });
});