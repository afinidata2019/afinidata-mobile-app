import React from 'react';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import AfiniModal from './library/AfiniModal';
import AfiniText from './library/AfiniText';
import AfiniButton from './library/AfiniButton';
import { colorsPallete } from '../theme/colors';
import { useAppVersionContext } from '../context/AppVersionContext';
import i18n from '../helpers/i18n';

// not being used but still works
const AppVersionUpdateModal = () => {
  const { handleRedirectUpdate } = useAppVersionContext();

  return (
    <AfiniModal isVisible={false} onClose={handleRedirectUpdate} type="warning" closeButton={false}>
      <AfiniText style={{ fontSize: hp('2%'), textAlign: 'center' }}>
        {i18n.t('app_version_context_nueva_version_app')}
      </AfiniText>
      <AfiniButton
        title={i18n.t('app_version_context_actualizar')}
        onPress={handleRedirectUpdate}
        buttonWidth={0.7}
        mt={20}
        bgColor={colorsPallete.afiniSalmon}
        borderColor={colorsPallete.afiniSalmon}
      />
    </AfiniModal>
  );
};

export default AppVersionUpdateModal;
