import React from 'react';
import { StyleSheet, View } from 'react-native';
import { colorsPallete } from '../../../theme/colors';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import AfiniTextInput from '../../../components/library/AfiniTextInput';

const SearchInput = () => {
  return (
    <View style={styles.inputContainer}>
      <AfiniTextInput
        mode="outlined"
        style={styles.input}
        theme={{ roundness: 25 }}
        placeholder="Buscar..."
        outlineColor={colorsPallete.afiniGrey2}
        activeOutlineColor={colorsPallete.afiniBlue2}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  inputContainer: {
    marginTop: 15,
    paddingHorizontal: wp('4%'),
  },
  input: {
    height: 50,
    borderColor: colorsPallete.afiniGrey1,
  },
});

export default SearchInput;
