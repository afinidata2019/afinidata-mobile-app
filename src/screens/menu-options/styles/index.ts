import { StyleSheet } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { colorsPallete } from '../../../theme/colors';

export const styles = StyleSheet.create({
  root: {
    flex: 1,
    padding: 20,
    top: hp('15%'),
  },
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 22,
  },
  modalView: {
    margin: 20,
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 15,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    paddingBottom: hp('5%'),
  },
  modalText: {
    padding: hp('2%'),
    marginBottom: 15,
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize: hp('2%'),
  },
  modalText2: {
    marginBottom: 15,
    textAlign: 'center',
    fontSize: hp('2%'),
    color: colorsPallete.afiniDark,
  },
  title: {
    color: '#202120',
    fontSize: hp('2%'),
    fontWeight: 'bold',
    textAlign: 'center',
    padding: hp('6%'),
  },
  options: {
    color: colorsPallete.afiniDark,
    fontSize: hp('1.8%'),
    textDecorationLine: 'underline',
    textAlign: 'center',
    padding: hp('2%'),
  },
  image: {
    width: '100%',
    height: hp('35%'),
    resizeMode: 'stretch',
    borderRadius: 3,
    marginBottom: 5,
  },
  button: {
    borderRadius: 10,
    padding: 20,
    height: hp('8.5%'),
    width: wp('80%'),
  },
  buttonOpen: {
    backgroundColor: colorsPallete.afiniPurple,
  },
  buttonClose: {
    backgroundColor: colorsPallete.afiniPurple,
  },
  buttonOpen2: {
    backgroundColor: colorsPallete.afiniBlue,
  },
  buttonClose2: {
    backgroundColor: colorsPallete.afiniBlue,
  },
  textStyle: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize: hp('2%'),
  },
});
