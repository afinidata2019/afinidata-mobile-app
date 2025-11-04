import React from 'react';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { TouchableOpacity, View, Image, StyleSheet } from 'react-native';
import AfiniText from '../../../components/library/AfiniText';
import { useNavigation } from '@react-navigation/native';
import { formatTitle } from '../../../helpers/text-format';
interface Props {
  item: any;
  previous?: 'main' | 'list';
}

const SingleCardPost = ({ item, previous = 'list' }: Props) => {
  const navigation = useNavigation();

  const handleCardPress = async (item: any) => {
    navigation.navigate('ActivityDetailScreen', { item, backTo: previous });
  };

  const getImageSrc = () => {
    const { post } = item;

    if (post.thumbnail.startsWith('https://gallery.mailchimp.com')) {
      return item.img_link;
    }

    return post.thumbnail || item.defaul_img;
  };

  return (
    <View style={styles.main}>
      <TouchableOpacity onPress={() => handleCardPress(item)} activeOpacity={0.8}>
        <Image
          source={{
            uri: getImageSrc(),
          }}
          style={styles.imagePost}
        />
        <View style={styles.textContainer}>
          <AfiniText style={styles.titleText}>
            {formatTitle(item.title.substring(0, 45)) || ''} {item.title.length > 45 && '...'}
          </AfiniText>
        </View>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  main: {
    width: '45%',
    marginRight: 10,
    backgroundColor: 'white',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    borderRadius: 10,
    marginBottom: 10,
    marginTop: 10,
    height: 150,
  },
  imagePost: {
    height: 90,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
  },
  textContainer: {
    padding: 5,
    marginTop: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  titleText: {
    fontSize: hp('1.6%'),
    textAlign: 'center',
    fontWeight: 'bold',
  },
});

export default SingleCardPost;
