import { DrawerActions, useNavigation } from '@react-navigation/native';
import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { colorsPallete } from '../theme/colors';
import { MaterialIcons } from '@expo/vector-icons';

const HeaderDrawerToogleMenu = () => {
  const navigation = useNavigation();

  return (
    <View>
      <TouchableOpacity onPress={() => navigation.dispatch(DrawerActions.openDrawer())}>
        <MaterialIcons
          name="menu"
          size={28}
          style={{
            marginLeft: 10,
            marginTop: 0,
            color: colorsPallete.afiniDark,
          }}></MaterialIcons>
      </TouchableOpacity>
    </View>
  );
};

export default HeaderDrawerToogleMenu;
