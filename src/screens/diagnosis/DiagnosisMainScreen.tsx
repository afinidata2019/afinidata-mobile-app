import React, { useEffect, useState } from 'react';
import { View, StyleSheet, Image, ScrollView } from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { colorsPallete } from '../../theme/colors';
import AfiniAppHeader from '../../components/library/AfiniAppHeader';
import i18n from '../../helpers/i18n';
import Diagnosis from '../../components/Diagnosis';
import AfiniText from '../../components/library/AfiniText';
import { useChildren } from '../../context/ChildrenContext';

const DiagnosisMainScreen = () => {
  const { activeChild } = useChildren();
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
          </View>
          <View style={{ padding: 20 }}>
            <Diagnosis />
          </View>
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
  text: {
    padding: wp('7%'),
    fontSize: hp('2%'),
    textAlign: 'center',
    color: colorsPallete.afiniDark,
  },
});

export default DiagnosisMainScreen;
