import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { colorsPallete } from '../../../theme/colors';
import i18n from '../../../helpers/i18n';
import { useChildren } from '../../../context/ChildrenContext';

interface Props {
  postId: string | number;
}

const UserFeedback = ({ postId }: Props) => {
  const [currentSelected, setCurrentSelected] = useState(0);
  const { activeChild } = useChildren();

  useEffect(() => {
    setCurrentSelected(0);
  }, [postId]);

  return (
    <View style={styles.root}>
      <View style={styles.textContainer}>
        <Text style={styles.title}>
          {i18n.t('instrucciones_follow_disfrutar', { child: activeChild?.name })}
        </Text>
      </View>

      <View style={styles.starContainer}>
        {[1, 2, 3, 4, 5].map((item) => (
          <View style={{ marginLeft: 10 }} key={item}>
            <TouchableOpacity onPress={() => setCurrentSelected(item)}>
              {/* @ts-ignore */}
              <Icon
                name={item <= currentSelected ? 'star' : 'star-outline'}
                style={{
                  fontSize: 48,
                  color:
                    item <= currentSelected ? colorsPallete.afiniPurple : colorsPallete.afiniGrey2,
                }}
              />
            </TouchableOpacity>
          </View>
        ))}
      </View>
      <View style={styles.separator} />
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    marginTop: 20,
  },
  textContainer: {
    justifyContent: 'center',
    marginVertical: 10,
    alignItems: 'center',
  },
  title: {
    fontSize: hp('2.2%'),
    fontWeight: '600',
    textAlign: 'center',
    lineHeight: hp('3.5%'),
  },
  starContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'center',
  },
  separator: {
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,.1)',
    marginTop: 15,
    marginHorizontal: wp('3%'),
  },
  instanceName: { fontSize: hp('3%'), textTransform: 'uppercase' },
});
export default UserFeedback;
