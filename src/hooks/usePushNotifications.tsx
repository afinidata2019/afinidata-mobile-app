import { useCallback, useEffect } from 'react';
import { registerPushNotification } from '../utils/push-notifications';

const usePushNotifications = () => {
  const registerPush = useCallback(async () => {
    const pushToken = await registerPushNotification();
    if (pushToken) {
      // send to backend your token
      // const resp = await saveExpoToken(pushToken);
    }
  }, []);

  useEffect(() => {
    registerPush();

    return () => {};
  }, [registerPush]);
};

export default usePushNotifications;
