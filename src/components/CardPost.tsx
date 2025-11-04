import React from 'react';
import { ImageBackground, View, StyleSheet } from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { colorsPallete } from '../theme/colors';
import AfiniText from './library/AfiniText';

interface Props {
  color?: string;
  image_uri?: string;
  post_title: string;
}

const CardPost = ({ color, image_uri, post_title }: Props) => {
  return (
    <View
      style={{
        width: wp('30%'),
        height: hp('23%'),
        margin: 5,
        shadowColor: '#000',
        shadowOffset: {
          width: 0,
          height: 2,
        },
        shadowOpacity: 0.23,
        shadowRadius: 2.62,
        elevation: 4,
        borderRadius: 8,
        marginTop: 10,
      }}>
      <View>
        <ImageBackground
          resizeMode="cover"
          style={{
            width: wp('30%'),
            height: hp('15%'),
            justifyContent: 'center',
            alignItems: 'center',
          }}
          source={{
            uri: 'https://blogscdn.thehut.net/app/uploads/sites/1160/2017/05/mom-baby-620.jpg',
          }}></ImageBackground>

        <View
          style={{
            backgroundColor: 'white',
            borderBottomEndRadius: 8,
            borderBottomLeftRadius: 8,
            padding: 5,
            height: hp('8%'),
            alignItems: 'center',
          }}>
          <AfiniText style={styles.title}>{post_title}</AfiniText>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    padding: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    color: colorsPallete.afiniDark,
    fontFamily: 'Montserrat_400Regular',
    fontSize: hp('1.7%'),
    fontWeight: 'bold',
    textAlign: 'center',
    textAlignVertical: 'center',
  },
});

export default CardPost;
