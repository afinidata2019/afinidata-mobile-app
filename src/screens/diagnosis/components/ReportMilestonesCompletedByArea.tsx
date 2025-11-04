import React, { useEffect, useState } from 'react';
import { View, StyleSheet, Image } from 'react-native';
import AfiniText from '../../../components/library/AfiniText';
import { colors } from '../../../helpers/colors';
import { ProgressI } from '../../../interfaces/intances.interface';
import { AnimatedCircularProgress } from 'react-native-circular-progress';

type Props = {
  progress: ProgressI[];
};

const ReportMilestonesCompletedByArea = ({ progress }: Props) => {
  return (
    <View style={styles.root}>
      {progress.map((item: any, index) => (
        <View style={{ marginVertical: 10 }} key={index + item.area?.id}>
          <AnimatedCircularProgress
            size={200}
            width={3}
            fill={Number(item.percentage)}
            tintColor={colors.afiniPurple}>
            {() => (
              <>
                <AfiniText
                  style={{ fontSize: 18, marginBottom: 10 }}>{`${item.percentage}%`}</AfiniText>
                <Image source={item?.area?.image_url} style={{ width: 45, height: 45 }} />
                <AfiniText style={{ textAlign: 'center', fontWeight: '400', fontSize: 16 }}>
                  {item.area?.name}
                </AfiniText>
              </>
            )}
          </AnimatedCircularProgress>
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 50,
  },
});

export default ReportMilestonesCompletedByArea;
