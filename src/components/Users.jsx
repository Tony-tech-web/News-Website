import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { collection, getDocs, onSnapshot, doc, updateDoc } from 'firebase/firestore';
import { db } from '../firebase';

const Users = ({ user, onSelectUser, initialFilter = 'all' }) => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all'); // all, online, offline, staff

  useEffect(() => {
    if (initialFilter) {
      setFilterStatus(initialFilter);
    }
  }, [initialFilter])

  useEffect(() => {
    // Fetch users from Firebase
    const fetchUsers = async () => {
      try {
        if (!db) {
          console.log('Database not available');
          setUsers([]);
          setLoading(false);
          return;
        }

        const usersCollection = collection(db, 'users');
        const userSnapshot = await getDocs(usersCollection);
        const userList = userSnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        
        setUsers(userList);
      } catch (error) {
        console.error('Error fetching users:', error);
        setUsers([]);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const filteredUsers = users.filter(u => {
    const matchesSearch = (u.username || u.name || 'Unknown').toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (u.email || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (u.department || 'General').toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = filterStatus === 'all' || 
                         (filterStatus === 'online' && u.isOnline) ||
                         (filterStatus === 'offline' && !u.isOnline) ||
                         (filterStatus === 'staff' && (u.type || 'student') === 'staff');
    
    return matchesSearch && matchesStatus;
  });

  const getLastSeenText = (lastSeen, isOnline) => {
    if (isOnline) return 'Online now';
    
    const now = new Date();
    const diff = now - lastSeen;
    const minutes = Math.floor(diff / (1000 * 60));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  };

  const getUserTypeColor = (type) => {
    return (type || 'student') === 'staff' ? 'from-purple-500 to-indigo-600' : 'from-blue-500 to-cyan-600';
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: {
        type: 'spring',
        stiffness: 300,
        damping: 20
      }
    },
    hover: {
      y: -5,
      scale: 1.02,
      transition: {
        type: 'spring',
        stiffness: 400,
        damping: 17
      }
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen p-6 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading users...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 text-center"
        >
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-4">
            👥 Users Directory
          </h1>
          <p className="text-gray-600 text-lg">
            Connect with members of the community
          </p>
        </motion.div>

        {/* Search and Filter Controls */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 bg-white/80 backdrop-blur-md rounded-2xl shadow-lg p-6"
        >
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search Input */}
            <div className="flex-1">
              <input
                type="text"
                placeholder="Search users by name, email, or department..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-field"
              />
            </div>
            
            {/* Status Filter */}
            <div className="flex gap-2">
              {['all', 'online', 'offline', 'staff'].map((status) => (
                <motion.button
                  key={status}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setFilterStatus(status)}
                  className={`px-4 py-3 rounded-xl font-medium transition-all duration-300 ${
                    filterStatus === status
                      ? 'btn-primary'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                  {status === 'online' && (
                    <span className="ml-2 inline-block w-2 h-2 bg-green-400 rounded-full"></span>
                  )}
                  {status === 'staff' && (
                    <span className="ml-2 inline-block w-2 h-2 bg-purple-400 rounded-full"></span>
                  )}
                </motion.button>
              ))}
            </div>
          </div>
          
          {/* Stats */}
          <div className="mt-4 flex gap-6 text-sm text-gray-600">
            <span>Total: {users.length}</span>
            <span className="flex items-center gap-1">
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              Online: {users.filter(u => u.isOnline).length}
            </span>
            <span className="flex items-center gap-1">
              <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
              Offline: {users.filter(u => !u.isOnline).length}
            </span>
          </div>
        </motion.div>

        {/* Users Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence>
            {filteredUsers.map((userItem, index) => (
              <motion.div
                key={userItem.id}
                variants={cardVariants}
                initial="hidden"
                animate="visible"
                exit="hidden"
                whileHover="hover"
                layout
                style={{ animationDelay: `${index * 0.1}s` }}
                className="bg-white/80 backdrop-blur-md rounded-2xl shadow-lg overflow-hidden cursor-pointer"
                onClick={() => onSelectUser && onSelectUser(userItem)}
              >
                <div className={`h-2 bg-gradient-to-r ${getUserTypeColor(userItem.type)}`}></div>
                
                <div className="p-6">
                  {/* Profile Section */}
                  <div className="flex items-center mb-4">
                    <div className="relative">
                      <div className="w-16 h-16 rounded-full bg-gradient-to-r from-gray-300 to-gray-400 flex items-center justify-center text-white font-bold text-xl">
                        {userItem.profilePicture ? (
                          <img 
                            src={userItem.profilePicture} 
                            alt={userItem.username || userItem.name || 'User'}
                            className="w-full h-full rounded-full object-cover"
                          />
                        ) : (
                          (userItem.username || userItem.name || 'U').charAt(0).toUpperCase()
                        )}
                      </div>
                      
                      {/* Online Status Indicator */}
                      <div className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full border-2 border-white ${
                        userItem.isOnline ? 'bg-green-400' : 'bg-gray-400'
                      }`}></div>
                    </div>
                    
                    <div className="ml-4 flex-1">
                      <h3 className="font-bold text-gray-800 text-lg">{userItem.username || userItem.name || 'Unknown User'}</h3>
                      <p className="text-gray-600 text-sm">{userItem.email || 'No email'}</p>
                    </div>
                  </div>
                  
                  {/* User Info */}
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Department:</span>
                      <span className="text-sm font-medium text-gray-800">{userItem.department || 'General'}</span>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Role:</span>
                      <span className={`badge ${
                        (userItem.type || 'student') === 'staff' 
                          ? 'badge-staff' 
                          : 'badge-student'
                      }`}>
                        {(userItem.type || 'student').charAt(0).toUpperCase() + (userItem.type || 'student').slice(1)}
                      </span>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Status:</span>
                      <span className={`text-sm font-medium ${
                        userItem.isOnline ? 'text-green-600' : 'text-gray-500'
                      }`}>
                        {getLastSeenText(userItem.lastSeen, userItem.isOnline)}
                      </span>
                    </div>
                  </div>
                  
                  {/* Action Button */}
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="btn-primary w-full py-2 rounded-lg font-medium text-sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectUser && onSelectUser(userItem);
                    }}
                  >
                    💬 Send Message
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        
        {/* No Results */}
        {filteredUsers.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">No users found</h3>
            <p className="text-gray-600">Try adjusting your search or filter criteria</p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Users;