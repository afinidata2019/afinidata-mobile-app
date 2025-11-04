import React from 'react';
import { View, ActivityIndicator } from 'react-native';
import { colors } from '../helpers/colors';

const LoaderSaving = () => {
  return (
    <View
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        top: 0,
        bottom: 0,
        alignItems: 'center',
        justifyContent: 'center',
      }}>
      <ActivityIndicator size={80} color={colors.afini} />
    </View>
  );
};

export default LoaderSaving;
