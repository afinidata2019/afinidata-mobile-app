import { Alert } from 'react-native';

export const alertAsync = (message: string): Promise<void> => {
  return new Promise((resolve: any) => {
    Alert.alert('Afinidata', message, [{ text: 'OK', onPress: () => resolve() }]);
  });
};
