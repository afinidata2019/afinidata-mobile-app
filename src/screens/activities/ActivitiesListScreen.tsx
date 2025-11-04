import i18n from '../../helpers/i18n';
import { colorsPallete } from '../../theme/colors';
import Loader from '../../components/loaders/Loader';
import { useNavigation } from '@react-navigation/native';
import SingleCardPost from './components/SingleCardPost';
import NoActivitiesData from './components/NoActivitiesData';
import HeaderTitle from '../../components/library/HeaderTitle';
import React, { useEffect, useState } from 'react';
import { getRecommededActivities } from '../../services/posts.service';
import { StyleSheet, ScrollView, View } from 'react-native';

const ActivitiesListScreen = ({ route }: any) => {
  const navigation = useNavigation();
  const [loading, setLoading] = useState(false);
  const [list, setList] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const resp = await getRecommededActivities(
          {
            userId: '123000',
            instance: '123000',
            language: i18n.currentLocale(),
          },
          undefined
        );
        setList(resp.data);
        setLoading(false);
      } catch (e: any) {
        setLoading(false);
        console.error('Error get recommended activities ActivitiesListScreen', e.response);
      }
    })();
  }, []);

  const handleNavigation = () => {
    navigation.goBack();
  };

  return (
    <View style={styles.root}>
      <HeaderTitle
        title={i18n.t('activity_main_screen_actividades')}
        callback={handleNavigation}
        bgColor={colorsPallete.afiniPurple}
        bubbleColor={colorsPallete.white}
      />

      {loading && <Loader />}

      {list.length > 0 && !loading && (
        <ScrollView style={styles.mainContainer}>
          <View style={styles.mainRow}>
            {list.map((item: any, index: any) => (
              <SingleCardPost item={item} key={index} />
            ))}
          </View>
          <View style={{ height: 100 }} />
        </ScrollView>
      )}

      {list.length === 0 && !loading && <NoActivitiesData />}
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  mainContainer: {
    flex: 1,
    padding: 10,
  },
  mainRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
});

export default ActivitiesListScreen;
