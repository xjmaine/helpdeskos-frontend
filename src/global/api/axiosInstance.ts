import axios, {
  AxiosInstance,
  InternalAxiosRequestConfig,
  AxiosResponse,
  AxiosError,
} from 'axios';
import { getAccessToken, setAccessToken, clearAccessToken, isTokenExpired } from '../utils/tokenUtils';
import { ENDPOINTS } from './endpoints';
import type { ApiResponse, TokenResponse } from '../types';

const axiosInstance: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL as string,
  withCredentials: true,
});

let refreshPromise: Promise<string> | null = null;

const doRefresh = (): Promise<string> => {
  refreshPromise = axiosInstance
    .post<ApiResponse<TokenResponse>>(ENDPOINTS.AUTH.REFRESH)
    .then((res) => {
      const { accessToken: token, expiresIn } = res.data.data;
      setAccessToken(token, expiresIn);
      return token;
    })
    .finally(() => {
      refreshPromise = null;
    });
  return refreshPromise;
};

axiosInstance.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
    if (config.url === ENDPOINTS.AUTH.REFRESH) {
      return config;
    }

    let token = getAccessToken();
    if (token && isTokenExpired()) {
      try {
        token = refreshPromise ? await refreshPromise : await doRefresh();
      } catch {
        clearAccessToken();
        window.location.href = '/login';
        return Promise.reject(new Error('Session expired'));
      }
    }
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  }
);

axiosInstance.interceptors.response.use(
  (response: AxiosResponse) => response,
  async (error: AxiosError) => {
    const { response, config } = error;
    const originalConfig = config as InternalAxiosRequestConfig & {
      _retry?: boolean;
    };

    if (response?.status !== 401 || originalConfig._retry) {
      return Promise.reject(error);
    }

    if (originalConfig.url === ENDPOINTS.AUTH.REFRESH) {
      return Promise.reject(error);
    }

    originalConfig._retry = true;

    try {
      const newToken = await doRefresh();
      originalConfig.headers.Authorization = `Bearer ${newToken}`;
      return axiosInstance(originalConfig);
    } catch {
      clearAccessToken();
      window.location.href = '/login';
      return Promise.reject(error);
    }
  }
);

export default axiosInstance;