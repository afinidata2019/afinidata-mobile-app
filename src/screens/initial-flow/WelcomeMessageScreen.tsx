import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { View, Image, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AfiniButton from '../../components/library/AfiniButton';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { colorsPallete } from '../../theme/colors';
import i18n from '../../helpers/i18n';
import AfiniText from '../../components/library/AfiniText';
import { useChildren } from '../../context/ChildrenContext';
import { useUser } from '../../context/UserContext';

const WelcomeMessageScreen = () => {
  const { activeChild } = useChildren();
  const { finishLogIn } = useUser();
  const navigation = useNavigation();

  const handleAddChild = async () => {
    // @ts-ignore
    navigation.navigate('MeetYourChildScreen');
  };

  const finishRegistration = async () => {
    // @ts-ignore
    finishLogIn();
  };

  return (
    <SafeAreaView style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <View style={styles.parent}>
        <Image source={require('../../../assets/animated-items/baby.gif')} style={styles.image} />
        <Image source={require('../../../assets/icons/confeti.png')} style={styles.image2} />
      </View>

      <View>
        <AfiniText style={styles.title}>{i18n.t('felicidades_registro')}</AfiniText>
        <AfiniText style={styles.name}>{activeChild?.name}</AfiniText>
      </View>

      <AfiniButton title={i18n.t('continuar')} onPress={finishRegistration} />

      <AfiniButton
        title={i18n.t('welcome_message_screen_regitrar_otro_nino')}
        mt={10}
        onPress={handleAddChild}
        bgColor="white"
        fontColor="#a5a5a5"
        borderColor="#a5a4a5"
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  title: {
    color: colorsPallete.afiniBlue,
    fontWeight: '400',
    fontSize: hp('2.3%'),
    marginBottom: 5,
    marginTop: 25,
    paddingHorizontal: wp('5%'),
  },
  name: {
    color: colorsPallete.afiniDark,
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: hp('6%'),
    marginBottom: 30,
  },
  image: {
    position: 'absolute',
    width: wp('65%'),
    height: hp('18%'),
    top: hp('18%'),
    left: wp('6%'),
  },
  image2: {
    position: 'relative',
    width: wp('80%'),
    height: hp('50%'),
  },
  parent: {
    position: 'relative',
    top: 0,
    left: 0,
  },
});

export default WelcomeMessageScreen;
