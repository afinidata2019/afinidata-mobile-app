import React from 'react';
import { TouchableOpacity, View, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { colorsPallete } from '../../theme/colors';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import i18n from '../../helpers/i18n';
import AfiniText from './AfiniText';

const HeaderTrophies = ({ uri }: any) => {
  const navigation = useNavigation();

  return (
    <View style={styles.root}>
      <View style={styles.leftCol}>
        <TouchableOpacity onPress={() => navigation.navigate('HomeScreen')} style={styles.btn}>
          <MaterialIcons name="close" size={32} color={colorsPallete.afiniDark} />
        </TouchableOpacity>
      </View>
      <View style={styles.rightCol}>
        <AfiniText style={{ fontWeight: 'bold', fontSize: 16, color: colorsPallete.afiniDark }}>
          {i18n.t('trophies_stack_como_obtener')}
        </AfiniText>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flexDirection: 'row',
    backgroundColor: 'white',
    height: hp('12%'),
    paddingVertical: 15,
    paddingBottom: 15,
  },
  leftCol: {
    flex: 1,
    justifyContent: 'center',
  },
  rightCol: {
    flex: 2,
    justifyContent: 'center',
  },
  btn: {
    marginLeft: 20,
  },
});

export default HeaderTrophies;
