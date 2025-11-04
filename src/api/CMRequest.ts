import axios, { AxiosRequestConfig } from 'axios';
import { config as configEnv } from '../../environment';

export const CMRequest = axios.create({
  baseURL: configEnv.url.API_CM,
});

CMRequest.interceptors.request.use(
  (config: AxiosRequestConfig) => {
    // console.log(`Request URL: ${configEnv?.url?.API_CM ?? ''}${config.url}`);
    // console.log(`Request Body: ${JSON.stringify(config.data)}`);
    const jwtToken = `eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJ0b2tlbl90eXBlIjoiYWNjZXNzIiwiZXhwIjoxNzYwMDM4NjkxLCJqdGkiOiI2ZGJkMTU0ODhkM2Y0NWJhOWNjYzg0NzA2OWEwNzZkYiIsInVzZXJfaWQiOjE1LCJlbWFpbCI6Imxnb2RveUBhZmluaWRhdGEuY29tIiwidXNlcm5hbWUiOiJMdWN5Iiwic3VwZXJ1c2VyIjp0cnVlLCJncm91cHMiOlsyLDVdLCJwZXJtaXNzaW9ucyI6WyJ1c2VyLmNoYW5nZV91c2VyIiwidXNlci5hZGRfdXNlciIsInVzZXIuZGVsZXRlX3VzZXIiLCJ1c2VyLnZpZXdfdXNlciJdfQ.c7G8HJU89F76Mh4f0fT-2FcYhrO9Ji9079JsPaRxy1Q`;
    if (jwtToken) {
      config.headers['Authorization'] = `Bearer ${jwtToken}`;
    }
    return config;
  },
  (err: any) => {
    return Promise.reject(err);
  }
);

CMRequest.interceptors.response.use(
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
