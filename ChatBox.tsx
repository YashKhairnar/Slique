'use client';

import React, { useEffect, useState } from 'react';
import 'font-awesome/css/font-awesome.min.css';

interface Contact {
  id: number;
  name: string;
  title: string;
  lastMessage: string;
  time: string;
  profileImage?: string; // Optional profile image URL
}

interface Message {
  sender: string;
  message: string;
  time: string;
  date: string;
  isMine: boolean;
}

const ChatBox: React.FC = () => {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);

  // Simulate fetching contacts from a database
  useEffect(() => {
    const fetchContacts = async () => {
      const fetchedContacts: Contact[] = [
        { id: 1, name: '', title: '', lastMessage: '', time: '', profileImage: 'https://via.placeholder.com/40' },
        { id: 2, name: '', title: '', lastMessage: '', time: '', profileImage: 'https://via.placeholder.com/40' },
        { id: 3, name: '', title: '', lastMessage: '', time: '', profileImage: 'https://via.placeholder.com/40' },
      ];
      setContacts(fetchedContacts);
    };

    fetchContacts();
  }, []);

  // Simulate fetching messages for the selected contact
  useEffect(() => {
    if (selectedContact) {
      const fetchedMessages: Message[] = [
        { sender: '', message: '', time: '', date: '', isMine: true },
        { sender: '', message: '', time: '', date: '', isMine: false },
        { sender: '', message: '', time: '', date: '', isMine: true },
      ];
      setMessages(fetchedMessages);
    }
  }, [selectedContact]);

  const handleContactClick = (contact: Contact) => {
    setSelectedContact(contact);
  };

  const handleAttachmentClick = () => {
    console.log('Attachment clicked');
  };

  const handleEmojiClick = () => {
    console.log('Emoji clicked');
  };

  const handleSendClick = () => {
    console.log('Send clicked');
  };

  const styles = {
    chatContainer: {
      display: 'flex',
      height: '88vh',
      marginTop: '10px',
      marginBottom: '50px',
      marginLeft: '20px',
      marginRight:'100px',
      fontFamily: 'Arial, sans-serif',
      border: '1px solid #ddd', 
      boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)', 
      borderRadius: '10px',
    } as React.CSSProperties,

    chatSidebar: {
      width: '25%',
      backgroundColor: '#f4f4f4',
      borderRight: '1px solid #ddd',
      padding: '10px',
      overflowY: 'auto' as 'auto',
    },

    searchBar: {
      position: 'relative',
      marginBottom: '10px',
      display: 'flex',
      alignItems: 'center',
    } as React.CSSProperties,

    searchIcon: {
      position: 'absolute',
      left: '10px',
      color: '#888',
      fontSize: '16px',
    } as React.CSSProperties,

    searchInput: {
      width: '100%',
      padding: '8px 8px 8px 30px', 
      borderRadius: '5px',
      border: '1px solid #ccc',
    } as React.CSSProperties,

    chatWindow: {
      flex: 1,
      display: 'flex',
      flexDirection: 'column' as 'column',
    },

    chatHeader: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '10px',
      borderBottom: '1px solid #ddd',
      backgroundColor: '#fff',
    },
    profileLogo: {
      width: '40px',
      height: '40px',
      borderRadius: '50%',
      overflow: 'hidden',
      marginRight: '10px',
    },
    chatMessages: {
      flex: 1,
      padding: '10px',
      overflowY: 'auto' as 'auto',
      backgroundColor: '#f9f9f9',
    },
    chatInput: {
      display: 'flex',
      alignItems: 'center',
      padding: '10px',
      borderTop: '1px solid #ddd',
      backgroundColor: '#fff',
    },
    buttonContainer: {
      display: 'flex',              
      justifyContent: 'center',   
      gap: '2px',                
    },
    
    iconBtn: {
      backgroundColor: 'transparent',
      border: 'none',
      padding: '10px ',
      borderRadius: '50%',
      cursor: 'pointer',
      transition: 'background-color 0.3s ease, transform 0.1s ease',
      fontSize: '20px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    },
    iconBtnHover: {
      backgroundColor: '#e0e0e0',
    },
  
    iconBtnActive: {
      backgroundColor: '#ccc',
      transform: 'scale(0.95)',
    },

    contactItem: {
      display: 'flex',
      alignItems: 'center',
      padding: '10px',
      borderBottom: '1px solid #ddd',
      cursor: 'pointer',
    },
    activeContact: {
      backgroundColor: '#e0e0e0',
    },
    messageBubble: (isMine: boolean) => ({
      maxWidth: '70%',
      margin: isMine ? '5px auto 5px 0' : '5px 0 5px auto',
      padding: '20px',
      borderRadius: '10px',
      backgroundColor: isMine ? '#fff' : '#d1e7ff',
      alignSelf: isMine ? 'flex-end' : 'flex-start',
      boxShadow: '0 2px 5px rgba(0, 0, 0, 0.1)',
    }),
    messageTime: {
      fontSize: '12px',
      color: '#888',
      marginTop: '5px',
    },
  };
  
  const handleButtonMouseEnter = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.currentTarget.style.backgroundColor = styles.iconBtnHover.backgroundColor!;
  };

  const handleButtonMouseLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.currentTarget.style.backgroundColor = 'transparent';
  };

  const handleButtonClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.currentTarget.style.backgroundColor = styles.iconBtnActive.backgroundColor!;
    setTimeout(() => {
      e.currentTarget.style.backgroundColor = 'transparent';
    }, 200);
  };

  return (
    <div style={styles.chatContainer}>
      {/* Sidebar */}
      <div style={styles.chatSidebar}>
        <h2>Messages</h2>
        <div style={styles.searchBar}>
        <i className="fa fa-search" style={styles.searchIcon}></i>
          <input type="text" placeholder="Search" style={styles.searchInput} />
        </div>
        <div>
          {contacts.map((contact) => (
            <div
              key={contact.id}
              style={{
                ...styles.contactItem,
                ...(selectedContact?.id === contact.id ? styles.activeContact : {}),
              }}
              onClick={() => handleContactClick(contact)}
            >
              <img src={contact.profileImage || 'https://via.placeholder.com/40'} alt={contact.name} style={styles.profileLogo} />
              <div>
                <h3>{contact.name}</h3>
                <p>{contact.title}</p>
                <span>{contact.lastMessage}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Chat Window */}
      <div style={styles.chatWindow}>
        {selectedContact ? (
          <>
            {/* Chat Header */}
            <div style={styles.chatHeader}>
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <img src={selectedContact.profileImage} alt={selectedContact.name} style={styles.profileLogo} />
                <div>
                  <h3>{selectedContact.name}</h3>
                  <p>{selectedContact.title}</p>
                </div>
              </div>
              <div style={styles.buttonContainer}>
  <button style={styles.iconBtn}
  onMouseEnter={handleButtonMouseEnter}
  onMouseLeave={handleButtonMouseLeave}
  onClick={handleButtonClick}
  >
    <i className="fa fa-video-camera"></i> {/* Video Call Icon */}
  </button>
  <button style={styles.iconBtn}
   onMouseEnter={handleButtonMouseEnter}
   onMouseLeave={handleButtonMouseLeave}
   onClick={handleButtonClick}
   >
    <i className="fa fa-phone"></i> {/* Voice Call Icon */}
  </button>
</div>
            </div>

            {/* Chat Messages */}
            <div style={styles.chatMessages}>
              {messages.map((msg, index) => (
                <div key={index} style={styles.messageBubble(msg.isMine)}>
                  <p>{msg.message}</p>
                  <span style={styles.messageTime}>{msg.time}</span>
                </div>
              ))}
            </div>

            {/* Chat Input */}
            <div style={styles.chatInput} >
              <button style={styles.iconBtn}
               onMouseEnter={handleButtonMouseEnter}
               onMouseLeave={handleButtonMouseLeave}
               onClick={handleAttachmentClick} 
              >
                <i className="fa fa-paperclip"></i>
              </button>
              <input type="text" placeholder="Type a message" style={{ flex: 1, padding: '8px', margin: '0 5px', borderRadius: '5px', border: '1px solid #ddd' }} />
              <button style={styles.iconBtn} 
               onMouseEnter={handleButtonMouseEnter}
               onMouseLeave={handleButtonMouseLeave}
               onClick={handleEmojiClick}
               >
                <i className="fa fa-smile-o"></i>
              </button>
              <button style={styles.iconBtn} 
               onMouseEnter={handleButtonMouseEnter}
               onMouseLeave={handleButtonMouseLeave}
               onClick={handleSendClick}
               >
              <i className="fa fa-send" ></i>
              </button>
            </div>
          </>
        ) : (
          <div style={{ textAlign: 'center', marginTop: '20px' }}>
            <p>Select a contact to start chatting</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatBox;
