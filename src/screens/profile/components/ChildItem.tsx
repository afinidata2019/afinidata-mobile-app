import React, { useContext } from 'react';
import { StyleSheet, View, Text, Image, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { ProfileContext } from '../context/ProfileProvider';
import i18n from '../../../helpers/i18n';
import { useChildren } from '../../../context/ChildrenContext';

interface Props {
  item: any;
  active: boolean;
  isProfilePage?: boolean;
  onPress?: () => void;
}

const ChildItem = ({ item, active, isProfilePage = true, onPress }: Props) => {
  const { setActiveChild } = useChildren();
  const { setShow } = useContext(ProfileContext);

  const handleSelectInstance = async () => {
    setActiveChild(item.id);
    isProfilePage && setShow(false);

    onPress && onPress();
  };

  return (
    <TouchableOpacity onPress={handleSelectInstance} activeOpacity={0.5} disabled={active}>
      <View
        style={{ ...styles.root, backgroundColor: active ? 'rgba(100,71,148,0.25)' : '#F5F5F5' }}>
        <View style={styles.container}>
          <View style={{ flex: 1, justifyContent: 'center' }}>
            <Image
              source={require('../../../../assets/baby/baby.png')}
              style={{
                position: 'absolute',
                width: 45,
                height: 45,
                borderRadius: 200,
              }}
            />
          </View>
          <View style={{ flex: 2 }}>
            <Text style={styles.name}>{item?.name}</Text>
            <Text style={styles.age}>
              {item?.months} {i18n.t('meses')}
            </Text>
          </View>
          <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            {active && (
              <MaterialCommunityIcons name="check-circle-outline" size={22} color="green" />
            )}
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    marginHorizontal: 10,
    padding: 15,
    marginVertical: 5,
    borderRadius: 10,
  },
  container: {
    flexDirection: 'row',
  },
  name: { fontSize: hp('2.5%'), fontWeight: '600' },
  age: { fontSize: hp('2%'), fontWeight: '400' },
});

export default ChildItem;
