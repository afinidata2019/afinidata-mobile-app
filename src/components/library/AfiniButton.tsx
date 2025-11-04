import React from 'react';
import { Text, StyleSheet, TouchableOpacity, View, Dimensions } from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { colorsPallete } from '../../theme/colors';

type PropsT = {
  title: string;
  onPress: () => void;
  buttonWidth?: number;
  buttonHeight?: number;
  bgColor?: string;
  borderColor?: string;
  fontColor?: string;
  mt?: number;
  mb?: number;
  disabled?: boolean | undefined;
  borderRadius?: number;
  fontSize?: number;
  textUpperCase?: boolean;
  elevation?: number;
  shadowOpacity?: number;
  shadowRadius?: number;
  paddingHorizontal?: number;
};

const { width: w } = Dimensions.get('window');
const { height: h } = Dimensions.get('window');

const AfiniButton = ({
  title,
  onPress,
  buttonWidth = 0.8,
  bgColor = colorsPallete.afiniBlue,
  borderColor = colorsPallete.afiniBlue,
  fontColor = 'white',
  mt = 0,
  mb = 0,
  disabled = false,
  borderRadius = 8,
  buttonHeight = 0.071,
  fontSize = hp('2%'),
  textUpperCase = false,
  elevation = 0,
  shadowOpacity = 0,
  shadowRadius = 0,
  paddingHorizontal = 0,
}: PropsT) => {
  return (
    <View style={{ alignItems: 'center', marginTop: mt, marginBottom: mb }}>
      <View style={{ opacity: disabled ? 0.6 : 1 }}>
        <TouchableOpacity
          onPress={onPress}
          disabled={disabled}
          activeOpacity={0.9}
          style={{
            ...styles.button,
            backgroundColor: bgColor,
            justifyContent: 'center',
            borderColor: borderColor,
            opacity: 1,
            borderWidth: 1,
            width: w * buttonWidth,
            height: h * buttonHeight,
            borderRadius: borderRadius,
            shadowOpacity: shadowOpacity,
            shadowRadius: shadowRadius,
            elevation: elevation,
            paddingHorizontal: paddingHorizontal,
          }}>
          <Text
            style={{
              color: fontColor,
              fontSize: fontSize,
              textTransform: textUpperCase ? 'uppercase' : 'none',
              ...styles.title,
            }}>
            {title}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  button: {
    marginLeft: wp('5%'),
    marginRight: wp('5%'),
  },
  title: {
    textAlign: 'center',
    fontFamily: 'Montserrat_600SemiBold',
  },
});
export default AfiniButton;
