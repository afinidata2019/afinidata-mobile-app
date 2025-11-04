import React, { useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
import { View, Image, StyleSheet, BackHandler, SafeAreaView, ScrollView } from 'react-native';
import AfiniButton from '../../components/library/AfiniButton';
import { colorsPallete } from '../../theme/colors';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import AfiniAppHeader from '../../components/library/AfiniAppHeader';
import i18n from '../../helpers/i18n';
import AfiniText from '../../components/library/AfiniText';
import { useChildren } from '../../context/ChildrenContext';
import { getStageInfo } from './milestones';

const ShowStageScreen = () => {
  const { activeChild, activeChildMonths } = useChildren();
  const navigation = useNavigation();
  const { uri: image, Name: stageName, Description: desc } = getStageInfo(activeChildMonths());

  console.log('activeChild', activeChild?.milestones);

  useEffect(() => {
    const backHandler = BackHandler.addEventListener('hardwareBackPress', () => true);
    return () => backHandler.remove();
  }, []);

  return (
    <View style={{ flex: 1 }}>
      <AfiniAppHeader />

      <View style={styles.rootContainer}>
        <View style={styles.messageContainer}>
          <AfiniText style={styles.messageText}>
            {i18n.t('show_stage_screen_felicidades')}{' '}
          </AfiniText>
          <AfiniText style={styles.messageText}>
            <AfiniText style={styles.span}>{activeChild?.name}</AfiniText>{' '}
            {i18n.t('show_stage_screen_se_encuentra_en_etapa')}
          </AfiniText>
        </View>

        <View style={styles.imageContainer}>
          <Image source={{ uri: image }} style={styles.image} />
        </View>

        <View style={styles.textContainer}>
          <AfiniText style={styles.title}>{stageName}</AfiniText>
          <ScrollView style={{ height: hp('30%') }}>
            <AfiniText style={styles.text}>{desc}</AfiniText>
          </ScrollView>
        </View>

        <AfiniButton
          onPress={() => navigation.navigate('ReportScreen')}
          title={i18n.t('show_stage_screen_ver_reporte')}
          mt={20}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  rootContainer: {
    flex: 1,
    paddingVertical: 10,
    justifyContent: 'center',
  },
  messageContainer: {
    alignItems: 'center',
    marginBottom: 35,
    marginTop: 20,
  },
  messageText: {
    fontSize: hp('2.5%'),
    textAlign: 'center',
    color: colorsPallete.afiniDark,
  },
  imageContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  image: {
    width: wp('25%'),
    height: undefined,
    aspectRatio: 1,
  },
  textContainer: {
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: hp('3.5%'),
    fontWeight: 'bold',
    color: 'white',
  },
  headerSubtitle: {
    fontSize: hp('2.5%'),
    fontWeight: '100',
    color: 'white',
  },
  title: {
    fontSize: hp('3%'),
    lineHeight: hp('3.5%'),
    fontWeight: 'bold',
    color: colorsPallete.afiniDark,
    textTransform: 'uppercase',
  },
  span: {
    fontWeight: 'bold',
    color: colorsPallete.afiniBlue2,
  },
  text: {
    padding: wp('5%'),
    fontSize: hp('2%'),
    textAlign: 'center',
    color: colorsPallete.afiniDark,
  },
});

export default ShowStageScreen;
