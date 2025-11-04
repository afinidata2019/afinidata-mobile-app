import React from 'react';
import HomeScreen from '../screens/home/HomeScreen';
import { createStackNavigator } from '@react-navigation/stack';
import DiagnosisStack from './DiagnosisStack';
import RegisterChildScreen from '../screens/register-child/RegisterChildScreen';
import ActivityScreen from '../screens/activities/ActivityScreen';
import ConfigurationStack from './ConfigurationStack';
import PostsStack from './PostsStack';
import ActivitiesStack from './ActivitiesStack';
import PostDetailScreen from '../screens/posts/PostDetailScreen';
import ActivityDetailScreen from '../screens/activities/ActivityDetailScreen';
import ActivitiesMainScreen from '../screens/activities/ActivitiesMainScreen';
import PostListScreen from '../screens/posts/PostListScreen';
import LogoutScreen from '../screens/menu-options/LogoutScreen';
import ProfileStack from './ProfileStack';
import i18n from '../helpers/i18n';
import HeaderRightMenu from '../components/HeaderRightMenu';
import HeaderLogoMenu from '../components/HeaderLogoMenu';
import HeaderDrawerToogleMenu from '../components/HeaderDrawerToogleMenu';
import Loader from '../components/loaders/Loader';
import AfiniText from '../components/library/AfiniText';

const Stack = createStackNavigator();

const HomeStack = () => {
  return (
    <Stack.Navigator
      initialRouteName="HomeScreen"
      screenOptions={{
        headerTintColor: '#121212',
        headerStyle: {
          height: 85,
          borderBottomColor: '#E1E1E1',
          borderBottomWidth: 1,
        },
        headerTitleAlign: 'left',
        headerLeft: () => <HeaderDrawerToogleMenu />,
        headerRight: () => <HeaderRightMenu />,
      }}>
      <Stack.Screen
        component={HomeScreen}
        name="HomeScreen"
        options={{ headerTitle: (props: any) => <AfiniText>Afini</AfiniText> }}
      />

      <Stack.Screen
        component={ActivitiesStack}
        name="Activities"
        options={{ headerShown: false }}
      />

      <Stack.Screen
        component={ConfigurationStack}
        name="Configuration"
        options={{ headerShown: false }}></Stack.Screen>

      <Stack.Screen
        component={RegisterChildScreen}
        name="RegisterChild"
        options={{ headerShown: false }}></Stack.Screen>

      <Stack.Screen
        component={PostsStack}
        name="Posts"
        options={{ headerShown: false }}></Stack.Screen>

      <Stack.Screen
        component={PostDetailScreen}
        name="PostDetailScreen"
        options={{ headerShown: false }}></Stack.Screen>

      <Stack.Screen
        component={PostListScreen}
        name="PostListScreen"
        options={{
          headerShown: false,
        }}></Stack.Screen>

      <Stack.Screen
        component={ActivityDetailScreen}
        name="ActivityDetailScreen"
        options={{ headerShown: false }}></Stack.Screen>

      <Stack.Screen
        component={ActivitiesMainScreen}
        name="ActivitiesMainScreen"
        options={{ headerShown: false }}></Stack.Screen>

      <Stack.Screen
        component={LogoutScreen}
        name="LogoutScreen"
        options={{ headerShown: false }}></Stack.Screen>

      {/* Kids profiles - confirmed used */}
      <Stack.Screen
        component={ProfileStack}
        name={i18n.t('bottom_tabs.profile')}
        options={{ headerShown: false }}></Stack.Screen>
    </Stack.Navigator>
  );
};

export default HomeStack;
