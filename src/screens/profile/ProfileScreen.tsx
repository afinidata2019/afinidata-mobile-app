import React, { useState, useEffect, useContext } from 'react';
import { StyleSheet, View, Text, ScrollView } from 'react-native';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { colorsPallete } from '../../theme/colors';
import FloatingActionArrow from '../../components/library/FloatingActionArrow';
import { StageCard, MainInfoChild } from './components/';
import FloatingActionButton from '../../components/FloatingActionButton';
import { useNavigation } from '@react-navigation/native';
import { ProfileContext } from './context/ProfileProvider';
import Loader from '../../components/loaders/Loader';
import { ProgressI } from '../../interfaces/intances.interface';
import CardsChild from './components/CardsChild';
import i18n from '../../helpers/i18n';
import { useChildren } from '../../context/ChildrenContext';
import { convertMilestonesToProgressData, getStageInfo } from '../diagnosis/milestones';

const ProfileScreen = () => {
  const { activeChild, getCurrentMilestones, activeChildMonths } = useChildren();
  const [progress, setProgress] = useState([] as ProgressI[]);
  const [loading, setLoading] = useState(false);
  const navigation = useNavigation();
  const { handleNavigateToRegisterChild, show } = useContext(ProfileContext);

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        setProgress(convertMilestonesToProgressData(getCurrentMilestones()));
      } catch (e: any) {
        console.error(e.response?.message ?? 'There was an error at ProfileScreen');
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const calculatePercentageProgress = (total: number, completed: number) => {
    return Number((completed * 100) / total).toFixed(0);
  };

  return (
    <>
      <View style={{ ...styles.root }}>
        <FloatingActionArrow
          top={hp('2.8%')}
          onPress={() => navigation.navigate('HomeScreen')}
          color="white"
        />
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>{i18n.t('profile_screen.misPeques')}</Text>
          </View>
        </View>
        <View style={styles.mainContainer}>
          <ScrollView>
            <CardsChild />

            <MainInfoChild />

            {loading && <Loader />}

            {!loading && <StageCard stage={getStageInfo(activeChildMonths())} />}

            {/* no time to finish milestone showing */}
            {/* {activeChild?.milestones && !loading && (
              <MilestonesCompletedByArea
                progress={progress?.map((item: ProgressI) => ({
                  ...item,
                  percentage: Number(calculatePercentageProgress(item.area_total, item.completed)),
                }))}
              />
            )} */}
            <View style={{ height: 100 }} />
          </ScrollView>
          <FloatingActionButton
            onPress={handleNavigateToRegisterChild}
            bgColor={colorsPallete.afiniBlue2}
            size={40}
            boxSize={{ w: 45, h: 45 }}
          />
        </View>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colorsPallete.afiniPurple,
  },
  header: {
    height: hp('12%'),
    backgroundColor: colorsPallete.afiniPurple,
  },
  title: {
    textAlign: 'center',
    color: 'white',
    fontSize: hp('3.2%'),
    fontWeight: '600',
    marginTop: 20,
  },
  mainContainer: {
    backgroundColor: 'white',
    flex: 1,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },

  settingsContainer: {
    flexDirection: 'row',
    marginTop: 10,
    marginRight: 10,
    justifyContent: 'flex-end',
  },
});

export default ProfileScreen;
