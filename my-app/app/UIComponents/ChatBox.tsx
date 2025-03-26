// 'use client';

// import React, { useEffect, useState } from 'react';

// interface Contact {
//   id: number;
//   name: string;
//   title: string;
//   lastMessage: string;
//   time: string;
//   profileImage?: string; // Optional profile image URL
// }

// interface Message {
//   sender: string;
//   message: string;
//   time: string;
//   date: string;
//   isMine: boolean;
// }

// const ChatBox = () => {
//   const [contacts, setContacts] = useState<Contact[]>([]);
//   const [selectedContact, setSelectedContact] = useState<Contact | null>(null);
//   const [messages, setMessages] = useState<Message[]>([]);

//   // Simulate fetching contacts
//   useEffect(() => {
//     const fetchContacts = async () => {
//       const fetchedContacts: Contact[] = [
//         { id: 1, name: 'John Doe', title: 'Engineer', lastMessage: 'See you tomorrow!', time: '2:30 PM', profileImage: 'https://via.placeholder.com/40' },
//         { id: 2, name: 'Jane Smith', title: 'Designer', lastMessage: 'Thanks!', time: '1:15 PM', profileImage: 'https://via.placeholder.com/40' },
//         { id: 3, name: 'Alex Johnson', title: 'Manager', lastMessage: 'Let’s catch up.', time: '12:00 PM', profileImage: 'https://via.placeholder.com/40' },
//       ];
//       setContacts(fetchedContacts);
//     };

//     fetchContacts();
//   }, []);

//   // Simulate fetching messages for the selected contact
//   useEffect(() => {
//     if (selectedContact) {
//       const fetchedMessages: Message[] = [
//         { sender: 'John Doe', message: 'Hello!', time: '10:30 AM', date: 'Today', isMine: false },
//         { sender: 'Me', message: 'Hi there!', time: '10:31 AM', date: 'Today', isMine: true },
//         { sender: 'John Doe', message: 'How are you?', time: '10:32 AM', date: 'Today', isMine: false },
//       ];
//       setMessages(fetchedMessages);
//     }
//   }, [selectedContact]);

//   const handleContactClick = (contact: Contact) => {
//     setSelectedContact(contact);
//   };

//   return (
//     <div className="flex h-[90vh] mt-4 mx-5 mb-12 shadow-lg rounded-lg border border-gray-200">
//       {/* Sidebar */}
//       <div className="w-1/4 border-r border-gray-300 overflow-y-auto">
//         <h2 className="p-4 font-semibold text-2xl">Messages</h2>
//         <div className="relative px-4">
//           <i className="fa fa-search absolute top-3 left-5 text-gray-400"></i>
//           <input
//             type="text"
//             placeholder="Search"
//             className="w-full pl-10 pr-4 py-2 rounded-md border border-gray-300 focus:ring focus:ring-blue-200"
//           />
//         </div>
//         <div>
//           {contacts.map((contact) => (
//             <div
//               key={contact.id}
//               className={`flex items-center p-4 border-b border-gray-300 cursor-pointer ${
//                 selectedContact?.id === contact.id ? 'bg-gray-200' : 'hover:bg-gray-100'
//               }`}
//               onClick={() => handleContactClick(contact)}
//             >
//               <img
//                 src={contact.profileImage || 'https://via.placeholder.com/40'}
//                 alt={contact.name}
//                 className="w-10 h-10 rounded-full mr-4"
//               />
//               <div>
//                 <h3 className="font-semibold">{contact.name}</h3>
//                 <p className="text-sm text-gray-600">{contact.lastMessage}</p>
//                 <span className="text-xs text-gray-400">{contact.time}</span>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Chat Window */}
//       <div className="flex flex-col flex-1">
//         {selectedContact ? (
//           <>
//             {/* Chat Header */}
//             <div className="flex items-center justify-between p-4 border-b border-gray-300 bg-white">
//               <div className="flex items-center">
//                 <img
//                   src={selectedContact.profileImage}
//                   alt={selectedContact.name}
//                   className="w-10 h-10 rounded-full mr-4"
//                 />
//                 <div>
//                   <h3 className="font-semibold">{selectedContact.name}</h3>
//                   <p className="text-sm text-gray-600">{selectedContact.title}</p>
//                 </div>
//               </div>
//               <div className="space-x-2">
//                 <button className="text-gray-600 hover:text-blue-600 p-2 rounded-full hover:bg-gray-100">
//                   <i className="fa fa-video-camera"></i>
//                 </button>
//                 <button className="text-gray-600 hover:text-blue-600 p-2 rounded-full hover:bg-gray-100">
//                   <i className="fa fa-phone"></i>
//                 </button>
//               </div>
//             </div>

//             {/* Chat Messages */}
//             <div className="flex-1 p-4 overflow-y-auto bg-gray-50">
//               {messages.map((msg, index) => (
//                 <div
//                   key={index}
//                   className={`max-w-[70%] mb-4 p-4 rounded-lg shadow-md ${
//                     msg.isMine ? 'bg-blue-100 self-end' : 'bg-white'
//                   }`}
//                 >
//                   <p className="text-sm">{msg.message}</p>
//                   <span className="text-xs text-gray-500 mt-2 block">{msg.time}</span>
//                 </div>
//               ))}
//             </div>

//             {/* Chat Input */}
//             <div className="flex items-center p-4 border-t border-gray-300 bg-white">
//               <button className="text-gray-600 hover:text-blue-600 p-2 rounded-full hover:bg-gray-100">
//                 <i className="fa fa-paperclip"></i>
//               </button>
//               <input
//                 type="text"
//                 placeholder="Type a message"
//                 className="flex-1 mx-4 px-4 py-2 rounded-md border border-gray-300 focus:ring focus:ring-blue-200"
//               />
//               <button className="text-gray-600 hover:text-blue-600 p-2 rounded-full hover:bg-gray-100">
//                 <i className="fa fa-smile-o"></i>
//               </button>
//               <button className="text-gray-600 hover:text-blue-600 p-2 rounded-full hover:bg-gray-100">
//                 <i className="fa fa-send"></i>
//               </button>
//             </div>
//           </>
//         ) : (
//           <div className="flex items-center justify-center h-full text-gray-500">
//             <p>Select a contact to start chatting</p>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default ChatBox;
