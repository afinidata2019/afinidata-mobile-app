import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { View, StyleSheet } from 'react-native';
import i18n from '../helpers/i18n';
import { colorsPallete } from '../theme/colors';
import AfiniButton from './library/AfiniButton';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { useNetInfo } from '@react-native-community/netinfo';

interface Props {
  colorBtn?: 'purple' | 'pink';
}

const GoToDownloadActivitiesButton = ({ colorBtn = 'purple' }: Props) => {
  const navigation = useNavigation();
  const netInfo = useNetInfo();

  const handleGoToDownloaded = async () => {
    try {
      if (netInfo.isConnected) {
        // TODO: register interaction click activity_downloaded_from_home
      }
      navigation.navigate(i18n.t('my_bottom_tabs_guardadas'), {
        screen: 'SavedActivitiesListScreen',
      });
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <View style={styles.btnSavedActivitiesContainer}>
      <AfiniButton
        onPress={handleGoToDownloaded}
        title={i18n.t('my_bottom_tabs_guardadas')}
        bgColor={colorBtn === 'pink' ? colorsPallete.afiniPink : colorsPallete.afiniPurple}
        borderColor={colorBtn === 'pink' ? colorsPallete.afiniPink : colorsPallete.afiniPurple}
        buttonWidth={0.7}
        buttonHeight={0.08}
        borderRadius={20}
        fontSize={hp('2.4%')}
        textUpperCase={false}
      />
      <View style={{ height: 50 }} />
    </View>
  );
};

const styles = StyleSheet.create({
  btnSavedActivitiesContainer: {
    marginTop: 10,
  },
});

export default GoToDownloadActivitiesButton;
