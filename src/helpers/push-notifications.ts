import * as Device from 'expo-device';
import AsyncStorage from '@react-native-async-storage/async-storage';
import messaging from '@react-native-firebase/messaging';
import { getPostForUserIdAndInstance } from '../services/posts.service';
import * as RootNavigation from './../navigators/RootNavigation';

export const registerForPushNotificationsAsync = async (): Promise<string | void> => {
  let token;
  if (Device.isDevice) {
    let existingStatus = await messaging().hasPermission();

    if (existingStatus) {
      await messaging().registerDeviceForRemoteMessages();
      existingStatus = await messaging().hasPermission();
    }

    if (!existingStatus) {
      alert('Failed to get push token for push notification!');
      return;
    }

    token = getToken();
  } else {
    alert('Must use physical device for Push Notifications');
  }

  return token;
};

export const _handleNotification = (notification: any, mobileUserId: number) => {};

interface optionNotificationResponseHandler {
  userId?: number;
  instanceSelected: number;
  language?: string;
  mobileUserId: number;
}

interface SessionRedirectI {
  botId: number;
  channelId: string;
  token: string;
}

export const _handleNotificationResponse = async (
  response: any,
  options: optionNotificationResponseHandler,
  payload: SessionRedirectI
) => {
  const { data } = response;
  const { pushType = 'None', activity_id = null, session_id = null, session_position } = data;

  if (pushType === 'Activity') {
    const params: any = {};
    if (activity_id && activity_id !== -1) params.post_id = activity_id;

    getPostForUserIdAndInstance(
      options.userId,
      options.instanceSelected,
      true,
      options.language,
      params
    )
      .then((resp) => {
        const { set_attributes } = resp.data;
        const { post_id: postId, slug: postSlug } = set_attributes;
        RootNavigation.navigate('ActivityScreen', {
          post_id: postId,
          slug: postSlug,
          fromPush: true,
          suggested: set_attributes.suggested_posts,
        });
      })
      .catch((e) => console.error('error get post user >>', e));
  } else {
    if (options.userId) {
      RootNavigation.navigate('ChatScreen', {});
    } else {
      RootNavigation.navigate('RegisterScreen', {});
    }
  }
};

const getToken = async () => {
  let fcmToken = await AsyncStorage.getItem('fcmToken');
  if (!fcmToken || fcmToken.startsWith('ExponentPushToken')) {
    fcmToken = await messaging().getToken();
    if (fcmToken) {
      await AsyncStorage.setItem('fcmToken', fcmToken);
    }
  }

  return fcmToken;
};

const requestPermission = async () =>
  messaging()
    .requestPermission()
    .then(() => {
      getToken();
    })
    .catch((error: any) => {
      console.warn(`${error} permission rejected`);
    });

export const checkPermission = async () => {
  const enabled = await messaging().hasPermission();
  if (enabled) {
    getToken();
  } else {
    requestPermission();
  }
};
