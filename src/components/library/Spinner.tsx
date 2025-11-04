import React from 'react';
import { ActivityIndicator, Dimensions, View } from 'react-native';

type Props = {
  visible?: boolean;
};

const { width, height } = Dimensions.get('window');

const Spinner = ({ visible }: Props) => {
  if (!visible) {
    return null;
  }

  return (
    <View
      style={{
        position: 'absolute',
        top: 0,
        right: 0,
        width,
        height,
        justifyContent: 'center',
        backgroundColor: 'rgba(0,0,0,0.25)',
        zIndex: 999,
      }}>
      <ActivityIndicator size={70} color="#644794" />
    </View>
  );
};

export default Spinner;
