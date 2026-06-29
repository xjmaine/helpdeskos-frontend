import axiosInstance from '@/global/api/axiosInstance';
import { ENDPOINTS } from '@/global/api/endpoints';
import type {
  ApiResponse, StaffDashboard, ExpertDashboard, ManagerDashboard,
} from '@/global/types';

export const getStaffDashboard = async (): Promise<StaffDashboard> => {
  const res = await axiosInstance.get<ApiResponse<StaffDashboard>>(
    ENDPOINTS.DASHBOARD.STAFF
  );
  return res.data.data;
};

export const getExpertDashboard = async (): Promise<ExpertDashboard> => {
  const res = await axiosInstance.get<ApiResponse<ExpertDashboard>>(
    ENDPOINTS.DASHBOARD.EXPERT
  );
  return res.data.data;
};

export const getManagerDashboard = async (): Promise<ManagerDashboard> => {
  const res = await axiosInstance.get<ApiResponse<ManagerDashboard>>(
    ENDPOINTS.DASHBOARD.MANAGER
  );
  return res.data.data;
};