import { useNavigation } from '@react-navigation/core';
import React, { ReactNode } from 'react';
import { View, StyleSheet } from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import AfiniText from './AfiniText';
import FloatingActionArrow from './FloatingActionArrow';
import IconHeader from './IconHeader';

type Props = {
  title: string;
  showIconHeader?: boolean;
  text?: string;
  bgColor?: string;
  bubbleColor?: string;
  backUrl?: string | null;
  optionalRouteParams?: any;
  hideBackButton?: boolean;
  callback?: () => void;
  children?: ReactNode;
};
const HeaderTitle = ({
  title,
  showIconHeader = true,
  text = '',
  bgColor = '#1dade1',
  bubbleColor = '#5bd5fe',
  backUrl = 'OptionsLoginScreen',
  optionalRouteParams = {},
  hideBackButton = false,
  callback,
  children,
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

      {showIconHeader && <IconHeader color="white" />}

      <View
        style={{
          position: 'absolute',
          width: 60,
          height: 60,
          borderWidth: 5,
          borderColor: bubbleColor,
          borderRadius: 500,
          bottom: 5,
          left: -10,
        }}
      />
      <View
        style={{
          position: 'absolute',
          width: 5,
          height: 5,
          borderWidth: 5,
          borderColor: bubbleColor,
          borderRadius: 500,
          bottom: 55,
          left: 45,
        }}
      />
      <View
        style={{
          position: 'absolute',
          width: 100,
          height: 100,
          borderWidth: 5,
          borderColor: bubbleColor,
          borderRadius: 500,
          top: 0,
          right: -30,
        }}
      />
      <View
        style={{
          position: 'absolute',
          width: 10,
          height: 10,
          borderWidth: 2,
          borderColor: bubbleColor,
          borderRadius: 500,
          top: 50,
          right: 75,
        }}
      />
      <View>
        <AfiniText style={styles.headerText}>{title}</AfiniText>
        {text !== '' && <AfiniText style={styles.text}>{text}</AfiniText>}
      </View>
      {children && <View>{children}</View>}
    </View>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    height: hp('22%'),
    borderBottomRightRadius: 20,
    borderBottomLeftRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  headerText: {
    color: 'white',
    fontSize: hp('3%'),
    fontWeight: '700',
    width: wp('80%'),
    textAlign: 'center',
    fontFamily: 'Montserrat_600SemiBold',
  },
  text: {
    fontSize: hp('2%'),
    color: 'white',
    fontWeight: '400',
    textAlign: 'center',
    marginTop: 5,
    lineHeight: hp('2.5%'),
    marginHorizontal: wp('5%'),
  },
});

export default HeaderTitle;
