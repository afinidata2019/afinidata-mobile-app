import {
  View,
  Image,
  StyleSheet,
  Platform,
  Dimensions,
  TouchableOpacity,
  Keyboard,
  TouchableWithoutFeedback,
  ScrollView,
} from 'react-native';
import * as Yup from 'yup';
import { Formik } from 'formik';
import DateTimePicker from '@react-native-community/datetimepicker';
import React, { useState, useEffect, useContext } from 'react';
import { useNavigation } from '@react-navigation/native';
import { formatDateMysql } from '../../helpers/format-date-mysql';
import { colorsPallete } from '../../theme/colors';
import { SafeAreaView } from 'react-native-safe-area-context';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import Spinner from '../../components/library/Spinner';
import HeaderTitle from '../../components/library/HeaderTitle';
import AfiniButton from '../../components/library/AfiniButton';
import i18n from '../../helpers/i18n';
import AfiniText from '../../components/library/AfiniText';
import AfiniTextInput from '../../components/library/AfiniTextInput';
import AfiniModal from '../../components/library/AfiniModal';
import { TipContext } from '../../context/TipContext';
import { useChildren } from '../../context/ChildrenContext';

interface FormValues {
  name: string;
  fecha: string;
}

const validationSchema = Yup.object({
  name: Yup.string().required(i18n.t('nombre_requerido')),
  fecha: Yup.string().required(i18n.t('fecha_requerida')),
});

const EditProfileScreen = () => {
  const [initialValues, setInitialValues] = useState<FormValues>({ name: '', fecha: '' });
  const [date, setDate] = useState(new Date());
  const [show, setShow] = useState(false);
  const curDate = new Date();

  const { activeChild, updateChild } = useChildren();

  const [active, setActive] = useState(false);
  const navigation = useNavigation();
  const maximumDate = new Date(curDate.setDate(curDate.getDate() - 1));
  const [birthday, setBirthday] = useState({} as any);
  const { getTip } = useContext(TipContext);

  const [result, setResult] = useState<{
    type: 'success' | 'error' | 'none';
    open: boolean;
    message: string;
  }>({
    type: 'none',
    open: false,
    message: '',
  });

  useEffect(() => {
    (async () => {
      try {
        setActive(true);
        setBirthday(activeChild?.bDay);
        setInitialValues({ name: activeChild?.name!, fecha: activeChild?.bDay });
      } catch (e) {
        console.error(e);
      } finally {
        setActive(false);
      }
    })();
  }, [activeChild]);

  const handleSave = async (values: FormValues) => {
    setActive(true);

    updateChild({ id: activeChild?.id, name: values.name, bDay: values.fecha });

    getTip();
    setActive(false);
    setResult({ type: 'success', message: i18n.t('profile_screen.successMessage'), open: true });
  };

  const handleCloseModal = () => {
    setResult({ type: 'none', message: '', open: false });
    navigation.navigate(i18n.t('bottom_tabs.profile'), { screen: 'ProfileMain' });
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Spinner visible={active} />
      <AfiniModal isVisible={result.open} onClose={handleCloseModal} type={result.type}>
        <View style={{ marginBottom: 20 }}>
          <AfiniText>{result.message}</AfiniText>
        </View>
      </AfiniModal>
      <ScrollView>
        <HeaderTitle
          title={i18n.t('profile_screen.editProfile')}
          backUrl={i18n.t('bottom_tabs.profile')}
          optionalRouteParams={{ screen: 'ProfileMain' }}
          bgColor={colorsPallete.afiniPurple}
          bubbleColor={colorsPallete.white}
        />

        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          enableReinitialize={true}
          onSubmit={(values) => {
            handleSave(values);
          }}>
          {({ values, errors, handleChange, handleSubmit, handleBlur, touched, setFieldValue }) => (
            <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
              <ScrollView>
                <View style={{ alignItems: 'center' }}>
                  <Image
                    source={require('../../../assets/baby/boy-neutro.png')}
                    style={{
                      width: undefined,
                      height: hp('15%'),
                      aspectRatio: 1,
                    }}
                  />
                </View>

                <View style={styles.rowInput}>
                  <AfiniText style={{ ...styles.label, textAlign: 'center' }}>
                    {i18n.t('profile_screen.nameLabel')}
                  </AfiniText>
                  <AfiniTextInput
                    style={styles.input}
                    placeholder={i18n.t('ingrese_nombre_nino')}
                    value={values.name}
                    maxLength={20}
                    onBlur={handleBlur('name')}
                    onChangeText={handleChange('name')}
                  />
                  {touched.name && errors.name && (
                    <AfiniText style={styles.error}>
                      {i18n.t('registerchildscreen_name_obligatorio')}
                    </AfiniText>
                  )}
                </View>
                <View
                  style={{
                    justifyContent: 'center',
                    alignItems: 'center',
                    marginHorizontal: 5,
                    marginTop: 5,
                  }}>
                  <AfiniText
                    style={{ ...styles.label, textAlign: 'center', paddingHorizontal: 10 }}>
                    {i18n.t('profile_screen.fecha_nacimiento_nino')} 👇🏼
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
                        value={values.fecha}
                        placeholder={i18n.t('ano_mes_dia')}
                        editable={false}
                        onBlur={handleBlur('fecha')}
                        onChangeText={handleChange('fecha')}
                      />
                    </View>
                  </TouchableOpacity>
                  {touched.fecha && errors.fecha && (
                    <View style={{ marginVertical: 5 }}>
                      <AfiniText style={styles.error}>
                        {i18n.t('registerchildscreen_fecha_requerida')}
                      </AfiniText>
                    </View>
                  )}
                </View>

                {show && (
                  <DateTimePicker
                    locale={'es'}
                    value={date}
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
                        setFieldValue('fecha', formatDateMysql(value));
                      }
                    }}
                    maximumDate={maximumDate}
                  />
                )}

                <View style={{ marginTop: 10, paddingHorizontal: 25 }}>
                  <AfiniText style={{ ...styles.label, textAlign: 'center' }}>
                    {i18n.t('profile_screen.textBeforeSave')}
                  </AfiniText>
                </View>

                <AfiniButton
                  buttonWidth={0.9}
                  title={i18n.t('guardar_text')}
                  onPress={handleSubmit}
                  mt={20}
                  bgColor={colorsPallete.afiniBlue}
                  borderColor={colorsPallete.afiniBlue}
                  disabled={active}
                />

                <AfiniButton
                  buttonWidth={0.9}
                  mt={10}
                  title={i18n.t('volver')}
                  onPress={() =>
                    navigation.navigate(i18n.t('bottom_tabs.profile'), { screen: 'ProfileMain' })
                  }
                  bgColor="white"
                  fontColor="#a5a5a5"
                  borderColor="#a5a4a5"
                  disabled={active}
                />
              </ScrollView>
            </TouchableWithoutFeedback>
          )}
        </Formik>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  input: {
    height: hp('7%'),
    borderWidth: 1,
    padding: 10,
    borderColor: '#e0e0e0',
    marginVertical: 5,
    width: Dimensions.get('window').width * 0.9,
    fontSize: hp('2%'),
    backgroundColor: 'white',
    borderRadius: 15,
  },
  rowInput: {
    alignSelf: 'center',
    marginTop: 15,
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
export default EditProfileScreen;
