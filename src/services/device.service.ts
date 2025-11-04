import { MobileAppRequest } from '../api/MobileAppRequest';

/**
 * Description: convert image too base64 from url
 * @param url string
 * @returns Promise<void>
 */

export const getImageAsBase64 = async (uri: string) => {
  return await MobileAppRequest.post(`/convert-image/`, { uri });
};
