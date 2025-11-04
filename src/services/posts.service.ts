import { CMRequest } from '../api';
import i18n from '../helpers/i18n';
import { getImageAsBase64 } from './device.service';

const AFINICONTENT_URI = 'https://afinicontent.com/wp-json/wp/v2';

interface PostI {
  id: number;
  title: string;
  body: string;
  image: string;
  created_at: string;
  post_id: any;
  user_id: any;
}

/**
 * Description: Retrieve posts info
 * @params postId
 * @params lang
 * @returns Promise
 */

export const getInfoPostByIdLang = async (postId: any, lang?: string) => {
  let postLocale = 'es';

  if (!lang) {
    const language = i18n.currentLocale();
    if (language) {
      postLocale = language;
    }
  }

  if (lang) {
    postLocale = lang;
  }

  return await CMRequest.get(
    `/api/0.1/posts_translations/retrieve_by_post_id_lang?post_id=${postId}&lang=${postLocale}&suggest_posts=true`
  );
};

/**
 * Description: Retrieve article info
 * @params postId
 * @params lang
 * @returns Promise
 */

export const getInfoArticleById = async (id: any) => {
  return await CMRequest.get(`/api/0.1/articles/get_article_by_id?id=${id}`);
};

export const getPostForUser = async (user_Id: any, instance: any, area: number) => {
  return await CMRequest.get(
    `/posts/getPostForUser?user_id=${user_Id}&instance=${instance}&area=${area}`
  );
};

export const getPostfromWordPress = async (slug: any, postId: any) => {
  let uriWordpress = `${AFINICONTENT_URI}/posts?slug=${slug}`;
  const resp = await fetch(uriWordpress);
  const data = await resp.json();

  // get image from wordpress
  const respImg = await fetch(`${AFINICONTENT_URI}/media/${data[0].featured_media}`);
  const dataImg = await respImg.json();

  // encode image  as base64
  const res = await getImageAsBase64(dataImg.guid.rendered);
  const activity = {
    image: res.data.image || '',
    title: data[0].title.rendered,
    body: data[0].content.rendered,
    post_id: postId,
  };
  return activity;
};

/**
 * Description: get post for user with userid and instanceid
 * @params userId - user afindiata
 * @params instance - instance id
 * @returns Promise
 */
export const getPostForUserIdAndInstance = async (
  userId: any,
  instance: any,
  getSlug?: boolean,
  lang?: string,
  params?: any
) => {
  let paramsString = '';
  try {
    if (params != undefined) {
      for (const [key, value] of Object.entries(params)) {
        paramsString += `&${key}=${value}`;
      }
    }
  } catch (e) {
    console.error('catch ' + e);
  }

  return await CMRequest.get(
    `/posts/getPostForUser?user_id=${userId}&instance=${instance}&get_slug=${
      getSlug || false
    }&locale=${lang || 'es'}&suggest_posts=${true}${paramsString}`
  );
};

/**
 * Description: set post complexity
 * @params userId - user afindiata
 * @params post - post id
 * @params compexity - (Muy facil, Facil, Adecuada, Dificil, Muy Dificil)
 * @returns Promise
 */
export const postPostComplexity = async (userId: any, post_id: any, complexity: any) => {
  try {
    let response = false;

    const fd = new FormData();

    fd.append('user_id', userId);
    fd.append('post', post_id);
    fd.append('complexity', complexity);

    const resp = await CMRequest.post(`/posts/set_complexity/`, fd);
    if (resp.data.post === post_id) {
      response = true;
    }
    return Promise.resolve(response);
  } catch (err) {
    return Promise.reject(err);
  }
};

/**
 * Description: set post complexity
 * @params userId - user afindiata
 * @params post - post id
 * @params botId - bot id
 * @params Value - (1,2,3,4,5)
 * @returns Promise
 */
export const postPostFeedback = async (userId: any, post_id: any, botId: any, value: any) => {
  try {
    let response = false;

    const fd = new FormData();

    fd.append('user_id', userId);
    fd.append('post_id', post_id);
    fd.append('bot_id', botId);
    fd.append('value', value);

    const resp = await CMRequest.post(`/posts/feedback/`, fd);
    if (resp.data.status === 'created') {
      response = true;
    }
    return Promise.resolve(response);
  } catch (err) {
    return Promise.reject(err);
  }
};

/**
 * Description: get featured post
 * @param payload
 * @returns
 */
export const getFeaturedArticles = async (payload: {
  lang: string;
  search?: string;
  featured?: boolean;
}) => {
  return await CMRequest.post(`/api/0.1/articles/get_featured_articles/`, payload);
};

/**
 * Description: Get article content from wordpress.
 * @param slug
 * @returns
 */
export const getArticleContentFromWP = async (slug: string) => {
  let uriWordpress = `${AFINICONTENT_URI}/article?slug=${slug}`;
  const resp = await fetch(uriWordpress);
  return await resp.json();
};

interface RecommendedPayloadI {
  userId: string;
  instance: string;
  language: string;
}

export const getRecommededActivities = async (
  payload: RecommendedPayloadI,
  area?: string,
  qty = 10
) => {
  let uri = `/api/0.1/posts/get_recommended?user_id=${payload.userId}&instance=${payload.instance}&lang=${payload.language}&quantity=${qty}`;

  if (area) {
    uri += `&area=${area}`;
  }

  return await CMRequest.get(uri);
};
