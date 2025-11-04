import React from 'react';
import { StyleSheet, View } from 'react-native';

interface Props {
  bgColor: string;
}

const AfiniBubbleBottom = ({ bgColor }: Props) => {
  return (
    <>
      <View style={{ ...styles.bubbleSmall, backgroundColor: bgColor }} />
      <View style={{ ...styles.bubbleLarge, backgroundColor: bgColor }} />
    </>
  );
};

const styles = StyleSheet.create({
  bubbleLarge: {
    position: 'absolute',
    width: 65,
    height: 65,
    bottom: -30,
    right: -20,
    borderRadius: 100,
  },
  bubbleSmall: {
    width: 7,
    height: 7,
    position: 'absolute',
    bottom: 15,
    right: 50,
    borderRadius: 16,
  },
});

export default AfiniBubbleBottom;
