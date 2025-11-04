import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import i18n from '../../../helpers/i18n';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { colorsPallete } from '../../../theme/colors';
import AfiniText from '../../../components/library/AfiniText';
import { useChildren } from '../../../context/ChildrenContext';

const MainInfoChild = () => {
  const { activeChild, activeChildMonths } = useChildren();
  const navigation = useNavigation();

  return (
    <>
      <AfiniText style={{ fontSize: hp('2.5%'), marginLeft: 25 }}>Perfil</AfiniText>
      <View style={{ flexDirection: 'row' }}>
        <View style={{ flex: 2, justifyContent: 'center', alignItems: 'center' }}>
          <View style={{ position: 'relative' }}>
            <Image
              source={require('../../../../assets/baby/baby.png')}
              style={{
                width: 100,
                height: 100,
                borderRadius: 200,
              }}
            />
            <TouchableOpacity
              activeOpacity={0.8}
              style={styles.editButton}
              onPress={() =>
                navigation.navigate(i18n.t('bottom_tabs.profile'), { screen: 'EditProfileScreen' })
              }>
              <View style={{ justifyContent: 'center', alignItems: 'center', flex: 1 }}>
                <MaterialCommunityIcons name="pencil" style={{ color: 'white' }} size={20} />
              </View>
            </TouchableOpacity>
          </View>
        </View>
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <Text style={styles.childName}>{activeChild?.name}</Text>
          <Text style={styles.childAge}>
            {activeChildMonths()} {i18n.t('meses')}
          </Text>
        </View>

        <View style={{ justifyContent: 'center', alignItems: 'center', flex: 1 }}></View>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  childName: {
    fontSize: hp('3%'),
    fontWeight: '600',
  },
  childAge: {
    fontSize: hp('2%'),
    fontWeight: '400',
    marginTop: 5,
  },
  editButton: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 32,
    height: 32,
    borderRadius: 40,
    backgroundColor: colorsPallete.afiniBlue2,
    borderWidth: 1,
    borderColor: 'white',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
});

export default MainInfoChild;
