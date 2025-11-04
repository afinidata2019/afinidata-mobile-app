import { useNavigation } from '@react-navigation/native';
import React, { useContext, useEffect } from 'react';
import {
  ScrollView,
  StyleSheet,
  SafeAreaView,
  Text,
  Image,
  View,
  useWindowDimensions,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import AfiniButton from '../../components/library/AfiniButton';
import Loader from '../../components/loaders/Loader';
import { ActitiviesOfflineContext } from '../../context/ActitiviesOfflineContext';
import RenderHtml from 'react-native-render-html';
import NetInfo from '@react-native-community/netinfo';
import i18n from '../../helpers/i18n';
import HeaderTitle from '../../components/library/HeaderTitle';
import { colorsPallete } from '../../theme/colors';
const ShowActivityScreen = () => {
  const { activity, loading, deleteActivity } = useContext(ActitiviesOfflineContext);
  const navigation = useNavigation();
  const { width } = useWindowDimensions();

  useEffect(() => {
    navigation.setOptions({ title: i18n.t('saved_activities') });
  }, [navigation]);

  const handleClick = async () => {
    await deleteActivity(activity.post_id);
    navigation.navigate('SavedActivitiesListScreen');
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <SafeAreaView style={styles.root}>
      <HeaderTitle
        title={i18n.t('saved_activities')}
        backUrl={i18n.t('my_bottom_tabs_guardadas')}
        optionalRouteParams={{ screen: 'SavedActivitiesListScreen' }}
        bgColor={colorsPallete.afiniPink}
        bubbleColor="#df9bbb"
      />
      <ScrollView style={{ padding: wp('7%'), backgroundColor: 'white' }}>
        <Image source={{ uri: `data:image/jpeg;base64,${activity.image}` }} style={styles.image} />

        <RenderHtml source={{ html: activity.body }} contentWidth={width} />

        <AfiniButton
          onPress={handleClick}
          mt={10}
          title={i18n.t('show_activity_screen_quitar')}
          bgColor="white"
          fontColor="#a5a5a5"
          borderColor="#a5a4a5"
        />
        <View style={{ height: 100 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  title: {
    fontSize: hp('2.5%'),
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 10,
  },
  text: {
    fontSize: hp('1.8%'),
    fontWeight: '300',
    lineHeight: hp('3.5%'),
  },
  image: {
    height: 150,
    resizeMode: 'contain',
    borderRadius: 5,
    marginBottom: 10,
  },
});

export default ShowActivityScreen;
