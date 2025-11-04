import React from 'react';
import { View, Text, Image } from 'react-native';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { ProgressI } from '../../../interfaces/intances.interface';
import { Dimensions } from 'react-native';
// import ProgressCircle from 'react-native-progress-circle';
import { colorsPallete } from '../../../theme/colors';
import AfiniText from '../../../components/library/AfiniText';
import i18n from '../../../helpers/i18n';

interface Props {
  progress: ProgressI[];
}

const MilestonesCompletedByArea = ({ progress }: Props) => {
  const getColor = (i: number): string => {
    switch (i) {
      case 0:
        return colorsPallete.afiniBlue2;

      case 1:
        return colorsPallete.afiniPurple;

      case 2:
        return colorsPallete.afiniGreen2;

      case 3:
        return colorsPallete.afiniPink;

      default:
        return colorsPallete.afiniBlue2;
    }
  };

  return (
    <View style={{ marginTop: 20 }}>
      <AfiniText
        style={{ marginLeft: 25, fontSize: hp('2.5%'), fontWeight: '600', marginBottom: 20 }}>
        {i18n.t('profile_screen.milestonesByStage')}
      </AfiniText>
      <View
        style={{
          flexDirection: 'row',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          marginHorizontal: 15,
        }}>
        {progress?.map((item: ProgressI, index: number) => (
          <View
            key={item.area.id}
            style={{
              width: Dimensions.get('window').width / 2.2,
              justifyContent: 'center',
              alignItems: 'center',
              marginVertical: 10,
            }}>
            {/* <ProgressCircle
              percent={Number(item.percentage)}
              radius={75}
              borderWidth={8}
              color={getColor(index)}
              shadowColor="#e1e1e1"
              bgColor="#fff"> */}
            <Text>{`${item.percentage}%`}</Text>
            <Image source={{ uri: item.area.image_url }} style={{ width: 45, height: 45 }} />
            <Text>{item.area.name}</Text>
            {/* </ProgressCircle> */}
          </View>
        ))}
      </View>
    </View>
  );
};

export default MilestonesCompletedByArea;
