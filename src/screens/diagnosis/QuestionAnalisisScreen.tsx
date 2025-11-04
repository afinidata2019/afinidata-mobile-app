import React, { useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
import { View, Image, StyleSheet, BackHandler } from 'react-native';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { colorsPallete } from '../../theme/colors';
import i18n from '../../helpers/i18n';
import AfiniText from '../../components/library/AfiniText';
import { useChildren } from '../../context/ChildrenContext';

const QuestionAnalisisScreen = () => {
  const navigation = useNavigation();
  const { activeChild } = useChildren();
  useEffect(() => {
    const backHandler = BackHandler.addEventListener('hardwareBackPress', () => true);
    return () => backHandler.remove();
  }, []);

  useEffect(() => {
    // Report interaction to Mobile App Backend: Open Analisis Screen
    // TODO: register interaction assesment_finish
    setTimeout(() => {
      navigation.navigate('ShowStageScreen');
    }, 5000);
  }, []);

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Image
        source={require('../../../assets/animated-items/battery.gif')}
        style={{ width: 200, height: 200, transform: [{ rotate: '-25deg' }] }}
      />
      <AfiniText style={styles.text}>
        {i18n.t('question_analisis_screen_estoy_analizando_tus')}
      </AfiniText>
      <AfiniText style={styles.text}>
        {i18n.t('question_analisis_screen_respuesta_para_descubrir')}
      </AfiniText>
      <AfiniText style={styles.text}>
        {i18n.t('question_analisis_screen_la_etapa_de_desarrollo_en')}
      </AfiniText>
      <AfiniText style={styles.text}>
        {i18n.t('question_analisis_screen_la_que_se_encuentra', { name: activeChild?.name })}
      </AfiniText>
    </View>
  );
};

const styles = StyleSheet.create({
  text: {
    textAlign: 'center',
    fontSize: hp('3%'),
    color: colorsPallete.afiniBlue2,
    fontWeight: '600',
  },
});

export default QuestionAnalisisScreen;
