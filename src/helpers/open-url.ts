import { Linking, Platform } from 'react-native';
// @ts-ignore
import { AppInstalledChecker } from '../libraries/react-native-check-app-install';

interface ConfigI {
  appName: string;
  appStoreId: string;
  appStoreLocale: string;
  playStoreId: string;
}

export const openFacebookLink = async (
  url: string,
  { appName, appStoreId, appStoreLocale, playStoreId }: ConfigI
) => {
  if (Platform.OS === 'android') {
    AppInstalledChecker.checkURLScheme('fb-messenger').then((isInstalled: boolean) => {
      if (isInstalled) {
        Linking.openURL(url).catch((err) => {
          if (err.code === 'EUNSPECIFIED') {
            openStoreByPlatform({ appName, appStoreId, appStoreLocale, playStoreId });
          } else {
            throw new Error(`No se puede abrir ${appName}. ${err.toString()}`);
          }
        });
      } else {
        openStoreByPlatform({ appName, appStoreId, appStoreLocale, playStoreId });
      }
    });
  } else if (Platform.OS === 'ios') {
    Linking.openURL(url).catch((err) => {
      if (err.code === 'EUNSPECIFIED') {
        openStoreByPlatform({ appName, appStoreId, appStoreLocale, playStoreId });
      } else {
        throw new Error(`No se puede abrir ${appName}. ${err.toString()}`);
      }
    });
  }
};

const openStoreByPlatform = ({ appName, appStoreId, appStoreLocale, playStoreId }: ConfigI) => {
  if (Platform.OS === 'ios') {
    const locale = typeof appStoreLocale === 'undefined' ? 'es' : appStoreLocale;

    Linking.openURL(`https://apps.apple.com/${locale}/app/messenger/id454638411`);
  } else {
    Linking.openURL(`https://play.google.com/store/apps/details?id=${playStoreId}`);
  }
};
