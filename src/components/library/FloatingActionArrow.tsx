import React from 'react';
import { TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

type PropsT = {
  onPress: () => void;
  top?: any;
  left?: any;
  color?: '#a5a5a5' | 'white';
  direction?: 'arrow-back' | 'arrow-forward';
};
const FloatingActionArrow = ({
  onPress,
  top = hp('5%'),
  left = wp('5%'),
  color = '#a5a5a5',
  direction = 'arrow-back',
}: PropsT) => {
  return (
    <TouchableOpacity
      style={{
        position: 'absolute',
        top,
        left,
        zIndex: 999,
      }}
      activeOpacity={0.5}
      onPress={onPress}>
      <Ionicons name={direction} size={hp('5%')} color={color} />
    </TouchableOpacity>
  );
};

export default FloatingActionArrow;
