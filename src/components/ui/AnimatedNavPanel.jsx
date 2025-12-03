import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const AnimatedNavPanel = ({ user, onLogout, currentPage = 'dashboard', onNavigate, activeTab = 'news' }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [activeItem, setActiveItem] = useState(null);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showSubMenu, setShowSubMenu] = useState(null);
  const [keepNavOpen, setKeepNavOpen] = useState(false);
  const [panelHovered, setPanelHovered] = useState(false);
  const [submenuHovered, setSubmenuHovered] = useState(false);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '🏠', color: 'from-blue-500 to-purple-600' },
    {
      id: 'news',
      label: 'News Flash',
      icon: '📰',
      color: 'from-green-500 to-teal-600',
      subItems: [
        { id: 'news-published', label: 'Published News', icon: '📄' },
        { id: 'news-pending', label: 'Pending Approval', icon: '⏳' },
        { id: 'news-submit', label: 'Submit News', icon: '✍️' }
      ]
    },
    {
      id: 'users',
      label: 'Users',
      icon: '👥',
      color: 'from-cyan-500 to-blue-600',
      subItems: [
        { id: 'users-all', label: 'All Users', icon: '👥' },
        { id: 'users-online', label: 'Online Users', icon: '🟢' },
        { id: 'users-staff', label: 'Staff Members', icon: '👔' }
      ]
    },
    { id: 'messages', label: 'Messages', icon: '💬', color: 'from-pink-500 to-rose-600' },
    {
      id: 'profile',
      label: 'Profile',
      icon: '👤',
      color: 'from-orange-500 to-red-600',
      subItems: [
        { id: 'profile-view', label: 'View Profile', icon: '👁️' },
        { id: 'profile-edit', label: 'Edit Profile', icon: '✏️' },
        { id: 'profile-settings', label: 'Account Settings', icon: '⚙️' }
      ]
    },
    {
      id: 'settings',
      label: 'Settings',
      icon: '⚙️',
      color: 'from-gray-500 to-slate-600',
      subItems: [
        { id: 'settings-general', label: 'General', icon: '🔧' },
        { id: 'settings-notifications', label: 'Notifications', icon: '🔔' },
        { id: 'settings-privacy', label: 'Privacy', icon: '🔒' }
      ]
    },
    { id: 'help', label: 'Help', icon: '❓', color: 'from-violet-500 to-purple-600' },
    { id: 'analytics', label: 'Analytics', icon: '📊', color: 'from-emerald-500 to-green-600' },
    { id: 'logout', label: 'Logout', icon: '👤', color: 'from-red-500 to-pink-600' },
  ];

  const panelVariants = {
    collapsed: {
      width: '40px',
      height: '40px',
      borderRadius: '9999px',
      transition: {
        type: 'spring',
        stiffness: 400,
        damping: 30
      }
    },
    expanded: {
      width: '240px',
      height: '100vh',
      borderRadius: '0px',
      transition: {
        type: 'spring',
        stiffness: 300,
        damping: 25
      }
    }
  };

  const contentVariants = {
    hidden: {
      opacity: 0,
      scale: 0.8,
      transition: {
        duration: 0.2
      }
    },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.3,
        delay: 0.1
      }
    }
  };

  const itemVariants = {
    idle: {
      scale: 1,
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 400,
        damping: 17
      }
    },
    hover: {
      scale: 1.1,
      y: -3,
      transition: {
        type: 'spring',
        stiffness: 400,
        damping: 17
      }
    },
    tap: {
      scale: 0.95,
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 400,
        damping: 17
      }
    }
  };

  const userMenuVariants = {
    hidden: {
      opacity: 0,
      scale: 0.8,
      y: -10,
      transition: {
        duration: 0.2
      }
    },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 300,
        damping: 20
      }
    }
  };

  return (
    <div className="fixed left-4 top-4 z-40">
      <motion.div
        className="relative"
        variants={panelVariants}
        animate={isExpanded ? 'expanded' : 'collapsed'}
        onHoverStart={() => { setIsExpanded(true); setPanelHovered(true); }}
        onHoverEnd={() => {
          setPanelHovered(false);
          if (!submenuHovered) {
            setIsExpanded(false);
            setShowUserMenu(false);
            setShowSubMenu(null);
          }
        }}
      >
        {/* Main Panel */}
        <div className={`${isExpanded ? 'absolute inset-0 bg-gradient-to-b from-white/2 via-white/3 to-white/2 backdrop-blur-xl border border-white/10 shadow-2xl overflow-hidden rounded-none' : 'absolute inset-0 rounded-full bg-white/10 border border-white/30 shadow-xl overflow-hidden'}`}>
          {isExpanded && (
            <>
              {/* Animated background gradient */}
              <div className="absolute inset-0 bg-gradient-to-b from-blue-500/2 via-purple-500/2 to-pink-500/2 animate-pulse" />
              {/* Glassmorphism overlay */}
              <div className="absolute inset-0 bg-white/2 backdrop-blur-sm" />
            </>
          )}

          {/* Content */}
          <div className={isExpanded ? "relative h-full flex flex-col items-start justify-start px-3 py-4" : "relative h-full flex items-center justify-center"}>
            <AnimatePresence mode="wait">
              {!isExpanded ? (
                // Collapsed state - show menu icon
                <motion.div
                  key="collapsed"
                  variants={contentVariants}
                  initial="hidden"
                  animate="visible"
                  exit="hidden"
                  className="flex items-center justify-center"
                >
                  <motion.div
                    className="cursor-pointer w-8 h-8 rounded-full bg-white/10 border border-white/30 flex flex-col items-center justify-center space-y-0.5"
                    whileHover={{ scale: 1.1 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                  >
                    <div className="w-4 h-0.5 bg-white rounded-full"></div>
                    <div className="w-4 h-0.5 bg-white rounded-full"></div>
                    <div className="w-4 h-0.5 bg-white rounded-full"></div>
                  </motion.div>
                </motion.div>
              ) : (
                // Expanded state - show navigation items
                <motion.div
                  key="expanded"
                  variants={contentVariants}
                  initial="hidden"
                  animate="visible"
                  exit="hidden"
                  className="flex flex-col w-full h-full"
                >
                  {/* Navigation Items */}
                  <div className="flex flex-col space-y-2 overflow-y-auto h-full px-2" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
                    {navItems.map((item, index) => (
                      <motion.div
                        key={item.id}
                        variants={itemVariants}
                        initial="idle"
                        whileHover="hover"
                        whileTap="tap"
                        className={`relative px-3 py-2 rounded-xl w-full cursor-pointer bg-gradient-to-r ${item.color} text-white font-medium text-sm shadow-lg ${activeTab === item.id ? 'ring-2 ring-white/50 scale-105' : ''
                          }`}
                        onHoverStart={() => {
                          setActiveItem(item.id);
                          if (item.subItems) {
                            setShowSubMenu(item.id);
                            setKeepNavOpen(true);
                          } else {
                            setShowSubMenu(null);
                            setKeepNavOpen(false);
                          }
                        }}
                        onHoverEnd={() => {
                          setActiveItem(null);
                          if (!item.subItems) {
                            setShowSubMenu(null);
                            setKeepNavOpen(false);
                          }
                        }}
                        onClick={async () => {
                          if (item.subItems) {
                            setShowSubMenu(showSubMenu === item.id ? null : item.id);
                            setKeepNavOpen(showSubMenu !== item.id);
                          } else {
                            if (item.id === 'logout') {
                              try {
                                if (typeof onLogout === 'function') {
                                  const maybePromise = onLogout();
                                  if (maybePromise && typeof maybePromise.then === 'function') {
                                    await maybePromise;
                                  }
                                  // rely on parent handler to navigate
                                } else {
                                  localStorage.removeItem('attendanceUser');
                                  // no parent handler; fallback to hard redirect
                                  if (window && window.location) {
                                    window.location.assign('/login');
                                  }
                                }
                              } finally {
                                setShowSubMenu(null);
                                setKeepNavOpen(false);
                                setIsExpanded(false);
                              }
                            } else {
                              // Navigate to the corresponding route
                              const path = `/${item.id}`;
                              if (onNavigate) {
                                onNavigate(path);
                              } else {
                                window.location.href = path;
                              }
                              setShowSubMenu(null);
                              setKeepNavOpen(false);
                              setIsExpanded(false);
                            }
                          }
                        }}
                        style={{
                          animationDelay: `${index * 0.1}s`
                        }}
                      >
                        <div className="flex items-center space-x-2">
                          <motion.span
                            className="text-base"
                            animate={{
                              rotate: activeItem === item.id ? [0, -10, 10, 0] : 0
                            }}
                            transition={{ duration: 0.3 }}
                          >
                            {item.id === 'logout' ? (
                              <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-white/20 border border-white/30 text-xs font-bold">
                                {(user?.username || 'U').charAt(0).toUpperCase()}
                              </span>
                            ) : (
                              item.icon
                            )}
                          </motion.span>
                          <span className="text-sm">{item.label}</span>
                          {item.subItems && (
                            <motion.span
                              className="text-xs ml-1"
                              animate={{ rotate: showSubMenu === item.id ? 180 : 0 }}
                              transition={{ duration: 0.2 }}
                            >
                              ▼
                            </motion.span>
                          )}
                        </div>

                        {/* Hover glow effect */}
                        <motion.div
                          className="absolute inset-0 rounded-full bg-white/20"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: activeItem === item.id ? 1 : 0 }}
                          transition={{ duration: 0.2 }}
                        />
                      </motion.div>
                    ))}

                    {/* Floating Sub-Menu Overlay */}
                    <AnimatePresence>
                      {showSubMenu && navItems.find(item => item.id === showSubMenu)?.subItems && (
                        <motion.div
                          initial={{ opacity: 0, x: -20, scale: 0.95 }}
                          animate={{ opacity: 1, x: 0, scale: 1 }}
                          exit={{ opacity: 0, x: -20, scale: 0.95 }}
                          transition={{ duration: 0.2, ease: "easeOut" }}
                          className="fixed left-64 top-20 bg-white/95 backdrop-blur-md rounded-xl shadow-2xl border border-white/20 p-3 min-w-[220px] z-[60]"
                          onMouseEnter={() => { setKeepNavOpen(true); setSubmenuHovered(true); }}
                          onMouseLeave={() => {
                            setShowSubMenu(null);
                            setKeepNavOpen(false);
                            setSubmenuHovered(false);
                            if (!panelHovered) {
                              setIsExpanded(false);
                            }
                          }}
                        >
                          <div className="space-y-1">
                            {navItems.find(item => item.id === showSubMenu)?.subItems?.map((subItem, subIndex) => (
                              <motion.div
                                key={subItem.id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: subIndex * 0.05 }}
                                className="flex items-center space-x-3 p-2 rounded-lg hover:bg-white/20 cursor-pointer transition-all duration-200 group"
                                onClick={() => {
                                  // Navigate to the corresponding route based on subItem id
                                  const mainItem = navItems.find(item => item.id === showSubMenu);
                                  if (mainItem) {
                                    // Construct the path based on the item structure
                                    let path = '';
                                    if (mainItem.id === 'settings') {
                                      // Special case for settings: /settings/general, etc.
                                      const tabName = subItem.id.replace('settings-', '');
                                      path = `/settings/${tabName}`;
                                    } else if (mainItem.id === 'news') {
                                      // Special case for news: /news/published, etc.
                                      const tabName = subItem.id.replace('news-', '');
                                      path = `/news/${tabName}`;
                                    } else if (mainItem.id === 'users') {
                                      // Special case for users: /users/all, etc.
                                      const tabName = subItem.id.replace('users-', '');
                                      path = `/users/${tabName}`;
                                    } else if (mainItem.id === 'profile') {
                                      // Special case for profile
                                      const tabName = subItem.id.replace('profile-', '');
                                      path = `/profile/${tabName}`;
                                    } else {
                                      // Default fallback
                                      path = `/${mainItem.id}/${subItem.id}`;
                                    }

                                    if (onNavigate) {
                                      onNavigate(path);
                                    } else {
                                      window.location.href = path;
                                    }
                                  }
                                  setShowSubMenu(null);
                                  setKeepNavOpen(false);
                                }}
                              >
                                <span className="text-sm group-hover:scale-110 transition-transform duration-200">
                                  {subItem.icon}
                                </span>
                                <span className="text-sm font-medium text-gray-700 group-hover:text-gray-900">
                                  {subItem.label}
                                </span>
                              </motion.div>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* User Section removed; logout integrated into nav items */}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Floating particles effect */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-white/40 rounded-full"
              animate={{
                x: [0, Math.random() * 100 - 50],
                y: [0, Math.random() * 100 - 50],
                opacity: [0, 1, 0],
              }}
              transition={
                {
                  duration: 3 + Math.random() * 2,
                  repeat: Infinity,
                  delay: Math.random() * 2,
                }
              }
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default AnimatedNavPanel;