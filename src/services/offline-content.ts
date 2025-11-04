import { CMRequest } from '../api';

export const getDefaultActivities = async () => {
  return await CMRequest.get(`/api/0.1/default_activities/`);
};
