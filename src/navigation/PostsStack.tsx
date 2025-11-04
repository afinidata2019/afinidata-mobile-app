import React from 'react';
import PostListScreen from '../screens/posts/PostListScreen';
import { createStackNavigator } from '@react-navigation/stack';
import PostDetailScreen from '../screens/posts/PostDetailScreen';

const Stack = createStackNavigator();

const PostsStack = () => {
  return (
    <Stack.Navigator
      initialRouteName="PostListScreen"
      screenOptions={{
        headerTintColor: 'white',
        headerStyle: {
          backgroundColor: '#a1c661',
        },
        headerTitleAlign: 'center',
      }}>
      <Stack.Screen
        component={PostListScreen}
        name="PostListScreen"
        options={{
          headerShown: false,
        }}></Stack.Screen>

      <Stack.Screen
        component={PostDetailScreen}
        name="PostDetailScreen"
        options={{
          headerShown: false,
        }}></Stack.Screen>
    </Stack.Navigator>
  );
};

export default PostsStack;
