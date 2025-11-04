import React from 'react';
import { colorsPallete } from '../theme/colors';
import { createStackNavigator } from '@react-navigation/stack';
import ConfigMainScreen from '../screens/configuration/ConfigMainScreen';
import ChangeLanguageScreen from '../screens/configuration/ChangeLanguageScreen';
import LogoutScreen from '../screens/menu-options/LogoutScreen';
import i18n from '../helpers/i18n';

const Stack = createStackNavigator();

const ConfigurationStack = () => {
  return (
    <Stack.Navigator
      initialRouteName="Configuration"
      screenOptions={{
        headerTintColor: 'white',
        headerStyle: {
          backgroundColor: colorsPallete.afiniBlue2,
        },
        headerTitleAlign: 'center',
      }}>
      <Stack.Screen
        component={ConfigMainScreen}
        name="Configuration"
        options={{ headerTitle: i18n.t('configuracion') }}></Stack.Screen>
      <Stack.Screen
        component={ChangeLanguageScreen}
        name="ChangeLanguageScreen"
        options={{ headerTitle: i18n.t('languages') }}></Stack.Screen>
    </Stack.Navigator>
  );
};

export default ConfigurationStack;
