import React, { useEffect, useState, useContext } from 'react';
import { Alert, View, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { colorsPallete } from '../../../theme/colors';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { getRecommendedContent } from '../../../helpers/recommended-post-articles';
import Loader from '../../../components/loaders/Loader';
import { useNavigation } from '@react-navigation/native';
import { getActivityInfo } from '../../../helpers/activity-validations';
import i18n from '../../../helpers/i18n';
import CardPostRecomendations from './CardPostRecomendations';
import { Activity } from '../../../interfaces/activities.interface';
import { Post, Articles, Article } from '../../../interfaces/activities.interface';
import { TipContext } from '../../../context/TipContext';
import AfiniText from '../../../components/library/AfiniText';
import LoaderOpacity from '../../../components/loaders/LoaderOpacity';
import { useChildren } from '../../../context/ChildrenContext';

export interface IContent {
  id: number;
  slug: string;
  image: string;
  title: string;
  type: string;
}

const RecommendedPostandArticles = () => {
  const { activeChild } = useChildren();
  const [loading, setLoading] = useState(true);
  const [recommended, setRecommended] = useState<IContent[]>([
    {
      id: 6388,
      slug: 'y-mi-nombre-es-2',
      image:
        'https://afinicontent.com/wp-content/uploads/2020/04/imagenesrelleno_1200x628_importanciaestimulacion_1.jpg',
      title: 'Y mi nombre es...',
      type: 'Article',
    },
  ]);
  const { tip } = useContext(TipContext);
  const navigation = useNavigation();
  const [loader, setLoader] = useState(false);

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const response = await getRecommendedContent(tip);
        setRecommended(response);
        setLoading(false);
      } catch (err) {
        console.error('error in RecommendedPostandArticles ' + err);
      }
    })();
  }, [tip]);

  const handleRedirectArticlePost = async (type: string, item: any) => {
    const { id, title, slug, image } = item;
    setLoader(true);
    switch (type) {
      case 'Activity':
        handleRedirectToActivity(id, title, slug, image);
        break;
      case 'Article':
        handleRedirectToArticle(id, title, slug, image);
        break;
    }
  };

  const handleRedirectToArticle = async (
    article_id: any,
    name: string,
    slug: string,
    thumbnail: string
  ) => {
    try {
      // FIXME: don't use var to declare variable (let or const is recommended)
      var article: Article = {
        id: article_id,
        thumbnail: thumbnail,
      };

      const item: Articles = {
        id: article_id,
        name: name,
        slug: slug,
        article: article,
        img_link: thumbnail,
      };
      setLoader(false);
      navigation.navigate('PostDetailScreen', {
        item,
      });
    } catch (e) {
      Alert.alert(i18n.t('milestone_completed_oops_intente_de_nuevo'));
    }
  };

  const handleRedirectToActivity = async (
    postId: any,
    name: string,
    slug: string,
    thumbnail: string
  ) => {
    try {
      const response = await getActivityInfo('150342', '123', postId);

      if (response.showModalError === true) {
        Alert.alert(i18n.t('milestone_completed_oops_intente_de_nuevo'));
        setLoader(false);
      }

      if (response.postId) {
        // TODO: register interaction activity_from_home

        // FIXME: don't use var to declare variable (let or const is recommended)
        var post: Post = {
          id: postId,
          thumbnail: thumbnail,
        };

        const item: Activity = {
          id: postId,
          lang: i18n.currentLocale(),
          slug: slug,
          img_link: thumbnail,
          post: post,
          default_img: null,
          title: name,
        };

        setLoader(false);
        let goBack = 'Home';
        navigation.navigate('ActivityDetailScreen', { item, goBack });
      }
    } catch (e) {
      Alert.alert(i18n.t('milestone_completed_oops_intente_de_nuevo'));
      setLoader(false);
    }
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <View style={styles.root}>
      {loader && <LoaderOpacity />}
      <AfiniText style={styles.title}>
        {i18n.t('post_recomendations_recomendaciones_para')} {activeChild?.name}
      </AfiniText>
      <ScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
        {!loading && (
          <>
            {recommended.map((item) => (
              <TouchableOpacity
                onPress={() => {
                  handleRedirectArticlePost(item.type, item);
                }}
                style={{ paddingHorizontal: 10 }}
                activeOpacity={0.5}
                key={String(item.id)}>
                <CardPostRecomendations post={{ postTitle: item.title, imageUri: item.image }} />
              </TouchableOpacity>
            ))}
          </>
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    marginHorizontal: wp('4.5%'),
    marginBottom: 5,
  },
  title: {
    color: colorsPallete.afiniDark,
    fontFamily: 'Montserrat_600SemiBold',
    fontSize: hp('2%'),
    fontWeight: 'bold',
    textAlign: 'left',
    width: wp('80%'),
    marginLeft: 6,
    marginBottom: 5,
    marginTop: 5,
    padding: 5,
  },
});

export default RecommendedPostandArticles;
