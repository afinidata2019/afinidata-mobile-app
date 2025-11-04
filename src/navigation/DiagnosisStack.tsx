import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import WelcomeDiagnosisScreen from '../screens/diagnosis/WelcomeDiagnosisScreen';
import QuestionAnalisisScreen from '../screens/diagnosis/QuestionAnalisisScreen';
import ShowStageScreen from '../screens/diagnosis/ShowStageScreen';
import ReportScreen from '../screens/diagnosis/ReportScreen';
import QuestionScreenV2 from '../screens/diagnosis/QuestionScreenV2';
import DiagnosisMainScreen from '../screens/diagnosis/DiagnosisMainScreen';

const Stack = createStackNavigator();

const DiagnosisStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        cardStyle: {
          backgroundColor: 'white',
        },
      }}
      initialRouteName="MainScreen">
      {/* Main diagnosis menu send to welcome screen or report screen */}
      <Stack.Screen component={DiagnosisMainScreen} name="MainScreen"></Stack.Screen>

      {/* Pre question screen */}
      <Stack.Screen component={WelcomeDiagnosisScreen} name="WelcomeDiagnosis"></Stack.Screen>

      {/* Question screen */}
      <Stack.Screen component={QuestionScreenV2} name="QuestionScreen"></Stack.Screen>

      {/* loading screen after questions */}
      <Stack.Screen component={QuestionAnalisisScreen} name="QuestionAnalisisScreen"></Stack.Screen>

      {/* After loading screen we show stage screen */}
      <Stack.Screen component={ShowStageScreen} name="ShowStageScreen"></Stack.Screen>

      {/* Current report screen */}
      <Stack.Screen component={ReportScreen} name="ReportScreen"></Stack.Screen>
    </Stack.Navigator>
  );
};

export default DiagnosisStack;
