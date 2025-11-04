import React, { useContext } from 'react';
import { StyleSheet, View, Image } from 'react-native';
import { colorsPallete } from '../../../theme/colors';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { TipContext } from '../../../context/TipContext';
import AfiniText from '../../../components/library/AfiniText';
import { ActivityIndicator } from 'react-native-paper';

const Tips = () => {
  const { tip, isReadyTip } = useContext(TipContext);
  const { title = '', text = '' } = tip;
  if (!isReadyTip) {
    return <ActivityIndicator />;
  }

  if (tip && title !== '' && text !== '') {
    return (
      <View style={styles.root}>
        <View style={styles.leftCol}>
          <Image
            source={require('./../../../../assets/animated-items/bulb.gif')}
            style={styles.image}
          />
        </View>
        <View style={styles.rightCol}>
          <AfiniText style={styles.title}>{title}</AfiniText>
          <AfiniText style={styles.description}>{text}</AfiniText>
        </View>
      </View>
    );
  }

  return null;
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    flexDirection: 'row',
    paddingHorizontal: wp('5%'),
    marginVertical: 10,
  },
  leftCol: {
    backgroundColor: '#dcf3fb',
    borderBottomLeftRadius: 15,
    borderTopLeftRadius: 15,
    padding: 6,
    justifyContent: 'center',
  },
  rightCol: {
    flex: 1,
    backgroundColor: '#dcf3fb',
    borderBottomRightRadius: 15,
    borderTopRightRadius: 15,
    padding: 6,
    justifyContent: 'center',
  },
  title: {
    color: colorsPallete.afiniDark,
    fontFamily: 'Montserrat_600SemiBold',
    fontSize: hp('2%'),
    fontWeight: 'bold',
    textAlign: 'left',
  },
  description: {
    paddingTop: 10,
    color: colorsPallete.afiniDark,
    fontFamily: 'Montserrat_500Medium',
    fontSize: hp('1.5%'),
    textAlign: 'left',
  },
  image: {
    width: hp('10%'),
    height: hp('10%'),
  },
});

export default Tips;
