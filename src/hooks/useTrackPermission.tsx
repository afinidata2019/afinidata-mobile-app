import { requestTrackingPermissionsAsync } from 'expo-tracking-transparency';
import React, { useEffect } from 'react';
import { Platform } from 'react-native';

const useTrackPermission = () => {
  useEffect(() => {
    (async () => {
      const { status } = await requestTrackingPermissionsAsync();
      if (Platform.OS === 'ios') {
        if (status === 'granted') {
          console.info('Permission to track data');
        }
      }
    })();
  }, []);
};

export default useTrackPermission;
