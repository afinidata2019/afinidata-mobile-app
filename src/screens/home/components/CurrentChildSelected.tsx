import React from 'react';
import { View, StyleSheet, Image, TouchableOpacity, Text } from 'react-native';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { colorsPallete } from '../../../theme/colors';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import i18n from '../../../helpers/i18n';
import { useChildren } from '../../../context/ChildrenContext';
interface Props {
  onButtonPress: () => void;
}

const CurrentChildSelected = ({ onButtonPress }: Props) => {
  const { activeChild, activeChildMonths } = useChildren();
  const navigation = useNavigation();

  return (
    <View style={styles.root}>
      <View style={styles.row}>
        <View style={styles.content}>
          <Text style={styles.childName}>{activeChild?.name}</Text>
          <Text style={styles.childAge}>
            {activeChildMonths()} {i18n.t('meses')}
          </Text>
          <View>
            <TouchableOpacity
              onPress={onButtonPress}
              activeOpacity={0.8}
              style={styles.selectorButton}>
              <Text style={styles.buttonText}>{i18n.t('childInfo.select_peque')}</Text>
            </TouchableOpacity>
          </View>
        </View>
        <View style={styles.img}>
          <Image
            resizeMode="cover"
            source={require('../../../../assets/baby/baby.png')}
            style={{
              borderRadius: 200,
              width: 90,
              height: 90,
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
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    marginBottom: 10,
    borderBottomWidth: 2,
    paddingVertical: 5,
    borderBottomColor: colorsPallete.afiniGrey1,
  },
  row: {
    flexDirection: 'row',
    marginHorizontal: 10,
  },
  img: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    justifyContent: 'center',
    flex: 1,
    padding: 12,
  },
  childName: {
    fontSize: hp('3%'),
    fontWeight: '600',
  },
  childAge: {
    fontSize: hp('2%'),
    fontWeight: '400',
    marginTop: 5,
    marginBottom: 10,
  },
  selectorButton: {
    backgroundColor: colorsPallete.afiniPurple,
    padding: 5,
    borderRadius: 100,
  },
  buttonText: {
    color: 'white',
    textAlign: 'center',
    fontWeight: '600',
  },
  editButton: {
    position: 'absolute',
    top: 10,
    right: 40,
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

export default CurrentChildSelected;
