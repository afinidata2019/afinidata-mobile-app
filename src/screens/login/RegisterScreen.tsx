import { StyleSheet, View, Dimensions, ScrollView, Text } from 'react-native';
import { Keyboard } from 'react-native';
import React, { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import AfiniButton from '../../components/library/AfiniButton';
import { colorsPallete } from '../../theme/colors';
import i18n from '../../helpers/i18n';
import AfiniTextInput from '../../components/library/AfiniTextInput';
import HeaderLoginTitle from '../../components/library/HeaderLoginTitle';
import { useUser } from '../../context/UserContext';

const RegisterScreen = () => {
  const navigation = useNavigation();
  const [name, setName] = useState('');
  const { saveUserData } = useUser();

  const saveUser = async () => {
    saveUserData({ name: name });
    navigation.navigate('MeetYourChildScreen');
  };

  return (
    <SafeAreaView style={styles.root}>
      <ScrollView>
        <HeaderLoginTitle
          title={i18n.t('crear_mi_cuenta')}
          bgColor={colorsPallete.afiniPurple2}
          imageId={0}
          hideBackButton={false}
        />
        <View style={styles.explanationContainer}>
          <View style={styles.textContainer}>
            <Text style={styles.subtitle}>{i18n.t('register_screen_comencemos')}</Text>
            <View style={{ flex: 1, alignItems: 'center', marginTop: 5 }}>
              <View style={styles.row}>
                <View>
                  <AfiniTextInput
                    style={styles.input}
                    placeholder={i18n.t('escribe_tu_nombre_encargado')}
                    value={name}
                    onChangeText={setName}
                    onSubmitEditing={Keyboard.dismiss}
                  />
                </View>
              </View>
              <View>
                <AfiniButton
                  mt={10}
                  title={i18n.t('register_screen_crear_cuenta')}
                  onPress={saveUser}
                  bgColor={colorsPallete.afiniPurple2}
                  borderColor={colorsPallete.afiniPurple2}
                  disabled={name === ''}
                />
              </View>
            </View>
            {/* <View style={{ paddingTop: hp('5%') }}>
              <AfiniText style={styles.text2}>
                {i18n.t('register_screen_ya_tienes_cuenta')}
              </AfiniText>
              <View>
                <TouchableOpacity
                  onPress={() => navigation.navigate('LoginWithEmailScreen')}
                  activeOpacity={0.5}>
                  <AfiniText style={styles.button2}>{i18n.t('ingresar')}</AfiniText>
                </TouchableOpacity>
              </View>
              <View style={{ height: 50 }} />
            </View> */}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  root: {
    backgroundColor: colorsPallete.afiniPurple2,
  },
  row: {
    marginVertical: 5,
  },
  error: {
    color: colorsPallete.error,
    marginBottom: 5,
  },
  explanationContainer: {
    backgroundColor: 'white',
    borderTopLeftRadius: wp('15%'),
    borderTopRightRadius: wp('15%'),
  },
  textContainer: {
    width: wp('80%'),
    alignSelf: 'center',
  },
  subtitle: {
    color: 'black',
    fontFamily: 'Montserrat_600SemiBold',
    fontSize: hp('3%'),
    textAlign: 'left',
    paddingTop: hp('3%'),
  },
  optionContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: hp('1%'),
    paddingHorizontal: wp('15%'),
  },
  input: {
    height: hp('7%'),
    borderRadius: 10,
    backgroundColor: colorsPallete.afiniSoftGrey,
    paddingLeft: 15,
    width: Dimensions.get('window').width * 0.8,
    fontSize: hp('1.9%'),
    textAlign: 'left',
  },
  text2: {
    color: colorsPallete.afiniDark,
    fontSize: hp('2%'),
    textAlign: 'center',
  },
  button2: {
    marginTop: 10,
    color: colorsPallete.afiniBlue,
    fontSize: hp('2.4%'),
    textAlign: 'center',
  },
});

export default RegisterScreen;
