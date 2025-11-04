import { useNavigation } from '@react-navigation/native';
import React, { useEffect, useCallback, useRef, useState, useContext } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { StyleSheet, View } from 'react-native';
import { useNetInfo } from '@react-native-community/netinfo';
import { ArticleContext } from '../../context/ArticleContext';
import { useFocusEffect } from '@react-navigation/native';
import {
  useFonts,
  Montserrat_400Regular,
  Montserrat_500Medium,
  Montserrat_600SemiBold,
} from '@expo-google-fonts/montserrat';
import OfflineMainScreen from '../offline-screen/OfflineMainScreen';
import Loader from '../../components/loaders/Loader';
import i18n from '../../helpers/i18n';
import AfiniImageModal from '../../components/library/AfiniImageModal';
import HomeMainTemplate from './templates/HomeMainTemplate';

const HomeScreen = () => {
  const navigation = useNavigation();
  const { setSearchText } = useContext(ArticleContext);
  const netInfo = useNetInfo();
  const [showRemiderMilestones, setShowRemiderMilestones] = useState(false);
  const [loading, setLoading] = useState(true);

  useFocusEffect(
    useCallback(() => {
      setSearchText('');
    }, [])
  );

  /**Show a remider one a month to update their milestones */
  const checkLastShownDate = async () => {
    try {
      const lastShownDateString = await AsyncStorage.getItem('@lastMilestonesUpdate');
      if (!lastShownDateString) {
        // If there is no last shown date, set today as the last shown date and show modal
        await AsyncStorage.setItem('@lastMilestonesUpdate', JSON.stringify(new Date()));
        setShowRemiderMilestones(true);
      } else {
        const lastShownDate = new Date(JSON.parse(lastShownDateString));
        const currentDate = new Date();
        const dateDifference = Math.floor(
          (currentDate.getTime() - lastShownDate.getTime()) / (1000 * 60 * 60 * 24)
        );

        if (dateDifference >= 30) {
          setShowRemiderMilestones(true);
        }
        setLoading(false);
      }
    } catch (error) {
      console.error('Error checking last shown date:', error);
      setLoading(false);
    }
  };

  const closeMilestonesModal = async () => {
    setShowRemiderMilestones(false);
    await AsyncStorage.setItem('lastMilestonesUpdate', JSON.stringify(new Date()));
  };

  useEffect(() => {
    checkLastShownDate();
  }, []);

  const [fontsLoaded] = useFonts({
    Montserrat_400Regular,
    Montserrat_500Medium,
    Montserrat_600SemiBold,
  });

  if (!fontsLoaded) return null;

  if (!netInfo.isConnected) {
    return <OfflineMainScreen />;
  }

  if (loading) {
    return <Loader />;
  }

  return (
    <View style={styles.container}>
      <HomeMainTemplate />

      <AfiniImageModal
        onClose={closeMilestonesModal}
        isVisible={showRemiderMilestones}
        onAction={() => {
          setShowRemiderMilestones(false);
          navigation.navigate('TabDiagnostic');
        }}
        btnTitle={i18n.t('actualizar_milestones')}
        text={i18n.t('actualizar_milestones_recordatorio')}
        type="success"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
});

export default HomeScreen;
