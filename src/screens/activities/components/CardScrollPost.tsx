import React from 'react';
import { View, ImageBackground } from 'react-native';
import AfiniText from '../../../components/library/AfiniText';
import { colorsPallete } from '../../../theme/colors';

interface Props {
  color?: string;
}

const CardScrollPost = ({ color }: Props) => {
  return (
    <View
      style={{
        height: 200,
        width: 120,
        margin: 5,
        borderRadius: 10,
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: {
          width: 0,
          height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
      }}>
      <ImageBackground
        resizeMode="cover"
        style={{
          width: '100%',
          height: '100%',
          justifyContent: 'center',
          alignItems: 'center',
        }}
        source={{
          uri: 'https://blogscdn.thehut.net/app/uploads/sites/1160/2017/05/mom-baby-620.jpg',
        }}>
        <View
          style={{
            backgroundColor: color ? color : colorsPallete.afiniDark,
            position: 'absolute',
            top: 0,
            opacity: 0.5,
            width: '100%',
            height: '100%',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        />
        <AfiniText
          style={{
            color: 'white',
            fontSize: 22,
            fontWeight: 'bold',
            zIndex: 9999,
            margin: 10,
          }}>
          Lorem, ipsum dolor sit amet
        </AfiniText>
      </ImageBackground>
    </View>
  );
};

export default CardScrollPost;
