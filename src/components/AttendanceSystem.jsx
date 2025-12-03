import React, { useState, useEffect, useRef } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../firebase';
import QRScanner from './QRScanner';
import Dashboard from './Dashboard';
import { PanelProvider } from './ui/PanelManager';

const AttendanceSystem = () => {
  const [user, setUser] = useState(null);
  const [showQRScanner, setShowQRScanner] = useState(false);
  const [attendanceSuccess, setAttendanceSuccess] = useState(null);
  const [parallaxOffset, setParallaxOffset] = useState({ x: 0, y: 0 });
  const successTimeoutRef = useRef(null);
  
  // Handle parallax effect on mouse move
  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = (window.innerWidth / 2 - e.clientX) / 30;
      const y = (window.innerHeight / 2 - e.clientY) / 30;
      setParallaxOffset({ x, y });
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const handleLogin = (userData) => {
    // Firebase authentication will handle setting the user state via onAuthStateChanged
    // This function is now primarily for handling the login process completion
    console.log('Login successful:', userData);
    setUser(userData);
  };
  
  // Set up Firebase auth state listener on component mount
  useEffect(() => {
    let unsubscribe = null;
    
    // Set up Firebase auth state listener with error handling
    try {
      // Check if auth is initialized before setting up listener
      if (auth) {
        unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
          if (firebaseUser) {
            // User is signed in via Firebase
            const userData = { 
              email: firebaseUser.email, 
              uid: firebaseUser.uid,
              username: firebaseUser.displayName || firebaseUser.email.split('@')[0],
              type: 'student' // Default type, can be updated based on your user data structure
            };
            setUser(userData);
            // Sync with localStorage for persistence
            localStorage.setItem('attendanceUser', JSON.stringify(userData));
          } else {
            // User is signed out
            setUser(null);
            localStorage.removeItem('attendanceUser');
          }
        }, (error) => {
          console.error('Auth state error:', error);
        });
      } else {
        console.error('Firebase auth is not initialized');
        // Fallback to localStorage if Firebase is not available
        const savedUser = localStorage.getItem('attendanceUser');
        if (savedUser) {
          try {
            setUser(JSON.parse(savedUser));
          } catch (err) {
            console.error('Error parsing saved user:', err);
            localStorage.removeItem('attendanceUser');
          }
        }
      }
    } catch (error) {
      console.error('Error setting up auth listener:', error);
    }
    
    // Cleanup function
    return () => {
      if (unsubscribe) {
        unsubscribe();
      }
    };
  }, []);

  const handleLogout = () => {
    setShowQRScanner(false);
    setAttendanceSuccess(null);
    
    // Sign out from Firebase - this will trigger onAuthStateChanged and set user to null
    if (auth) {
      auth.signOut().then(() => {
        console.log('User signed out successfully');
        setUser(null);
        localStorage.removeItem('attendanceUser');
      }).catch(error => {
        console.error('Error signing out:', error);
        // Force logout even if Firebase signOut fails
        setUser(null);
        localStorage.removeItem('attendanceUser');
      });
    } else {
      // Fallback logout if Firebase is not available
      setUser(null);
      localStorage.removeItem('attendanceUser');
    }
  };

  const handleScanComplete = (scanData) => {
    // In a real app, this would send the scan data to a backend
    console.log('QR Scan completed:', scanData);
    setShowQRScanner(false);
    setAttendanceSuccess({
      course: scanData.courseId,
      timestamp: new Date().toLocaleTimeString(),
    });

    // Clear any existing timeout
    if (successTimeoutRef.current) {
      clearTimeout(successTimeoutRef.current);
    }

    // Reset success message after 5 seconds
    successTimeoutRef.current = setTimeout(() => {
      setAttendanceSuccess(null);
      successTimeoutRef.current = null;
    }, 5000);
  };

  // Cleanup timeout on component unmount
  useEffect(() => {
    return () => {
      if (successTimeoutRef.current) {
        clearTimeout(successTimeoutRef.current);
      }
    };
  }, []);

  // Apply parallax style to background
  const parallaxStyle = {
    backgroundImage: 'url("/images/attendance-bg.svg")',
    backgroundSize: 'cover',
    backgroundPosition: `calc(50% + ${parallaxOffset.x}px) calc(50% + ${parallaxOffset.y}px)`,
    transition: 'background-position 0.1s ease-out',
  };
  
  // Let's revert to using BrowserRouter for simplicity since we're having issues with React Router v7
  // We'll use the older pattern which is more compatible

  // Render the attendance system component
  return (
    <PanelProvider>
      <div className="min-h-screen w-full" style={parallaxStyle}>
        <div className="min-h-screen w-full bg-white/10 backdrop-blur-sm">
          {renderDashboard()}
        </div>
      </div>
    </PanelProvider>
  );
  
  // Helper function to render the dashboard with QR scanner
  function renderDashboard() {
    // If QR scanner is active, show scanner
    if (showQRScanner) {
      return (
        <div className="min-h-screen p-4">
          <div className="max-w-md mx-auto bg-white/80 backdrop-blur-md rounded-lg shadow-lg p-6">
            <div className="flex justify-between items-center mb-6">
              <h1 className="text-xl font-bold text-gray-800">Scan Attendance QR</h1>
              <button 
                className="btn-3d px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                onClick={() => setShowQRScanner(false)}
              >
                Back to Dashboard
              </button>
            </div>
            <QRScanner onScanComplete={handleScanComplete} />
          </div>
        </div>
      );
    }

    // Otherwise show dashboard
    return (
      <>
        {attendanceSuccess && (
          <div className="fixed top-4 right-4 bg-green-100 border-l-4 border-green-500 text-green-700 p-4 rounded shadow-md z-50">
            <div className="flex">
              <div className="py-1">
                <svg
                  className="h-6 w-6 text-green-500 mr-4"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <div>
                <p className="font-bold">Attendance Marked!</p>
                <p className="text-sm">
                  Course: {attendanceSuccess.course} at {attendanceSuccess.timestamp}
                </p>
              </div>
            </div>
          </div>
        )}
        <Dashboard 
          user={user} 
          onLogout={handleLogout} 
          onScanQR={() => setShowQRScanner(true)} 
        />
      </>
    );
  }
};

export default AttendanceSystem;