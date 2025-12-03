import React from 'react';

const ProfileView = ({ user }) => {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Profile</h1>
      <p className="text-gray-700 dark:text-gray-300 mt-2">Viewing profile details for {user?.username || 'User'}.</p>
      <div className="mt-4 rounded-lg border border-gray-200 dark:border-gray-700 bg-white/80 dark:bg-gray-800/60 p-4">
        <p>Email: {user?.email || 'N/A'}</p>
        <p>Role: {user?.type || 'student'}</p>
      </div>
    </div>
  );
};

export default ProfileView;