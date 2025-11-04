import { useNavigation } from '@react-navigation/native';
import React, { useEffect, useState } from 'react';
import { View, StyleSheet, Image, ScrollView } from 'react-native';
import AfiniButton from '../../components/library/AfiniButton';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { colorsPallete } from '../../theme/colors';
import AfiniAppHeader from '../../components/library/AfiniAppHeader';
import AsyncStorage from '@react-native-async-storage/async-storage';
import i18n from '../../helpers/i18n';
import AfiniText from '../../components/library/AfiniText';
import { useChildren } from '../../context/ChildrenContext';

const WelcomeDiagnosisScreen = () => {
  const navigation = useNavigation();
  const { activeChild } = useChildren();

  const goToQuestionScreen = async () => {
    navigation.navigate('QuestionScreen');
  };

  return (
    <View style={{ flex: 1 }}>
      <AfiniAppHeader />

      <View style={styles.rootContainer}>
        <View style={styles.imageContainer}>
          <Image source={require('../../../assets/baby/boy-neutro.png')} style={styles.image} />
        </View>

        <ScrollView>
          <View style={styles.textContainer}>
            <AfiniText style={styles.title}>
              {i18n.t('welcome_diagnosis_screen_descubramos_etapa_de')}
            </AfiniText>
            <AfiniText style={styles.title}>
              {i18n.t('welcome_diagnosis_screen_desarrollo_de')}{' '}
              <AfiniText style={styles.span}>{activeChild?.name}</AfiniText>!
            </AfiniText>
            <AfiniText style={styles.text}>
              {i18n.t('welcome_diagnosis_screen_instrucciones_diagnóstico')}
            </AfiniText>
          </View>
          <AfiniButton onPress={goToQuestionScreen} title={i18n.t('siguiente')} mt={20} />
        </ScrollView>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  rootContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  imageContainer: {
    alignItems: 'center',
    marginBottom: hp('5%'),
    marginTop: hp('3%'),
  },
  image: {
    width: wp('55%'),
    height: hp('25%'),
    aspectRatio: 1,
  },
  image2: {
    width: wp('60%'),
    height: hp('15%'),
  },
  textContainer: {
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: hp('3.5%'),
    fontWeight: 'bold',
    color: 'white',
  },
  headerSubtitle: {
    fontSize: hp('2.5%'),
    fontWeight: '100',
    color: 'white',
  },
  title: {
    fontSize: hp('3%'),
    lineHeight: hp('3.5%'),
    fontWeight: 'bold',
    color: colorsPallete.afiniDark,
  },
  span: {
    fontWeight: 'bold',
    color: colorsPallete.afiniBlue2,
  },
  pequeName: {
    fontWeight: 'bold',
    color: colorsPallete.afiniBlue2,
    fontSize: hp('2.5%'),
  },
  text: {
    padding: wp('7%'),
    fontSize: hp('2%'),
    textAlign: 'center',
    color: colorsPallete.afiniDark,
  },
});

export default WelcomeDiagnosisScreen;
