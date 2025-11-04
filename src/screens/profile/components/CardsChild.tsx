import React from 'react';
import { ScrollView, View, TouchableOpacity, Image, StyleSheet } from 'react-native';
import AfiniText from '../../../components/library/AfiniText';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { MaterialIcons } from '@expo/vector-icons';
import { colorsPallete } from '../../../theme/colors';
import i18n from '../../../helpers/i18n';
import { useChildren } from '../../../context/ChildrenContext';

const CardsChild = () => {
  const { activeChild, children, setActiveChild } = useChildren();

  const handleSelectInstance = async (item: any) => {
    setActiveChild(item.id);
  };

  return (
    <>
      <View style={styles.textContainer}>
        <AfiniText style={{ fontSize: hp('2%'), textAlign: 'center' }}>
          {i18n.t('profile_screen.seeChildProfile')}
        </AfiniText>
      </View>
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        horizontal={true}
        showsHorizontalScrollIndicator={false}>
        {children.map((item: any) => (
          <TouchableOpacity
            key={item.id}
            activeOpacity={0.9}
            style={{
              ...styles.container,
              backgroundColor: item.id === activeChild?.id ? 'white' : '#F5F5F5',
              position: 'relative',
            }}
            onPress={() => handleSelectInstance(item)}>
            {item.id === activeChild?.id && (
              <View style={{ position: 'absolute', top: 5, right: 5 }}>
                <MaterialIcons name="check-circle" size={18} color={colorsPallete.afiniGreen} />
              </View>
            )}
            <Image source={require('../../../../assets/baby/baby.png')} style={styles.image} />
            <AfiniText style={{ marginTop: 10 }}>{item?.name?.trim().substring(0, 10)}</AfiniText>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </>
  );
};

const styles = StyleSheet.create({
  scrollContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 10,
    marginVertical: 10,
  },
  container: {
    flex: 1,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    marginHorizontal: 5,
    borderRadius: 5,
    width: 110,
    height: 130,
    marginBottom: 10,
    marginTop: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: 55,
    height: 55,
    borderRadius: 200,
  },
  textContainer: {
    paddingHorizontal: 10,
    marginTop: 10,
  },
});

export default CardsChild;
