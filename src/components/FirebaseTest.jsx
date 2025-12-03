import React, { useEffect, useState } from 'react';
import { auth } from '../firebase';
import { onAuthStateChanged } from 'firebase/auth';

const FirebaseTest = () => {
  const [status, setStatus] = useState('Checking Firebase connection...');
  const [error, setError] = useState(null);

  useEffect(() => {
    try {
      // Check if Firebase auth is initialized
      if (!auth) {
        setStatus('Firebase auth is not initialized');
        return;
      }

      // Try to set up an auth state listener
      const unsubscribe = onAuthStateChanged(
        auth,
        (user) => {
          setStatus('Firebase connection successful!');
        },
        (error) => {
          setStatus('Firebase auth error');
          setError(error.message);
          console.error('Firebase auth error:', error);
        }
      );

      return () => unsubscribe();
    } catch (error) {
      setStatus('Firebase initialization error');
      setError(error.message);
      console.error('Firebase initialization error:', error);
    }
  }, []);

  return (
    <div className="p-4 bg-white rounded shadow">
      <h2 className="text-xl font-bold mb-4">Firebase Connection Test</h2>
      <div className="mb-2">
        <span className="font-semibold">Status:</span>{' '}
        <span
          className={`${status.includes('successful') ? 'text-green-600' : 'text-red-600'}`}
        >
          {status}
        </span>
      </div>
      {error && (
        <div className="text-red-600">
          <span className="font-semibold">Error:</span> {error}
        </div>
      )}
    </div>
  );
};

export default FirebaseTest;