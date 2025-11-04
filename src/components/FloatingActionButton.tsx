import React from 'react';
import { colors } from '../helpers/colors';
import { Ionicons } from '@expo/vector-icons';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import AfiniText from './library/AfiniText';

type Props = {
  size?: number;
  bgColor?: string;
  onPress: () => void;
  boxSize?: {
    w: number;
    h: number;
  };
};

const FloatingActionButton = ({
  bgColor = colors.accent,
  size = 30,
  boxSize = { w: 60, h: 60 },
  onPress,
}: Props) => {
  const { w, h } = boxSize;
  return (
    <View style={{ ...styles.container, width: w, height: h, backgroundColor: bgColor }}>
      <TouchableOpacity activeOpacity={0.8} onPress={onPress}>
        <AfiniText style={{ color: 'white' }}>
          <Ionicons size={size} color="white" name="add-outline" />
        </AfiniText>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    right: 10,
    bottom: 10,
    borderRadius: 100,
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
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

export default FloatingActionButton;
