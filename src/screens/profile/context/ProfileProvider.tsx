import React, { createContext, useEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface ProfileContextI {
  show: boolean;
  setShow: (value: boolean) => void;
  handleNavigateToRegisterChild: () => void;
}

export const ProfileContext = createContext({} as ProfileContextI);

const ProfileProvider = ({ children }: any) => {
  const navigation = useNavigation();
  const [activeMonitor, setActiveMonitor] = useState(false);
  const [show, setShow] = useState(false);

  useEffect(() => {
    (async () => {
      const Ismonitor = await AsyncStorage.getItem('@Ismonitor');
      if (Ismonitor === 'yes') {
        setActiveMonitor(true);
      }
    })();
  }, []);

  const handleNavigateToRegisterChild = () => {
    navigation.navigate('RegisterChild');
  };

  return (
    <ProfileContext.Provider value={{ show, setShow, handleNavigateToRegisterChild }}>
      {children}
    </ProfileContext.Provider>
  );
};

export default ProfileProvider;
