import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { loginUser } from '../firebase';
import { trackLogin } from '../services/analytics';

const Login = ({ onLogin }) => {
  const [userType, setUserType] = useState('student'); // 'student', 'staff', or 'admin'
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    staffId: '',
    department: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    try {
      // Check for default admin credentials
      if (userType === 'admin' && formData.email === 'Admin' && formData.password === 'ADMIN') {
        // Track admin login
        await trackLogin('admin-default', 'admin');
        
        onLogin({
          type: 'admin',
          username: 'Administrator',
          email: 'admin@system.local',
          uid: 'admin-default',
          isDefaultAdmin: true
        });
        return;
      }
      
      const result = await loginUser(formData.email, formData.password, userType);
      
      if (result.success) {
        // Track successful login
        await trackLogin(result.user.uid, result.user.userType);
        
        // Login successful
        onLogin({
          type: result.user.userType,
          username: result.user.username,
          email: result.user.email,
          uid: result.user.uid,
          staffId: result.user.staffId,
          department: result.user.department
        });
      } else {
        // Login failed
        setError(result.error || 'Invalid credentials');
      }
    } catch (err) {
      setError('Failed to login. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen parallax-bg" style={{ backgroundImage: 'url(/images/attendance-bg.svg)' }}>
      <div className="w-full max-w-md bg-white/90 backdrop-blur-md rounded-lg shadow-lg overflow-hidden card-3d">
        <div className="p-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-8">
            Welcome Back
          </h2>
          
          <div className="flex justify-center mb-8 space-x-2">
            <button
              type="button"
              className={`px-4 py-2.5 rounded-md transition-all duration-300 text-sm ${userType === 'student' 
                ? 'bg-blue-600 text-white shadow-md hover:shadow-lg transform hover:-translate-y-1' 
                : 'bg-gray-200 hover:bg-gray-300 text-gray-700'}`}
              onClick={() => setUserType('student')}
            >
              Student
            </button>
            <button
              type="button"
              className={`px-4 py-2.5 rounded-md transition-all duration-300 text-sm ${userType === 'staff' 
                ? 'bg-green-600 text-white shadow-md hover:shadow-lg transform hover:-translate-y-1' 
                : 'bg-gray-200 hover:bg-gray-300 text-gray-700'}`}
              onClick={() => setUserType('staff')}
            >
              Staff
            </button>
            <button
              type="button"
              className={`px-4 py-2.5 rounded-md transition-all duration-300 text-sm ${userType === 'admin' 
                ? 'bg-red-600 text-white shadow-md hover:shadow-lg transform hover:-translate-y-1' 
                : 'bg-gray-200 hover:bg-gray-300 text-gray-700'}`}
              onClick={() => setUserType('admin')}
            >
              Admin
            </button>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2" htmlFor="email">
                {userType === 'admin' ? 'Username' : 'Email Address'}
              </label>
              <input
                type={userType === 'admin' ? 'text' : 'email'}
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="input-field w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white text-gray-900 transition-all duration-200"
                placeholder={userType === 'admin' ? 'Enter username (Admin)' : 'Enter your email address'}
                required
              />
            </div>
            
            {userType === 'staff' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2" htmlFor="staffId">
                  Staff ID
                </label>
                <input
                  type="text"
                  id="staffId"
                  name="staffId"
                  value={formData.staffId}
                  onChange={handleChange}
                  className="input-field w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500 bg-white text-gray-900 transition-all duration-200"
                  placeholder="Enter your staff ID"
                  required
                />
              </div>
            )}
            
            {userType === 'staff' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2" htmlFor="department">
                  Department
                </label>
                <select
                  id="department"
                  name="department"
                  value={formData.department}
                  onChange={handleChange}
                  className="input-field w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500 bg-white text-gray-900 transition-all duration-200"
                  required
                >
                  <option value="">Select Department</option>
                  <option value="administration">Administration</option>
                  <option value="academic">Academic Affairs</option>
                  <option value="student-services">Student Services</option>
                  <option value="finance">Finance</option>
                  <option value="hr">Human Resources</option>
                  <option value="it">Information Technology</option>
                  <option value="maintenance">Maintenance</option>
                  <option value="security">Security</option>
                </select>
              </div>
            )}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-sm font-medium text-gray-700" htmlFor="password">
                  Password
                </label>
                {userType !== 'admin' && (
                  <Link 
                  to="/forgot-password" 
                  className={`text-sm font-medium transition-colors ${
                    userType === 'staff' ? 'text-staff-600 hover:text-staff-800' : 'text-student-600 hover:text-student-800'
                  }`}
                >
                  Forgot password?
                </Link>
                )}
              </div>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="input-field w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white text-gray-900 transition-all duration-200"
                placeholder="Enter your password"
                required
              />
              
              {error && (
                <div className="alert-error mt-2">
                  {error}
                </div>
              )}
            </div>
            <button 
              type="submit"
              className={`w-full py-3.5 px-4 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg font-medium text-base ${
                userType === 'admin' ? 'btn-admin' :
                userType === 'staff' ? 'btn-staff' :
                'btn-student'
              }`}
              disabled={loading}
            >
              {loading ? 'Signing In...' : `Sign In as ${userType.charAt(0).toUpperCase() + userType.slice(1)}`}
            </button>
          </form>
          
          <div className="mt-8 text-center">
            <p className="text-sm text-gray-600 mb-4">
              {userType === 'student' && 'Use your email and password to login'}
              {userType === 'staff' && 'Use your staff credentials including Staff ID and Department'}
              {userType === 'admin' && 'Default admin credentials: Username: Admin, Password: ADMIN'}
            </p>
            {userType !== 'admin' && (
              <p className="text-sm text-gray-700">
                Don't have an account?{' '}
                <Link to="/register" className={`font-medium transition-colors ${
                  userType === 'staff' ? 'text-staff-600 hover:text-staff-800' : 'text-student-600 hover:text-student-800'
                }`}>
                  Register here
                </Link>
              </p>
            )}
            {userType === 'admin' && (
              <p className="text-xs text-admin-600 mt-2">
                ⚠️ Admin credentials cannot be changed for security purposes
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;