import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import RegisterScreen from '../screens/login/RegisterScreen';
import MeetYourChildScreen from '../screens/initial-flow/MeetYourChildScreen';
import WelcomeMessageScreen from '../screens/initial-flow/WelcomeMessageScreen';
import useFirstLauch from '../hooks/useFirstLauch';
import Loader from '../components/loaders/Loader';
import PageOne from '../screens/introduction/onboarding/PageOne';
import PageTwo from '../screens/introduction/onboarding/PageTwo';
import LanguageScreen from '../screens/introduction/onboarding/LanguageScreen';

const Stack = createStackNavigator();

const LoginStack = () => {
  const { loading, firstLaunch } = useFirstLauch();

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        cardStyle: {
          backgroundColor: 'white',
        },
        headerTitleStyle: {
          fontFamily: 'Montserrat_400Regular',
        },
      }}>
      {loading ? (
        <Stack.Screen component={Loader} name="LoaderScreen"></Stack.Screen>
      ) : (
        !firstLaunch && (
          <>
            <Stack.Screen component={PageOne} name="OnboardingPageOne"></Stack.Screen>

            <Stack.Screen component={LanguageScreen} name="LanguageScreen"></Stack.Screen>

            <Stack.Screen component={PageTwo} name="OnboardingPageTwo"></Stack.Screen>
          </>
        )
      )}
      <Stack.Screen component={RegisterScreen} name="RegisterScreen"></Stack.Screen>
      <Stack.Screen component={MeetYourChildScreen} name="MeetYourChildScreen"></Stack.Screen>
      <Stack.Screen component={WelcomeMessageScreen} name="WelcomeMessageScreen"></Stack.Screen>
    </Stack.Navigator>
  );
};

export default LoginStack;
