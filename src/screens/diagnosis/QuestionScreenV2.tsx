import { View, SafeAreaView, Dimensions, Image, BackHandler, StyleSheet } from 'react-native';
import AfiniAppHeader from '../../components/library/AfiniAppHeader';
import AfiniButton from '../../components/library/AfiniButton';
import { colorsPallete } from '../../theme/colors';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import React, { useEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import Spinner from '../../components/library/Spinner';
import i18n from '../../helpers/i18n';
import AfiniText from '../../components/library/AfiniText';
import { useChildren } from '../../context/ChildrenContext';
import { getMilestoneStage } from './milestones';

const { width } = Dimensions.get('window');

type AnwserT = 'done' | 'failed';

const QuestionScreenV2 = () => {
  const { activeChild, activeChildMonths, updateMilestones } = useChildren();
  const navigation = useNavigation();
  const [questionList, setQuestionList] = useState([]);
  const [questionNo, setQuestionNo] = useState(0);
  const [milestoneText, setMilestoneText] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [noMilestone, setNoMilestone] = useState(false);
  const [error, setError] = useState('');
  const [milestoneAnswers, setMilestoneAnswers] = useState([]);

  console.log('activeChild', activeChild?.milestones);
  useEffect(() => {
    const backHandler = BackHandler.addEventListener('hardwareBackPress', () => true);
    return () => backHandler.remove();
  }, []);

  useEffect(() => {
    const unsuscribe = navigation.addListener('focus', async () => {
      // Report interaction to Mobile App Backend: Open Milestones One by one
      // TODO: register interaction one_by_one
    });
    return unsuscribe;
  }, [navigation]);

  useEffect(() => {
    (async () => {
      try {
        let ql = getMilestoneStage(activeChildMonths());
        if (ql === null) {
          setNoMilestone(true);
        }
        setQuestionList(ql);
        setMilestoneText(ql[questionNo]?.Question);
        setLoading(false);
      } catch (e: any) {
        console.error(e.response);
        setLoading(false);
      }
    })();
  }, [activeChild]);

  const handleResponseQuestion = async (response: boolean) => {
    const newQuestionNo = questionNo + 1;
    if (questionList.length == questionNo + 1) {
      updateMilestones([
        ...milestoneAnswers,
        { completed: response, area: questionList[questionNo].Area },
      ]);
      navigation.navigate('QuestionAnalisisScreen');
    }
    setMilestoneAnswers((prevAnswer) => [
      ...prevAnswer,
      { completed: response, area: questionList[questionNo].Area },
    ]);
    setMilestoneText(questionList[newQuestionNo]?.Question);
    setQuestionNo(newQuestionNo);
  };

  if (error) {
    return (
      <>
        <AfiniAppHeader
          title={i18n.t('question_screen_v2_logros')}
          subtitle={i18n.t('question_screen_v2_de_desarrollo')}
          backUrl="WelcomeDiagnosis"
        />
        <View style={styles.textContainer}>
          <AfiniText style={styles.text}>{error}</AfiniText>
        </View>
        <View style={{ flex: 1 }}>
          <View style={{ marginTop: 20 }}>
            <AfiniButton
              title="Volver"
              onPress={() => navigation.navigate('HomeScreen')}
              bgColor="white"
              fontColor="#a5a5a5"
              borderColor="#a5a4a5"
            />
          </View>
        </View>
      </>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <Spinner visible={loading || saving} />

      <AfiniAppHeader
        title={i18n.t('question_screen_v2_logros')}
        subtitle={i18n.t('question_screen_v2_de_desarrollo')}
        backUrl="WelcomeDiagnosis"
      />

      <View style={styles.imageContainer}>
        <Image source={require('../../../assets/baby/boy-neutro.png')} style={styles.babyImage} />
      </View>

      {noMilestone ? (
        <>
          <View style={styles.textContainer}>
            <AfiniText style={styles.text}>
              {i18n.t('question_screen_v2_no_hay_hitos_para_responder')}
            </AfiniText>
          </View>
          <View style={{ flex: 1 }}>
            <View style={{ marginTop: 20 }}>
              <AfiniButton
                title="Volver"
                onPress={() => navigation.navigate('HomeScreen')}
                bgColor="white"
                fontColor="#a5a5a5"
                borderColor="#a5a4a5"
              />
            </View>
          </View>
        </>
      ) : (
        !loading && (
          <>
            <View style={styles.textContainer}>
              <AfiniText style={styles.text}>{milestoneText}</AfiniText>
            </View>
            <View style={{ flex: 1 }}>
              <View style={styles.buttonContainer}>
                <View style={{ flex: 1 }}>
                  <AfiniButton
                    title={i18n.t('no')}
                    disabled={saving}
                    onPress={() => handleResponseQuestion(false)}
                    buttonWidth={0.35}
                    bgColor={colorsPallete.afiniOrange}
                    borderColor={colorsPallete.afiniOrange}
                  />
                </View>
                <View style={{ flex: 1 }}>
                  <AfiniButton
                    title={i18n.t('si')}
                    disabled={saving}
                    onPress={() => handleResponseQuestion(true)}
                    buttonWidth={0.35}
                  />
                </View>
              </View>
            </View>
          </>
        )
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  imageContainer: {
    flex: 1,
    alignItems: 'center',
  },
  babyImage: {
    width: undefined,
    height: hp('20%'),
    aspectRatio: 1,
  },
  textContainer: {
    flex: 2,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: wp('10%'),
  },
  text: {
    fontSize: hp('2.6%'),
    color: colorsPallete.afiniDark,
    textAlign: 'center',
  },
  buttonContainer: {
    flexDirection: 'row',
    marginHorizontal: width * 0.05,
  },
});

export default QuestionScreenV2;
