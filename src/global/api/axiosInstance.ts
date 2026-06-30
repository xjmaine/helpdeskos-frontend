import axios, {
  AxiosInstance,
  InternalAxiosRequestConfig,
  AxiosResponse,
  AxiosError,
} from 'axios';
import { ENDPOINTS } from './endpoints';
import type { ApiResponse, TokenResponse } from '../types';

const axiosInstance: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL as string,
  withCredentials: true,
});

let refreshPromise: Promise<void> | null = null;

const doRefresh = (): Promise<void> => {
  refreshPromise = axiosInstance
    .post<ApiResponse<TokenResponse>>(ENDPOINTS.AUTH.REFRESH)
    .then(() => {})
    .finally(() => {
      refreshPromise = null;
    });
  return refreshPromise;
};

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

    if (originalConfig.url === ENDPOINTS.AUTH.REFRESH || originalConfig.url === ENDPOINTS.AUTH.LOGIN) {
      return Promise.reject(error);
    }

    originalConfig._retry = true;

    try {
      await doRefresh();
      return axiosInstance(originalConfig);
    } catch {
      return Promise.reject(error);
    }
  }
);

export default axiosInstance;