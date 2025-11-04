import React from 'react';
import { Text } from 'react-native';

export default (props: any) => {
  const defaultStyle = { fontFamily: 'Montserrat_400Regular' };
  const incomingStyle = Array.isArray(props.style) ? props.style : [props.style];
  return <Text {...props} style={[defaultStyle, ...incomingStyle]} />;
};
