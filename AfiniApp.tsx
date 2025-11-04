import { StatusBar, Text, View } from 'react-native';
import React, { useCallback, useContext, useEffect, useState } from 'react';
import { colors } from './src/helpers/colors';
import LoginStack from './src/navigation/LoginStack';
import DrawerContent from './src/navigators/DrawerContent';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { navigationRef } from './src/navigators/RootNavigation';
import MyBottomTabs from './src/navigation/MyBottomTabs';
import i18n from './src/helpers/i18n';
import AppVersionUpdateModal from './src/components/AppVersionUpdateModal';
import { useUser } from './src/context/UserContext';

const Drawer = createDrawerNavigator();

type ResponseT = {
  ok: boolean;
  message: string;
  option: any;
};

const AfiniApp = () => {
  const { isLoggedIn } = useUser();

  return (
    <>
      <NavigationContainer ref={navigationRef}>
        <StatusBar barStyle="light-content" backgroundColor={colors.primary} />

        {!isLoggedIn ? (
          <LoginStack />
        ) : (
          <Drawer.Navigator
            screenOptions={{headerShown: false, drawerType: "front"}}
            drawerContent={(props) => <DrawerContent {...props} />}
            >
              <Drawer.Screen name={i18n.t('home')} component={MyBottomTabs}></Drawer.Screen>
          </Drawer.Navigator>
        )}
      </NavigationContainer>
      <AppVersionUpdateModal />
    </>
  );
};

export default AfiniApp;
