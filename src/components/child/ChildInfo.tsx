import React from 'react';
import { View, StyleSheet, Image } from 'react-native';
import { colorsPallete } from '../../theme/colors';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import i18n from '../../helpers/i18n';
import AfiniText from '../library/AfiniText';
import { useChildren } from '../../context/ChildrenContext';

const ChildInfo = () => {
  const { activeChildMonths, activeChild } = useChildren();
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Image
        source={require('../../../assets/animated-items/baby_animated.gif')}
        style={{ width: 150, height: 100 }}
      />

      <AfiniText style={styles.childName}>{activeChild?.name}</AfiniText>
      <AfiniText style={styles.subtitle}>
        {activeChildMonths()} {i18n.t('meses')}
      </AfiniText>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    flexDirection: 'row',
    padding: wp('1%'),
  },
  childName: {
    textAlign: 'center',
    fontSize: hp('3%'),
    fontWeight: 'bold',
    textTransform: 'capitalize',
    color: colorsPallete.afiniDark,
    fontFamily: 'Montserrat_400Regular',
  },
  subtitle: {
    fontSize: hp('2%'),
    fontWeight: '400',
    color: colorsPallete.afiniDark,
    textAlign: 'center',
    fontFamily: 'Montserrat_400Regular',
  },
});

export default ChildInfo;
