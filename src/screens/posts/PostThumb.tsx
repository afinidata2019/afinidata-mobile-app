import React from 'react';
import { useNavigation } from '@react-navigation/native';
import { View, TouchableOpacity, Image, StyleSheet } from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { PostI } from '../../interfaces/posts.interface';
import AfiniText from '../../components/library/AfiniText';
import { formatTitle } from '../../helpers/text-format';

type PropsT = {
  item: PostI;
};
const PostThumb = ({ item }: PropsT) => {
  const navigation = useNavigation();
  const { article, name, id } = item;

  const handleClick = () => {
    navigation.navigate('PostDetailScreen', {
      item,
    });
  };

  return (
    <TouchableOpacity onPress={handleClick} activeOpacity={0.5} style={styles.root}>
      <Image source={{ uri: article.thumbnail }} style={styles.imagePost} />
      <View style={styles.textContainer}>
        <AfiniText style={styles.titleText}>
          {formatTitle(name.substring(0, 35))} {name.length > 50 && '...'}
        </AfiniText>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  root: {
    width: '40%',
    margin: wp('4.2%'),
    backgroundColor: 'white',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    borderRadius: 8,
  },
  imagePost: {
    height: hp('15%'),
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
  },
  textContainer: {
    padding: 10,
  },
  titleText: {
    fontSize: hp('1.6%'),
    textAlign: 'center',
    fontWeight: 'bold',
  },
});

export default PostThumb;
