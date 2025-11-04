import { CMRequest } from '../api/index';

// temporary while we get the CMS open source
export const getPostRecomendations = async (
  user: number,
  instanceId: number,
  lang: string,
  quantity: number
) => {
  return await CMRequest.get(
    `/api/0.1/posts/get_recommended?user_id=${user}&instance=${instanceId}&lang=${lang}&quantity=${quantity}`
  );
};
