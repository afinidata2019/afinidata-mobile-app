import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { colors } from '../helpers/colors';
import ActivityDetailScreen from '../screens/activities/ActivityDetailScreen';
import ActivitiesMainScreen from '../screens/activities/ActivitiesMainScreen';
import ActivitiesListScreen from '../screens/activities/ActivitiesListScreen';
const Stack = createStackNavigator();

const ActivitiesStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerTintColor: 'white',
        headerStyle: {
          backgroundColor: colors.primary,
        },
        headerTitleAlign: 'center',
      }}>
      <Stack.Screen
        component={ActivitiesMainScreen}
        name="ActivitiesMainScreen"
        options={{ headerShown: false }}></Stack.Screen>

      <Stack.Screen
        component={ActivityDetailScreen}
        name="ActivityDetailScreen"
        options={{ headerShown: false }}></Stack.Screen>

      <Stack.Screen
        component={ActivitiesListScreen}
        name="ActivitiesListScreen"
        options={{ headerShown: false }}></Stack.Screen>
    </Stack.Navigator>
  );
};

export default ActivitiesStack;
