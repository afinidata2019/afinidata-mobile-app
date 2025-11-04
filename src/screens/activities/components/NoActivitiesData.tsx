import React from 'react';
import { View, Text } from 'react-native';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import i18n from '../../../helpers/i18n';

const NoActivitiesData = () => {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: hp('3%') }}>{i18n.t('no_hay_actividades')}</Text>
    </View>
  );
};

export default NoActivitiesData;
