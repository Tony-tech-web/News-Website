// Firebase configuration
import { initializeApp } from 'firebase/app';
// import { getAnalytics } from "firebase/analytics"; // Disabled to prevent client-side GA tracking
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, sendPasswordResetEmail } from 'firebase/auth';
import { getFirestore, collection, addDoc, query, where, getDocs } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAdAXTtXWN9wTs5vuwYlOCPnKwhl6_XBhk",
  authDomain: "attendance-website-d13b7.firebaseapp.com",
  projectId: "attendance-website-d13b7",
  storageBucket: "attendance-website-d13b7.appspot.com",
  messagingSenderId: "163375684280",
  appId: "1:163375684280:web:7b381d0a8321053455324d",
  measurementId: "G-XEPRS0FWYZ"
};

// Alternative configuration in case the above doesn't work
// This is a fallback configuration that uses a different project
const fallbackConfig = {
  apiKey: "AIzaSyAdAXTtXWN9wTs5vuwYlOCPnKwhl6_XBhk",
  authDomain: "attendance-website-d13b7.firebaseapp.com",
  projectId: "attendance-website-d13b7",
  storageBucket: "attendance-website-d13b7.firebasestorage.app",
  messagingSenderId: "163375684280",
  appId: "1:163375684280:web:7b381d0a8321053455324d",
  measurementId: "G-XEPRS0FWYZ"
};

// Verify Firebase configuration
const verifyConfig = () => {
  const requiredFields = ['apiKey', 'authDomain', 'projectId', 'storageBucket', 'messagingSenderId', 'appId'];
  const missingFields = requiredFields.filter(field => !firebaseConfig[field]);
  
  if (missingFields.length > 0) {
    console.error(`Firebase configuration missing required fields: ${missingFields.join(', ')}`);
    return false;
  }
  return true;
};

// Check if configuration is valid
const isConfigValid = verifyConfig();

// NOTE: To use this authentication system:
// 1. Create a Firebase project at https://console.firebase.google.com/
// 2. Enable Email/Password authentication in the Firebase console
// 3. Copy your project configuration from Project Settings and replace the values above
// 4. Install Firebase: npm install firebase

// IMPORTANT: Make sure you have enabled Email/Password authentication in the Firebase console
// Go to: https://console.firebase.google.com/project/attendance-website-d13b7/authentication/providers
// and enable the Email/Password sign-in method

// Initialize Firebase with proper error handling
let app;
let firebaseAuth;
let firebaseDb;
let firebaseStorage;
let analytics;

try {
  if (isConfigValid) {
    app = initializeApp(firebaseConfig);
    firebaseAuth = getAuth(app);
    firebaseDb = getFirestore(app);
    firebaseStorage = getStorage(app);
    // analytics = getAnalytics(app); // Disabled to use server-side analytics only
    console.log('Firebase initialized successfully');
  } else {
    console.error('Firebase initialization skipped due to invalid configuration');
    // Use mock data when Firebase is not available
    firebaseAuth = null;
    firebaseDb = null;
    firebaseStorage = null;
  }
} catch (error) {
  console.error('Error initializing Firebase:', error);
  // Try fallback configuration
  try {
    app = initializeApp(fallbackConfig);
    firebaseAuth = getAuth(app);
    firebaseDb = getFirestore(app);
    firebaseStorage = getStorage(app);
    console.log('Firebase initialized with fallback configuration');
  } catch (fallbackError) {
    console.error('Error initializing Firebase with fallback config:', fallbackError);
    // Use mock data when Firebase is not available
    firebaseAuth = null;
    firebaseDb = null;
    firebaseStorage = null;
  }
}

// Mock data implementation for when Firebase is not available
const mockUsers = [
  { uid: 'mock-uid-1', email: 'admin@system.local', username: 'Admin', userType: 'admin' },
  { uid: 'mock-uid-2', email: 'user@example.com', username: 'TestUser', userType: 'student' },
  { uid: 'mock-uid-3', email: 'staff@example.com', username: 'StaffMember', userType: 'staff' }
];

const mockMessages = [
  { id: 'msg1', sender: 'mock-uid-1', receiver: 'mock-uid-2', content: 'Hello there!', timestamp: new Date().toISOString() },
  { id: 'msg2', sender: 'mock-uid-2', receiver: 'mock-uid-1', content: 'Hi! How are you?', timestamp: new Date().toISOString() }
];

const mockNews = [
  { id: 'news1', title: 'New Feature Released', content: 'Check out our latest features!', author: 'Admin', timestamp: new Date().toISOString() },
  { id: 'news2', title: 'System Maintenance', content: 'Scheduled maintenance this weekend', author: 'System', timestamp: new Date().toISOString() }
];

const mockDb = {
  collection: (collectionName) => ({
    add: async (data) => ({ id: `mock-${Date.now()}` }),
    doc: (id) => ({
      get: async () => ({
        exists: true,
        data: () => {
          if (collectionName === 'users') {
            return mockUsers.find(user => user.uid === id) || { uid: id };
          } else if (collectionName === 'messages') {
            return mockMessages.find(msg => msg.id === id) || { id };
          } else if (collectionName === 'news') {
            return mockNews.find(news => news.id === id) || { id };
          }
          return { id };
        }
      }),
      set: async (data) => Promise.resolve(),
      update: async (data) => Promise.resolve()
    }),
    where: () => ({
      get: async () => ({
        docs: getMockDocs(collectionName)
      })
    })
  }),
  getDocs: async (query) => ({
    docs: getMockDocs(query?.collectionName || 'users')
  })
};

function getMockDocs(collectionName) {
  if (collectionName === 'users') {
    return mockUsers.map(user => ({
      id: user.uid,
      data: () => user
    }));
  } else if (collectionName === 'messages') {
    return mockMessages.map(msg => ({
      id: msg.id,
      data: () => msg
    }));
  } else if (collectionName === 'news') {
    return mockNews.map(news => ({
      id: news.id,
      data: () => news
    }));
  }
  return [];
}

// Export auth, db, storage, and auth functions for direct imports
export const auth = firebaseAuth || null;
export const db = firebaseDb || mockDb;
export const storage = firebaseStorage || null;
export { sendPasswordResetEmail };

// Export mock data for testing
export const mockData = { users: mockUsers };

// Authentication functions
export const registerUser = async (email, password, username, userType, additionalData = {}) => {
  try {
    // Prevent admin registration
     if (userType === 'admin') {
       throw new Error('Admin accounts cannot be registered through this system');
     }
    
    // Create user with email and password
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    
    // Prepare user data for Firestore
    const userData = {
      uid: user.uid,
      username,
      email,
      userType,
      createdAt: new Date().toISOString(),
      ...additionalData // Include staffId, department, firstName, lastName, phoneNumber for staff
    };
    
    // Add user details to Firestore
    await addDoc(collection(db, 'users'), userData);
    
    return { success: true, user };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const loginUser = async (email, password, userType) => {
  try {
    // Handle default admin account with immutable credentials
    if (userType === 'admin' && email === 'Admin' && password === 'ADMIN') {
      return {
        success: true,
        user: {
          uid: 'admin-default',
          email: 'admin@system.local',
          username: 'Admin',
          userType: 'admin',
          staffId: 'ADMIN-001',
          department: 'Administration'
        }
      };
    }

    // Admin role can only use the default credentials
    if (userType === 'admin') {
      throw new Error('Admin access requires default credentials (Admin/ADMIN)');
    }

    // Restrict Gmail login to student role only
    if (email.endsWith('@gmail.com') && userType !== 'student') {
      throw new Error('Gmail accounts can only be used for student login');
    }
    
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    
    // For student Gmail accounts, create basic user data if not exists
    if (userType === 'student' && email.endsWith('@gmail.com')) {
      return { 
        success: true, 
        user: {
          uid: user.uid,
          email: user.email,
          username: user.displayName || email.split('@')[0],
          userType: 'student',
          staffId: null,
          department: null
        }
      };
    }
    
    // Get additional user data from Firestore for non-Gmail accounts
    try {
      const q = query(collection(db, 'users'), where('uid', '==', user.uid));
      const querySnapshot = await getDocs(q);
      
      if (querySnapshot.empty) {
        // If no user data found, create basic profile for the user
        return { 
          success: true, 
          user: {
            uid: user.uid,
            email: user.email,
            username: user.displayName || email.split('@')[0],
            userType: userType,
            staffId: null,
            department: null
          }
        };
      }
      
      const userData = querySnapshot.docs[0].data();

      // Validate user role matches requested login type
      if (userData.userType !== userType) {
        throw new Error(`Invalid login type. This account is registered as ${userData.userType}`);
      }
      
      return { 
        success: true, 
        user: {
          uid: user.uid,
          email: user.email,
          username: userData.username,
          userType: userData.userType,
          staffId: userData.staffId || null,
          department: userData.department || null
        }
      };
    } catch (firestoreError) {
      // If Firestore fails, still allow login with basic user data
      console.warn('Firestore access failed, using basic user data:', firestoreError);
      return { 
        success: true, 
        user: {
          uid: user.uid,
          email: user.email,
          username: user.displayName || email.split('@')[0],
          userType: userType,
          staffId: null,
          department: null
        }
      };
    }
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const logoutUser = async () => {
  try {
    await signOut(auth);
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const checkUserExists = async (email) => {
  try {
    const q = query(collection(db, 'users'), where('email', '==', email));
    const querySnapshot = await getDocs(q);
    return !querySnapshot.empty;
  } catch (error) {
    console.error('Error checking if user exists:', error);
    return false;
  }
};

// Admin functions for user management
export const getAllUsers = async () => {
  try {
    const querySnapshot = await getDocs(collection(db, 'users'));
    const users = [];
    querySnapshot.forEach((doc) => {
      users.push({ id: doc.id, ...doc.data() });
    });
    return { success: true, users };
  } catch (error) {
    console.error('Error fetching users:', error);
    return { success: false, error: error.message };
  }
};

export const deleteUser = async (userId) => {
  try {
    const { deleteDoc, doc } = await import('firebase/firestore');
    await deleteDoc(doc(db, 'users', userId));
    return { success: true };
  } catch (error) {
    console.error('Error deleting user:', error);
    return { success: false, error: error.message };
  }
};

export const updateUserStatus = async (userId, status) => {
  try {
    const { updateDoc, doc } = await import('firebase/firestore');
    await updateDoc(doc(db, 'users', userId), {
      status: status,
      lastModified: new Date().toISOString()
    });
    return { success: true };
  } catch (error) {
    console.error('Error updating user status:', error);
    return { success: false, error: error.message };
  }
 };

// auth and db are already exported at line 30