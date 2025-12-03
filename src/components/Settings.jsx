import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useParams, useNavigate } from 'react-router-dom';

const Settings = ({ user }) => {
  const { tab } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState(tab || 'general');

  useEffect(() => {
    if (tab) {
      setActiveTab(tab);
    }
  }, [tab]);

  const handleTabChange = (newTab) => {
    setActiveTab(newTab);
    navigate(`/settings/${newTab}`);
  };
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    sms: false,
  });
  const [theme, setTheme] = useState('system');
  const [language, setLanguage] = useState('english');
  const [privacy, setPrivacy] = useState({
    profileVisibility: 'all',
    activityStatus: true,
    dataSharing: false,
  });

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 300,
        damping: 24
      }
    }
  };

  const tabVariants = {
    inactive: {
      backgroundColor: 'rgba(255, 255, 255, 0.3)',
      color: '#4B5563',
      boxShadow: '0 1px 2px rgba(0, 0, 0, 0.05)'
    },
    active: {
      backgroundColor: 'rgba(255, 255, 255, 0.7)',
      color: '#1F2937',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)'
    }
  };

  const handleNotificationChange = (type) => {
    setNotifications(prev => ({
      ...prev,
      [type]: !prev[type]
    }));
  };

  const handlePrivacyChange = (setting, value) => {
    setPrivacy(prev => ({
      ...prev,
      [setting]: value
    }));
  };

  const renderGeneralSettings = () => (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      <motion.div variants={itemVariants} className="card-3d bg-white/30 backdrop-blur-xl p-6 rounded-xl border border-white/50 shadow-lg">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Theme Preferences</h3>
        <div className="space-y-4">
          <div className="flex items-center space-x-4">
            {['light', 'dark', 'system'].map((themeOption) => (
              <motion.button
                key={themeOption}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setTheme(themeOption)}
                className={`px-4 py-2 rounded-lg ${theme === themeOption ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-700'} transition-all duration-200`}
              >
                {themeOption.charAt(0).toUpperCase() + themeOption.slice(1)}
              </motion.button>
            ))}
          </div>
        </div>
      </motion.div>

      <motion.div variants={itemVariants} className="card-3d bg-white/30 backdrop-blur-xl p-6 rounded-xl border border-white/50 shadow-lg">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Language</h3>
        <div className="space-y-4">
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
          >
            <option value="english">English</option>
            <option value="spanish">Spanish</option>
            <option value="french">French</option>
            <option value="german">German</option>
            <option value="chinese">Chinese</option>
          </select>
        </div>
      </motion.div>

      <motion.div variants={itemVariants} className="card-3d bg-white/30 backdrop-blur-xl p-6 rounded-xl border border-white/50 shadow-lg">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Account Information</h3>
        <div className="space-y-4">
          <div className="flex flex-col space-y-2">
            <label className="text-sm text-gray-600">Email</label>
            <input
              type="email"
              value={user?.email || 'user@example.com'}
              disabled
              className="px-4 py-2 rounded-lg border border-gray-200 bg-gray-50 text-gray-500"
            />
          </div>
          <div className="flex flex-col space-y-2">
            <label className="text-sm text-gray-600">Username</label>
            <input
              type="text"
              value={user?.username || 'username'}
              className="px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
            />
          </div>
          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg shadow-md hover:bg-blue-600 transition-all duration-300"
          >
            Update Profile
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );

  const renderNotificationSettings = () => (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      <motion.div variants={itemVariants} className="card-3d bg-white/30 backdrop-blur-xl p-6 rounded-xl border border-white/50 shadow-lg">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Notification Preferences</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-gray-700">Email Notifications</span>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={notifications.email}
                onChange={() => handleNotificationChange('email')}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-700">Push Notifications</span>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={notifications.push}
                onChange={() => handleNotificationChange('push')}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-700">SMS Notifications</span>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={notifications.sms}
                onChange={() => handleNotificationChange('sms')}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>
        </div>
      </motion.div>

      <motion.div variants={itemVariants} className="card-3d bg-white/30 backdrop-blur-xl p-6 rounded-xl border border-white/50 shadow-lg">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Notification Schedule</h3>
        <div className="space-y-4">
          <div className="flex flex-col space-y-2">
            <label className="text-sm text-gray-600">Quiet Hours Start</label>
            <input
              type="time"
              defaultValue="22:00"
              className="px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
            />
          </div>
          <div className="flex flex-col space-y-2">
            <label className="text-sm text-gray-600">Quiet Hours End</label>
            <input
              type="time"
              defaultValue="08:00"
              className="px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
            />
          </div>
          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg shadow-md hover:bg-blue-600 transition-all duration-300"
          >
            Save Schedule
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );

  const renderPrivacySettings = () => (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      <motion.div variants={itemVariants} className="card-3d bg-white/30 backdrop-blur-xl p-6 rounded-xl border border-white/50 shadow-lg">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Privacy Settings</h3>
        <div className="space-y-4">
          <div className="flex flex-col space-y-2">
            <label className="text-sm text-gray-600">Profile Visibility</label>
            <select
              value={privacy.profileVisibility}
              onChange={(e) => handlePrivacyChange('profileVisibility', e.target.value)}
              className="px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
            >
              <option value="all">Everyone</option>
              <option value="connections">Connections Only</option>
              <option value="none">Private</option>
            </select>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-gray-700">Show Activity Status</span>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={privacy.activityStatus}
                onChange={() => handlePrivacyChange('activityStatus', !privacy.activityStatus)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-gray-700">Data Sharing for Improvements</span>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={privacy.dataSharing}
                onChange={() => handlePrivacyChange('dataSharing', !privacy.dataSharing)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>
        </div>
      </motion.div>

      <motion.div variants={itemVariants} className="card-3d bg-white/30 backdrop-blur-xl p-6 rounded-xl border border-white/50 shadow-lg">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Data Management</h3>
        <div className="space-y-4">
          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg shadow-md hover:bg-blue-200 transition-all duration-300 w-full"
          >
            Download My Data
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="px-4 py-2 bg-red-100 text-red-700 rounded-lg shadow-md hover:bg-red-200 transition-all duration-300 w-full"
          >
            Delete Account
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h1 className="text-4xl font-bold gradient-primary bg-clip-text text-transparent mb-2">
          ⚙️ Settings
        </h1>
        <p className="text-gray-600">Customize your experience</p>
      </motion.div>

      {/* Settings Tabs */}
      <div className="mb-8 flex space-x-4">
        {['general', 'notifications', 'privacy'].map((tab) => (
          <motion.button
            key={tab}
            variants={tabVariants}
            animate={activeTab === tab ? 'active' : 'inactive'}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleTabChange(tab)}
            className={`px-6 py-3 rounded-xl font-medium backdrop-blur-xl border border-white/50 transition-all duration-300 ${activeTab === tab ? 'shadow-lg' : 'shadow'}`}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </motion.button>
        ))}
      </div>

      {/* Settings Content */}
      <div className="bg-white/30 backdrop-blur-xl rounded-xl border border-white/50 p-6 shadow-lg">
        {activeTab === 'general' && renderGeneralSettings()}
        {activeTab === 'notifications' && renderNotificationSettings()}
        {activeTab === 'privacy' && renderPrivacySettings()}
      </div>
    </div>
  );
};

export default Settings;