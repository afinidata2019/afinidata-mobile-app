import React, { useEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { View, StyleSheet } from 'react-native';
import AfiniButton from './library/AfiniButton';
import { colorsPallete } from '../theme/colors';
import { useNetInfo } from '@react-native-community/netinfo';
import AsyncStorage from '@react-native-async-storage/async-storage';
import i18n from '../helpers/i18n';

const Diagnosis = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.root}>
      <View>
        <AfiniButton
          // disabled={!isConnected}
          onPress={() => navigation.navigate('WelcomeDiagnosis')}
          title={i18n.t('child_info_hacer_diagnostico')}
          buttonWidth={0.42}
        />
        <AfiniButton
          // disabled={!isConnected}
          title={i18n.t('child_info_ver_progreso')}
          buttonWidth={0.42}
          mt={10}
          bgColor={colorsPallete.afiniPurple}
          borderColor={colorsPallete.afiniPurple}
          onPress={() => navigation.navigate('ReportScreen')}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {},
});

export default Diagnosis;
