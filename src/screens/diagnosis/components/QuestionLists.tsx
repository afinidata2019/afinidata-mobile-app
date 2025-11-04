import React, { useEffect, useState } from 'react';
import { View, Image, StyleSheet } from 'react-native';
import AfiniButton from '../../../components/library/AfiniButton';
import { colorsPallete } from '../../../theme/colors';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import Question from './Question';
import { number } from 'yup/lib/locale';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import i18n from '../../../helpers/i18n';
import AfiniText from '../../../components/library/AfiniText';

type PropsT = {
  milestones: any;
  handleResponseQuestion: any;
  stage: any;
  saving: boolean;
};

const QuestionLists = ({ milestones, handleResponseQuestion, stage, saving }: PropsT) => {
  const navigation = useNavigation();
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
    <>
      <View style={styles.imageContainer}>
        <Image source={{ uri: stage.image_url }} style={styles.babyImage} />
        <AfiniText style={styles.textStage}>{stage.name}</AfiniText>
      </View>

      {milestones.map((milestone: any, position: number) => (
        <Question
          key={`${milestone.question} ${number}`}
          saving={saving}
          handleResponseQuestion={handleResponseQuestion}
          milestone={milestone}
          position={position}
        />
      ))}
      {!activemonitor && (
        <AfiniButton
          title={i18n.t('question_lists_finalizar')}
          disabled={saving}
          onPress={() => navigation.navigate('QuestionAnalisisScreen')}
          buttonWidth={0.8}
          bgColor={colorsPallete.afiniGreen}
          borderColor={colorsPallete.afiniGreen}
          mt={10}
          mb={75}
        />
      )}
    </>
  );
};

const styles = StyleSheet.create({
  imageContainer: {
    alignItems: 'center',
    marginBottom: hp('2%'),
    marginTop: hp('2%'),
    height: hp('18%'),
  },
  babyImage: {
    height: '80%',
    aspectRatio: 1,
    resizeMode: 'contain',
  },
  textStage: {
    fontSize: hp('2.4%'),
    color: colorsPallete.afiniGreen,
    textAlign: 'center',
  },
});

export default QuestionLists;
