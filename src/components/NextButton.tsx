import React from 'react';
import { View, StyleSheet } from 'react-native';
import { colors } from '../helpers/colors';
import i18n from '../helpers/i18n';
import AfiniText from './library/AfiniText';

const NextButton = () => {
  return (
    <View style={styles.container}>
      <AfiniText style={styles.text}>{i18n.t('siguiente')}</AfiniText>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.accent,
    padding: 10,
    borderRadius: 10,
    alignItems: 'center',
    shadowColor: '#333',
    shadowOpacity: 0.3,
    elevation: 5,
  },
  text: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default NextButton;
