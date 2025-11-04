import { saveExpoToken } from '../services/authentication.services';

export const handleSaveExpotoken = async (token: string, userId: any) => {
  try {
    const resp = await saveExpoToken(token);
    const { user, token: jwtToken } = resp.data;
  } catch (e) {
    console.error(e);
  }
};
