import React from 'react';
import { View } from 'react-native';

type PropsT = {
  cords: {
    top?: number;
    bottom?: number;
    left?: number;
    right?: number;
  };
  w: number;
  h: number;
  borderRadius: number;
  borderWidth?: number;
  bgColor?: string;
  borderColor?: string;
};

const FloatingBubble = ({
  cords,
  w,
  h,
  borderRadius,
  borderWidth = 0,
  bgColor = 'white',
  borderColor,
}: PropsT) => {
  return (
    <View
      style={{
        position: 'absolute',
        backgroundColor: bgColor,
        width: w,
        height: h,
        borderRadius: borderRadius,
        borderWidth: borderWidth,
        borderColor: borderColor,
        ...cords,
      }}
    />
  );
};

export default FloatingBubble;
