import React from 'react';
import { View, StyleSheet } from 'react-native';
import { colorsPallete } from '../../theme/colors';
import LoaderIndicator from './LoaderIndicator';

const LoaderOpacity = () => {
  return (
    <View style={styles.root}>
      <View style={styles.loaderContainer}>
        <LoaderIndicator color={colorsPallete.afiniPurple} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    width: '100%',
    height: '100%',
    position: 'absolute',
    top: 0,
    left: 0,
    backgroundColor: 'rgba(255,255,255,0.5)',
    zIndex: 999,
    borderRadius: 8,
  },
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default LoaderOpacity;
