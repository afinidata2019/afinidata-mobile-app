import React from 'react';
import { View, Image, Text, StyleSheet } from 'react-native';
import { Stage } from '../interfaces/progress';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import i18n from '../../../helpers/i18n';
import AfiniButton from '../../../components/library/AfiniButton';
import { useNavigation } from '@react-navigation/native';
import { useChildren } from '../../../context/ChildrenContext';

interface Props {
  stage: Stage;
}

const StageCard = ({ stage }: Props) => {
  const { activeChild } = useChildren();
  const imageUri = stage ? { uri: stage.uri } : require('../../../../assets/achivements/medal.png');
  const navigation = useNavigation();

  return (
    <View style={styles.root}>
      <View style={{ flexDirection: 'row' }}>
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
          {!stage && (
            <View
              style={{
                backgroundColor: 'white',
                borderRadius: 200,
                alignItems: 'center',
                justifyContent: 'center',
              }}>
              <Image source={imageUri} style={styles.image} />
            </View>
          )}
          {stage && (
            <View>
              <Image source={imageUri} style={styles.image} />
            </View>
          )}
        </View>

        <View style={{ flex: 2 }}>
          <Text style={stage ? styles.title : styles.description2}>
            {i18n.t('profile_screen.stage')}:{' '}
            {!stage
              ? i18n.t('profile_screen.nonStageInfo', { name: activeChild?.name })
              : stage.Name}
          </Text>

          <Text style={styles.description}>{stage?.Description}</Text>

          {!stage && (
            <AfiniButton
              onPress={() =>
                navigation.navigate(i18n.t('my_bottom_tabs_logros_de') + activeChild?.name)
              }
              title={i18n.t('profile_screen.buttonText')}
              buttonWidth={0.5}
              mt={15}
              borderRadius={50}
            />
          )}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    backgroundColor: '#4553A1',
    marginHorizontal: 15,
    borderRadius: 10,
    paddingVertical: 20,
    paddingHorizontal: 10,
    marginTop: 5,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  title: {
    fontSize: hp('2.5%'),
    fontWeight: '500',
    color: 'white',
  },
  description: {
    fontSize: hp('1.8%'),
    marginTop: 10,
    color: 'white',
    lineHeight: hp('2.5%'),
  },
  description2: {
    fontSize: hp('2%'),
    marginTop: 10,
    color: 'white',
    fontWeight: '500',
    lineHeight: hp('2.5%'),
  },
  image: {
    width: 75,
    height: 75,
    borderRadius: 120,
  },
});

export default StageCard;
