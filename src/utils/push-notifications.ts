import AsyncStorage from '@react-native-async-storage/async-storage';
import messaging from '@react-native-firebase/messaging';

import { PermissionsAndroid, Platform } from 'react-native';
import * as RootNavigation from './../navigators/RootNavigation';

import { HandleNotificationParams } from '../types/push-notifications';

import { getPostForUserIdAndInstance } from '../services/posts.service';

const GRANTED_PERMISSIONS = ['granted', 'never_ask_again'];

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

const getGrantedAndroid = async () => {
  const granted = await PermissionsAndroid.request(
    PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS
  );

  return GRANTED_PERMISSIONS.includes(granted);
};

const getGrantedIos = async () => {
  const authStatus = await messaging().requestPermission();
  return (
    authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
    authStatus === messaging.AuthorizationStatus.PROVISIONAL
  );
};

const getPermissionApiLevelDown33 = async (): Promise<string | undefined> => {
  const enabled = await messaging().hasPermission();

  if (enabled) {
    return getToken();
  } else {
    try {
      await messaging().requestPermission();
      // User has authorised
      return getToken();
    } catch (error) {
      // User has rejected permissions
      console.error('Permission rejected');
    }
  }
};

const getPermissionsApiLevelUp33 = async (): Promise<string | undefined> => {
  try {
    const granted = Platform.OS === 'ios' ? await getGrantedIos() : await getGrantedAndroid();

    if (granted) {
      return getToken();
    } else {
      console.warn('Push notification permission denied');
    }
  } catch (e) {
    console.error('User has reject permissions');
  }
};

export const registerPushNotification = async (): Promise<string | undefined> => {
  const version = Platform.Version?.toString();

  if (Number(version) >= 33) {
    return await getPermissionsApiLevelUp33();
  } else {
    return await getPermissionApiLevelDown33();
  }
};

/**
 * Redirect to screen Diagnosis from push type Milestones
 * @returns void
 */
const redirectToPushTypeMilestones = async () => {
  try {
    const value = await AsyncStorage.getItem('@diagnosisOpened');

    if (value !== null) {
      RootNavigation.navigate('Diagnosis', { screen: 'ReportScreen' });
      return;
    }

    RootNavigation.navigate('Diagnosis', {});
    return;
  } catch {
    RootNavigation.navigate('Diagnosis', {});
  }
};

/**
 * Redirect to screen Activity detail from push type Activity
 * @returns void
 */
const redirectToPushTypeActivity = async ({ activityId }: { options: any; activityId: number }) => {
  try {
    const params: any = {};

    if (activityId && activityId !== -1) {
      params.post_id = activityId;
    }

    const resp = await getPostForUserIdAndInstance(
      'options.userId',
      'options.instanceSelected',
      true,
      'options.language',
      params
    );
    const { set_attributes } = resp.data;
    const { post_id: postId, slug: postSlug } = set_attributes;

    RootNavigation.navigate('ActivityScreen', {
      post_id: postId,
      slug: postSlug,
      fromPush: true,
      suggested: set_attributes.suggested_posts,
    });
  } catch (e) {
    console.error('error get post user >>', e);
  }
};

export const handleNotificationClick = async ({ response }: HandleNotificationParams) => {
  const { data } = response;
  const { pushType = 'None', activity_id = null, session_id = null, session_position } = data;

  if (pushType === 'Milestones') {
    await redirectToPushTypeMilestones();
  } else if (pushType === 'Activity') {
    await redirectToPushTypeActivity({
      activityId: activity_id,
    });
  }
};
