import React, { useState, useEffect } from 'react';
import { View, ScrollView, StyleSheet, Text } from 'react-native';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { Button } from 'react-native-paper';
import i18n from '../../../helpers/i18n';
import ChildItem from '../../profile/components/ChildItem';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import CloseButton from '../../../components/CloseButton';
import { useChildren } from '../../../context/ChildrenContext';

interface Props {
  onClose: () => void;
}

const ChildSelectorHome = ({ onClose }: Props) => {
  const { activeChild, children } = useChildren();
  const [activeMonitor, setActiveMonitor] = useState(false);
  const navigation = useNavigation();

  useEffect(() => {
    (async () => {
      const Ismonitor = await AsyncStorage.getItem('@Ismonitor');
      if (Ismonitor === 'yes') {
        setActiveMonitor(true);
      }
    })();
  }, []);

  const handleNavigateToRegisterChild = () => {
    onClose();
    navigation.navigate('RegisterChild');
  };
  return (
    <>
      <View style={styles.overlayContainer} />
      <View style={styles.root}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={{ alignItems: 'flex-end' }}>
            <CloseButton color="black" mt={2} size={26} onPress={onClose} />
          </View>
          <View style={styles.myPeques}>
            <Text style={styles.myPequesText}>{i18n.t('childInfo.select_peque')}</Text>
          </View>
          {children.map((item: any, index: number) => (
            <ChildItem
              active={activeChild?.id === item.id}
              item={item}
              key={item.id}
              isProfilePage={false}
              onPress={onClose}
            />
          ))}
          {children.length < 3 && (
            <View style={{ marginTop: 20 }}>
              <Button onPress={handleNavigateToRegisterChild}>
                {i18n.t('childInfo.add_another_peque')}
              </Button>
            </View>
          )}
        </ScrollView>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    justifyContent: 'center',
    position: 'absolute',
    bottom: 0,
    height: hp('45%'),
    backgroundColor: 'white',
    width: '100%',
    borderTopEndRadius: 30,
    paddingHorizontal: 20,
    paddingVertical: 10,
    shadowColor: '#171717',
    shadowOffset: {
      width: 5,
      height: 4,
    },
    shadowOpacity: 0.5,
    shadowRadius: 3,
    elevation: 40,
    borderTopStartRadius: 40,
    zIndex: 9999,
  },
  overlayContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(0,0,0,.5)',
    zIndex: 999,
  },
  myPeques: {
    marginLeft: 18,
    marginBottom: 10,
  },
  myPequesText: {
    fontSize: hp('2.5%'),
    fontWeight: '600',
  },
});

export default ChildSelectorHome;
