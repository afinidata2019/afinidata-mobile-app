import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const UserContext = createContext({} as any);

const storeUserData = async (userData: any) => {
  let raw = JSON.stringify(userData);
  await AsyncStorage.setItem('@userData', raw);
  return userData;
};

export const UserContextProvider = ({ children }: any) => {
  const [userData, setUserData] = useState<any>(null);
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);

  useEffect(() => {
    getUserData();
  }, []);

  const saveUserData = (data: any) => {
    setUserData(data);
    storeUserData(data);
  };

  const finishLogIn = (data: any) => {
    setIsLoggedIn(true);
  };

  const getUserData = async () => {
    let raw = await AsyncStorage.getItem('@userData');
    if (raw) {
      let parsed = JSON.parse(raw);
      setUserData(parsed);
      setIsLoggedIn(true);
      return parsed;
    }
    setUserData(null);
    setIsLoggedIn(false);
    return null;
  };

  const clearUserData = async () => {
    await AsyncStorage.removeItem('@userData');
    setUserData(null);
    setIsLoggedIn(false);
  };

  return (
    <UserContext.Provider
      value={{ userData, isLoggedIn, saveUserData, getUserData, clearUserData, finishLogIn }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const ctx = useContext(UserContext);
  if (!ctx) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return ctx;
};
