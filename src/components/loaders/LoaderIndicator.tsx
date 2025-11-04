import React from 'react';
import { View, ActivityIndicator } from 'react-native';
import { colorsPallete } from '../../theme/colors';
import AfiniText from '../library/AfiniText';

type LoaderIndicatorProps = {
  text?: string;
  size?: number;
  color?: string;
};

const LoaderIndicator = ({ text, size = 65, color = '#4169e1' }: LoaderIndicatorProps) => {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <ActivityIndicator size={size} color={color} />
      {text && <AfiniText style={{ color: colorsPallete.afiniDark }}>{text}</AfiniText>}
    </View>
  );
};

export default LoaderIndicator;
