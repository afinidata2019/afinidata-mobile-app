import React from 'react';
import { View } from 'react-native';

import { styles } from './styles';

import LogoutView from './components/LogoutView';
import { useUser } from '../../context/UserContext';
import { useChildren } from '../../context/ChildrenContext';

const LogoutScreen = () => {
  const { clearUserData } = useUser();
  const { clearChildrenData } = useChildren();

  const handleLogout = async () => {
    clearUserData();
    clearChildrenData();
  };
  return (
    <View style={styles.root}>
      <LogoutView handleLogout={handleLogout} />
    </View>
  );
};

export default LogoutScreen;
