import axiosInstance from '@/global/api/axiosInstance';
import { ENDPOINTS } from '@/global/api/endpoints';
import type {
  ApiResponse, PagedResponse,
  UserProfile, UserSummary, WorkloadResponse,
  UpdateProfileRequest, InviteUserRequest,
  AcceptInvitationRequest, ChangeRoleRequest,
  SuspendUserRequest, Role, UserStatus, Department,
} from '@/global/types';

export const getMe = async (): Promise<UserProfile> => {
  const res = await axiosInstance.get<ApiResponse<UserProfile>>(
    ENDPOINTS.USERS.ME
  );
  return res.data.data;
};

export const updateProfile = async (
  data: UpdateProfileRequest
): Promise<UserProfile> => {
  const res = await axiosInstance.put<ApiResponse<UserProfile>>(
    ENDPOINTS.USERS.ME, data
  );
  return res.data.data;
};

export const uploadAvatar = async (file: File): Promise<string> => {
  const form = new FormData();
  form.append('file', file);
  const res = await axiosInstance.post<ApiResponse<string>>(
    ENDPOINTS.USERS.AVATAR, form,
    { headers: { 'Content-Type': 'multipart/form-data' } }
  );
  return res.data.data;
};

export const deleteOwnAccount = async (password: string): Promise<void> => {
  await axiosInstance.delete(ENDPOINTS.USERS.ME, { data: { password } });
};

export interface ListUsersParams {
  search?:     string;
  role?:       Role;
  status?:     UserStatus;
  department?: Department;
  page?:       number;
  size?:       number;
  sortBy?:     string;
  sortDir?:    'asc' | 'desc';
}

export const listUsers = async (
  params: ListUsersParams = {}
): Promise<PagedResponse<UserSummary>> => {
  const res = await axiosInstance.get<ApiResponse<PagedResponse<UserSummary>>>(
    ENDPOINTS.USERS.LIST, { params }
  );
  return res.data.data;
};

export const getUserById = async (id: string): Promise<UserProfile> => {
  const res = await axiosInstance.get<ApiResponse<UserProfile>>(
    ENDPOINTS.USERS.BY_ID(id)
  );
  return res.data.data;
};

export const inviteUser = async (data: InviteUserRequest): Promise<void> => {
  await axiosInstance.post(ENDPOINTS.USERS.INVITE, data);
};

export const resendInvitation = async (email: string): Promise<void> => {
  await axiosInstance.post(ENDPOINTS.USERS.INVITE_RESEND, { email });
};

export const changeUserRole = async (
  id: string, data: ChangeRoleRequest
): Promise<void> => {
  await axiosInstance.put(ENDPOINTS.USERS.CHANGE_ROLE(id), data);
};

export const suspendUser = async (
  id: string, data: SuspendUserRequest
): Promise<void> => {
  await axiosInstance.put(ENDPOINTS.USERS.SUSPEND(id), data);
};

export const activateUser = async (id: string): Promise<void> => {
  await axiosInstance.put(ENDPOINTS.USERS.ACTIVATE(id));
};

export const deleteUser = async (id: string): Promise<void> => {
  await axiosInstance.delete(ENDPOINTS.USERS.DELETE(id));
};