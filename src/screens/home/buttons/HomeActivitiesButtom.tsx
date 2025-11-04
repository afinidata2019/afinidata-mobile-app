import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { View, TouchableOpacity, Image, StyleSheet } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import AfiniText from '../../../components/library/AfiniText';
import i18n from '../../../helpers/i18n';
import { colorsPallete } from '../../../theme/colors';

const HomeActivitiesButton = () => {
  const navigation = useNavigation();

  const handleNavigate = () => {
    navigation.navigate('Activities', { screen: 'ActivityMainScreen' });
  };

  return (
    <TouchableOpacity style={styles.root} activeOpacity={0.9} onPress={handleNavigate}>
      <View style={{ flex: 1 }}>
        <AfiniText style={styles.title}>
          {i18n.t('home_programs_partners_nueva_actividad')}{' '}
        </AfiniText>
        <AfiniText style={styles.description}>
          {i18n.t('home_activities_button_descripcion_actividades')}{' '}
        </AfiniText>
        <TouchableOpacity onPress={handleNavigate} activeOpacity={0.8}>
          <View style={styles.continue}>
            <AfiniText style={styles.text}>{i18n.t('home_activities_button_ver_mas')}</AfiniText>
          </View>
        </TouchableOpacity>
      </View>
      <View style={{ flex: 1 }}>
        <Image
          source={require('./../../../../assets/button-tabs/activity.png')}
          style={styles.image}
        />
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  root: {
    flexDirection: 'row',
    flex: 1,
    marginTop: 10,
    marginHorizontal: wp('5.8%'),
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 10,
    backgroundColor: colorsPallete.afiniPurple,
  },
  title: {
    color: 'white',
    fontFamily: 'Montserrat_400Regular',
    fontSize: hp('2.4%'),
    fontWeight: 'bold',
    textAlign: 'left',
    width: wp('50%'),
  },
  description: {
    color: 'white',
    fontFamily: 'Montserrat_400Regular',
    fontSize: hp('1.5%'),
    textAlign: 'left',
    width: wp('50%'),
    marginTop: 5,
    paddingBottom: hp('2%'),
  },
  text: {
    color: 'white',
    fontFamily: 'Montserrat_400Regular',
    textAlign: 'center',
    fontWeight: '500',
  },
  image: {
    width: wp('25%'),
    height: hp('18%'),
    alignSelf: 'flex-end',
    position: 'absolute',
    right: wp('5%'),
  },
  continue: {
    backgroundColor: '#836ba9',
    borderColor: 'red',
    padding: 10,
    borderRadius: 50,
    width: wp('25%'),
    shadowOpacity: 1,
    shadowRadius: 30,
    elevation: 5,
  },
});

export default HomeActivitiesButton;
