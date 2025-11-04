import axios, { AxiosRequestConfig } from 'axios';
import { config as configEnv } from '../../environment';

export const MobileAppRequest = axios.create({
  baseURL: configEnv.url.API_MOBILE_APP,
});

MobileAppRequest.interceptors.request.use(
  (config: AxiosRequestConfig) => {
    // console.log(`Request URL: ${configEnv?.url?.API_MOBILE_APP ?? ''}/${config.url}`);
    // console.log(`Request Body: ${JSON.stringify(config.data)}`);

    const jwtToken = `eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJ0b2tlbl90eXBlIjoiYWNjZXNzIiwiZXhwIjoxNzU5MzM5NDUzLCJqdGkiOiJhMWUzNWI5MTk3MWQ0NWFmOTcxN2U4YjMyYTQ3MjhhNyIsInVzZXJfaWQiOjE1LCJlbWFpbCI6Imxnb2RveUBhZmluaWRhdGEuY29tIiwidXNlcm5hbWUiOiJMdWN5Iiwic3VwZXJ1c2VyIjp0cnVlLCJncm91cHMiOlsyLDVdLCJwZXJtaXNzaW9ucyI6WyJ1c2VyLmRlbGV0ZV91c2VyIiwidXNlci5hZGRfdXNlciIsInVzZXIudmlld191c2VyIiwidXNlci5jaGFuZ2VfdXNlciJdfQ.sGLH0deaUM8q-XUS-q_T0ZIY2O8dqDTqlIdG_Q3Vaqo`;

    if (jwtToken) {
      config.headers['Authorization'] = jwtToken;
    }

    return config;
  },
  (err: any) => {
    return Promise.reject(err);
  }
);

MobileAppRequest.interceptors.response.use(
  (response) => {
    // console.log(`Response Body: ${JSON.stringify(response.data)}`);
    return response;
  },
  async (err) => {
    if (err.response) {
      // console.log(`Error Response Body: ${JSON.stringify(err.response.data)}`);
    }
    return Promise.reject(err);
  }
);
