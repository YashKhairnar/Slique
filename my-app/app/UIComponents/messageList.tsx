'use client';
import { Search, MessageSquare, Plus, Settings, LogOut, ChevronDown, X, Filter, ArrowLeft } from 'lucide-react';
import Image from 'next/image';
import { useState, useEffect, useRef } from 'react';

interface MessageListProps {
  conversations: any[];
  userType: string | null;
  setActiveConvo: (convo: any) => void;
  showMobileList: boolean;
  setShowMobileList: (show: boolean) => void;
}

export function MessageList({ conversations, userType, setActiveConvo, showMobileList, setShowMobileList }: MessageListProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredConversations, setFilteredConversations] = useState<any[]>(conversations);  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [showOptions, setShowOptions] = useState(false);
  const optionsRef = useRef<HTMLDivElement>(null);
  
  // Handle search functionality
  useEffect(() => {
    if (!searchTerm.trim()) {
      setFilteredConversations(conversations);
      return;
    }
    
    const filtered = conversations.filter(convo => {
      const name = userType === 'model' 
        ? (convo.userA.name || convo.userA.email || '')
        : (convo.userB.name || convo.userB.email || '');
      
      const lastMessage = convo.lastMessage?.content || '';
      
      return name.toLowerCase().includes(searchTerm.toLowerCase()) || 
             lastMessage.toLowerCase().includes(searchTerm.toLowerCase());
    });
    
    setFilteredConversations(filtered);
  }, [searchTerm, conversations, userType]);
  // Close options menu when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      const target = event.target as Node;
      if (optionsRef.current && !optionsRef.current.contains(target)) {
        setShowOptions(false);
      }
    }
    
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Handle selecting a conversation
  const handleSelectConvo = (convo: any, index: number) => {
    setActiveConvo(convo);
    setActiveIndex(index);
    setShowMobileList(false); // Hide list on mobile when a conversation is selected
  };

  // Format last message time
  const formatLastMessageTime = (timestamp: string | number | Date) => {
    if (!timestamp) return '';
    
    const messageDate = new Date(timestamp);
    const now = new Date();
    
    // If same day, show time
    if (messageDate.toDateString() === now.toDateString()) {
      return messageDate.toLocaleTimeString('en-US', { 
        hour: 'numeric', 
        minute: '2-digit',
        hour12: true 
      });
    }
    
    // If within last week, show day name
    const daysDiff = (now.getTime() - messageDate.getTime()) / (1000 * 60 * 60 * 24);
    if (daysDiff < 7) {
      return messageDate.toLocaleDateString('en-US', { weekday: 'short' });
    }
    
    // Otherwise show date
    return messageDate.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric' 
    });
  };

  return (
    <div className={`h-screen border-r bg-white transition-all duration-300 ${showMobileList ? 'block w-full md:w-80' : 'hidden md:block md:w-80'}`}>
      {/* Mobile Back Button (only visible in conversation view) */}
      <div className="md:hidden fixed top-4 left-4 z-50">
        {!showMobileList && (
          <button 
            onClick={() => setShowMobileList(true)}
            className="p-2 bg-white rounded-full shadow-md"
          >
            <ArrowLeft className="h-5 w-5 text-gray-700" />
          </button>
        )}
      </div>
      
      {/* Header */}
      <div className="sticky top-0 z-10 p-4 border-b bg-white shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-xl font-bold text-gray-800">Messages</h1>
        </div>
        
        <div className="relative flex items-center">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            className="w-full bg-gray-100 border border-gray-200 rounded-full pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-violet-500 text-gray-800"
            placeholder="Search conversations..."
            aria-label="Search messages"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          {searchTerm && (
            <button 
              onClick={() => setSearchTerm('')}
              className="absolute right-3 top-1/2 -translate-y-1/2"
            >
              <X className="h-4 w-4 text-gray-400 hover:text-gray-600" />
            </button>
          )}
        </div>
      </div>
      
      {/* Filter Tabs */}
      <div className="px-2 py-2 flex items-center justify-between border-b">
        <div className="flex space-x-2">
          <button className="px-3 py-1 text-sm rounded-full bg-violet-500 text-white font-medium">
            All
          </button>
          <button className="px-3 py-1 text-sm rounded-full hover:bg-gray-100 text-gray-700">
            Unread
          </button>
        </div>
      </div>
      {/* Conversation List */}
      <div className="h-[calc(100vh-12rem)] overflow-y-auto">
        {filteredConversations.length === 0 ? (
          searchTerm ? (
            <div className="flex flex-col items-center justify-center h-full p-4 text-gray-500">
              <Search className="h-12 w-12 text-gray-300 mb-2" />
              <p className="text-center">No conversations found matching "{searchTerm}"</p>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full p-4 text-gray-500">
              <MessageSquare className="h-12 w-12 text-gray-300 mb-2" />
              <p className="text-center">No conversations yet</p>
              <p className="text-center text-sm">Start messaging to connect!</p>
            </div>
          )
        ) : (
          filteredConversations.map((convo: any, index: number) => {
            const name = userType === 'model' 
              ? convo.userA.name || convo.userA.email 
              : convo.userB.name || convo.userB.email;
              
            const image = userType === 'model' 
              ? (convo.userA.image || "https://img.icons8.com/ios-glyphs/30/user--v1.png")
              : (convo.userB.image || "https://img.icons8.com/ios-glyphs/30/user--v1.png");
              
            const lastMessage = convo.lastMessage?.content || 'Start a conversation';
            const lastMessageTime = formatLastMessageTime(convo.lastMessage?.createdAt);
            const unreadCount = convo.unreadCount || 0;
            const isActive = activeIndex === index;
            
            return (
              <div
                key={convo.id || index}
                className={`px-4 py-3 cursor-pointer transition-colors border-l-4 ${
                  isActive 
                    ? 'border-l-violet-500 bg-violet-50' 
                    : 'border-l-transparent hover:bg-gray-50'
                } border-b`}
                onClick={() => handleSelectConvo(convo, index)}
              >
                <div className="flex gap-3 items-center">
                  {/* Profile Picture */}
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gray-200 relative overflow-hidden">
                    <Image 
                      src={image} 
                      alt={`${name}'s profile picture`} 
                      fill 
                      className="object-cover" 
                    />
                    {convo.online && (
                      <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                    )}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-center">
                      <h3 className="font-medium text-gray-900 truncate">{name}</h3>
                      <span className="text-xs text-gray-500">{lastMessageTime}</span>
                    </div>
                    
                    <div className="flex justify-between items-center mt-1">
                      <p className={`text-sm truncate ${unreadCount > 0 ? 'font-medium text-gray-800' : 'text-gray-500'}`}>
                        {lastMessage}
                      </p>
                      
                      {unreadCount > 0 && (
                        <span className="ml-2 bg-violet-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                          {unreadCount}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}