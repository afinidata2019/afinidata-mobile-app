import React from 'react';
import { View } from 'react-native';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import AfiniText from '../../../components/library/AfiniText';
import { colorsPallete } from '../../../theme/colors';

interface Props {
  text: string;
}

const TitleSection = ({ text }: Props) => {
  return (
    <View>
      <AfiniText
        style={{
          fontWeight: 'bold',
          fontSize: wp('7%'),
          letterSpacing: -1,
          marginVertical: 10,
          color: colorsPallete.afiniPurple,
        }}>
        {text}
      </AfiniText>
    </View>
  );
};

export default TitleSection;
