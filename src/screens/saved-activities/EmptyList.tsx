import React from 'react';
import { StyleSheet, View } from 'react-native';
import 'moment/locale/es';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import i18n from '../../helpers/i18n';
import AfiniText from '../../components/library/AfiniText';

const EmptyList = () => {
  return (
    <View style={styles.root}>
      <AfiniText style={styles.text}>
        {i18n.t('empty_list_no_tiene_actividades_guardadas')}
      </AfiniText>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: hp('2.5%'),
    fontWeight: '600',
  },
});

export default EmptyList;
