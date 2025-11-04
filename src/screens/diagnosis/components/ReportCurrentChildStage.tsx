import React from 'react';
import { View, StyleSheet, Image } from 'react-native';
import AfiniText from '../../../components/library/AfiniText';
import i18n from '../../../helpers/i18n';
import { useChildren } from '../../../context/ChildrenContext';
import { getStageInfo } from '../milestones';

type Props = {
  stage: {
    name: string;
    description: string;
    image_url: string;
  };
};
const ReportCurrentChildStage = ({ stage }: Props) => {
  const { activeChildMonths } = useChildren();
  const stageInfo = getStageInfo(activeChildMonths());
  return (
    <View style={styles.root}>
      <AfiniText style={{ fontWeight: 'bold', fontSize: 20, marginBottom: 20 }}>
        {i18n.t('etapa')}
      </AfiniText>
      <Image
        source={{ uri: stageInfo.uri }}
        style={{ width: 120, height: 120, marginBottom: 10 }}
      />
      <AfiniText style={{ fontSize: 18, fontWeight: 'bold' }}>
        {stageInfo.Name.toUpperCase()}
      </AfiniText>
      <AfiniText style={{ fontSize: 14, textAlign: 'center', marginTop: 10 }}>
        {stageInfo.description}
      </AfiniText>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
export default ReportCurrentChildStage;
