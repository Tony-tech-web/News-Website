import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { registerUser, checkUserExists } from '../firebase';
import { trackRegister } from '../services/analytics';

const Register = ({ onLogin }) => {
  const [userType, setUserType] = useState('student'); // 'student' or 'staff'
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    confirmPassword: '',
    email: '',
    staffId: '',
    department: '',
    firstName: '',
    lastName: '',
    phoneNumber: '',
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
    
    // Validate password match
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match!');
      return;
    }
    
    // Validate password strength
    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters long');
      return;
    }
    
    setLoading(true);
    
    try {
      // Check if user already exists
      const userExists = await checkUserExists(formData.email);
      if (userExists) {
        setError('An account with this email already exists');
        setLoading(false);
        return;
      }
      
      // Prepare additional data for staff registration
      const additionalData = userType === 'staff' ? {
        staffId: formData.staffId,
        department: formData.department,
        firstName: formData.firstName,
        lastName: formData.lastName,
        phoneNumber: formData.phoneNumber
      } : {};
      
      // Register new user
      const result = await registerUser(
        formData.email, 
        formData.password, 
        formData.username, 
        userType,
        additionalData
      );
      
      if (result.success) {
        // Track successful registration
        await trackRegister(result.user.uid, userType);
        
        // Auto-login after registration
        onLogin({
          type: userType,
          username: formData.username,
          email: formData.email,
          uid: result.user.uid
        });
      } else {
        setError(result.error || 'Failed to register. Please try again.');
      }
    } catch (err) {
      setError('Registration failed. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen parallax-bg flex items-center justify-center p-4" style={{ backgroundImage: 'url(/images/attendance-bg.svg)' }}>
      <div className="max-w-md w-full bg-white/80 backdrop-blur-md rounded-lg shadow-lg p-8 card-3d">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">Create Account</h2>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="flex justify-center space-x-4 mb-6">
            <button
              type="button"
              className={`px-4 py-2 rounded-md transition-all duration-300 ${userType === 'student' ? 'bg-blue-600 text-white shadow-md hover:shadow-lg transform hover:-translate-y-1' : 'bg-gray-200 hover:bg-gray-300 text-gray-700'}`}
              onClick={() => setUserType('student')}
            >
              Student
            </button>
            <button
              type="button"
              className={`px-4 py-2 rounded-md transition-all duration-300 ${userType === 'staff' ? 'bg-green-600 text-white shadow-md hover:shadow-lg transform hover:-translate-y-1' : 'bg-gray-200 hover:bg-gray-300 text-gray-700'}`}
              onClick={() => setUserType('staff')}
            >
              Staff
            </button>
          </div>
          
          <p className="text-sm text-gray-600 text-center mb-4">
            {userType === 'student' ? 'Register as a student to access courses and materials' : 'Register as staff with your official credentials'}
          </p>
          
          <div>
            <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-1">Username</label>
            <input
              id="username"
              name="username"
              type="text"
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-gray-900 transition-all duration-200"
              value={formData.username}
              onChange={handleChange}
            />
          </div>
          
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              required
              className="input-field"
              value={formData.email}
              onChange={handleChange}
            />
          </div>
          
          {userType === 'staff' && (
            <>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                  <input
                    id="firstName"
                    name="firstName"
                    type="text"
                    required
                    className="input-field"
                    value={formData.firstName}
                    onChange={handleChange}
                  />
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                  <input
                    id="lastName"
                    name="lastName"
                    type="text"
                    required
                    className="input-field"
                    value={formData.lastName}
                    onChange={handleChange}
                  />
                </div>
              </div>
              
              <div>
                <label htmlFor="staffId" className="block text-sm font-medium text-gray-700 mb-1">Staff ID</label>
                <input
                  id="staffId"
                  name="staffId"
                  type="text"
                  required
                  className="input-field"
                  value={formData.staffId}
                  onChange={handleChange}
                  placeholder="Enter your official staff ID"
                />
              </div>
              
              <div>
                <label htmlFor="department" className="block text-sm font-medium text-gray-700 mb-1">Department</label>
                <select
                  id="department"
                  name="department"
                  required
                  className="input-field"
                  value={formData.department}
                  onChange={handleChange}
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
              
              <div>
                <label htmlFor="phoneNumber" className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                <input
                  id="phoneNumber"
                  name="phoneNumber"
                  type="tel"
                  required
                  className="input-field"
                  value={formData.phoneNumber}
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                />
              </div>
            </>
          )}
          
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              required
              className="input-field"
              value={formData.password}
              onChange={handleChange}
            />
          </div>
          
          <div>
            <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-1">Confirm Password</label>
            <input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              required
              className={`w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 bg-white text-gray-900 transition-all duration-200 ${
                userType === 'staff' ? 'focus:ring-green-500' : 'focus:ring-blue-500'
              }`}
              value={formData.confirmPassword}
              onChange={handleChange}
            />
          </div>
          
          {error && (
            <div className="alert-error mt-2">
              {error}
            </div>
          )}
          
          <div>
            <button
              type="submit"
              className={`w-full px-4 py-2 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg ${
                userType === 'staff' ? 'btn-staff' : 'btn-student'
              }`}
              disabled={loading}
            >
              {loading ? 'Registering...' : `Register as ${userType.charAt(0).toUpperCase() + userType.slice(1)}`}
            </button>
          </div>
        </form>
        
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600">
            Already have an account?{' '}
            <Link to="/" className={`font-medium transition-colors ${
              userType === 'staff' ? 'text-staff-600 hover:text-staff-800' : 'text-student-600 hover:text-student-800'
            }`}>
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;