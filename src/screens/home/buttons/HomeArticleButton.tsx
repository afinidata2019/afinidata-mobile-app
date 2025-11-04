import React from 'react';
import { Alert, View, TouchableOpacity, StyleSheet } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { useNavigation } from '@react-navigation/native';
import i18n from '../../../helpers/i18n';
import { colorsPallete } from '../../../theme/colors';
import { Ionicons } from '@expo/vector-icons';
import AfiniBubbleBottom from '../../../components/library/AfiniBubbleBottom';
import AfiniText from '../../../components/library/AfiniText';

const HomeArticleButton = () => {
  const navigation = useNavigation();

  const handleGoToArticles = async () => {
    try {
      // TODO: register interaction article_from_home
      navigation.navigate('Posts');
    } catch (e) {
      Alert.alert(i18n.t('milestone_completed_oops_intente_de_nuevo'));
    }
  };

  return (
    <View style={styles.root}>
      <TouchableOpacity
        style={styles.activity_area}
        onPress={handleGoToArticles}
        activeOpacity={0.9}>
        <AfiniText style={styles.title}>
          {i18n.t('home_article_button_descubre_con_afini')}
        </AfiniText>
        <AfiniText style={styles.description}>
          {i18n.t('home_article_button_descripcion_descubre_con_afini')}
        </AfiniText>
        <Ionicons name="arrow-forward-outline" size={hp('5%')} color="white" />
        <AfiniBubbleBottom bgColor="rgba(255,255,255,0.3)" />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    paddingHorizontal: wp('2%'),
  },
  activity_area: {
    backgroundColor: colorsPallete.afiniGreen,
    borderColor: colorsPallete.afiniGreen,
    width: wp('88%'),
    height: hp('17%'),
    alignSelf: 'center',
    borderRadius: 10,
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 10,
    paddingLeft: wp('3%'),
    overflow: 'hidden',
  },
  title: {
    color: 'white',
    fontFamily: 'Montserrat_400Regular',
    fontSize: hp('1.9%'),
    paddingTop: hp('2%'),
    fontWeight: 'bold',
    textAlign: 'left',
    width: wp('50%'),
  },
  description: {
    color: 'white',
    fontFamily: 'Montserrat_400Regular',
    fontSize: hp('1.3%'),
    textAlign: 'left',
    width: wp('38%'),
    marginTop: 5,
  },
  image: {
    width: wp('25%'),
    height: hp('18%'),
    alignSelf: 'flex-end',
    position: 'absolute',
    right: wp('5%'),
  },
  arrow: {},
});

export default HomeArticleButton;
