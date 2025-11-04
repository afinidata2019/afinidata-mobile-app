import React, { useEffect, useState } from 'react';
import { View, Dimensions, StyleSheet } from 'react-native';
import AfiniButton from '../../../components/library/AfiniButton';
import { colorsPallete } from '../../../theme/colors';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import AsyncStorage from '@react-native-async-storage/async-storage';
import i18n from '../../../helpers/i18n';
import AfiniText from '../../../components/library/AfiniText';

const { width } = Dimensions.get('window');

type PropsT = {
  milestone: any;
  handleResponseQuestion: any;
  saving: boolean;
  position: number;
};

const Question = ({ milestone, handleResponseQuestion, saving, position }: PropsT) => {
  const [activemonitor, setActiveMonitor] = useState(false);

  useEffect(() => {
    (async () => {
      const Ismonitor = await AsyncStorage.getItem('@Ismonitor');
      if (Ismonitor === 'yes') {
        setActiveMonitor(true);
      }
    })();
  }, []);

  return (
    <View key={milestone.question} style={styles.formContainer}>
      <View style={styles.textQuestionContainer}>
        <AfiniText style={styles.text}>{milestone.question}</AfiniText>
      </View>
      <View>
        <View style={styles.buttonContainer}>
          <View>
            {!activemonitor && (
              <AfiniButton
                title={i18n.t('no')}
                disabled={saving}
                onPress={() => handleResponseQuestion(position, milestone, 'failed')}
                buttonWidth={0.35}
                bgColor={
                  milestone.answer === 'failed' ? colorsPallete.afiniOrange : colorsPallete.white
                }
                borderColor={colorsPallete.afiniOrange}
                fontColor={
                  milestone.answer === 'failed' ? colorsPallete.white : colorsPallete.afiniOrange
                }
              />
            )}
          </View>
          <View>
            {!activemonitor && (
              <AfiniButton
                title={i18n.t('si')}
                disabled={saving}
                onPress={() => handleResponseQuestion(position, milestone, 'done')}
                buttonWidth={0.35}
                bgColor={
                  milestone.answer === 'done' ? colorsPallete.afiniBlue : colorsPallete.white
                }
                borderColor={colorsPallete.afiniBlue}
                fontColor={
                  milestone.answer === 'done' ? colorsPallete.white : colorsPallete.afiniBlue
                }
              />
            )}
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  formContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  textQuestionContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: hp('2.3%'),
    color: colorsPallete.afiniDark,
    textAlign: 'center',
    width: width * 0.96,
  },
  buttonContainer: {
    flexDirection: 'row',
    marginHorizontal: width * 0.05,
    marginTop: hp('1%'),
    marginBottom: hp('3%'),
  },
});

export default Question;
function setActiveMonitor(arg0: boolean) {
  throw new Error('Function not implemented.');
}
