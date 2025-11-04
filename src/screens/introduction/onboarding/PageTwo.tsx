import React, { useEffect } from 'react';
import { View, StyleSheet, Image, TouchableOpacity, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AfiniButton from '../../../components/library/AfiniButton';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { useNavigation } from '@react-navigation/core';
import i18n from '../../../helpers/i18n';
import AfiniText from '../../../components/library/AfiniText';
import { colorsPallete } from '../../../theme/colors';
import { ScrollView } from 'react-native-gesture-handler';

const PageTwo = () => {
  const navigation = useNavigation();

  const goToLogin = () => {
    navigation.navigate('RegisterScreen');
  };

  useEffect(() => {
    // TODO: register interaction onboarding_intro_pageTwo
  }, []);

  const handleSkip = () => {
    navigation.navigate('RegisterScreen');
  };

  return (
    <SafeAreaView style={styles.root}>
      <ScrollView>
        <View style={styles.gifContainer}>
          <Image
            source={require('../../../../assets/animated-items/activities.gif')}
            style={{ width: wp('30%'), height: hp('25%'), aspectRatio: 1 }}
          />
        </View>
        <View style={styles.explanationContainer}>
          <View style={styles.textContainer}>
            <View style={styles.titleContainer}>
              <Text style={styles.title}> {i18n.t('page_two_screen_title')} </Text>
            </View>
            <View style={styles.subtitleContainer}>
              <AfiniText style={styles.subtitle}>
                {' '}
                {i18n.t('page_two_screen_description')}{' '}
              </AfiniText>
            </View>
          </View>
          <View style={styles.buttonContainer}>
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
              <AfiniButton
                mt={10}
                onPress={goToLogin}
                title={i18n.t('register_screen_comencemos')}
                bgColor={'white'}
                borderColor="white"
                fontColor={colorsPallete.afiniPurple2}
                buttonWidth={0.4}
                buttonHeight={0.06}
                shadowOpacity={0.15}
                shadowRadius={0.2}
                fontSize={hp('2.2')}
              />
              <TouchableOpacity onPress={handleSkip}>
                <AfiniText style={styles.subtext}> {i18n.t('page_two_screen_skip')} </AfiniText>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  root: {
    backgroundColor: 'white',
    marginTop: hp('15%'),
  },
  gifContainer: {
    alignItems: 'center',
  },
  textContainer: {
    width: wp('85%'),
    alignSelf: 'center',
  },
  buttonContainer: {
    marginTop: 20,
    marginHorizontal: wp('10%'),
    flexDirection: 'row',
  },
  explanationContainer: {
    backgroundColor: colorsPallete.afiniPurple2,
    borderTopLeftRadius: wp('25%'),
    borderTopRightRadius: wp('25%'),
    height: hp('80%'),
  },
  titleContainer: {
    marginTop: hp('10%'),
  },
  title: {
    textAlign: 'center',
    color: 'white',
    fontSize: hp('3.4%'),
    fontFamily: 'Montserrat_600SemiBold',
  },
  subtitleContainer: {
    paddingVertical: 10,
  },
  circle: {
    backgroundColor: colorsPallete.afiniPurple2,
    width: wp('20%'),
    height: wp('20%'),
    borderRadius: wp('20%'),
  },
  imageContainer: {
    flex: 3,
    alignItems: 'center',
    padding: 20,
  },
  subtitle: {
    color: 'white',
    fontSize: hp('2.5%'),
    textAlign: 'center',
  },
  optionContainer: {
    flexDirection: 'column',
    paddingVertical: 10,
  },
  subtext: {
    color: 'white',
    fontSize: hp('2.3%'),
    paddingTop: hp('2%'),
    paddingRight: wp('5%'),
  },
});
export default PageTwo;
