import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import SavedActivitiesListScreen from '../screens/saved-activities/SavedActivitiesListScreen';
import ShowActivityScreen from '../screens/saved-activities/ShowActivityScreen';

const Stack = createStackNavigator();

const SavedActivitiesStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}>
      <Stack.Screen
        component={SavedActivitiesListScreen}
        name="SavedActivitiesListScreen"
        options={{ headerShown: false }}></Stack.Screen>

      <Stack.Screen component={ShowActivityScreen} name="ShowActivityScreen"></Stack.Screen>
    </Stack.Navigator>
  );
};

export default SavedActivitiesStack;
