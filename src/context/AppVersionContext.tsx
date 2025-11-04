import React, { createContext, useCallback, useContext, useEffect } from 'react';
import { BackHandler, Linking, Platform } from 'react-native';
import * as Application from 'expo-application';

const ANDROID_STORE = 'https://play.google.com/store/apps/details?id=com.afinidata.afiniapp';
const IOS_STORE = 'https://apps.apple.com/gt/app/afinidata/id1599588645';

type OptionT = {
  name: string;
  value: string;
};

export const AppVersionContext = createContext({} as any);

export const AppVersionProvider = ({ children }: any) => {
  const handleRedirectUpdate = useCallback(async () => {
    BackHandler.exitApp();
    try {
      if (Platform.OS === 'android') {
        await Linking.openURL(`${ANDROID_STORE}`);
      } else {
        await Linking.openURL(`${IOS_STORE}`);
      }
    } catch (e) {
      console.error(e);
    }
  }, []);

  return (
    <AppVersionContext.Provider value={{ handleRedirectUpdate }}>
      {children}
    </AppVersionContext.Provider>
  );
};

export const useAppVersionContext = () => {
  const context = useContext(AppVersionContext);

  if (!context) {
    throw new Error('Conext not provided');
  }

  return context;
};
