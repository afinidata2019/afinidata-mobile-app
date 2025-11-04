import React from 'react';
import { View, Image } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

const HeaderLogoMenu = () => {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        flexDirection: 'row',
      }}>
      <Image
        style={{ width: wp('25%'), height: hp('5%'), aspectRatio: 1 }}
        source={require('../../assets/logo/afini-logo.png')}
      />
    </View>
  );
};

export default HeaderLogoMenu;
