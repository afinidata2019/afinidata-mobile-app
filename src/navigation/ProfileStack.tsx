import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { MaterialIcons } from '@expo/vector-icons';
import { colors } from '../helpers/colors';
import EditProfileScreen from '../screens/profile/EditProfileScreen';
import ProfileMain from '../screens/profile/ProfileMain';

const Stack = createStackNavigator();

const ProfileStack = () => {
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
        component={ProfileMain}
        name="ProfileMain"
        options={{ headerShown: false }}></Stack.Screen>

      <Stack.Screen
        component={EditProfileScreen}
        name="EditProfileScreen"
        options={{ headerShown: false }}></Stack.Screen>
    </Stack.Navigator>
  );
};

export default ProfileStack;
