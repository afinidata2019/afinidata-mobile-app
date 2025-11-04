import React from 'react';
import ProfileScreen from './ProfileScreen';
import ProfileProvider from './context/ProfileProvider';

const ProfileMain = () => {
  return (
    <ProfileProvider>
      <ProfileScreen />
    </ProfileProvider>
  );
};

export default ProfileMain;
