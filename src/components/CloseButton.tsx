import React from 'react';
import { TouchableOpacity, View, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/core';

interface Props {
  color?: string;
  size?: number;
  mt?: number;
  onPress?: () => void;
}

const CloseButton = ({ color = 'rgba(0,0,0,0.5)', size = 35, mt = 10, onPress }: Props) => {
  const navigation = useNavigation();

  return (
    <View>
      <TouchableOpacity
        onPress={() => (onPress ? onPress() : navigation.navigate('HomeScreen'))}
        activeOpacity={0.9}>
        <View style={{ alignItems: 'flex-end', marginTop: mt }}>
          <Ionicons name="close-sharp" size={size} color={color} />
        </View>
      </TouchableOpacity>
    </View>
  );
};

export default CloseButton;
