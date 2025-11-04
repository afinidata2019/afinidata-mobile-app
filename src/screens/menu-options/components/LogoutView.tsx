import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { TouchableOpacity, View, Image, Text } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import AfiniButton from '../../../components/library/AfiniButton';
import { styles } from '../styles';
import i18n from '../../../helpers/i18n';
import { colorsPallete } from '../../../theme/colors';

interface LogoutViewProps {
  handleLogout: () => void;
}

const LogoutView = ({ handleLogout }: LogoutViewProps) => {
  const navigation = useNavigation();
  return (
    <>
      <View style={{ alignItems: 'flex-end', paddingRight: wp('10%') }}>
        <TouchableOpacity
          onPress={() => {
            navigation.navigate('HomeScreen');
          }}>
          <Image
            source={require('../../../../assets/icons/close_icon_circle.png')}
            style={{ width: 36, height: 36 }}
          />
        </TouchableOpacity>
      </View>

      <View style={{ alignItems: 'center' }}>
        <Image
          source={require('../../../../assets/icons/user_icon.png')}
          style={{ width: 100, height: 100, alignItems: 'center', paddingTop: hp('10%') }}
        />
      </View>

      <View style={{ alignItems: 'center' }}>
        <Text style={styles.title}>{i18n.t('logout_screen_pregunta')}</Text>
        <AfiniButton
          onPress={handleLogout}
          title={i18n.t('logout_screen_cerrar_sesión')}
          bgColor={colorsPallete.afiniPurple}
          borderColor={colorsPallete.afiniPurple}
        />
        <Image
          source={require('../../../../assets/icons/afini_logo.png')}
          style={{ width: 78, height: 30, top: hp('15%') }}
        />
      </View>
    </>
  );
};

export default LogoutView;
