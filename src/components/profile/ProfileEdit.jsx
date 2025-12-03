import React from 'react';

const ProfileEdit = ({ user }) => {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Edit Profile</h1>
      <p className="text-gray-700 dark:text-gray-300 mt-2">This is a placeholder for editing {user?.username || 'User'}'s profile.</p>
      <div className="mt-4 rounded-lg border border-gray-200 dark:border-gray-700 bg-white/80 dark:bg-gray-800/60 p-4">
        <p>Form coming soon.</p>
      </div>
    </div>
  );
};

export default ProfileEdit;