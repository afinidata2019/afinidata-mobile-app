import React from 'react';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import AfiniTextInput from '../library/AfiniTextInput';
import { StyleSheet, View, Dimensions } from 'react-native';

type PropsT = {
  value: string;
  placeholder: string;
  onChangeText: (value: string) => void;
  mt?: number;
};

const StyledTextInput = ({ value, placeholder, onChangeText, mt = 15, ...props }: PropsT) => {
  return (
    <View style={{ ...styles.rowInput, marginTop: mt, padding: 2 }}>
      <AfiniTextInput
        value={value}
        placeholder={placeholder}
        onChangeText={onChangeText}
        style={styles.input}
        {...props}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  rowInput: {
    alignSelf: 'center',
  },
  input: {
    backgroundColor: 'white',
    borderRadius: 50,
    padding: 12,
    height: hp('6.5%'),
    borderWidth: 1,
    borderColor: '#e0e0e0',
    marginVertical: 5,
    width: Dimensions.get('window').width * 0.8,
    fontSize: hp('2%'),
    paddingHorizontal: 15,
  },
});

export default StyledTextInput;
