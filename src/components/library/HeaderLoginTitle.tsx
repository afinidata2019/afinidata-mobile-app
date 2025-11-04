import { useNavigation } from '@react-navigation/core';
import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import FloatingActionArrow from './FloatingActionArrow';

interface ImageI {
  id: number;
  uri: any;
}

const images: ImageI[] = [
  {
    id: 1,
    uri: require('../../../assets/animated-items/avatar-user-in-circle.gif'),
  },
  {
    id: 2,
    uri: require('../../../assets/animated-items/baby.gif'),
  },
];

type Props = {
  title: string;
  text?: string;
  bgColor?: string;
  backUrl?: string | null;
  optionalRouteParams?: any;
  hideBackButton?: boolean;
  imageId: number;
  callback?: () => void;
};
const HeaderLoginTitle = ({
  title,
  text = '',
  bgColor = '#1dade1',
  backUrl = 'OptionsLoginScreen',
  optionalRouteParams = {},
  hideBackButton = false,
  imageId = 1,
  callback,
}: Props) => {
  const navigation = useNavigation();

  return (
    <View style={{ ...styles.headerContainer, backgroundColor: bgColor }}>
      {!hideBackButton && (
        <FloatingActionArrow
          top={hp('4%')}
          onPress={() => {
            if (backUrl !== null) {
              navigation.navigate(backUrl, optionalRouteParams);
            }

            if (callback) {
              callback();
            }
          }}
          color="white"
        />
      )}
      <View>
        <Text style={styles.headerText}>{title}</Text>
      </View>
      <View style={styles.gifContainer}>
        <Image
          source={images[imageId].uri}
          style={{ width: wp('30%'), height: hp('25%'), aspectRatio: 1 }}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    minHeight: hp('20%'),
    maxHeight: hp('30%'),
    borderBottomRightRadius: 20,
    borderBottomLeftRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  gifContainer: {
    alignItems: 'center',
  },
  headerText: {
    color: 'white',
    fontSize: hp('2.8%'),
    width: wp('95%'),
    textAlign: 'center',
    paddingTop: hp('6%'),
    paddingLeft: wp('8%'),
    fontFamily: 'Montserrat_600SemiBold',
  },
});

export default HeaderLoginTitle;
