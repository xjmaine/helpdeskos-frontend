import axiosInstance from '@/global/api/axiosInstance';
import { ENDPOINTS } from '@/global/api/endpoints';
import type {
  LoginRequest, LoginResponse, RegisterRequest,
  ForgotPasswordRequest, ResetPasswordRequest,
  ChangePasswordRequest, TokenResponse, SessionResponse,
} from '@/global/types';
import type { UserProfile } from '@/global/types';
import type { ApiResponse, PagedResponse } from '@/global/types';

export const register = async (data: RegisterRequest): Promise<void> => {
  await axiosInstance.post(ENDPOINTS.AUTH.REGISTER, data);
};

export const login = async (
  data: LoginRequest
): Promise<LoginResponse> => {
  const res = await axiosInstance.post<ApiResponse<LoginResponse> | LoginResponse>(
    ENDPOINTS.AUTH.LOGIN, data
  );
  return 'data' in res.data && res.data.data ? res.data.data : res.data;
};

export const logout = async (): Promise<void> => {
  await axiosInstance.post(ENDPOINTS.AUTH.LOGOUT);
};

export const logoutAllDevices = async (): Promise<void> => {
  await axiosInstance.post(ENDPOINTS.AUTH.LOGOUT_ALL);
};

export const refreshToken = async (): Promise<TokenResponse> => {
  const res = await axiosInstance.post<ApiResponse<TokenResponse>>(
    ENDPOINTS.AUTH.REFRESH
  );
  return res.data.data;
};

export const verifyEmail = async (token: string): Promise<void> => {
  await axiosInstance.post(ENDPOINTS.AUTH.VERIFY_EMAIL, null, {
    params: { token },
  });
};

export const resendVerification = async (email: string): Promise<void> => {
  await axiosInstance.post(ENDPOINTS.AUTH.RESEND_VERIFICATION, { email });
};

export const forgotPassword = async (
  data: ForgotPasswordRequest
): Promise<void> => {
  await axiosInstance.post(ENDPOINTS.AUTH.FORGOT_PASSWORD, data);
};

export const resetPassword = async (
  data: ResetPasswordRequest
): Promise<void> => {
  await axiosInstance.post(ENDPOINTS.AUTH.RESET_PASSWORD, data);
};

export const changePassword = async (
  data: ChangePasswordRequest
): Promise<void> => {
  await axiosInstance.post(ENDPOINTS.AUTH.CHANGE_PASSWORD, data);
};

export const getMe = async (): Promise<UserProfile> => {
  const res = await axiosInstance.get<ApiResponse<UserProfile>>(
    ENDPOINTS.USERS.ME
  );
  return res.data.data;
};

export const getSessions = async (): Promise<SessionResponse[]> => {
  const res = await axiosInstance.get<ApiResponse<SessionResponse[]>>(
    ENDPOINTS.AUTH.SESSIONS
  );
  return res.data.data;
};

export const revokeSession = async (id: string): Promise<void> => {
  await axiosInstance.delete(ENDPOINTS.AUTH.REVOKE_SESSION(id));
};