import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { collection, addDoc, getDocs, onSnapshot, query, orderBy, where } from 'firebase/firestore';
import { db } from '../firebase';

const Messages = ({ user, selectedUser, onBackToUsers }) => {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [conversations, setConversations] = useState([]);
  const [activeConversation, setActiveConversation] = useState(null);
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  // Mock conversations data
  const mockConversations = [
    {
      id: '1',
      participant: {
        id: '2',
        username: 'Jane Smith',
        profilePicture: null,
        isOnline: false,
        type: 'staff'
      },
      lastMessage: {
        text: 'Thanks for the update on the project!',
        timestamp: new Date(Date.now() - 30 * 60 * 1000),
        senderId: '2'
      },
      unreadCount: 0
    },
    {
      id: '2',
      participant: {
        id: '3',
        username: 'Mike Johnson',
        profilePicture: null,
        isOnline: true,
        type: 'student'
      },
      lastMessage: {
        text: 'Can you help me with the assignment?',
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
        senderId: '3'
      },
      unreadCount: 2
    }
  ];

  // Mock messages for active conversation
  const mockMessages = [
    {
      id: '1',
      text: 'Hey! How are you doing?',
      senderId: user?.id || '1',
      timestamp: new Date(Date.now() - 60 * 60 * 1000),
      type: 'text'
    },
    {
      id: '2',
      text: 'I\'m doing great! Just working on some projects. How about you?',
      senderId: activeConversation?.participant?.id || '2',
      timestamp: new Date(Date.now() - 45 * 60 * 1000),
      type: 'text'
    },
    {
      id: '3',
      text: 'Same here! Been busy with the new features for the dashboard.',
      senderId: user?.id || '1',
      timestamp: new Date(Date.now() - 30 * 60 * 1000),
      type: 'text'
    },
    {
      id: '4',
      text: 'That sounds exciting! Can\'t wait to see what you\'ve built.',
      senderId: activeConversation?.participant?.id || '2',
      timestamp: new Date(Date.now() - 15 * 60 * 1000),
      type: 'text'
    }
  ];

  useEffect(() => {
    setConversations(mockConversations);
    if (selectedUser) {
      // Find or create conversation with selected user
      const existingConv = mockConversations.find(conv => conv.participant.id === selectedUser.id);
      if (existingConv) {
        setActiveConversation(existingConv);
      } else {
        // Create new conversation
        const newConv = {
          id: Date.now().toString(),
          participant: selectedUser,
          lastMessage: null,
          unreadCount: 0
        };
        setActiveConversation(newConv);
      }
    }
  }, [selectedUser]);

  useEffect(() => {
    if (activeConversation) {
      setMessages(mockMessages);
    }
  }, [activeConversation]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !activeConversation) return;

    const messageData = {
      id: Date.now().toString(),
      text: newMessage.trim(),
      senderId: user?.id || '1',
      timestamp: new Date(),
      type: 'text'
    };

    setMessages(prev => [...prev, messageData]);
    setNewMessage('');
    
    // Focus back to input
    setTimeout(() => {
      inputRef.current?.focus();
    }, 100);
  };

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  const formatLastMessageTime = (timestamp) => {
    const now = new Date();
    const messageTime = new Date(timestamp);
    const diffInHours = (now - messageTime) / (1000 * 60 * 60);
    
    if (diffInHours < 24) {
      return formatTime(timestamp);
    } else {
      return messageTime.toLocaleDateString([], { 
        month: 'short', 
        day: 'numeric' 
      });
    }
  };

  const messageVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: {
        type: 'spring',
        stiffness: 500,
        damping: 30
      }
    }
  };

  const conversationVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: {
        type: 'spring',
        stiffness: 300,
        damping: 25
      }
    },
    hover: {
      scale: 1.02,
      transition: {
        type: 'spring',
        stiffness: 400,
        damping: 17
      }
    }
  };

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 flex items-center justify-between"
        >
          <div>
            <h1 className="text-4xl font-bold gradient-primary bg-clip-text text-transparent mb-2">
              💬 Messages
            </h1>
            <p className="text-gray-600">Stay connected with your community</p>
          </div>
          
          {onBackToUsers && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onBackToUsers}
              className="btn-secondary px-4 py-2 rounded-xl font-medium shadow-lg hover:shadow-xl transition-all duration-300"
            >
              ← Back to Users
            </motion.button>
          )}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-200px)]">
          {/* Conversations List */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="card backdrop-blur-md overflow-hidden"
          >
            <div className="p-4 border-b border-gray-200">
              <h2 className="text-lg font-bold text-gray-800">Conversations</h2>
            </div>
            
            <div className="overflow-y-auto h-full scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent">
              <AnimatePresence>
                {conversations.map((conversation, index) => (
                  <motion.div
                    key={conversation.id}
                    variants={conversationVariants}
                    initial="hidden"
                    animate="visible"
                    whileHover="hover"
                    style={{ animationDelay: `${index * 0.1}s` }}
                    className={`p-4 border-b border-gray-100 cursor-pointer transition-all duration-300 ${
                      activeConversation?.id === conversation.id 
                        ? 'bg-gradient-to-r from-primary-50 to-primary-100 border-l-4 border-l-primary-500' 
                        : 'hover:bg-muted'
                    }`}
                    onClick={() => setActiveConversation(conversation)}
                  >
                    <div className="flex items-center space-x-3">
                      <div className="relative">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-r from-secondary-300 to-secondary-400 flex items-center justify-center text-white font-bold">
                          {conversation.participant.profilePicture ? (
                            <img 
                              src={conversation.participant.profilePicture} 
                              alt={conversation.participant.username}
                              className="w-full h-full rounded-full object-cover"
                            />
                          ) : (
                            conversation.participant.username.charAt(0).toUpperCase()
                          )}
                        </div>
                        
                        {/* Online Status */}
                        <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${
                          conversation.participant.isOnline ? 'bg-success-400' : 'bg-secondary-400'
                        }`}></div>
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <h3 className="font-semibold text-gray-800 truncate">
                            {conversation.participant.username}
                          </h3>
                          {conversation.lastMessage && (
                            <span className="text-xs text-gray-500">
                              {formatLastMessageTime(conversation.lastMessage.timestamp)}
                            </span>
                          )}
                        </div>
                        
                        <div className="flex items-center justify-between mt-1">
                          <p className="text-sm text-gray-600 truncate">
                            {conversation.lastMessage?.text || 'No messages yet'}
                          </p>
                          {conversation.unreadCount > 0 && (
                            <span className="bg-error-500 text-white text-xs rounded-full px-2 py-1 min-w-[20px] text-center">
                              {conversation.unreadCount}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Chat Area */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-2 bg-white/80 backdrop-blur-md rounded-2xl shadow-lg overflow-hidden flex flex-col"
          >
            {activeConversation ? (
              <>
                {/* Chat Header */}
                <div className="p-4 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-purple-50">
                  <div className="flex items-center space-x-3">
                    <div className="relative">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-r from-gray-300 to-gray-400 flex items-center justify-center text-white font-bold">
                        {activeConversation.participant.profilePicture ? (
                          <img 
                            src={activeConversation.participant.profilePicture} 
                            alt={activeConversation.participant.username}
                            className="w-full h-full rounded-full object-cover"
                          />
                        ) : (
                          activeConversation.participant.username.charAt(0).toUpperCase()
                        )}
                      </div>
                      
                      <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-white ${
                        activeConversation.participant.isOnline ? 'bg-green-400' : 'bg-gray-400'
                      }`}></div>
                    </div>
                    
                    <div>
                      <h3 className="font-bold text-gray-800">
                        {activeConversation.participant.username}
                      </h3>
                      <p className="text-sm text-gray-600">
                        {activeConversation.participant.isOnline ? 'Online' : 'Offline'}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent">
                  <AnimatePresence>
                    {messages.map((message, index) => {
                      const isOwn = message.senderId === (user?.id || '1');
                      return (
                        <motion.div
                          key={message.id}
                          variants={messageVariants}
                          initial="hidden"
                          animate="visible"
                          style={{ animationDelay: `${index * 0.05}s` }}
                          className={`flex ${isOwn ? 'justify-end' : 'justify-start'}`}
                        >
                          <div className={`max-w-xs lg:max-w-md px-4 py-3 rounded-2xl shadow-lg ${
                            isOwn 
                              ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white' 
                              : 'bg-white border border-gray-200 text-gray-800'
                          }`}>
                            <p className="text-sm">{message.text}</p>
                            <p className={`text-xs mt-1 ${
                              isOwn ? 'text-blue-100' : 'text-gray-500'
                            }`}>
                              {formatTime(message.timestamp)}
                            </p>
                          </div>
                        </motion.div>
                      );
                    })}
                  </AnimatePresence>
                  <div ref={messagesEndRef} />
                </div>

                {/* Message Input */}
                <div className="p-4 border-t border-gray-200">
                  <form onSubmit={handleSendMessage} className="flex space-x-3">
                    <input
                      ref={inputRef}
                      type="text"
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      placeholder="Type your message..."
                      className="flex-1 px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                      disabled={loading}
                    />
                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      disabled={!newMessage.trim() || loading}
                      className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl font-medium shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {loading ? '⏳' : '📤'}
                    </motion.button>
                  </form>
                </div>
              </>
            ) : (
              /* No Conversation Selected */
              <div className="flex-1 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-4">💬</div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">Select a conversation</h3>
                  <p className="text-gray-600">Choose a conversation from the list to start messaging</p>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Messages;