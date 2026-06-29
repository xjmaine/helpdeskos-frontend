import axiosInstance from '@/global/api/axiosInstance';
import { ENDPOINTS } from '@/global/api/endpoints';
import type {
  ApiResponse, PagedResponse,
  Escalation, ReviewEscalationRequest, EscalationStatus,
} from '@/global/types';

export interface ListEscalationsParams {
  status?: EscalationStatus;
  page?:   number;
  size?:   number;
}

export const getEscalations = async (
  params: ListEscalationsParams = {}
): Promise<PagedResponse<Escalation>> => {
  const res = await axiosInstance.get<ApiResponse<PagedResponse<Escalation>>>(
    ENDPOINTS.ESCALATIONS.BASE, { params }
  );
  return res.data.data;
};

export const reviewEscalation = async (
  id: string, data: ReviewEscalationRequest
): Promise<Escalation> => {
  const res = await axiosInstance.put<ApiResponse<Escalation>>(
    ENDPOINTS.ESCALATIONS.REVIEW(id), data
  );
  return res.data.data;
};

export const resolveEscalation = async (id: string): Promise<Escalation> => {
  const res = await axiosInstance.put<ApiResponse<Escalation>>(
    ENDPOINTS.ESCALATIONS.RESOLVE(id)
  );
  return res.data.data;
};