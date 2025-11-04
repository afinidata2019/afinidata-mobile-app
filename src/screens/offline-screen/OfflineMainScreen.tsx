import { useFocusEffect } from '@react-navigation/native';
import React, { useCallback, useContext, useEffect, useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import ChildInfo from '../../components/child/ChildInfo';
import GoToDownloadActivitiesButton from '../../components/GoToDownloadActivitiesButton';
import AfiniText from '../../components/library/AfiniText';
import Loader from '../../components/loaders/Loader';
import { ActitiviesOfflineContext } from '../../context/ActitiviesOfflineContext';
import i18n from '../../helpers/i18n';
import { colorsPallete } from '../../theme/colors';
import PostCard from './components/PostCard';

const OfflineMainScreen = () => {
  const { activities } = useContext(ActitiviesOfflineContext);
  const [activitiesX, setActivities] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    console.log('activities', activities);
    setActivities(Object.values(activities));
  }, [activities]);

  return (
    <View style={styles.root}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.infoContainer}>
          <View style={styles.col}>
            <ChildInfo />
          </View>
          <View style={styles.col}>
            <AfiniText style={styles.title}>{i18n.t('non_internet_connection')}</AfiniText>
          </View>
        </View>

        <View>
          <AfiniText style={styles.subtitle}>
            {i18n.t('estos_contenidos_esta_disponibles')}
            {i18n.t('hold_over_the_photo')}
          </AfiniText>
        </View>

        {loading && <Loader />}

        {!loading && (
          <View style={styles.postMainContainer}>
            <View style={styles.postDetailContainer}>
              {activitiesX.map((item: any) => (
                <PostCard item={item} key={item.id} />
              ))}
            </View>
          </View>
        )}

        <GoToDownloadActivitiesButton colorBtn="pink" />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: 'white',
    overflow: 'hidden',
  },
  infoContainer: {
    flexDirection: 'row',
    backgroundColor: 'white',
    borderBottomColor: '#f1f1f1',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  col: {
    flex: 1,
    justifyContent: 'center',
    alignSelf: 'center',
    flexDirection: 'row',
  },
  title: {
    fontSize: hp('2.5%'),
    padding: hp('0.5%'),
    textAlign: 'center',
    color: colorsPallete.afiniDark,
  },
  subtitle: {
    textAlign: 'center',
    marginTop: 15,
    fontSize: hp('2%'),
    padding: wp('5%'),
    color: colorsPallete.afiniDark,
  },
  postMainContainer: {
    flex: 1,
  },
  postDetailContainer: {
    flex: 1,
    flexWrap: 'wrap',
    flexDirection: 'row',
    marginHorizontal: wp('5.5%'),
  },
});

export default OfflineMainScreen;
