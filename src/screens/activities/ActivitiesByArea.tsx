import React from 'react';
import i18n from '../../helpers/i18n';
import AreaButton from './components/AreaButton';
import { colorsPallete } from '../../theme/colors';
import { useNavigation } from '@react-navigation/native';
import HeaderTitle from '../../components/library/HeaderTitle';
import { ScrollView, Text, StyleSheet, View } from 'react-native';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { staticCardAboutContent } from '../../data/card-about-content';

const ActivitiesByArea = () => {
  const navigation = useNavigation();
  const handleNavigation = () => {
    navigation.navigate(i18n.t('home_bottom_tab'), { screen: 'HomeScreen' });
  };

  return (
    <View style={styles.root}>
      <HeaderTitle
        title={i18n.t('activity_main_screen_actividades')}
        callback={handleNavigation}
        bgColor={colorsPallete.afiniPurple}
        bubbleColor={colorsPallete.white}
      />
      <ScrollView>
        <Text style={styles.title}>{i18n.t('title_actividad_por_area')}</Text>
        <Text style={styles.subtitle}>{i18n.t('instrucciones_actividades_por_area')}</Text>

        {staticCardAboutContent.map(({ id, text, bgColor, icon, label, name }, index) => (
          <AreaButton
            key={index}
            id={String(id)}
            text={text}
            bgColor={bgColor}
            icon={icon}
            label={label}
            name={name}
          />
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  title: {
    fontSize: hp('2.6%'),
    paddingHorizontal: 15,
    marginBottom: 15,
    marginTop: 20,
    fontWeight: '700',
  },
  subtitle: {
    fontSize: hp('2%'),
    paddingHorizontal: 15,
    marginBottom: 15,
    color: colorsPallete.afiniDark,
  },
});

export default ActivitiesByArea;
