import { useNavigation } from '@react-navigation/core';
import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { colorsPallete } from '../../theme/colors';
import { Ionicons } from '@expo/vector-icons';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import i18n from '../../helpers/i18n';
import AfiniText from './AfiniText';

type PropsT = {
  title?: string;
  subtitle?: string;
  bgColor?: string;
  backUrl?: string;
  showBackButton?: boolean;
};

const AfiniAppHeader = ({
  title = i18n.t('afini_app_header_logros'),
  subtitle = i18n.t('afini_app_header_logros'),
  bgColor = colorsPallete.afiniBlue2,
  backUrl = 'HomeScreen',
  showBackButton = true,
}: PropsT) => {
  const navigation = useNavigation();

  return (
    <View
      style={{
        ...styles.rootContainer,
        backgroundColor: bgColor,
      }}>
      <View style={styles.arrowContainer}>
        {showBackButton && (
          <TouchableOpacity activeOpacity={0.5} onPress={() => navigation.navigate('MainScreen')}>
            <Ionicons name="arrow-back-outline" size={hp('5%')} color="white" />
          </TouchableOpacity>
        )}
      </View>
      <View style={styles.titleContainer}>
        <AfiniText style={styles.headerTitle}>{title}</AfiniText>
        <AfiniText style={styles.headerSubtitle}>{subtitle}</AfiniText>
      </View>
      <View style={styles.infoButtonContainer} />
    </View>
  );
};

const styles = StyleSheet.create({
  rootContainer: {
    flexDirection: 'row',
    height: hp('15%'),
    justifyContent: 'center',
    alignItems: 'center',
    borderBottomRightRadius: 15,
    borderBottomLeftRadius: 15,
  },
  arrowContainer: {
    flex: 1,
    alignItems: 'center',
  },
  titleContainer: {
    flex: 2.5,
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
  infoButtonContainer: {
    flex: 1,
    alignItems: 'center',
  },
});

export default AfiniAppHeader;
