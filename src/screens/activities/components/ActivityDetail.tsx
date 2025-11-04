import React from 'react';
import { useContext, useEffect, useRef } from 'react';
import { ActitiviesOfflineContext } from '../../../context/ActitiviesOfflineContext';
import { useNavigation } from '@react-navigation/native';
import useGetPostWordpress from '../../../hooks/useGetPostWordpress';
import { ImageBackground, ScrollView, StyleSheet, View, useWindowDimensions } from 'react-native';
import FloatingActionArrow from '../../../components/library/FloatingActionArrow';
import AfiniText from '../../../components/library/AfiniText';
import SavedActivitiesModals from '../../../components/saved-activities/SavedActivitiesModals';
import UserFeedback from './UserFeedback';
import i18n from '../../../helpers/i18n';
import AfiniButton from '../../../components/library/AfiniButton';
import RenderHTML from 'react-native-render-html';
import PostRecomendations from './PostRecomendations';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import Loader from '../../../components/loaders/Loader';
import { useActivityDetailContext } from '../hooks/useActivityDetailContext';

const ActivityDetail = ({ backTo }: any) => {
  const { activity } = useActivityDetailContext();
  const { getActivityByAfinidataPostId } = useContext(ActitiviesOfflineContext);
  const navigation = useNavigation();
  const { width } = useWindowDimensions();
  const scrollRef = useRef(null) as any;
  const {
    content,
    isFetch,
    title: titleWordpress,
    wpPostStatus,
  } = useGetPostWordpress(activity.slug);

  useEffect(() => {
    scrollRef.current?.scrollTo({ x: 0, y: 0, animated: true });
  }, [activity]);

  const getImageSrc = () => {
    if (activity.post.thumbnail.startsWith('https://gallery.mailchimp.com')) {
      return activity.img_link as string;
    }
    return activity.post.thumbnail || (activity.default_img as string);
  };

  useEffect(() => {
    (async () => {
      await getActivityByAfinidataPostId(activity.post.id);
    })();
  }, [activity]);

  if (isFetch) {
    return <Loader />;
  }

  return (
    <View style={styles.root}>
      <ImageBackground
        style={styles.imageBg}
        source={{ uri: getImageSrc() }}
        resizeMode="cover"
        imageStyle={{ borderBottomLeftRadius: 10, borderBottomRightRadius: 100 }}>
        <FloatingActionArrow
          onPress={() => navigation.navigate('Activities', { screen: 'ActivitiesMainScreen' })}
          color="white"
        />
        <View style={styles.overlay} />
        <AfiniText style={styles.title}>{activity.title || titleWordpress}</AfiniText>
      </ImageBackground>

      <ScrollView ref={scrollRef}>
        <SavedActivitiesModals item={activity} content={content} />

        <UserFeedback postId={activity.post.id} />

        {wpPostStatus !== 'publish' && (
          <View
            style={{
              flex: 1,
              justifyContent: 'center',
              alignItems: 'center',
              marginVertical: 10,
            }}>
            <AfiniText style={{ fontSize: hp('2.6%'), fontWeight: '600' }}>
              {i18n.t('activity_not_found')}
            </AfiniText>
            <AfiniButton
              buttonWidth={0.5}
              mt={15}
              bgColor="white"
              fontColor="#a5a5a5"
              borderColor="#a5a4a5"
              onPress={() => navigation.navigate('Activities', { screen: 'ActivitiesMainScreen' })}
              title={i18n.t('volver')}
            />
          </View>
        )}

        {wpPostStatus === 'publish' && (
          <View style={styles.content}>
            {!isFetch && <RenderHTML source={{ html: content }} contentWidth={width} />}
          </View>
        )}

        <PostRecomendations exclude_post={activity.post.id} />

        {/* <SavedActivitiesModals item={activity} /> */}

        <View style={{ height: 100 }} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  imageBg: {
    height: 170,
    width: '100%',
    justifyContent: 'flex-end',
    overflow: 'hidden',
    borderBottomLeftRadius: 15,
    borderBottomRightRadius: 15,
  },
  overlay: {
    position: 'absolute',
    backgroundColor: 'rgba(0,0,0,.35)',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    zIndex: 8,
  },
  title: {
    color: 'white',
    fontWeight: '700',
    zIndex: 10,
    fontSize: hp('3%'),
    marginLeft: 20,
    marginBottom: 20,
  },
  content: {
    paddingHorizontal: 20,
  },
  buttonContainer: {
    marginHorizontal: 10,
    marginTop: 10,
  },
});

export default ActivityDetail;
