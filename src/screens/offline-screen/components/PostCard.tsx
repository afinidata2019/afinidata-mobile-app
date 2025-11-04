import { useNavigation } from '@react-navigation/native';
import React, { useContext } from 'react';
import { View, Image, StyleSheet, TouchableOpacity } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import AfiniText from '../../../components/library/AfiniText';
import { ActitiviesOfflineContext } from '../../../context/ActitiviesOfflineContext';
import i18n from '../../../helpers/i18n';

interface Props {
  item: any;
}

const PostCard = ({ item }: Props) => {
  const { getActivityById } = useContext(ActitiviesOfflineContext);
  const navigation = useNavigation();

  const handleClick = async (id: any) => {
    await getActivityById(id);
    navigation.navigate(i18n.t('my_bottom_tabs_guardadas'), { screen: 'ShowActivityScreen' });
  };

  return (
    <View style={styles.root}>
      <TouchableOpacity onPress={() => handleClick(item.id)} activeOpacity={0.9}>
        <Image
          source={{
            uri: `data:image/jpeg;base64,${item.image}`,
          }}
          style={styles.image}
        />
        <AfiniText style={styles.title}>{item.title}</AfiniText>
      </TouchableOpacity>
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
  title: {
    marginTop: 10,
    textAlign: 'center',
    fontWeight: 'bold',
  },
});

export default PostCard;
