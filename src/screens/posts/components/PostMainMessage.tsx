import React from 'react';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import i18n from '../../../helpers/i18n';
import { View, StyleSheet, Image } from 'react-native';
import { colorsPallete } from '../../../theme/colors';
import AfiniText from '../../../components/library/AfiniText';

const PostMainMessage = () => {
  return (
    <View style={styles.root}>
      <View style={styles.imageContainer}>
        <Image
          source={require('./../../../../assets/animated-items/bulb.gif')}
          style={styles.image}
        />
      </View>
      <AfiniText style={styles.title}>{i18n.t('dedicale_five_minutes_text')}</AfiniText>
      <AfiniText style={styles.subtitle}>{i18n.t('press_over_the_text')}</AfiniText>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    backgroundColor: 'white',
    marginHorizontal: 20,
    marginTop: 20,
    paddingHorizontal: wp('5%'),
    paddingVertical: 8,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
    elevation: 2,
  },
  title: {
    fontSize: 12,
    color: 'black',
    fontWeight: '600',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 11,
    color: colorsPallete.afiniDark,
  },
  imageContainer: {
    position: 'absolute',
    top: -15,
    right: -25,
    transform: [{ rotate: '25deg' }],
  },
  image: {
    width: 60,
    height: 60,
  },
});

export default PostMainMessage;
