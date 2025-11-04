import React from 'react';
import HomeStack from './HomeStack';
import { Image } from 'react-native';
import { colorsPallete } from '../theme/colors';
import { getFocusedRouteNameFromRoute } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import SavedActivitiesStack from './SavedActivitiesStack';
import i18n from '../helpers/i18n';
import { useChildren } from '../context/ChildrenContext';
import DiagnosisStack from './DiagnosisStack';

const Tab = createBottomTabNavigator();

const getActiveRoute = (route: any): any => {
  return getFocusedRouteNameFromRoute(route) ?? 'HomeScreen';
};

const MyBottomTabs = () => {
  const { activeChild } = useChildren();

  return (
    <Tab.Navigator
      screenOptions={{ headerShown: false }}
      tabBarOptions={{
        labelStyle: {
          fontWeight: 'bold',
          marginTop: 5,
          marginBottom: 4,
        },
        activeTintColor: colorsPallete.afiniPurple,
        inactiveTintColor: 'grey',
        tabStyle: {
          paddingTop: 5,
        },
        style: {
          height: 75,
        },
        labelPosition: 'below-icon',
      }}>
      <Tab.Screen
        name={i18n.t('home_bottom_tab')}
        component={HomeStack}
        listeners={{
          tabPress: (e) => {
            // e.preventDefault();
          },
        }}
        options={({ route }) => ({
          tabBarVisible: getActiveRoute(route) === 'HomeScreen',
          tabBarIcon: () => (
            <Image
              source={require('../../assets/button-tabs/home.png')}
              style={{ width: 45, height: 45 }}
            />
          ),
        })}
      />
      <Tab.Screen
        name={'TabDiagnostic'}
        component={DiagnosisStack}
        options={({ route }) => ({
          tabBarVisible: false,
          tabBarLabel: i18n.t('my_bottom_tabs_logros_de') + activeChild?.name,
          tabBarIcon: () => (
            <Image
              source={require('../../assets/achivements/medal.png')}
              style={{ width: 40, height: 70, alignSelf: 'center' }}
            />
          ),
        })}
      />

      <Tab.Screen
        name={i18n.t('my_bottom_tabs_guardadas')}
        component={SavedActivitiesStack}
        options={({ route }) => ({
          tabBarVisible: false,
          tabBarIcon: ({ size, color }) => (
            <Image
              source={require('../../assets/button-tabs/hearth.png')}
              style={{ width: 45, height: 45 }}
            />
          ),
        })}
      />
    </Tab.Navigator>
  );
};

export default MyBottomTabs;
