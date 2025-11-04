import RenderHtml from 'react-native-render-html';
import React, { useEffect, useState } from 'react';
import { getArticleContentFromWP } from '../../services/posts.service';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { View, ScrollView, StyleSheet, useWindowDimensions, ImageBackground } from 'react-native';
import Loader from '../../components/loaders/Loader';
import i18n from '../../helpers/i18n';
import FloatingActionArrow from '../../components/library/FloatingActionArrow';
import AfiniText from '../../components/library/AfiniText';
const PostDetailScreen = ({ route, navigation }: any) => {
  const { item } = route.params;
  const {
    slug,
    name,
    article: { thumbnail, id: articleId },
  } = item;
  const { width } = useWindowDimensions();
  const [content, setContent] = useState('');
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(true);
  console.log('on post');

  useEffect(() => {
    async function fetchData() {
      try {
        setError(false);
        const data = await getArticleContentFromWP(slug);
        if (data[0] !== undefined) {
          setContent(data[0].content.rendered);
        } else {
          setError(true);
        }
        setLoading(false);
      } catch (e) {
        console.error(e);
        setLoading(false);
      }
    }

    fetchData();
    navigation.setOptions({
      title: name,
    });
  }, [navigation, articleId]);

  if (error) {
    return (
      <View style={styles.errorContainer}>
        <AfiniText style={styles.errorText}>
          {i18n.t('post_detail_screen_modal_error_general')}
        </AfiniText>
        <AfiniText style={styles.errorText}>
          {i18n.t('post_detail_screen_error_encontrar_articulo')}
        </AfiniText>
      </View>
    );
  }

  return (
    <View style={styles.root}>
      <ImageBackground style={styles.imageBg} source={{ uri: thumbnail }} resizeMode="stretch">
        <FloatingActionArrow onPress={() => navigation.navigate('PostListScreen')} color="white" />
        <View style={styles.overlay} />
        {true && <AfiniText style={styles.title}>{name}</AfiniText>}
      </ImageBackground>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: 20 }}>
        {loading && <Loader />}
        {!loading && <RenderHtml source={{ html: content }} contentWidth={width} />}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  imageContainer: {
    marginVertical: 15,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  image: {
    width: '100%',
    height: 150,
    resizeMode: 'cover',
    borderRadius: 3,
    marginBottom: 5,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    fontSize: hp('2.6%'),
    fontWeight: '400',
    textAlign: 'center',
  },
  imageBg: {
    height: 180,
    justifyContent: 'flex-end',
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
});

export default PostDetailScreen;
