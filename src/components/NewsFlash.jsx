import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { collection, getDocs, updateDoc, doc, deleteDoc, query, orderBy, where } from 'firebase/firestore';
import { db } from '../firebase';
import PanelManager, { usePanelContext, usePanelConfig } from './ui/PanelManager';
import { StatsPanel, ActionPanel, ListPanel } from './ui/ModularPanel';
import NewsForm from './NewsForm';

const NewsFlash = ({ user, initialTab = 'published', openSubmit = false }) => {
  const [news, setNews] = useState([]);
  const [pendingNews, setPendingNews] = useState([]);
  const [showSubmitForm, setShowSubmitForm] = useState(false);
  const [selectedNews, setSelectedNews] = useState(null);
  const [showNewsModal, setShowNewsModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('published');
  
  useEffect(() => {
    setActiveTab(initialTab || 'published');
    if (openSubmit) {
      setShowSubmitForm(true);
    }
  }, [initialTab, openSubmit]);
  
  // Check if user is developer (you can modify this condition)
  const isDeveloper = user?.email === 'developer@example.com' || user?.username === 'developer';

  const categories = [
    { id: 'general', label: 'General', icon: '📢', color: 'from-blue-500 to-indigo-600' },
    { id: 'academic', label: 'Academic', icon: '🎓', color: 'from-green-500 to-emerald-600' },
    { id: 'events', label: 'Events', icon: '🎉', color: 'from-purple-500 to-pink-600' },
    { id: 'urgent', label: 'Urgent', icon: '🚨', color: 'from-red-500 to-orange-600' }
  ];

  useEffect(() => {
    fetchNews();
    if (user?.type === 'staff') {
      fetchPendingNews();
    }
  }, [user]);

  const fetchNews = async () => {
    try {
      // Check if user is authenticated and database is available
      if (!db || !user) {
        console.log('Database not available or user not authenticated');
        setNews([]);
        return;
      }

      const newsQuery = query(
        collection(db, 'news'),
        where('status', '==', 'approved'),
        orderBy('createdAt', 'desc')
      );
      const querySnapshot = await getDocs(newsQuery);
      const newsData = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        createdAt: doc.data().createdAt?.toDate()
      }));
      
      // Set database news data only; if none, show empty state
      setNews(newsData);

    } catch (error) {
      console.log('Firebase permissions not configured yet:', error.message);
      setNews([]);
    }
  };

  const fetchPendingNews = async () => {
    try {
      // Check if user is authenticated and database is available
      if (!db || !user || user.type !== 'admin') {
        console.log('Database not available, user not authenticated, or not admin - no pending news to fetch');
        setPendingNews([]);
        return;
      }

      const pendingQuery = query(
        collection(db, 'news'),
        where('status', '==', 'pending'),
        orderBy('createdAt', 'desc')
      );
      const querySnapshot = await getDocs(pendingQuery);
      const pendingData = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        createdAt: doc.data().createdAt?.toDate()
      }));
      setPendingNews(pendingData);
    } catch (error) {
      console.log('Firebase permissions not configured yet for pending news:', error.message);
      setPendingNews([]);
    }
  };

  const handleOpenNewsModal = (newsItem) => {
    setSelectedNews(newsItem);
    setShowNewsModal(true);
  };

  const handleCloseNewsModal = () => {
    setSelectedNews(null);
    setShowNewsModal(false);
  };

  const extractDominantColor = (imageUrl) => {
    // Simple color extraction based on category for now
    // In a real app, you'd use a library like color-thief
    const colorMap = {
      general: '#3B82F6',
      academic: '#10B981',
      events: '#8B5CF6',
      urgent: '#EF4444'
    };
    return colorMap[selectedNews?.category] || '#6B7280';
  };

  const handleNewsSubmitSuccess = () => {
    setShowSubmitForm(false);
    
    // Show success message
    alert('News submitted successfully! ' + (user?.type === 'admin' ? 'It has been published.' : 'It will be reviewed by staff.'));
    
    // Refresh news lists
    fetchNews();
    if (user?.type === 'admin') {
      fetchPendingNews();
    }
  };

  const handleApproveNews = async (newsId) => {
    try {
      // Check if database is available
      if (!db) {
        alert('Database not available. News approval is currently disabled.');
        return;
      }

      await updateDoc(doc(db, 'news', newsId), {
        status: 'approved',
        approvedBy: user?.username,
        approvedAt: new Date()
      });
      
      fetchNews();
      fetchPendingNews();
      alert('News approved successfully!');
    } catch (error) {
      console.log('Firebase permissions not configured for news approval:', error.message);
      alert('News approval is currently unavailable. Firebase permissions need to be configured.');
    }
  };

  const handleRejectNews = async (newsId) => {
    try {
      // Check if database is available
      if (!db) {
        alert('Database not available. News rejection is currently disabled.');
        return;
      }

      await deleteDoc(doc(db, 'news', newsId));
      fetchPendingNews();
      alert('News rejected and deleted.');
    } catch (error) {
      console.log('Firebase permissions not configured for news rejection:', error.message);
      alert('News rejection is currently unavailable. Firebase permissions need to be configured.');
    }
  };

  const getCategoryStyle = (category) => {
    const cat = categories.find(c => c.id === category) || categories[0];
    return cat;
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
      y: -8,
      scale: 1.03,
      rotateY: 2,
      transition: {
        type: 'spring',
        stiffness: 300,
        damping: 20,
        duration: 0.3
      }
    }
  };

  const formVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 20 },
    visible: { 
      opacity: 1, 
      scale: 1, 
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 300,
        damping: 25
      }
    }
  };

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header - Hidden for developers */}
        {!isDeveloper && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 text-center"
          >
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-4">
              📰 News Flash System
            </h1>
            <p className="text-gray-600 text-lg">
              Stay updated with the latest news and announcements
            </p>
          </motion.div>
        )}

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8 flex flex-wrap gap-4 justify-center"
        >
          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowSubmitForm(true)}
            className="px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-full font-medium shadow-lg hover:shadow-xl transition-all duration-300"
          >
            ✍️ Submit News
          </motion.button>
          
          {user?.type === 'staff' && (
            <>
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveTab('published')}
                className={`px-6 py-3 rounded-full font-medium shadow-lg transition-all duration-300 ${
                  activeTab === 'published'
                    ? 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white'
                    : 'bg-white/30 text-gray-700 hover:bg-white/40 border border-white/50'
                }`}
              >
                📰 Published ({news.length})
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveTab('pending')}
                className={`px-6 py-3 rounded-full font-medium shadow-lg transition-all duration-300 ${
                  activeTab === 'pending'
                    ? 'bg-gradient-to-r from-orange-500 to-red-600 text-white'
                    : 'bg-white/30 text-gray-700 hover:bg-white/40 border border-white/50'
                }`}
              >
                ⏳ Pending Approval ({pendingNews.length})
              </motion.button>
            </>
          )}
        </motion.div>

        {/* Submit Form Modal */}
        <AnimatePresence>
          {showSubmitForm && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
              onClick={() => setShowSubmitForm(false)}
            >
              <motion.div
                variants={formVariants}
                initial="hidden"
                animate="visible"
                exit="hidden"
                className="bg-white/30 backdrop-blur-xl border border-white/50 rounded-2xl shadow-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-gray-800">Submit News</h2>
                  <motion.button
                    whileHover={{ scale: 1.1, rotate: 90 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setShowSubmitForm(false)}
                    className="text-gray-500 hover:text-gray-700 text-2xl"
                  >
                    ✕
                  </motion.button>
                </div>

                <NewsForm 
                  user={user} 
                  onSuccess={handleNewsSubmitSuccess} 
                  onCancel={() => setShowSubmitForm(false)} 
                />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* News Content */}
        <div className="space-y-6">
          {/* Published News */}
          {(activeTab === 'published' || user?.type !== 'staff') && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="max-h-[70vh] overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent pr-2"
            >
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                <AnimatePresence>
                  {news.map((item, index) => {
                    const categoryStyle = getCategoryStyle(item.category);
                    return (
                      <motion.div
                        key={item.id}
                        variants={cardVariants}
                        initial="hidden"
                        animate="visible"
                        whileHover="hover"
                        transition={{ delay: index * 0.1 }}
                        className="bg-white/30 backdrop-blur-xl rounded-2xl shadow-lg overflow-hidden border border-white/50 cursor-pointer transform-gpu"
                        style={{
                          transformStyle: 'preserve-3d',
                          backfaceVisibility: 'hidden'
                        }}
                        onClick={() => handleOpenNewsModal(item)}
                      >
                        {/* Thumbnail with Color Fade */}
                        <div className="relative h-48 overflow-hidden">
                          {item.imageUrl ? (
                            <>
                              <img 
                                src={item.imageUrl} 
                                alt={item.title}
                                className="w-full h-full object-cover"
                                onError={(e) => {
                                  e.target.style.display = 'none';
                                  e.target.nextSibling.style.display = 'flex';
                                }}
                              />
                              <div className={`absolute inset-0 bg-gradient-to-t ${categoryStyle.color} opacity-60`} />
                            </>
                          ) : (
                            <div className={`w-full h-full bg-gradient-to-br ${categoryStyle.color} flex items-center justify-center`}>
                              <span className="text-6xl text-white/80">{categoryStyle.icon}</span>
                            </div>
                          )}
                          
                          {/* Overlay Content */}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                          <div className="absolute bottom-4 left-4 right-4">
                            <div className={`px-3 py-1 rounded-full bg-gradient-to-r ${categoryStyle.color} text-white text-sm font-medium flex items-center space-x-1 w-fit mb-2`}>
                              <span>{categoryStyle.icon}</span>
                              <span>{categoryStyle.label}</span>
                            </div>
                            <h3 className="text-lg font-bold text-white mb-1 line-clamp-2">
                              {item.title}
                            </h3>
                            <p className="text-white/90 text-sm line-clamp-2">
                              {item.content.substring(0, 100)}...
                            </p>
                          </div>
                        </div>
                        
                        <div className="p-4">
                          <div className="flex items-center justify-between text-sm text-gray-500">
                            <span>By {item.author}</span>
                            <span>{item.createdAt?.toLocaleDateString()}</span>
                          </div>
                          <motion.div
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="mt-3 text-center py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg font-medium text-sm"
                          >
                            Read More →
                          </motion.div>
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>
            </motion.div>
          )}

          {/* Pending News (Staff Only) */}
          {activeTab === 'pending' && user?.type === 'staff' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-6"
            >
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Pending Approval</h2>
              
              {pendingNews.length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                  <div className="text-6xl mb-4">📭</div>
                  <p className="text-xl">No pending news to review</p>
                </div>
              ) : (
                <div className="max-h-[70vh] overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent pr-2">
                  <div className="space-y-4">
                    {pendingNews.map((item, index) => {
                      const categoryStyle = getCategoryStyle(item.category);
                      return (
                        <motion.div
                          key={item.id}
                          variants={cardVariants}
                          initial="hidden"
                          animate="visible"
                          transition={{ delay: index * 0.1 }}
                          className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-lg p-6 border border-orange-200"
                        >
                          <div className="flex items-start justify-between mb-4">
                            <div className="flex-1">
                              <div className="flex items-center space-x-3 mb-2">
                                <div className={`px-3 py-1 rounded-full bg-gradient-to-r ${categoryStyle.color} text-white text-sm font-medium flex items-center space-x-1`}>
                                  <span>{categoryStyle.icon}</span>
                                  <span>{categoryStyle.label}</span>
                                </div>
                                <span className="text-sm text-gray-500">
                                  {item.createdAt?.toLocaleDateString()}
                                </span>
                              </div>
                              
                              <h3 className="text-xl font-bold text-gray-800 mb-2">
                                {item.title}
                              </h3>
                              
                              <p className="text-gray-600 mb-3">
                                {item.content}
                              </p>
                              
                              {item.imageUrl && (
                                <div className="mb-3">
                                  <img 
                                    src={item.imageUrl} 
                                    alt={item.title}
                                    className="w-full max-w-md h-32 object-cover rounded-lg"
                                  />
                                </div>
                              )}
                              
                              {item.links && item.links.length > 0 && (
                                <div className="mb-3">
                                  <p className="text-sm font-medium text-gray-700 mb-1">Related Links:</p>
                                  <ul className="space-y-1">
                                    {item.links.map((link, linkIndex) => (
                                      <li key={linkIndex}>
                                        <a 
                                          href={link} 
                                          target="_blank" 
                                          rel="noopener noreferrer"
                                          className="text-blue-600 hover:text-blue-800 text-sm underline"
                                        >
                                          {link}
                                        </a>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              )}
                              
                              <p className="text-sm text-gray-500">
                                Submitted by: {item.author} ({item.authorEmail})
                              </p>
                            </div>
                          </div>
                          
                          <div className="flex gap-3">
                            <motion.button
                              whileHover={{ scale: 1.02 }}
                              whileTap={{ scale: 0.98 }}
                              onClick={() => handleApproveNews(item.id)}
                              className="flex-1 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl font-medium shadow-lg hover:shadow-xl transition-all duration-300"
                            >
                              ✅ Approve
                            </motion.button>
                            
                            <motion.button
                              whileHover={{ scale: 1.02 }}
                              whileTap={{ scale: 0.98 }}
                              onClick={() => handleRejectNews(item.id)}
                              className="flex-1 py-3 bg-gradient-to-r from-red-500 to-pink-600 text-white rounded-xl font-medium shadow-lg hover:shadow-xl transition-all duration-300"
                            >
                              ❌ Reject
                            </motion.button>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </div>
      </div>

      {/* News Detail Modal */}
      <AnimatePresence>
        {showNewsModal && selectedNews && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={handleCloseNewsModal}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white/30 backdrop-blur-xl rounded-3xl shadow-2xl max-w-4xl max-h-[90vh] overflow-y-auto border border-white/50"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="sticky top-0 bg-white/30 backdrop-blur-xl border-b border-white/50 p-6 rounded-t-3xl">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`px-4 py-2 rounded-full bg-gradient-to-r ${getCategoryStyle(selectedNews.category).color} text-white text-sm font-medium flex items-center space-x-2`}>
                      <span>{getCategoryStyle(selectedNews.category).icon}</span>
                      <span>{getCategoryStyle(selectedNews.category).label}</span>
                    </div>
                    <span className="text-sm text-gray-500">
                      {selectedNews.createdAt?.toLocaleDateString()}
                    </span>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={handleCloseNewsModal}
                    className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </motion.button>
                </div>
              </div>

              {/* Modal Content */}
              <div className="p-6">
                {/* Featured Image */}
                {selectedNews.imageUrl && (
                  <div className="mb-6">
                    <img 
                      src={selectedNews.imageUrl} 
                      alt={selectedNews.title}
                      className="w-full h-64 object-cover rounded-2xl shadow-lg"
                    />
                  </div>
                )}

                {/* Title */}
                <h1 className="text-3xl font-bold text-gray-800 mb-4">
                  {selectedNews.title}
                </h1>

                {/* Author and Date */}
                <div className="flex items-center space-x-4 mb-6 text-gray-600">
                  <span className="flex items-center space-x-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                    <span>By {selectedNews.author}</span>
                  </span>
                  <span className="flex items-center space-x-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <span>{selectedNews.createdAt?.toLocaleDateString()}</span>
                  </span>
                </div>

                {/* Content */}
                <div className="prose prose-lg max-w-none mb-6">
                  <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                    {selectedNews.content}
                  </p>
                </div>

                {/* Related Links */}
                {selectedNews.links && selectedNews.links.length > 0 && (
                  <div className="mb-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-3 flex items-center space-x-2">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                      </svg>
                      <span>Related Links</span>
                    </h3>
                    <div className="grid gap-3">
                      {selectedNews.links.map((link, index) => (
                        <motion.a
                          key={index}
                          href={link}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ scale: 1.02 }}
                          className="flex items-center space-x-3 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-blue-200 hover:border-blue-300 transition-all duration-300"
                        >
                          <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                          </svg>
                          <span className="text-blue-700 hover:text-blue-900 font-medium truncate">
                            {link}
                          </span>
                        </motion.a>
                      ))}
                    </div>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex justify-end space-x-3 pt-6 border-t border-gray-200">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleCloseNewsModal}
                    className="px-6 py-3 bg-gradient-to-r from-gray-500 to-gray-600 text-white rounded-xl font-medium shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    Close
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default NewsFlash;