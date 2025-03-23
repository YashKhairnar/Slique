<<<<<<< HEAD
"use client"
import { MoreHorizontal, Video, Phone, Send, Paperclip, Smile } from 'lucide-react'
import Image from "next/image"

const messages = [
  {
    id: 1,
    sender: "Vivek Shah",
    content: "Hi @jackie park",
    time: "9:23 PM",
    date: "Tuesday, Dec 17",
  },
  {
    id: 2,
    sender: "Vivek Shah",
    content: "Are you there?",
    time: "9:23 PM",
  },
  {
    id: 3,
    sender: "Vivek Shah",
    content: "Hi @jackie park",
    time: "4:56 PM",
  },
  {
    id: 4,
    sender: "Vivek Shah",
    content: "Did you get a chance to look at my earlier message?",
    time: "4:56 PM",
    date: "Friday, Dec 20",
  },
  {
    id: 5,
    sender: "jackie park",
    content: "Hello, sorry for the late reply. I was in process with the other people. I hope We will have another opportunies. have a good day.",
    time: "11:13 AM",
  },
  {
    id: 6,
    sender: "Vivek Shah",
    content: "Thank you for your message and for letting me know. I completely understand, and I appreciate you considering us for the opportunity.\n\nI hope the current process goes well, and I would be delighted to collaborate with you on any future opportunities. Please feel free to reach out if there's anything we can assist you with down the line.\n\nWishing you a great day ahead!\n\nBest regards,\nVivek",
    time: "2:20 PM",
  },
]

export function MessageDetail() {
  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between p-4 border-b">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gray-200 relative overflow-hidden">
            <Image
              src="/placeholder.svg"
              alt="Vivek Shah"
              fill
              className="object-cover"
            />
          </div>
          <div>
            <h2 className="font-semibold">Vivek Shah -Model</h2>
            <p className="text-sm text-gray-600">
              Google playstore shooting. 
            </p>
=======
"use client";
import { MoreHorizontal, Video, Phone, Send, Paperclip, Smile } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { socket } from "../../socket";
import { useSession } from "next-auth/react";

// socket.on(event, callback) → Listens for an event from the server.
// socket.emit(event, data) → Sends an event with data to the server.

export function MessageDetail({ convo, userType }) {
  const [isConnected, setIsConnected] = useState(false);
  const [transport, setTransport] = useState("N/A");

  const [messages, setMessages] = useState([]);
  const [message, setMessage] = useState("");

  const { data: session } = useSession();
  const senderId = session?.user?.id;
  const recieverId = userType=='client' ? convo.userB.id : convo.userA.id
  const conversationId = convo.id

  useEffect(() => {
    if (socket.connected) {
      onConnect();
    }
  
    fetchMsgHistory();
  
    function onConnect() {
      setIsConnected(true);
      setTransport(socket.io.engine.transport.name);
      socket.io.engine.on("upgrade", (transport) => {
        setTransport(transport.name);
      });
  
      socket.emit("join-room", conversationId);
      socket.emit("read-message",conversationId);
    }
  
    function onDisconnect() {
      setIsConnected(false);
      setTransport("N/A");
      socket.off("join-room")
    }
  
    function onMessageReceived(msg) {
      setMessages((prev) => [...prev, msg]);
    }
  
    // Attach event listeners
    socket.on("receive-message", onMessageReceived);
    socket.on("connect", onConnect);
    socket.on("disconnect", onDisconnect);
  
    // Cleanup function to remove listeners
    return () => {
      socket.off("receive-message", onMessageReceived);
      socket.off("connect", onConnect);
      socket.off("disconnect", onDisconnect);
    };
  }, [conversationId]);  
  


  //function to send message
  const sendMessage = () => {
    if (!message.trim()) return;
  
    const textMessage = {
      senderId,
      receiverId: recieverId,
      content: message,
      conversationId,
    };
  
    socket.emit("send-message", textMessage, (ackMessage) => {
      // Server should return the actual message object (with ID)
      setMessages((prevMessages) => [...prevMessages, ackMessage]);
    });
  
    setMessage("");
  };
  

  //fetching msg history
  const fetchMsgHistory = async () => {
    try {
      const res = await fetch(`/api/fetchConvoMessages/${conversationId}`);
      if (!res.ok) throw new Error("Failed to fetch messages");
  
      const body = await res.json();
      const msgs = body["array of messages"]
      setMessages(msgs);

    } catch (error) {
      console.error("Error fetching messages:", error);
    }
  };
  

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b">
        <div className="flex items-center gap-3 h-12">
          <div className="w-10 h-10 rounded-full bg-gray-200 relative overflow-hidden">
            <Image src={ userType=='model' ? (convo.userA.image||'/imgs/default_pfp.png') : (convo.userB.image || '/imgs/default_pfp.png')} alt="pfp" fill className="object-cover" />
          </div>
          <div>
            <h2 className="font-semibold">{userType=='model' ? convo.userA.name : convo.userB.name}</h2>
>>>>>>> f4ab155f1f5b98a62953d139bc79cfb35d2c8cd8
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button>
            <Video className="h-5 w-5" />
          </button>
          <button>
            <Phone className="h-5 w-5" />
          </button>
          <button>
            <MoreHorizontal className="h-5 w-5" />
          </button>
        </div>
      </div>

<<<<<<< HEAD
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message, index) => (
          <div key={message.id}>
            {message.date && (
              <div className="text-center text-sm text-gray-500 my-4">
                {message.date}
              </div>
            )}
            <div
              className={`flex ${
                message.sender === "jackie park" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-[70%] ${
                  message.sender === "jackie park"
                    ? "bg-purple-600 text-white"
                    : "bg-gray-100"
                } rounded-lg p-3`}
              >
                <p className="whitespace-pre-line">{message.content}</p>
                <div
                  className={`text-xs mt-1 ${
                    message.sender === "jackie park"
                      ? "text-purple-200"
                      : "text-gray-500"
                  }`}
                >
                  {message.time}
                </div>
              </div>
=======
      {/* Messages Display */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg, index) => (
          <div key={index} className={`flex ${msg.senderId === senderId ? "justify-end" : "justify-start"}`}>
            <div className={`flex flex-col max-w-[70%] p-3 rounded-lg ${msg.senderId === senderId ? "bg-violet-500 text-white" : "bg-gray-200"}`}>
              <p className="whitespace-pre-line text-lg">{msg.content}</p>
              <div className="flex justify-end gap-2 text-black text-sm">
                {msg.senderId===senderId && (
                  <p>{msg.read === false ? "delivered" : "read"}</p>
                  )}
                <p>
                  {new Date(msg.createdAt).toLocaleString("en-US", {
                    hour: "numeric",
                    minute: "2-digit",
                    hour12: true,
                  })}
                </p>
              </div>

>>>>>>> f4ab155f1f5b98a62953d139bc79cfb35d2c8cd8
            </div>
          </div>
        ))}
      </div>

<<<<<<< HEAD
      <div className="p-4 border-t">
        <div className="flex items-center gap-2">
          <button >
            <Paperclip className="h-5 w-5" />
          </button>
          <input
            placeholder="Send a message..."
            className="flex-1"
          />
          <button >
            <Smile className="h-5 w-5" />
          </button>
          <button >
=======
      {/* Message Input */}
      <div className="p-4 border-t bg-white">
        <div className="flex items-center gap-2">
          <button aria-label="Attach file" className="p-2 rounded-full hover:bg-gray-100">
            <Paperclip className="h-5 w-5 text-gray-500" />
          </button>

          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Send a message..."
            className="flex-1 border border-gray-300 rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button aria-label="Add emoji" className="p-2 rounded-full hover:bg-gray-100">
            <Smile className="h-5 w-5 text-gray-500" />
          </button>

          <button onClick={sendMessage} aria-label="Send message" className="p-2 rounded-full bg-blue-500 hover:bg-blue-600 text-white">
>>>>>>> f4ab155f1f5b98a62953d139bc79cfb35d2c8cd8
            <Send className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
<<<<<<< HEAD
  )
}

=======
  );
}
>>>>>>> f4ab155f1f5b98a62953d139bc79cfb35d2c8cd8
