import React from 'react';
import { View, Image, Dimensions, StyleSheet } from 'react-native';

interface Props {
  version: 'v1' | 'v2';
  marginTop?: number;
  style?: any;
}

const imageVersion1 = require('../../assets/logo/afini-logo.png');
const imageVersion2 = require('../../assets/afini-logo-v3.png');

const Logo = ({ version, marginTop = 50, style = {} }: Props) => {
  return (
    <View style={{ ...styles.boxImage, marginTop }}>
      <Image
        source={version === 'v1' ? imageVersion1 : imageVersion2}
        style={version === 'v1' ? styles.image1 : styles.image2}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  boxImage: {
    marginTop: 50,
    alignItems: 'center',
  },
  image2: {
    width: 150,
    height: 75,
  },
  image1: {
    width: Dimensions.get('window').width * 0.9,
  },
});

export default Logo;
