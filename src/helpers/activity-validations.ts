import { Alert } from 'react-native';
import { getInfoPostByIdLang, getPostForUserIdAndInstance } from '../services/posts.service';
import i18n from '../helpers/i18n';

interface ActivityResponseI {
  showModalError: boolean;
  showModalLimitActivities: boolean;
  slug: number;
  postId: any;
  suggested: any;
  userMobileId: any;
  interactionName: string;
}

// Validate if user still have aviable activities
const getLimitedActivities = async (userId: string) => {
  try {
    return false;
  } catch (e) {
    Alert.alert(i18n.t('milestone_completed_oops_intente_de_nuevo'));
    console.error('error in getLimitedActivities');
  }
};

export const getActivityInfo = async (userId: string, id: string, suggested_postId?: number) => {
  let activityResponse: Partial<ActivityResponseI> = {};
  activityResponse.showModalError = false;
  activityResponse.showModalLimitActivities = false;

  try {
    const aviable_activities = await getLimitedActivities(userId);
    if (aviable_activities) {
      activityResponse.showModalLimitActivities = true;
    } else {
      //Suggested posts need to return the same post with more suggested activities
      let params: any = {};
      if (suggested_postId) {
        params.post_id = suggested_postId;
      } else {
        params = undefined;
      }

      const res = await getPostForUserIdAndInstance(userId, id, true, i18n.currentLocale(), params);
      const { set_attributes } = res.data;
      const postId = set_attributes.post_id;
      if (set_attributes.get_post_status == 'done') {
        const post = await getInfoPostByIdLang(postId, i18n.currentLocale());
        const { data } = post;
        activityResponse.showModalError = false;
        activityResponse.slug = data.data.slug;
        activityResponse.postId = postId;
        activityResponse.suggested = set_attributes.suggested_posts;

        // TODO: register multiples interactions with value from "interactionName"
      } else {
        activityResponse.showModalError = true;
      }
    }
  } catch (e) {
    console.error('e' + e);
    activityResponse.showModalError = true;
  }

  return activityResponse;
};
