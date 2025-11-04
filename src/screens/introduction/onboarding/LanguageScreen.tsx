import React from 'react';
import { View, SafeAreaView, StyleSheet, Image, TouchableOpacity, Alert } from 'react-native';
import AfiniButton from '../../../components/library/AfiniButton';
import HeaderTitle from '../../../components/library/HeaderTitle';
import { colorsPallete } from '../../../theme/colors';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { useNavigation } from '@react-navigation/native';
import i18n from '../../../helpers/i18n';
import AfiniText from '../../../components/library/AfiniText';
import { Ionicons } from '@expo/vector-icons';

const LanguageScreen = () => {
  const navigation = useNavigation();

  const handleChangeLang = async (lang: 'es' | 'en' | 'pt') => {
    i18n.locale = lang;
    Alert.alert(i18n.t('language_updated'));
  };

  const handleNext = () => {
    navigation.navigate('OnboardingPageTwo');
  };

  return (
    <View style={{ flex: 1 }}>
      <HeaderTitle
        backUrl="OnboardingPageOne"
        title={i18n.t('title_choose_lang')}
        bgColor="#97c050"
        bubbleColor="#b6db74"
      />
      <View style={styles.root}>
        <AfiniText style={styles.title}>{i18n.t('title_choose_lang')}</AfiniText>
        <View style={styles.row}>
          <View style={styles.colLeft}>
            <Image
              source={require('../../../../assets/languages/spanish.png')}
              style={styles.image}
              resizeMode="contain"
            />
          </View>
          <View style={styles.colRight}>
            <TouchableOpacity
              style={styles.button}
              onPress={() => handleChangeLang('es')}
              activeOpacity={0.8}>
              <AfiniText style={styles.buttonText}>
                {i18n.currentLocale() === 'es' && (
                  <Ionicons size={22} color="green" name="checkmark-circle" />
                )}{' '}
                {i18n.t('change_language_screen_espanol')}
              </AfiniText>
            </TouchableOpacity>
          </View>
        </View>
        <View style={styles.row}>
          <View style={styles.colLeft}>
            <Image
              source={require('../../../../assets/languages/usa.png')}
              style={styles.image}
              resizeMode="contain"
            />
          </View>
          <View style={styles.colRight}>
            <TouchableOpacity
              style={styles.button}
              onPress={() => handleChangeLang('en')}
              activeOpacity={0.8}>
              <AfiniText style={styles.buttonText}>
                {i18n.currentLocale() === 'en' && (
                  <Ionicons size={22} color="green" name="checkmark-circle" />
                )}{' '}
                {i18n.t('change_language_screen_ingles')}
              </AfiniText>
            </TouchableOpacity>
          </View>
        </View>
        <AfiniButton title={i18n.t('siguente')} onPress={handleNext} mt={30} />
        <AfiniText
          style={{
            color: colorsPallete.afiniGrey2,
            textAlign: 'center',
            marginTop: 20,
          }}>
          {i18n.currentLocale().toLocaleUpperCase()}
        </AfiniText>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  colRight: {
    flex: 2,
    marginRight: 20,
  },
  colLeft: {
    flex: 1,
  },
  button: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    backgroundColor: 'white',
    borderRadius: 100,
    borderColor: colorsPallete.afiniGrey2,
    borderWidth: 1,
    padding: 10,
  },
  image: {
    width: 50,
    justifyContent: 'center',
    alignSelf: 'center',
  },
  title: {
    fontSize: hp('2.2%'),
    marginBottom: 30,
    textAlign: 'center',
  },
  buttonText: {
    textAlign: 'center',
    fontSize: hp('2%'),
  },
});

export default LanguageScreen;
