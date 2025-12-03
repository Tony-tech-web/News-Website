import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import AnimatedNavPanel from './ui/AnimatedNavPanel';
import NewsFlash from './NewsFlash';
import Users from './Users';
import Messages from './Messages';
import { trackPageView } from '../services/analytics';

const Dashboard = ({ user, onLogout, onScanQR }) => {
  const [activeTab, setActiveTab] = useState('news');
  
  // Track page view when component mounts
  useEffect(() => {
    trackPageView('/dashboard', 'Dashboard');
  }, []);
  
  // Track tab changes as page views
  useEffect(() => {
    trackPageView(`/dashboard/${activeTab}`, `Dashboard - ${activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}`);
  }, [activeTab]);
  const [profileData, setProfileData] = useState({
    name: user?.name || 'Loading...',
    role: user?.role || 'Student',
    avatar: user?.avatar || 'https://via.placeholder.com/150',
    bio: user?.bio || '',
    joinDate: user?.joinDate || '',
    totalHours: user?.totalHours || 0,
    coursesCompleted: user?.coursesCompleted || 0,
    achievements: user?.achievements || 0
  });
  
  const fileInputRef = useRef(null);
  
  const handleProfilePicChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfileData(prev => ({
          ...prev,
          profilePic: reader.result
        }));
      };
      reader.readAsDataURL(file);
    }
  };
  
  const handleStaffProfilePicChange = (staffId, e) => {
    // This function will be implemented when staff management is properly set up
    console.log('Staff profile pic change for staff ID:', staffId);
  };

  const renderAttendanceTab = () => (
    <div className="bg-white/80 backdrop-blur-md rounded-lg shadow-lg p-6 card-3d">
      <div className="flex justify-between mb-6">
        <h3 className="text-xl font-bold text-gray-800">Recent Attendance</h3>
        <motion.button 
          className="btn-3d btn-student"
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
        >
          Mark Attendance
        </motion.button>
      </div>
      <div className="text-center py-8">
        <p className="text-gray-600">No attendance records available yet.</p>
        <p className="text-sm text-gray-500 mt-2">Start marking your attendance to see your records here.</p>
      </div>
    </div>
  );

  const renderQRTab = () => {
    // Generate a unique code for this session
    const sessionCode = `${user.type === 'staff' ? 'STAFF' : 'STU'}-${user.username}-${new Date().toISOString().slice(0, 10)}`;
    
    return (
      <div className="bg-white/80 backdrop-blur-md rounded-lg shadow-lg p-8 card-3d text-center">
        <div className="mb-6">
          <h3 className="text-xl font-bold text-gray-800">Scan QR Code for Attendance</h3>
          <p className="text-sm text-gray-600 mt-2">
            {user.type === 'student' 
              ? 'Scan this QR code to mark your attendance for today\'s class' 
              : 'Show this QR code to students to mark their attendance'}
          </p>
        </div>
        
        {/* Import and use the MockQRCode component */}
        <div className="flex justify-center mb-6">
          <div className="p-4 bg-white rounded-lg shadow-lg">
            {React.createElement(require('./MockQRCode').default, {
              value: sessionCode,
              size: 220
            })}
          </div>
        </div>
        
        <motion.button 
          className="btn-3d btn-staff px-6 py-3"
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => {
            if (user.type === 'student') {
              // For students, open the QR scanner
              onScanQR && onScanQR();
            } else {
              // For staff, generate a new QR code
              window.alert('New QR code generated!');
            }
          }}
        >
          <div className="flex items-center space-x-2">
            <motion.span
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ repeat: Infinity, repeatType: 'loop', duration: 2, repeatDelay: 1 }}
            >
              {user.type === 'student' ? '📱' : '🔄'}
            </motion.span>
            <span>{user.type === 'student' ? 'Scan to Mark Attendance' : 'Generate New QR Code'}</span>
          </div>
        </motion.button>
      </div>
    );
  };

  const renderManagementTab = () => {
    if (user.type === 'staff') {
      return (
        <div className="text-center py-8">
          <p className="text-gray-600">Staff management features coming soon.</p>
          <p className="text-sm text-gray-500 mt-2">This section will allow you to manage staff members and their permissions.</p>
        </div>
      );
    }
    // Return null for non-staff users
    return null;
  };

  const renderProfileTab = () => (
    <div className="bg-white/80 backdrop-blur-md rounded-lg shadow-lg p-6 card-3d">
      <h3 className="text-xl font-bold text-gray-800 mb-6">Profile Information</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Name</label>
            <p className="mt-1 text-gray-900">{profileData.name}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Email</label>
            <p className="mt-1 text-gray-900">{profileData.email || 'Not provided'}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Role</label>
            <p className="mt-1 text-gray-900">{profileData.role}</p>
          </div>
        </div>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Bio</label>
            <p className="mt-1 text-gray-900">{profileData.bio || 'No bio provided'}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Join Date</label>
            <p className="mt-1 text-gray-900">{profileData.joinDate || 'Not available'}</p>
          </div>
        </div>
      </div>
      <div className="mt-6">
        <button className="btn-3d btn-student">
          Edit Profile
        </button>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'news':
        return <NewsFlash user={user} />;
      case 'users':
        return <Users user={user} />;
      case 'messages':
        return <Messages user={user} />;
      case 'attendance':
        return renderAttendanceTab();
      case 'profile':
        return renderProfileTab();
      default:
        return <NewsFlash user={user} />;
    }
  };

  return (
    <div className="min-h-screen parallax-bg" style={{ backgroundImage: 'url(/images/attendance-bg.svg)' }}>
      {/* Animated Navigation Panel */}
      <AnimatedNavPanel 
        user={user} 
        onLogout={onLogout} 
        currentPage="dashboard" 
        onNavigate={setActiveTab}
        activeTab={activeTab}
      />
      
      {/* Main Content */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="pt-24"
      >
        {renderContent()}
      </motion.div>
    </div>
  );
};

export default Dashboard;