import React, { useEffect, useState } from 'react';
import { Alert, View, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { colorsPallete } from '../../../theme/colors';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { getActivityInfo } from '../../../helpers/activity-validations';
import i18n from '../../../helpers/i18n';
import CardPostRecomendations from '../../../screens/home/components/CardPostRecomendations';
import AfiniModal from '../../../components/library/AfiniModal';
import { Activity } from '../../../interfaces/activities.interface';
import { getPostRecomendations } from '../../../services/content-manager.services';
import AfiniText from '../../../components/library/AfiniText';
import { useActivityDetailContext } from '../hooks/useActivityDetailContext';
import { useChildren } from '../../../context/ChildrenContext';
import { deleteMeInstanceId } from '../../../../environment';

const initialData = [
  {
    id: 6388,
    lang: 'es',
    slug: 'y-mi-nombre-es-2',
    post: {
      id: 6388,
      thumbnail: 'Mi Nombre es',
    },
    img_link:
      'https://afinicontent.com/wp-content/uploads/2020/04/imagenesrelleno_1200x628_importanciaestimulacion_1.jpg',
    title: 'Y mi nombre es...',
    default_img:
      'https://afinicontent.com/wp-content/uploads/2020/04/imagenesrelleno_1200x628_importanciaestimulacion_1.jpg',
  },
];
interface Iprops {
  exclude_post?: number;
  secondaryActionClick?: () => void;
}

const PostRecomendations = ({ exclude_post = -1 }: Iprops) => {
  const [loading, setLoading] = useState(true);
  const [recommended, setRecommended] = useState<Activity[]>(initialData);
  const [showModalWithError, setShowModalWithError] = useState(false);
  const { activeChild } = useChildren();
  const { updateCurrenActivity } = useActivityDetailContext();

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const response = await getPostRecomendations(150342, 103000, i18n.currentLocale(), 3);
        let recommendedActivities: Activity[] = [];
        if (response.data) {
          let activities = response.data.filter(
            (activity: Activity) => activity.post.id !== exclude_post
          );
          recommendedActivities = activities.slice(0, 2);
        }
        setRecommended(recommendedActivities);
      } catch (err) {
        console.error('error in PostRecomendations ' + JSON.stringify(err));
      } finally {
        setLoading(false);
      }
    })();
  }, [exclude_post]);

  const handleRedirectToActivity = async (item: Activity) => {
    try {
      const response = await getActivityInfo(
        '' + deleteMeInstanceId,
        '' + deleteMeInstanceId,
        item.post.id
      );
      if (response.showModalLimitActivities) {
        setShowModalWithError(true);
      }

      if (response.showModalError) {
        Alert.alert(i18n.t('milestone_completed_oops_intente_de_nuevo'));
      }

      if (response.postId) {
        // TODO: register interaction activity_from_home
        updateCurrenActivity(item);
      }
    } catch (e) {
      Alert.alert(i18n.t('milestone_completed_oops_intente_de_nuevo'));
    }
  };

  return (
    <View style={styles.root}>
      <AfiniModal
        isVisible={showModalWithError}
        onClose={() => {
          setShowModalWithError(false);
        }}
        type="error"
        text={i18n.t('activity_screen_bloqueo_cuatro_actividades')}
      />

      <AfiniText style={styles.title}>
        {i18n.t('post_recomendations_recomendaciones_para')} {activeChild?.name}
      </AfiniText>

      <ScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
        {!loading &&
          recommended.map((item: Activity) => (
            <TouchableOpacity
              key={item.id}
              style={{ marginRight: 10 }}
              onPress={() => {
                handleRedirectToActivity(item);
              }}
              activeOpacity={0.8}>
              <CardPostRecomendations
                post={{
                  postTitle: item.title,
                  imageUri: String(item.post.thumbnail),
                }}
              />
            </TouchableOpacity>
          ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    padding: hp('2%'),
  },
  title: {
    color: colorsPallete.afiniDark,
    fontFamily: 'Montserrat_600SemiBold',
    fontSize: hp('2%'),
    textAlign: 'left',
    width: wp('90%'),
    marginBottom: 10,
  },
});

export default PostRecomendations;
