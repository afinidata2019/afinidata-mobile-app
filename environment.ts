
/** CONSTANTS */

export const dev = {
  url: {
    API_WEBHOOK: 'https://webhook.afini.xyz',
    API_CM: 'https://contentmanager.afini.xyz',
    API_CORE: 'https://core.afini.xyz',
    API_NODE_NOTIFICATIONS: 'https://notifications.afini.xyz',
    API_MILESTONES: 'https://milestones.afini.xyz',
    API_MOBILE_APP: 'https://mobile-green.afini.xyz/api/v1',
    API_END_USERS_DATA: 'https://usersdata.afini.xyz/api/v1',
    API_PROGRAMS: 'https://programs.afini.xyz/api/0.1',
  },
  nameEnv: 'testing',
};

/** production server */
export const prod = {
  url: {
    API_WEBHOOK: 'https://webhook.afinidata.com',
    API_CM: 'https://contentmanager.afinidata.com',
    API_CORE: 'https://core.afinidata.com',
    API_NODE_NOTIFICATIONS: 'https://notifications.afinidata.com',
    API_MILESTONES: 'https://milestones.afinidata.com',
    API_MOBILE_APP: 'https://mobile.afinidata.com/api/v1',
    API_END_USERS_DATA: 'https://usersdata.afinidata.com/api/v1',
    API_PROGRAMS: 'https://programs.afinidata.com/api/0.1',
  },
  nameEnv: 'production',
};

export const AFINICONTENT_URI = 'https://afinicontent.com/wp-json/wp/v2';

// @ts-ignore
export const releaseChannel = process.env.EXPO_PUBLIC_CHANNEL as string;

export const userEncryptionKey = "Ab4+zfiTeaw2H4EYJL9Phuo/RlYGJfDhCKrvBa55JPc="
export const userEncryptionIv = "o1w9Ke+NRbNJzykNjtWQfw=="

function getEnvironment() {
  console.log("CURRENT ENVIRONMENT", process.env)

  if (releaseChannel?.includes('xyz')) {
    return dev;
  } else {
    return prod;
  }
}

export const deleteMeUserId = 135000
export const deleteMeInstanceId = 135000

export const config = getEnvironment();
