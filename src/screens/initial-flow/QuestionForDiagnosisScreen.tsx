import React from 'react';
import { useNavigation } from '@react-navigation/native';
import { Image, View, StyleSheet, Dimensions, TouchableOpacity } from 'react-native';
import i18n from '../../helpers/i18n';
import AfiniText from '../../components/library/AfiniText';

const CHILDS = [
  { id: 1, name: 'Ana' },
  { id: 2, name: 'Peter' },
  { id: 3, name: 'Tony' },
];

const QuestionForDiagnosisScreen = () => {
  const navigation = useNavigation();

  const handleMakeTest = (child: any) => {
    navigation.navigate('WelcomeDiagnosis');
  };

  const handleSkip = () => {
    // handle skip
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <View style={{ alignItems: 'center', marginTop: 20, flex: 1 }}>
        <Image
          source={require('../../../assets/logo/afini-logo-v3.png')}
          style={{ width: 200, height: 100 }}
        />
      </View>

      <View
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          marginVertical: 5,
          flex: 3,
        }}>
        {CHILDS.map((item) => (
          <View key={item.id}>
            <TouchableOpacity activeOpacity={0.9} onPress={() => handleMakeTest(item)}>
              <View style={styles.card}>
                <View style={{ flex: 1, justifyContent: 'center' }}>
                  <Image source={require('../../../assets/baby/baby-chupon.jpg')} />
                </View>
                <View style={{ flex: 2 }}>
                  <AfiniText style={styles.text}>
                    {i18n.t('question_for_diagnosis_screen_quires_saber_etapa', {
                      name: item.name,
                    })}
                  </AfiniText>
                </View>
              </View>
            </TouchableOpacity>
          </View>
        ))}
      </View>

      <View style={{ flex: 1, justifyContent: 'center' }}>
        <TouchableOpacity activeOpacity={0.9} onPress={handleSkip}>
          <View>
            <AfiniText
              style={{
                fontSize: 18,
                fontWeight: '400',
                textAlign: 'center',
                marginTop: 15,
                color: '#4c4c4c',
              }}>
              {i18n.t('question_for_diagnosis_screen_omitir_diagnostico')}
            </AfiniText>
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    width: Dimensions.get('window').width * 0.8,
    backgroundColor: 'white',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    padding: 20,
    borderRadius: 20,
    marginBottom: 15,
  },
  text: {
    fontSize: 18,
    color: 'grey',
    fontWeight: 'bold',
    textAlign: 'center',
  },
});

export default QuestionForDiagnosisScreen;
