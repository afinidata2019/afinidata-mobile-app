import React, { useContext } from 'react';
import { Image, TouchableOpacity, StyleSheet, View } from 'react-native';
import 'moment/locale/es';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { useNavigation } from '@react-navigation/native';
import { ActitiviesOfflineContext } from '../../context/ActitiviesOfflineContext';
import AfiniText from '../../components/library/AfiniText';

type SingleActivityT = {
  item: any;
};

const SingleActivity = ({ item }: SingleActivityT) => {
  const navigation = useNavigation();
  const { getActivityById } = useContext(ActitiviesOfflineContext);

  const handleClick = async (id: any) => {
    await getActivityById(id);
    navigation.navigate('ShowActivityScreen');
  };

  return (
    <View style={styles.root}>
      <TouchableOpacity onPress={() => handleClick(item.post_id)} activeOpacity={0.5}>
        <Image source={{ uri: `data:image/jpeg;base64,${item.image}` }} style={styles.image} />
      </TouchableOpacity>
      <AfiniText style={styles.text}>{item.title?.slice(0, 30)} ...</AfiniText>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    width: '40%',
    margin: wp('4.2%'),
  },
  image: {
    height: hp('15%'),
    borderRadius: 20,
  },
  text: {
    fontSize: hp('2%'),
    marginTop: 10,
    textAlign: 'center',
    fontWeight: 'bold',
  },
});

export default SingleActivity;
