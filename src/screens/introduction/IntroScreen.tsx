import React from 'react';
import { colors } from '../../helpers/colors';
import CustomButton from '../../components/CustomButton';
import { View, Dimensions, Image, StyleSheet, FlatList } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import i18n from '../../helpers/i18n';
import AfiniText from '../../components/library/AfiniText';

const INTRO_DATA = [
  {
    id: 1,
    image: require('../../assets/icon-1.png'),
    text: i18n.t('intro_screen_registra_a_tu_peque'),
  },
  {
    id: 2,
    image: require('../../assets/icon-2.png'),
    text: i18n.t('intro_screen_recibe_actividades_personalizadas'),
  },
];

const IntroScreen = () => {
  const navigation = useNavigation();

  const handleNavigate = () => {
    AsyncStorage.setItem('@openedApp', 'yes');
    navigation.navigate('LoginWithEmailScreen');
  };

  return (
    <View style={styles.root}>
      <View style={{ marginTop: 50, flex: 2 }}>
        <FlatList
          ListHeaderComponent={() => (
            <AfiniText style={styles.title}>{i18n.t('intro_screen_como_funciona')}</AfiniText>
          )}
          contentContainerStyle={{
            flexGrow: 1,
            justifyContent: 'center',
            padding: 10,
          }}
          data={INTRO_DATA}
          renderItem={({ item }) => (
            <View
              style={{
                flex: 1,
                marginLeft: 25,
                flexDirection: 'row',
                alignItems: 'center',
              }}>
              <Image source={item.image} style={styles.listImage} />
              <AfiniText style={styles.listText}>{item.text}</AfiniText>
            </View>
          )}
          keyExtractor={(item) => String(item.id)}
          ItemSeparatorComponent={() => <View style={{ marginVertical: 15 }} />}
        />
      </View>

      <View style={{ ...styles.btnRow, flex: 1 }}>
        <CustomButton
          onPress={handleNavigate}
          bgColor={colors.primary}
          text={i18n.t('intro_screen_continuar')}
          styles={{ width: Dimensions.get('window').width * 0.9 }}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  listText: {
    fontSize: 18,
    lineHeight: 20,
    fontWeight: '300',
  },
  listImage: {
    width: 39,
    height: 39,
    marginRight: 15,
  },
  listRow: {
    flex: 1,
    flexDirection: 'row',
    paddingHorizontal: 20,
  },
  title: {
    fontWeight: '600',
    color: '#212021',
    fontSize: 22,
    marginBottom: 30,
    textAlign: 'center',
  },
  btnRow: {
    marginTop: 20,
    justifyContent: 'center',
  },
});

export default IntroScreen;
