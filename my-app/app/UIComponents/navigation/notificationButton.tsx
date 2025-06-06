'use client';
import { useState, useRef, useEffect } from 'react';
import { pusherClient } from '@/lib/pusher';

const notificationEvents = {
  model : {
    likedModel : 'likedModel',
    invitedModel : 'invitedModel',
    contractStartModel : 'contractStartModel',
    contractCompleteModel : 'contractCompleteModel',
    modelReview : 'modelReview', 
  },
  client: {
    likedJob : 'likedJob',
    appliedToJob : 'appliedToJob',
    inviteAccepted : 'inviteAccepted',
    clientReview : 'clientReview',
  },
}

const getNotificationMessage = (notification, userType) => {
  if (userType === 'model') {
    switch (notification.type) {
      case 'like':
        return `${notification.client.companyName} liked your profile`;
      case 'invitation':
        return `${notification.client.companyName} invited you to a job`;
      case 'model review':
        return `${notification.client.companyName} posted a review for you`;
      case 'contract start model':
        return `Contract started with ${notification.client.companyName}`;
      case 'contract complete model':
        return `Contract complete with ${notification.client.companyName}`;
      default:
        return 'You have a new notification';
    }
  } else {
    switch (notification.type) {
      case 'inviteAccepted':
        return `${notification.model.basicInfo.firstname} ${notification.model.basicInfo.lastname}  accepted your invitation`;
      case 'job like':
        return `${notification.model.basicInfo.firstname} ${notification.model.basicInfo.lastname} liked your job`;
      case 'appliedToJob':
        return `${notification.model.basicInfo.firstname} ${notification.model.basicInfo.lastname} applied to your job`;
      case 'client review':
        return `${notification.model.basicInfo.firstname} ${notification.model.basicInfo.lastname} posted a review for you`;
      default:
        return 'You have a new notification';
    }
  }
};


const NotificationPopup = ({userId,userType}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [hasNotifications, setHasNotifications] = useState(false);
  const [notifications, setNotifications] = useState([])
  const [count, setCount] = useState(0);
  const popupRef = useRef(null);

  const handleNotification = (data)=>{
      setNotifications((prev)=>[...prev, data])
      setCount((prev)=>prev+1)
      setHasNotifications(true)
    }

  // Subscribe to Pusher channel for notifications
  useEffect(()=>{
    const channel = pusherClient.subscribe(`notifications-${userId}`) //subsribe to model specific channel
    // Bind the events to the channel
    for(const event in notificationEvents[userType]){
      channel.bind(notificationEvents[userType][event],(data)=>{
        handleNotification(data)
      })
    }
    
    // Unbind the event when the component unmounts or when the userId changes
    return () => {
      for(const event in notificationEvents[userType]){
        channel.unbind(notificationEvents[userType][event],handleNotification)
      }
      pusherClient.unsubscribe(`notifications-${userId}`)
    }
  },[userId,userType])

  // Close the popup when clicking outside
  // This effect will close the popup when clicking outside of it
  // It uses a ref to check if the click was outside the popup
  // and sets the isOpen state to false
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (popupRef.current && !popupRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);


  //fetch notifications of the user
  useEffect(()=>{
    const fetchNotifications = async () => {
      const response = await fetch(`/api/fetchNotifications`,{
        method : 'POST',
        headers : {
          'content-type' : 'appliation/json',
        },
        body : JSON.stringify({
          userId : userId,
          userType : userType
        })  
      })
      const notis = await response.json()
      setNotifications(notis)
    }
    fetchNotifications();
  },[hasNotifications,userId])


  // Mark all notifications as read
  const markAsRead = async()=>{
    await fetch(`/api/markAsRead`,{
      method : 'POST',
      headers : {
        'content-type' : 'appliation/json',
      },
      body : JSON.stringify({
        userId : userId,
        userType : userType
      })
    })
  }
  
  return (
    <div className="relative">
      {/* Notification Bell Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-center w-10 h-10 rounded-full relative"
        aria-label="Notifications"
      >
        <svg
          className="w-6 h-6 text-white"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
          />
        </svg>
        {hasNotifications && (
          <span className="absolute top-1 right-1 min-w-[18px] h-[18px] bg-red-500 text-white text-xs font-semibold flex items-center justify-center rounded-full">
          {count}
        </span>
        )}
      </button>

      {/* Notifications Popup */}
      {isOpen && (
        <div
          ref={popupRef}
          className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-lg py-1 z-50 border border-gray-200"
        >
          {/* Header */}
          <div className="px-4 py-2 border-b border-gray-200">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-semibold text-gray-700">Notifications</h3>
              <button
                onClick={() => {
                  setHasNotifications(false);
                  setCount(0)
                  setNotifications([])
                  markAsRead()
                }}
                className="text-sm text-blue-600 hover:text-blue-800"
              >
                Mark all as read
              </button>
            </div>
          </div>

          {/* Notifications List */}
          <div className="max-h-[400px] overflow-y-auto">
            {notifications.length > 0 ? (
              notifications.map((notification,index) => (
                <div
                key={index}
                className={`px-4 py-3 hover:bg-gray-50 cursor-pointer flex items-start ${
                  !notification.read ? 'bg-blue-50' : ''
                }`}
              >
                {/* Content */}
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-700">
                    {getNotificationMessage(notification, userType)}
                  </p>

                  <p className="text-xs text-gray-500 mt-1">
                    {new Date(notification.time).toLocaleString()}
                  </p>
                </div>
              
                {/* Unread dot */}
                {!notification.read && (
                  <div className="w-2 h-2 bg-blue-600 rounded-full ml-2 mt-2" />
                )}
              </div>
              ))
            ) : (
              <div className="px-4 py-6 text-center text-gray-500">
                No notifications
              </div>
            )}
          </div>

          {/* Footer */}
        </div>
      )}
    </div>
  );
};

export default NotificationPopup;