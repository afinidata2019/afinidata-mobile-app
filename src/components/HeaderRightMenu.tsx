import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { View, Image, TouchableOpacity } from 'react-native';
import i18n from '../helpers/i18n';
import AfiniText from './library/AfiniText';

const HeaderRightMenu = () => {
  const navigation = useNavigation();

  return (
    <TouchableOpacity
      onPress={() => navigation.navigate(i18n.t('bottom_tabs.profile'))}
      activeOpacity={0.8}>
      <View
        style={{
          marginRight: 16,
          justifyContent: 'center',
          alignItems: 'center',
          flexDirection: 'row',
        }}>
        <Image
          source={require('../../assets/button-tabs/kids.png')}
          style={{ width: 42, height: 42 }}
        />
        <AfiniText>Mis peques</AfiniText>
      </View>
    </TouchableOpacity>
  );
};

export default HeaderRightMenu;
