import axiosInstance from '@/global/api/axiosInstance';
import { ENDPOINTS } from '@/global/api/endpoints';
import type {
  ApiResponse, AssignmentRule, AssignmentRuleRequest, UpdateAssignmentRuleRequest,
} from '@/global/types';

export const getAssignmentRules = async (): Promise<AssignmentRule[]> => {
  const res = await axiosInstance.get<ApiResponse<AssignmentRule[]>>(
    ENDPOINTS.ASSIGNMENT_RULES.BASE
  );
  return res.data.data;
};

export const createAssignmentRule = async (
  data: AssignmentRuleRequest
): Promise<AssignmentRule> => {
  const res = await axiosInstance.post<ApiResponse<AssignmentRule>>(
    ENDPOINTS.ASSIGNMENT_RULES.BASE, data
  );
  return res.data.data;
};

export const updateAssignmentRule = async (
  id: string, data: UpdateAssignmentRuleRequest
): Promise<AssignmentRule> => {
  const res = await axiosInstance.put<ApiResponse<AssignmentRule>>(
    ENDPOINTS.ASSIGNMENT_RULES.BY_ID(id), data
  );
  return res.data.data;
};

export const deleteAssignmentRule = async (id: string): Promise<void> => {
  await axiosInstance.delete(ENDPOINTS.ASSIGNMENT_RULES.BY_ID(id));
};