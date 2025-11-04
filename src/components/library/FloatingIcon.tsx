import React from 'react';
import { Image } from 'react-native';

type PropsT = {
  cords: {
    top?: number;
    bottom?: number;
    left?: number;
    right?: number;
  };
  w: number;
  h: number;
  uri: any;
};
const FloatingIcon = ({ uri, w, h, cords }: PropsT) => {
  return (
    <Image
      source={uri}
      style={{
        position: 'absolute',
        width: w,
        height: h,
        ...cords,
      }}
    />
  );
};

export default FloatingIcon;
