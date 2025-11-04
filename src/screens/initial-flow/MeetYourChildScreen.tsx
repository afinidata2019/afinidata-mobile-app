import {
  View,
  StyleSheet,
  Alert,
  Dimensions,
  Platform,
  TouchableOpacity,
  Keyboard,
  TouchableWithoutFeedback,
  ScrollView,
} from 'react-native';
import React, { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import AfiniButton from '../../components/library/AfiniButton';
import { colorsPallete } from '../../theme/colors';
import Spinner from '../../components/library/Spinner';
import { formatDateMysql } from '../../helpers/format-date-mysql';
import DateTimePicker from '@react-native-community/datetimepicker';
import i18n from '../../helpers/i18n';
import AfiniText from '../../components/library/AfiniText';
import AfiniTextInput from '../../components/library/AfiniTextInput';
import HeaderLoginTitle from '../../components/library/HeaderLoginTitle';
import { useChildren } from '../../context/ChildrenContext';

const MeetYourChildScreen = () => {
  const navigation = useNavigation();
  const { addChild, children } = useChildren();
  const [name, setName] = useState('');
  const [bDay, setBday] = useState('');

  const [active, setActive] = useState(false);
  const [show, setShow] = useState(false);
  const [date, setDate] = useState(new Date());
  const curDate = new Date();
  const maximumDate = new Date(curDate.setDate(curDate.getDate() - 1));

  const saveChild = () => {
    addChild({ name: name, bDay: bDay, id: `${name}${bDay}${Date.now()}` });
    setName('');
    setBday('');
    navigation.navigate('WelcomeMessageScreen');
    return;
  };

  return (
    <SafeAreaView style={styles.root}>
      <Spinner visible={active} />
      <ScrollView>
        <HeaderLoginTitle title={i18n.t('registrar_nino')} hideBackButton={true} imageId={1} />
        <View style={styles.explanationContainer}>
          <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <ScrollView>
              <View style={styles.rowInput}>
                <AfiniText style={styles.subtitle}>
                  {i18n.t('meet_your_child_screen_subtitle')}
                </AfiniText>
                <AfiniText style={styles.label}>{i18n.t('nombre_nino')}</AfiniText>
                <AfiniTextInput
                  style={styles.input}
                  placeholder={i18n.t('meet_your_child_screen_ingrese_nombre_nino')}
                  value={name}
                  maxLength={20}
                  onChangeText={setName}
                />
                {name === '' && (
                  <View style={{ marginVertical: 5 }}>
                    <AfiniText style={styles.error}>
                      {i18n.t('meet_your_child_screen_nombre_requerido')}
                    </AfiniText>
                  </View>
                )}
              </View>

              <View
                style={{
                  marginHorizontal: Dimensions.get('window').width * 0.1,
                  marginTop: 22,
                }}>
                <View>
                  <AfiniText style={styles.label}>
                    {i18n.t('meet_your_child_screen_fecha_nacimiento_nino')}
                  </AfiniText>
                  <AfiniText
                    style={{
                      color: colorsPallete.afiniDark,
                      fontSize: hp('2%'),
                      fontWeight: 'bold',
                    }}>
                    {i18n.t('registerchildscreen_click_to_choose')}👇🏼
                  </AfiniText>
                  <TouchableOpacity
                    activeOpacity={0.9}
                    onPress={() => {
                      Keyboard.dismiss();
                      setShow(true);
                      setDate(new Date());
                    }}>
                    <View pointerEvents="none">
                      <AfiniTextInput
                        style={styles.input}
                        value={bDay}
                        placeholder="Año - Mes - Día"
                        editable={true}
                        onChangeText={setBday}
                      />
                    </View>
                  </TouchableOpacity>

                  {bDay === '' && (
                    <View style={{ marginVertical: 5 }}>
                      <AfiniText style={styles.error}>
                        {i18n.t('meet_your_child_screen_fecha_requerida')}
                      </AfiniText>
                    </View>
                  )}
                </View>

                {show && (
                  <DateTimePicker
                    value={date}
                    locale={'i18n.locale'}
                    testID="dateTimePicker"
                    mode="date"
                    // @ts-ignore
                    dateFormat="longdate"
                    is24Hour={true}
                    display="default"
                    onChange={(e: any, value: any) => {
                      setShow(Platform.OS === 'ios');
                      setDate(value);
                      if (value) {
                        setBday(formatDateMysql(value));
                      }
                    }}
                    maximumDate={maximumDate}
                  />
                )}
              </View>

              <AfiniButton
                title={i18n.t('guardar_text')}
                onPress={saveChild}
                mt={20}
                bgColor={colorsPallete.afiniBlue}
                borderColor={colorsPallete.afiniBlue}
                disabled={bDay === '' || name === ''}
                borderRadius={15}
                shadowOpacity={0.3}
                shadowRadius={0.2}
                fontSize={hp('2.4%')}
              />
            </ScrollView>
          </TouchableWithoutFeedback>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  root: {
    backgroundColor: colorsPallete.afiniBlue2,
  },
  explanationContainer: {
    backgroundColor: 'white',
    borderTopLeftRadius: wp('15%'),
    borderTopRightRadius: wp('15%'),
    height: hp('80%'),
  },
  subtitle: {
    color: colorsPallete.afiniDark,
    fontSize: hp('2%'),
    textAlign: 'center',
    paddingVertical: hp('3%'),
  },
  input: {
    height: hp('8%'),
    borderRadius: 10,
    backgroundColor: colorsPallete.afiniSoftGrey,
    marginVertical: 5,
    paddingLeft: 15,
    width: Dimensions.get('window').width * 0.8,
    fontSize: hp('2%'),
    textAlign: 'left',
  },
  rowInput: {
    alignSelf: 'center',
    marginTop: 15,
    marginHorizontal: Dimensions.get('window').width * 0.1,
  },
  inputDate: {
    height: hp('5%'),
    borderBottomWidth: 1,
    borderColor: '#e0e0e0',
    marginVertical: 5,
    fontSize: hp('2.5%'),
  },
  row: {
    marginVertical: 5,
  },
  label: {
    color: colorsPallete.afiniDark,
    marginBottom: 5,
    fontWeight: '400',
    fontSize: hp('2%'),
  },
  error: {
    color: colorsPallete.error,
  },
});

export default MeetYourChildScreen;
