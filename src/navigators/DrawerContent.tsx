import React, { useEffect, useState } from 'react';
import {
  DrawerContentScrollView,
  DrawerContentComponentProps,
  DrawerItemList,
  DrawerItem,
} from '@react-navigation/drawer';
import { View, Image } from 'react-native';
import { MaterialIcons, FontAwesome } from '@expo/vector-icons';
import * as Application from 'expo-application';
import i18n from '../helpers/i18n';
import AfiniText from '../components/library/AfiniText';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
// FIXME: use Localization.getLocales() this will be deprecated
import { config, releaseChannel } from '../../environment';
import { useNavigation } from '@react-navigation/native';

const DrawerContent = (props: DrawerContentComponentProps) => {
  const version = Application.nativeApplicationVersion;
  const navigation = useNavigation();

  return (
    <DrawerContentScrollView>
      <View style={{ alignItems: 'center', marginTop: 20 }}>
        <Image
          source={require('../../assets/avatar/circle-avatar-flat.png')}
          style={{ width: wp('20%'), height: hp('15%'), borderRadius: 20 }}
        />
      </View>
      <View style={{ padding: 10 }}>
        <AfiniText style={{ fontSize: 11, marginVertical: 5 }}>
          {i18n.t('version')}: {version}
        </AfiniText>

        <AfiniText style={{ fontSize: 11, marginVertical: 5 }}>
          Idioma: {i18n.currentLocale()}
        </AfiniText>
        <AfiniText style={{ fontSize: 11, marginVertical: 5 }}>
          Environment: {config.nameEnv}
        </AfiniText>
        <AfiniText style={{ fontSize: 11, marginVertical: 5 }}>Channel: {releaseChannel}</AfiniText>
      </View>

      <DrawerItemList {...props} />

      <DrawerItem
        label={() => (
          <AfiniText style={{ color: '#696969' }}>
            <MaterialIcons name="bookmark" /> {i18n.t('saved_activities')}
          </AfiniText>
        )}
        onPress={() => navigation.navigate('Guardadas', { screen: 'SavedActivitiesListScreen' })}
      />

      <DrawerItem
        label={() => (
          <AfiniText style={{ color: '#696969' }}>
            <FontAwesome name="cog" /> {i18n.t('configuracion')}
          </AfiniText>
        )}
        onPress={() => navigation.navigate('Configuration')}
      />

      <DrawerItem
        label={() => (
          <AfiniText style={{ color: '#696969' }}>
            <MaterialIcons name="logout" /> {i18n.t('salir')}
          </AfiniText>
        )}
        onPress={() => {
          navigation.navigate('LogoutScreen');
          // TODO: register interaction log_out_screen
        }}
      />
    </DrawerContentScrollView>
  );
};

export default DrawerContent;
