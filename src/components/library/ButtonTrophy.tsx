import React from 'react';
import { colorsPallete } from '../../theme/colors';
import { useNavigation } from '@react-navigation/native';
import { View, TouchableOpacity, StyleSheet, Text } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import i18n from '../../helpers/i18n';
import AfiniText from './AfiniText';

const ButtonTrophy = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.root}>
      <TouchableOpacity activeOpacity={0.9} onPress={() => navigation.navigate('Trophies')}>
        <MaterialCommunityIcons name="trophy-variant" color="white" size={30} />
        <AfiniText style={styles.title}>{i18n.t('trophies_stack_como_obtener')}</AfiniText>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    position: 'absolute',
    left: 10,
    top: 120,
    width: 60,
    height: 60,
    zIndex: 999,
    borderRadius: 140,
    backgroundColor: colorsPallete.afiniPurple,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
  },
  title: {
    fontSize: 9,
    color: 'white',
    fontWeight: 'bold',
    marginTop: 5,
  },
});

export default ButtonTrophy;
