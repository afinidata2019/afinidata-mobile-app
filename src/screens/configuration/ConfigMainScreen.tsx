import React, { useState } from 'react';
import { FlatList, View, StyleSheet, TouchableOpacity } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AntDesign } from '@expo/vector-icons';
import { colorsPallete } from '../../theme/colors';
import { useNavigation } from '@react-navigation/native';
import i18n from '../../helpers/i18n';
import AfiniText from '../../components/library/AfiniText';
import ExportDataModal from './ExportUserModal';

type ItemT = {
  id: string;
  title: string;
  subTitle: string;
  icon: any;
  action: () => void;
};

type MenuT = {
  item: ItemT;
};

const RenderItem = ({ item }: MenuT) => {
  return (
    <>
      <TouchableOpacity onPress={() => item.action()} activeOpacity={0.5}>
        <View style={styles.item}>
          <View style={styles.col0}>
            <AntDesign name={item.icon} size={22} />
          </View>
          <View style={styles.col1}>
            <AfiniText style={styles.itemTitle}>{item.title}</AfiniText>
            <AfiniText style={styles.itemSubtitle}>{item.subTitle}</AfiniText>
          </View>
          <View style={styles.col2}>
            <AntDesign size={18} color={colorsPallete.afiniGrey2} name="right" />
          </View>
        </View>
      </TouchableOpacity>
    </>
  );
};

const ItemDivider = () => {
  return <View style={styles.separator} />;
};

const ConfigMainScreen = () => {
  const navigation = useNavigation();
  const [exportModal, setExportModal] = useState(false);

  const MENU: ItemT[] = [
    {
      id: '1',
      title: i18n.t('change_language_screen_idiomas'),
      subTitle: i18n.t('current_language'),
      icon: 'flag',
      action: () => navigation.navigate('ChangeLanguageScreen'),
    },
    {
      id: '2',
      title: i18n.t('configScreen.exportData'),
      subTitle: i18n.t('configScreen.exportDataSub'),
      icon: 'flag',
      action: () => setExportModal(true),
    },
  ];

  return (
    <SafeAreaView style={styles.root}>
      <FlatList
        data={MENU}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <RenderItem item={item} />}
        ItemSeparatorComponent={ItemDivider}
      />
      <ExportDataModal
        isVisible={exportModal}
        title={i18n.t('configScreen.confirmTitleText')}
        text={i18n.t('configScreen.confirmButtonText')}
        onClose={() => setExportModal(false)}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    padding: 10,
    backgroundColor: 'white',
  },
  item: {
    paddingLeft: 15,
    paddingTop: 8,
    paddingBottom: 8,
    flexDirection: 'row',
  },
  col0: {
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 15,
  },
  col1: {
    flex: 2,
  },
  col2: {
    flex: 1,
    alignItems: 'flex-end',
    justifyContent: 'center',
    paddingRight: wp('3%'),
  },
  itemTitle: {
    fontSize: hp('3%'),
  },
  itemSubtitle: {
    fontSize: hp('1.8%'),
    color: colorsPallete.afiniGrey2,
  },
  separator: {
    borderBottomColor: 'rgba(0,0,0,.1)',
    borderBottomWidth: 1,
    height: 1,
    width: '100%',
  },
});

export default ConfigMainScreen;
