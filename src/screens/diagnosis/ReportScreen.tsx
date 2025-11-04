import React, { useEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import ReportChildName from './components/ReportChildName';
import ReportMilestonesCompletedByArea from './components/ReportMilestonesCompletedByArea';
import ReportCurrentChildStage from './components/ReportCurrentChildStage';
import { View, StyleSheet, ScrollView } from 'react-native';
import Loader from '../../components/loaders/Loader';
import { SafeAreaView } from 'react-native-safe-area-context';
import AfiniAppHeader from '../../components/library/AfiniAppHeader';
import AfiniButton from '../../components/library/AfiniButton';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { colorsPallete } from '../../theme/colors';
import i18n from '../../helpers/i18n';
import AfiniText from '../../components/library/AfiniText';
import { useChildren } from '../../context/ChildrenContext';
import { convertMilestonesToProgressData, getStageInfo } from './milestones';

const ReportScreen = () => {
  const navigation = useNavigation();
  const { activeChild, activeChildMonths, getCurrentMilestones } = useChildren();
  const [etapa, setEtapa] = useState({
    name: '',
    image_url: '',
    description: '',
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    (async () => {
      try {
        const x = getStageInfo(activeChildMonths());
        setEtapa({
          name: x.Name,
          image_url: x.uri,
          description: x.Description,
        });
        // Report interaction to Mobile App Backend: Open Report Screen
        // TODO: register interaction stage_report
        setLoading(false);
      } catch (e: any) {
        console.error(e.response?.message ?? 'There was an error at ReportScreen');
        setError(i18n.t('report_screen_no_ha_completado_diagnostico', { name: activeChild?.name }));
        setLoading(false);
      }
    })();
  }, []);

  if (error) {
    return (
      <SafeAreaView style={{ flex: 1 }}>
        <AfiniAppHeader
          title={i18n.t('report_screen_reporte')}
          subtitle={i18n.t('report_screen_de_progreso')}
        />
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
          <AfiniText
            style={{
              textAlign: 'center',
              color: colorsPallete.afiniDark,
              fontSize: hp('2.5%'),
              padding: wp('5%'),
            }}>
            {error}
          </AfiniText>
          <AfiniButton
            title="Volver"
            bgColor="white"
            fontColor="#a5a5a5"
            borderColor="#a5a4a5"
            mt={20}
            onPress={navigation.navigate('MainScreen')}
          />
        </View>
      </SafeAreaView>
    );
  }

  if (loading) {
    return <Loader />;
  }

  return (
    <SafeAreaView style={styles.container}>
      <AfiniAppHeader
        title={i18n.t('report_screen_reporte')}
        subtitle={i18n.t('report_screen_de_progreso')}
      />

      <ScrollView style={styles.root}>
        <ReportChildName name={activeChild ? activeChild.name : ''} />

        <View style={styles.row}>
          <AfiniText style={styles.title}>
            {i18n.t('report_screen_reporte_hitos_alcanzados')}
          </AfiniText>
        </View>

        <ReportCurrentChildStage stage={etapa} />

        <View style={styles.row}>
          <AfiniText style={styles.title}>
            {i18n.t('report_screen_hitos_completados_por_area')}
          </AfiniText>
        </View>

        <ReportMilestonesCompletedByArea
          progress={convertMilestonesToProgressData(getCurrentMilestones())}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  root: {
    padding: 10,
    flex: 1,
    backgroundColor: 'white',
  },
  row: {
    marginVertical: 20,
  },
  topBar: {
    height: 50,
    paddingVertical: 10,
    backgroundColor: 'white',
    borderBottomColor: '#f1f1f1',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 3,
  },
  title: {
    textAlign: 'center',
    fontSize: 20,
    fontWeight: '600',
  },
});

export default ReportScreen;
