import React from 'react';
import { View, StyleSheet, Image } from 'react-native';
import AfiniText from '../../../components/library/AfiniText';
import { colors } from '../../../helpers/colors';

const NENE = require('../../../../assets/baby/nene.png');

type Props = {
  name: string;
};

const ReportChildName = ({ name }: Props) => {
  return (
    <View style={styles.box}>
      <Image source={NENE} style={{ width: 120, height: 120 }} />
      <View style={{ ...styles.boxName, borderColor: colors.primary }}>
        <AfiniText style={styles.childName}>{name}</AfiniText>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  box: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 10,
  },
  boxName: {
    borderWidth: 1,
    width: '100%',
    padding: 10,
    borderRadius: 10,
    marginTop: -15,
    zIndex: -9999,
  },
  childName: {
    textAlign: 'center',
    fontSize: 22,
    fontWeight: '700',
    textTransform: 'capitalize',
  },
});

export default ReportChildName;
