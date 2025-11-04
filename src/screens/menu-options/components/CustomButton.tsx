import React from 'react';

import { styles } from '../styles';

import { View, TouchableOpacity, Text } from 'react-native';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';

interface ButtonProps {
  text: string;
  buttonStyles: any[];
  handlePress: () => void;
}

const CustomButton = ({ text, buttonStyles, handlePress }: ButtonProps) => {
  return (
    <View style={{ paddingTop: hp('2%') }}>
      <TouchableOpacity style={[...buttonStyles]} onPress={handlePress}>
        <Text style={styles.textStyle}>{text}</Text>
      </TouchableOpacity>
    </View>
  );
};

export default CustomButton;
