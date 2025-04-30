"use client";
import {
  MoreHorizontal,
  Video,
  Phone,
  Send,
  Paperclip,
  Smile,
  Image as ImageIcon,
  Loader2,
  ChevronDown,
  Check,
  CheckCheck
} from "lucide-react";
import Image from "next/image";
import { useEffect, useState, useRef } from "react";
import { useSession } from "next-auth/react";
import { pusherClient } from "@/lib/pusher";

export function MessageDetail({ convo, userType }) {
  const [messages, setMessages] = useState([]);
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSending, setIsSending] = useState(false);
  const [showEmoji, setShowEmoji] = useState(false);
  const [error, setError] = useState(null);
  
  const messagesEndRef = useRef(null);
  const messageContainerRef = useRef(null);
  const inputRef = useRef(null);
  
  const { data: session } = useSession();
  const senderId = session?.user?.id;
  const receiverId = userType === "client" ? convo.userB.id : convo.userA.id;
  const conversationId = String(convo.id);
  
  const recipientName = userType === "model" ? convo.userA.name : convo.userB.name;
  const recipientImage = userType === "model" 
    ? convo.userA.image || "https://img.icons8.com/ios-glyphs/30/user--v1.png"
    : convo.userB.image || "https://img.icons8.com/ios-glyphs/30/user--v1.png";
  
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  // Fetch message history
  const fetchMsgHistory = async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      const res = await fetch(`/api/fetchConvoMessages/${conversationId}`);
      if (!res.ok) throw new Error(`Failed to fetch messages: ${res.statusText}`);

      const body = await res.json();
      const msgs = body["array of messages"] || [];
      setMessages(msgs);
    } catch (error) {
      console.error("Error fetching messages:", error);
      setError("Failed to load messages. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  // Mark messages as read
  const markMessagesAsRead = async () => {
    const unreadMessages = messages.filter(msg => 
      msg.senderId !== senderId && !msg.read
    );
    
    if (unreadMessages.length === 0) return;
    
    try {
       const res = await fetch("/api/markMessagesAsRead", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messageIds: unreadMessages.map(msg => msg.message_id),
          conversationId
        }),
      });

      if(!res.ok) throw new Error(`Failed to mark messages as read: ${res.statusText}`);

      // Update local state
      setMessages(prev => prev.map(msg => 
        msg.senderId !== senderId && !msg.read 
          ? { ...msg, read: true } 
          : msg
      ));
      
    } catch (error) {
      console.error("Error marking messages as read:", error);
    }
  };

  // Connect to Pusher
  useEffect(() => {
    const channel = pusherClient.subscribe(conversationId);
    fetchMsgHistory();

    // Listen for new messages
    channel.bind("message", (msg) => {
      setMessages(prev => [...prev, msg]);
      
      // Mark message as read if it's not from current user
      if (msg.senderId !== senderId) {
        markMessagesAsRead();
      }
    });
  
    return () => {
      channel.unbind("message");
      pusherClient.unsubscribe(conversationId);
    };
  }, [conversationId, senderId]);

  // Scroll to bottom when messages change
  useEffect(() => {
    scrollToBottom();
  }, [messages]);
  
  // Mark messages as read when user views conversation
  useEffect(() => {
    if (!isLoading && messages.length > 0) {
      markMessagesAsRead();
    }
  }, [isLoading, messages]);

  // Send message
  const sendMessage = async (e) => {
    e?.preventDefault();
    
    if (!message.trim()) return;
    setIsSending(true);

    const textMessage = {
      senderId,
      receiverId,
      content: message.trim(),
      conversationId,
    };

    try {
      const res = await fetch("/api/sendMessage", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(textMessage),
      });

      if (!res.ok) throw new Error(`Failed to send message: ${res.statusText}`);
      
      setMessage("");
      inputRef.current?.focus();
      
    } catch (error) {
      console.error("Error sending message:", error);
      setError("Failed to send message. Please try again.");
    } finally {
      setIsSending(false);
    }
  };
  
  // Handle emoji selection (placeholder for actual emoji picker)
  const handleEmojiClick = (emoji) => {
    setMessage(prev => prev + emoji);
    setShowEmoji(false);
    inputRef.current?.focus();
  };
  
  // Handle key press for sending message
  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  // Format date for messages
  const formatMessageDate = (dateString) => {
    const messageDate = new Date(dateString);
    const today = new Date();
    
    // Check if message is from today
    if (messageDate.toDateString() === today.toDateString()) {
      return messageDate.toLocaleString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
      });
    }
    
    // Check if message is from yesterday
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    if (messageDate.toDateString() === yesterday.toDateString()) {
      return `Yesterday, ${messageDate.toLocaleString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
      })}`;
    }
    
    // Otherwise show full date
    return messageDate.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };
  
  // Group messages by date
  const getMessageGroups = () => {
    let currentDate = '';
    const groups = [];
    
    messages.forEach((msg) => {
      const msgDate = new Date(msg.createdAt).toDateString();
      
      if (msgDate !== currentDate) {
        currentDate = msgDate;
        groups.push({
          date: msgDate,
          messages: [msg]
        });
      } else {
        groups[groups.length - 1].messages.push(msg);
      }
    });
    
    return groups;
  };

  return (
    <div className="flex flex-col h-full bg-gray-50">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b bg-white shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gray-200 relative overflow-hidden">
            <Image
              src={recipientImage}
              alt={`${recipientName}'s profile picture`}
              fill
              className="object-cover"
            />
            <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
          </div>
          <div>
            <h2 className="font-semibold text-gray-900">{recipientName}</h2>
            <p className="text-xs text-green-500">Online</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button className="p-2 rounded-full hover:bg-gray-100 transition-colors">
            <Video className="h-5 w-5 text-gray-600" />
          </button>
          <button className="p-2 rounded-full hover:bg-gray-100 transition-colors">
            <Phone className="h-5 w-5 text-gray-600" />
          </button>
          <button className="p-2 rounded-full hover:bg-gray-100 transition-colors">
            <MoreHorizontal className="h-5 w-5 text-gray-600" />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div 
        ref={messageContainerRef}
        className="flex-1 overflow-y-auto p-4 space-y-6 bg-gradient-to-b from-gray-50 to-white"
      >
        {isLoading ? (
          <div className="flex justify-center items-center h-full">
            <Loader2 className="h-8 w-8 text-violet-500 animate-spin" />
            <span className="ml-2 text-gray-500">Loading messages...</span>
          </div>
        ) : error ? (
          <div className="flex flex-col items-center justify-center h-full">
            <p className="text-red-500 mb-2">{error}</p>
            <button 
              onClick={fetchMsgHistory}
              className="px-4 py-2 bg-violet-500 text-white rounded-lg hover:bg-violet-600 transition-colors"
            >
              Try Again
            </button>
          </div>
        ) : messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-gray-500">
            <ImageIcon className="h-16 w-16 mb-4 text-gray-300" />
            <p className="text-center">No messages yet.</p>
            <p className="text-center">Start the conversation</p>
          </div>
        ) : (
          getMessageGroups().map((group, groupIndex) => (
            <div key={groupIndex} className="space-y-4">
              <div className="flex justify-center">
                <span className="px-3 py-1 bg-gray-200 rounded-full text-xs text-gray-600">
                  {new Date(group.date).toLocaleDateString('en-US', {
                    weekday: 'long',
                    month: 'short',
                    day: 'numeric'
                  })}
                </span>
              </div>
              
              {group.messages.map((msg, index) => {
                const isSender = msg.senderId === senderId;
                const showAvatar = index === 0 || 
                  group.messages[index - 1]?.senderId !== msg.senderId;
                
                return (
                  <div
                    key={msg.id || index}
                    className={`flex ${isSender ? "justify-end" : "justify-start"}`}
                  >
                    {!isSender && showAvatar && (
                      <div className="w-8 h-8 rounded-full bg-gray-200 relative overflow-hidden mr-2 mt-auto">
                        <Image
                          src={recipientImage}
                          alt="profile"
                          fill
                          className="object-cover"
                        />
                      </div>
                    )}
                    
                    <div
                      className={`flex flex-col max-w-[70%] p-3 rounded-lg ${
                        isSender 
                          ? "bg-violet-500 text-white rounded-br-none" 
                          : "bg-white text-gray-800 border border-gray-200 rounded-bl-none shadow-sm"
                      }`}
                    >
                      <p className="whitespace-pre-line">{msg.content}</p>
                      <div className={`flex justify-end gap-1 text-xs mt-1 ${
                        isSender ? "text-violet-100" : "text-gray-500"
                      }`}>
                        <span>{formatMessageDate(msg.createdAt)}</span>
                        {isSender && (
                          msg.read 
                            ? <CheckCheck className="h-3 w-3 ml-1" /> 
                            : <Check className="h-3 w-3 ml-1" />
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ))
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 border-t bg-white">
        {error && (
          <div className="text-red-500 text-sm mb-2 px-3">
            {error}
          </div>
        )}
        <form onSubmit={sendMessage} className="relative">
          <div className="flex items-center gap-2 bg-gray-100 rounded-lg p-1">
            <button
              type="button"
              aria-label="Attach file"
              className="p-2 rounded-full hover:bg-gray-200 transition-colors"
            >
              <Paperclip className="h-5 w-5 text-gray-500" />
            </button>
            
            <input
              ref={inputRef}
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Type a message..."
              disabled={isSending}
              className="flex-1 bg-transparent border-none py-2 px-3 focus:outline-none text-gray-800 placeholder-gray-500"
            />
            
            <div className="relative">
              <button
                type="button"
                aria-label="Add emoji"
                onClick={() => setShowEmoji(!showEmoji)}
                className="p-2 rounded-full hover:bg-gray-200 transition-colors"
              >
                <Smile className="h-5 w-5 text-gray-500" />
              </button>
              
              {showEmoji && (
                <div className="absolute bottom-12 right-0 bg-white p-2 rounded-lg shadow-lg border border-gray-200 grid grid-cols-5 gap-2 w-64">
                  {['😊','😂','❤️','👍','🎉','😎','🤔','😢','😍','🙏'].map(emoji => (
                    <button
                      key={emoji}
                      type="button"
                      onClick={() => handleEmojiClick(emoji)}
                      className="text-2xl hover:bg-gray-100 p-2 rounded"
                    >
                      {emoji}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => setShowEmoji(false)}
                    className="col-span-5 text-xs text-gray-500 hover:text-gray-700 pt-2"
                  >
                    Close
                  </button>
                </div>
              )}
            </div>
            
            <button
              type="submit"
              disabled={!message.trim() || isSending}
              aria-label="Send message"
              className={`p-2 rounded-full ${
                message.trim() && !isSending
                  ? "bg-violet-500 hover:bg-violet-600" 
                  : "bg-gray-300"
              } transition-colors text-white`}
            >
              {isSending ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <Send className="h-5 w-5" />
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}