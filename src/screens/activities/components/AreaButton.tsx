import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { View, Text, StyleSheet, Image, Pressable } from 'react-native';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import i18n from 'i18n-js';

interface Props {
  id: string;
  bgColor: string;
  icon: any;
  text: string;
  label: string;
  name?: string;
}

const AreaButton = ({ id, bgColor, icon, text, label, name }: Props) => {
  const navigation = useNavigation();

  const handleNavigate = () => {
    navigation.navigate('ActivitiesListScreen', { area: name });
  };

  return (
    <Pressable onPress={handleNavigate}>
      <View style={{ ...styles.button, backgroundColor: bgColor, borderColor: bgColor }}>
        <View style={styles.col1}>
          <Image source={icon} style={styles.image} />
        </View>
        <View style={styles.col2}>
          <Text style={styles.text}>{i18n.t(label)}</Text>
        </View>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  text: {
    fontSize: hp('2.5%'),
    color: 'white',
    fontWeight: '600',
  },
  col1: {
    flex: 1,
    alignItems: 'center',
  },
  col2: {
    flex: 2,
  },
  image: {
    width: 36,
    height: 36,
  },
  button: {
    flexDirection: 'row',
    marginVertical: 10,
    borderWidth: 1,
    marginHorizontal: 10,
    borderRadius: 10,
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default AreaButton;
