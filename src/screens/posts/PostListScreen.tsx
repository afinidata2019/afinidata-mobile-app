import { colorsPallete } from '../../theme/colors';
import PostThumb from './PostThumb';
import Loader from '../../components/loaders/Loader';
import React, { useCallback, useContext, useEffect, useState } from 'react';
import { PostI } from '../../interfaces/posts.interface';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScrollView, StyleSheet, View } from 'react-native';
import { getFeaturedArticles } from '../../services/posts.service';
import StyledTextInput from '../../components/styled/StyledTextInput';
import { heightPercentageToDP as hp, widthPercentageToDP } from 'react-native-responsive-screen';
import { ArticleContext } from '../../context/ArticleContext';
import i18n from '../../helpers/i18n';
import PostMainMessage from './components/PostMainMessage';
import HeaderTitle from '../../components/library/HeaderTitle';
import AfiniText from '../../components/library/AfiniText';

const PostListScreen = () => {
  const { searchText, setSearchText } = useContext(ArticleContext);
  const [posts, setPosts] = useState<PostI[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const resp = await getFeaturedArticles({
          lang: i18n.currentLocale(),
          search: searchText,
          ...(searchText.length === 0 && { featured: true }),
        });
        setPosts(resp.data.posts);
        setLoading(false);
      } catch (e) {
        console.error(e);
      }
    }

    let timer = setTimeout(() => {
      fetchData();
    }, 800);

    return () => {
      clearTimeout(timer);
    };
  }, [searchText]);

  if (loading) {
    return <Loader text={i18n.t('buscando')} />;
  }

  return (
    <SafeAreaView style={styles.root}>
      <HeaderTitle
        title={i18n.t('posts')}
        backUrl="HomeScreen"
        bgColor="#a1c661"
        bubbleColor="#d0e2b0"
        showIconHeader={false}>
        <StyledTextInput
          value={searchText}
          onChangeText={(value) => setSearchText(value)}
          placeholder={i18n.t('post_list_screen_buscar_articulo')}
        />
      </HeaderTitle>

      <ScrollView showsVerticalScrollIndicator={false}>
        <PostMainMessage />

        {searchText.length === 0 ? (
          <AfiniText style={styles.title}>
            {i18n.t('post_list_screen_articulos_destacados')}
          </AfiniText>
        ) : (
          <>
            <AfiniText style={styles.title}>
              {i18n.t('post_list_screen_resultados_de_la_busqueda')}{' '}
            </AfiniText>
            <AfiniText style={styles.title}>{searchText}</AfiniText>
          </>
        )}

        {posts.length === 0 && (
          <View style={styles.noDataContainer}>
            <AfiniText style={styles.noDataText}>
              {i18n.t('post_list_screen_no_se_encontraron_articulos')}
            </AfiniText>
          </View>
        )}

        <View style={styles.dataContainer}>
          {posts.map((item) => (
            <PostThumb item={item} key={item.id} />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: 'white',
  },
  dataContainer: {
    flex: 1,
    flexWrap: 'wrap',
    flexDirection: 'row',
  },
  textInput: {
    height: 40,
    borderBottomWidth: 1,
    borderBottomColor: 'grey',
  },
  title: {
    marginTop: 15,
    marginLeft: widthPercentageToDP('5%'),
    fontWeight: '600',
    fontSize: hp('2.5%'),
    color: colorsPallete.afiniDark,
  },
  noDataContainer: {
    marginTop: 30,
    alignItems: 'center',
  },
  noDataText: {
    fontSize: hp('2%'),
    fontWeight: '600',
  },
});

export default PostListScreen;
