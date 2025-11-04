import React from 'react';
import { useNavigation } from '@react-navigation/native';
import { TouchableOpacity } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

type PropsT = {
  uri: string;
  color?: string;
  size?: number;
};

const StyledHeaderButton = ({ uri, color = 'black', size = 32, ...props }: PropsT) => {
  const navigation = useNavigation();

  return (
    <TouchableOpacity onPress={() => navigation.navigate(uri)} style={{ marginLeft: 10 }}>
      <MaterialIcons name="arrow-back" size={size} color={color} line-weight={20} {...props} />
    </TouchableOpacity>
  );
};

export default StyledHeaderButton;
