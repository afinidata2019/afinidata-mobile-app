import React from 'react';
import { Dimensions, View } from 'react-native';
import { colorsPallete } from '../../theme/colors';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';

const { width } = Dimensions.get('window');

const Separator = () => {
  return (
    <View
      style={{
        borderBottomWidth: 2,
        width: width * 0.25,
        justifyContent: 'center',
        alignItems: 'center',
        marginHorizontal: wp('5%'),
        marginTop: 10,
        marginBottom: 10,
        borderColor: colorsPallete.afiniGrey1,
      }}
    />
  );
};

export default Separator;
