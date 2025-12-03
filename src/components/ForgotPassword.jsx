import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { auth, sendPasswordResetEmail } from '../firebase';

const ForgotPassword = () => {
  const [userType, setUserType] = useState('student'); // 'student' or 'staff'
  const [email, setEmail] = useState('');
  const [resetSent, setResetSent] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    try {
      await sendPasswordResetEmail(auth, email);
      setResetSent(true);
    } catch (err) {
      setError(err.message || 'Failed to send password reset email. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen parallax-bg flex items-center justify-center p-4" style={{ backgroundImage: 'url(/images/attendance-bg.svg)' }}>
      <div className="max-w-md w-full bg-white/80 backdrop-blur-md rounded-lg shadow-lg p-8 card-3d">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">Reset Password</h2>
        
        <div className="flex justify-center space-x-4 mb-6">
          <button
            type="button"
            className={`px-4 py-2 rounded-md transition-all duration-300 ${
              userType === 'student' 
                ? 'btn-student' 
                : 'bg-gray-200 hover:bg-gray-300 text-gray-700'
            }`}
            onClick={() => setUserType('student')}
          >
            Student
          </button>
          <button
            type="button"
            className={`px-4 py-2 rounded-md transition-all duration-300 ${
              userType === 'staff' 
                ? 'btn-staff' 
                : 'bg-gray-200 hover:bg-gray-300 text-gray-700'
            }`}
            onClick={() => setUserType('staff')}
          >
            Staff
          </button>
        </div>
        
        {resetSent ? (
          <div className="text-center">
            <div className="mb-6 text-green-600">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <p className="text-lg mb-6">Password reset instructions have been sent to your email.</p>
            <Link 
              to="/" 
              className={`btn-3d inline-block ${
                userType === 'staff' 
                  ? 'btn-staff' 
                  : 'btn-student'
              }`}
            >
              Return to Login
            </Link>
          </div>
        ) : (
          <>
            <p className="text-gray-600 mb-6">
              {userType === 'student' 
                ? 'Enter your email address and we\'ll send you instructions to reset your password.' 
                : 'Enter your staff email address and we\'ll send you instructions to reset your password.'}
            </p>
            
            {error && (
              <div className="alert-error mb-4">
                {error}
              </div>
            )}
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="input-field"
                  placeholder={userType === 'student' ? 'Enter your email address' : 'Enter your staff email address'}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              
              <div>
                <button
                  type="submit"
                  className={`btn-3d w-full ${
                    userType === 'staff' 
                      ? 'btn-staff' 
                      : 'btn-student'
                  }`}
                  disabled={loading}
                >
                  {loading ? 'Sending...' : 'Send Reset Instructions'}
                </button>
              </div>
            </form>
            
            <div className="mt-6 text-center">
              <p className="text-sm text-gray-600">
                Remember your password?{' '}
                <Link 
                  to="/" 
                  className={`font-medium transition-colors ${
                    userType === 'staff' ? 'text-staff-600 hover:text-staff-800' : 'text-student-600 hover:text-student-800'
                  }`}
                >
                  Sign in
                </Link>
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default ForgotPassword;