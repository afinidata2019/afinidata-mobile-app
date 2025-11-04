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
  Text,
} from 'react-native';
import * as Yup from 'yup';
import { Formik } from 'formik';
import DateTimePicker from '@react-native-community/datetimepicker';
import React, { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { formatDateMysql } from '../../helpers/format-date-mysql';
import { colorsPallete } from '../../theme/colors';
import { SafeAreaView } from 'react-native-safe-area-context';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import Spinner from '../../components/library/Spinner';
import HeaderTitle from '../../components/library/HeaderTitle';
import AfiniButton from '../../components/library/AfiniButton';
import AfiniModal from '../../components/library/AfiniModal';
import i18n from '../../helpers/i18n';
import AfiniText from '../../components/library/AfiniText';
import AfiniTextInput from '../../components/library/AfiniTextInput';
import { useChildren } from '../../context/ChildrenContext';

interface FormValues {
  name: string;
  sexo: string;
  fecha: string;
}

const validationSchema = Yup.object({
  name: Yup.string().required(i18n.t('nombre_requerido')),
  fecha: Yup.string().required(i18n.t('fecha_requerida')),
});

const RegisterChildScreen = () => {
  const navigation = useNavigation();
  const { addChild, children } = useChildren();
  const initialValues: FormValues = { name: '', sexo: '', fecha: '' };
  const [show, setShow] = useState(false);
  const [date, setDate] = useState(new Date());
  const curDate = new Date();
  const maximumDate = new Date(curDate.setDate(curDate.getDate() - 1));
  const [active, setActive] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [showModalWithError, setShowModalWithError] = useState(false);
  const handleStore = async (values: FormValues) => {
    addChild({
      name: values.name,
      bDay: values.fecha,
      id: `${values.name}${values.fecha}${Date.now()}`,
    });
    navigation.navigate('HomeScreen');
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Spinner visible={active} />
      <ScrollView>
        <AfiniModal
          isVisible={showModal}
          onClose={() => {
            setShowModal(false);
            navigation.navigate('HomeScreen');
          }}
          text={i18n.t('nino_guardado')}
        />

        <AfiniModal
          isVisible={showModalWithError}
          onClose={() => {
            setShowModalWithError(false);
          }}
          type="error"
          text={i18n.t('opps_error_al_guardar')}
        />

        <HeaderTitle title={i18n.t('registrar_nino')} backUrl="HomeScreen" />

        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={(values, { resetForm }) => {
            handleStore(values);
            resetForm();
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

                <View>
                  <Text
                    style={{
                      textAlign: 'center',
                      paddingHorizontal: 22,
                      marginVertical: 10,
                      fontSize: hp('2%'),
                      lineHeight: hp('2.5%'),
                      color: colorsPallete.afiniDark,
                    }}>
                    {i18n.t('instrucciones_registrar_nino')}
                  </Text>
                </View>

                <View style={styles.rowInput}>
                  <AfiniText style={styles.label}>{i18n.t('nombre_nino')}</AfiniText>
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
                    marginHorizontal: Dimensions.get('window').width * 0.1,
                    marginTop: 22,
                  }}>
                  <View>
                    <AfiniText style={styles.label}>{i18n.t('fecha_nacimiento_nino')}</AfiniText>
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
                      locale={i18n.locale}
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
                </View>

                <AfiniButton
                  title={i18n.t('registrar')}
                  onPress={handleSubmit}
                  mt={20}
                  bgColor={colorsPallete.afiniBlue}
                  borderColor={colorsPallete.afiniBlue}
                  disabled={active}
                />

                <AfiniButton
                  mt={10}
                  title={i18n.t('volver')}
                  onPress={() => navigation.goBack()}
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
    height: hp('5%'),
    borderBottomWidth: 1,
    borderColor: '#e0e0e0',
    marginVertical: 5,
    width: Dimensions.get('window').width * 0.8,
    fontSize: hp('2%'),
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
export default RegisterChildScreen;
