import React, { createContext, useCallback, useEffect } from 'react';
import messaging from '@react-native-firebase/messaging';
import { Alert } from 'react-native';
import { handleNotificationClick } from '../utils/push-notifications';

export const PushContext = createContext({} as any);

export const PushContextProvider = ({ children }: any) => {
  const handlePushResponse = useCallback(async (remoteMessage: any) => {
    try {
      await handleNotificationClick({
        response: remoteMessage,
      });
    } catch (err) {
      console.error(err);
    }
  }, []);

  useEffect(() => {
    // App is open and push was received
    messaging().requestPermission();
    const unsubscribe = messaging().onMessage(async (remoteMessage) => {
      const messageBody = remoteMessage.notification?.body;
      const messageTitle = remoteMessage.notification?.title || '';
      Alert.alert(
        messageTitle,
        messageBody,
        [
          {
            text: 'Ok',
            onPress: async () => {
              handlePushResponse(remoteMessage);
            },
          },
        ],
        { cancelable: true }
      );
    });

    return unsubscribe;
  }, []);

  useEffect(() => {
    // App background - push receive
    const unsubscribe = messaging().setBackgroundMessageHandler(async (remoteMessage) => {
      handlePushResponse(remoteMessage);
    });

    return unsubscribe;
  }, []);

  useEffect(() => {
    // User interacted with push
    const unsubscribe = messaging().onNotificationOpenedApp(async (remoteMessage) => {
      handlePushResponse(remoteMessage);
    });

    return unsubscribe;
  }, []);

  return <PushContext.Provider value={{}}>{children}</PushContext.Provider>;
};
