import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useState, useEffect } from 'react';

const useFirstLauch = () => {
  const [firstLaunch, setFirstLaunch] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const opened = await AsyncStorage.getItem('@openedApp');

      if (opened !== null) {
        setFirstLaunch(true);
      }

      setLoading(false);
    })();
  }, []);

  return {
    firstLaunch,
    loading,
  };
};

export default useFirstLauch;
