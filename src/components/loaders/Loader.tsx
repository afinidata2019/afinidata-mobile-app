import React from 'react';
import { ActivityIndicator, View } from 'react-native';
import { colors } from '../../helpers/colors';
import i18n from '../../helpers/i18n';
import AfiniText from '../library/AfiniText';

type PropsI = {
  text?: string;
};

const Loader = ({ text }: PropsI) => {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <ActivityIndicator size={70} color={colors.afiniPurple} />
      <AfiniText style={{ marginTop: 10, fontSize: 22, fontWeight: '600' }}>
        {text || i18n.t('home_screen_cargando')}
      </AfiniText>
    </View>
  );
};

export default Loader;
