import React from 'react';
import { Button } from 'react-native-paper';
import AfiniText from './library/AfiniText';

interface Props {
  text: string;
  bgColor: string;
  onPress: () => void;
  styles?: any;
  color?: 'white' | 'black' | '#1c1c1c';
  disabled?: boolean;
  iconType?: 'google' | 'facebook' | undefined;
}

const CustomButton = ({
  text,
  bgColor,
  onPress,
  styles = {},
  color = 'white',
  disabled = false,
  iconType,
}: Props) => {
  return (
    <Button
      icon={iconType}
      labelStyle={{ color: iconType === 'google' ? '#DB4437' : '#4267B2', fontSize: 20 }}
      onPress={onPress}
      mode="contained"
      style={{
        padding: 0,
        backgroundColor: bgColor,
        borderRadius: 50,
        ...(styles as any),
        opacity: disabled ? 0.5 : 1,
      }}
      disabled={disabled}>
      <AfiniText style={{ fontSize: 12, color, textTransform: 'none' }}>{text}</AfiniText>
    </Button>
  );
};

export default CustomButton;
