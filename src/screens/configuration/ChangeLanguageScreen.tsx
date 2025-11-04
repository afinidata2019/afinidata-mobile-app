import React from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { FlatList, TouchableOpacity } from 'react-native-gesture-handler';
import { heightPercentageToDP, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AntDesign } from '@expo/vector-icons';
import { colorsPallete } from '../../theme/colors';
import { useNavigation } from '@react-navigation/native';
import i18n from '../../helpers/i18n';
import AfiniText from '../../components/library/AfiniText';

type PropsT = {
  item: {
    id: string;
    name: string;
    key: string;
  };
};

const RenderItem = ({ item }: PropsT) => {
  const navigation = useNavigation();

  const handlePress = async (keyLang: string) => {
    i18n.locale = keyLang;
    navigation.navigate('HomeScreen');
  };

  return (
    <Pressable style={styles.item} onPress={() => handlePress(item.key)}>
      <View>
        <AfiniText style={styles.lang}>
          {item.key && <AntDesign size={22} color={colorsPallete.afiniDark} name="check" />}{' '}
          {item.name}
        </AfiniText>
      </View>
    </Pressable>
  );
};

const ChangeLanguageScreen = () => {
  const LANGUAGES = [
    { id: '1', name: i18n.t('change_language_screen_espanol'), key: 'es' },
    { id: '2', name: i18n.t('change_language_screen_ingles'), key: 'en' },
    { id: '3', name: i18n.t('change_language_screen_portugues'), key: 'pt' },
  ];

  return (
    <SafeAreaView style={styles.root}>
      <AfiniText style={styles.title}>{i18n.t('change_language_screen_idiomas')}</AfiniText>
      <FlatList
        data={LANGUAGES}
        renderItem={({ item }) => <RenderItem item={item} />}
        keyExtractor={(item) => item.id}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    padding: 20,
    backgroundColor: 'white',
  },
  title: {
    fontSize: hp('3.5%'),
    fontWeight: '600',
    marginBottom: 10,
  },
  item: {
    paddingVertical: 20,
    backgroundColor: 'rgba(0,0,0,.1)',
    marginBottom: 10,
    paddingHorizontal: 10,
    borderRadius: 10,
  },
  lang: {
    fontWeight: '600',
    fontSize: heightPercentageToDP('2.5%'),
  },
});

export default ChangeLanguageScreen;
