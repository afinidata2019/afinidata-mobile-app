import React from 'react';
import { colorsPallete } from '../../theme/colors';
import { View, StyleSheet } from 'react-native';
import i18n from '../../helpers/i18n';
import AfiniText from './AfiniText';

const OfflineText = () => {
  return (
    <View
      style={{
        ...styles.offlineContainer,
        backgroundColor: colorsPallete.afiniPurple,
      }}>
      <AfiniText style={styles.offlineText}>{i18n.t('offline_text_estas_offline')}</AfiniText>
    </View>
  );
};

const styles = StyleSheet.create({
  offlineContainer: {
    height: 40,
    backgroundColor: colorsPallete.afiniBlue2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  offlineText: {
    fontSize: 16,
    color: 'white',
    textTransform: 'uppercase',
    fontWeight: '700',
  },
});

export default OfflineText;
