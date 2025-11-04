import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colorsPallete } from '../../../theme/colors';

interface ButtonToolBarPropsI {
  text: string;
  icon: any;
  handleAction: () => void;
}

const ButtonToolbar = ({ text, icon, handleAction }: ButtonToolBarPropsI) => {
  return (
    <TouchableOpacity activeOpacity={0.5} onPress={handleAction} style={{ marginLeft: 15 }}>
      <Text style={{ fontWeight: '600' }}>
        <MaterialCommunityIcons size={22} View color={colorsPallete.afiniDark} name={icon} />
        {text}
      </Text>
    </TouchableOpacity>
  );
};

export default ButtonToolbar;
