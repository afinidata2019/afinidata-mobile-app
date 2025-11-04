import React from 'react';
import { Image } from 'react-native';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';

type Props = {
  color: 'white' | 'blue';
};

const IconHeader = ({ color = 'white' }: Props) => {
  const images = {
    blue: {
      star: require('../../../assets/areas/star-blue.png'),
      heart: require('../../../assets/areas/heart-blue.png'),
      brain: require('../../../assets/areas/brain-blue.png'),
      chat: require('../../../assets/areas/chat-blue.png'),
      rompe: require('../../../assets/areas/rompe-blue.png'),
      muscle: require('../../../assets/areas/muscle-blue.png'),
    },
    white: {
      star: require('../../../assets/areas/star-white.png'),
      heart: require('../../../assets/areas/heart-white.png'),
      brain: require('../../../assets/areas/brain-white.png'),
      chat: require('../../../assets/areas/chat-white.png'),
      rompe: require('../../../assets/areas/rompe-white.png'),
      muscle: require('../../../assets/areas/muscle-white.png'),
    },
  };

  return (
    <>
      <Image
        source={color === 'white' ? images.white.star : images.blue.star}
        style={{
          width: 18,
          height: 18,
          position: 'absolute',
          top: 40,
          left: wp('25%'),
        }}
      />

      <Image
        source={color === 'white' ? images.white.heart : images.blue.heart}
        style={{
          width: 18,
          height: 18,
          position: 'absolute',
          top: 20,
          left: wp('45%'),
        }}
      />

      <Image
        source={color === 'white' ? images.white.brain : images.blue.brain}
        style={{
          width: 18,
          height: 18,
          position: 'absolute',
          top: 40,
          left: wp('65%'),
        }}
      />

      <Image
        source={color === 'white' ? images.white.chat : images.blue.chat}
        style={{
          width: 18,
          height: 18,
          position: 'absolute',
          bottom: 40,
          left: wp('25%'),
        }}
      />

      <Image
        source={color === 'white' ? images.white.rompe : images.blue.rompe}
        style={{
          width: 18,
          height: 18,
          position: 'absolute',
          bottom: 20,
          left: wp('45%'),
        }}
      />

      <Image
        source={color === 'white' ? images.white.muscle : images.blue.muscle}
        style={{
          width: 18,
          height: 18,
          position: 'absolute',
          bottom: 40,
          left: wp('65%'),
        }}
      />
    </>
  );
};

export default IconHeader;
