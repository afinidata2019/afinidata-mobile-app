import React from 'react';
import { Image, View, StyleSheet } from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import AfiniText from '../../../components/library/AfiniText';
import { formatTitle } from '../../../helpers/text-format';
import { colorsPallete } from '../../../theme/colors';

interface Post {
  imageUri?: string;
  postTitle: string;
}

interface Props {
  color?: string;
  post: Post;
}

const CardPostRecomendations = ({ post }: Props) => {
  const { postTitle, imageUri } = post;

  return (
    <View style={styles.root}>
      <View style={{ height: 90 }}>
        <Image source={{ uri: imageUri }} style={{ width: '100%', height: 100 }} />
      </View>
      <View style={{ flex: 1, justifyContent: 'flex-end', alignItems: 'center' }}>
        <AfiniText style={styles.title}>{formatTitle(postTitle.substring(0, 45))} ...</AfiniText>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    width: wp('40%'),
    marginBottom: 5,
    marginTop: 5,
    height: 150,
    shadowColor: '#171717',
    backgroundColor: 'white',
    shadowOffset: { width: -2, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    borderRadius: 10,
    elevation: 5,
  },
  title: {
    color: colorsPallete.afiniDark,
    fontFamily: 'Montserrat_400Regular',
    fontSize: hp('1.5%'),
    padding: 5,
    fontWeight: 'bold',
    textAlign: 'center',
    textAlignVertical: 'center',
    minHeight: hp('7%'),
  },
});

export default CardPostRecomendations;
