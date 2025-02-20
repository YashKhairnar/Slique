'use client'
import { MessageList } from "../UIComponents/messageList";
import Navbar from "../UIComponents/navigation/Navbar";
import { MessageDetail } from "../UIComponents/message-details";
import { useEffect, useState } from "react";

export default function MessagePage() {
  const [conversations, setConversations] = useState([])

  useEffect(()=>{
    const getConvos = async()=>{
      try{
        const res = await fetch('/api/conversation')
        if(!res.ok){
          throw new Error("Failed to fetch the conversations for the user")
        }

        const convos = await res.json()
        setConversations(convos)
      }
      catch(error){

      }
  }})

  return (
      <div className="h-screen flex flex-col">
        <Navbar />
        <div className="flex flex-1 overflow-hidden p-4 container mx-auto">
          <div className="w-1/4 h-full border-r overflow-y-auto">
            <MessageList conversations={conversations} />
          </div>
          <div className="w-3/4 h-full overflow-y-auto">
            <MessageDetail />
          </div>
        </div>
      </div>
  );
}