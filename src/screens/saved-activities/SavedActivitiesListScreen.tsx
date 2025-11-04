import 'moment/locale/es';
import EmptyList from './EmptyList';
import i18n from '../../helpers/i18n';
import { colors } from '../../helpers/colors';
import SingleActivity from './SingleActivity';
import { colorsPallete } from '../../theme/colors';
import Loader from '../../components/loaders/Loader';
import NetInfo from '@react-native-community/netinfo';
import HeaderTitle from '../../components/library/HeaderTitle';
import { StyleSheet, ScrollView, View } from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import React, { useCallback, useContext, useEffect, useState } from 'react';
import { ActitiviesOfflineContext } from '../../context/ActitiviesOfflineContext';
import { deleteMeUserId } from '../../../environment';

const SavedActivitiesListScreen = () => {
  const { getActivities, activities } = useContext(ActitiviesOfflineContext);
  const navigation = useNavigation();
  const [loading, setLoading] = useState(false);
  const [activitiesX, setActivities] = useState([]);

  useEffect(() => {
    setActivities(Object.values(activities));
  }, [activities]);

  return (
    <View style={styles.container}>
      <HeaderTitle
        title={i18n.t('saved_activities')}
        bgColor={colorsPallete.afiniPink}
        bubbleColor="#df9bbb"
        backUrl="HomeScreen"
      />

      {loading && <Loader />}

      {!loading && (
        <>
          {activitiesX.length === 0 && <EmptyList />}

          {activitiesX.length > 0 && (
            <ScrollView>
              <View
                style={{
                  flex: 1,
                  flexWrap: 'wrap',
                  flexDirection: 'row',
                  margin: wp('5.5%'),
                }}>
                {activitiesX.map((item: any) => (
                  <SingleActivity item={item} key={item.id} />
                ))}
              </View>
            </ScrollView>
          )}
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  image: {
    width: '100%',
    height: 200,
  },
  name: {
    fontSize: 18,
  },
  content: {
    fontSize: 13,
  },
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  activityContainer: {
    marginTop: 12,
    marginBottom: 12,
    marginLeft: 10,
    marginRight: 10,
  },
  scrollView: {
    flex: 1,
    marginHorizontal: 10,
    paddingBottom: 100,
  },
  text: {
    fontSize: 42,
  },
  formContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#eee',
    padding: 10,
  },
  sendIcon: {
    padding: 10,
    color: colors.primary,
  },
  input: {
    flex: 1,
    backgroundColor: '#fff',
    color: '#424242',
    padding: 5,
    height: 45,
  },
});

export default SavedActivitiesListScreen;
