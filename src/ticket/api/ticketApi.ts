import axiosInstance from '@/global/api/axiosInstance';
import { ENDPOINTS } from '@/global/api/endpoints';
import type {
  ApiResponse, PagedResponse,
  Ticket, TicketSummary, TicketComment, TicketAttachment, TicketActivity,
  CreateTicketRequest, AssignTicketRequest, UpdateTicketStatusRequest,
  ResolveTicketRequest, EscalateTicketRequest, ReopenTicketRequest,
  ConfirmResolutionRequest, AddCommentRequest,
  TicketStatus, TicketCategory, TicketPriority,
} from '@/global/types';

export const createTicket = async (
  data: CreateTicketRequest
): Promise<Ticket> => {
  const res = await axiosInstance.post<ApiResponse<Ticket>>(
    ENDPOINTS.TICKETS.BASE, data
  );
  return res.data.data;
};

export interface ListTicketsParams {
  status?:     TicketStatus;
  category?:   TicketCategory;
  priority?:   TicketPriority;
  assignedTo?: string;
  dateFrom?:   string;
  dateTo?:     string;
  search?:     string;
  page?:       number;
  size?:       number;
}

export const getMyTickets = async (
  params: ListTicketsParams = {}
): Promise<PagedResponse<TicketSummary>> => {
  const res = await axiosInstance.get<ApiResponse<PagedResponse<TicketSummary>>>(
    ENDPOINTS.TICKETS.MY, { params }
  );
  return res.data.data;
};

export const getAssignedTickets = async (
  params: ListTicketsParams = {}
): Promise<PagedResponse<TicketSummary>> => {
  const res = await axiosInstance.get<ApiResponse<PagedResponse<TicketSummary>>>(
    ENDPOINTS.TICKETS.ASSIGNED, { params }
  );
  return res.data.data;
};

export const getAllTickets = async (
  params: ListTicketsParams = {}
): Promise<PagedResponse<TicketSummary>> => {
  const res = await axiosInstance.get<ApiResponse<PagedResponse<TicketSummary>>>(
    ENDPOINTS.TICKETS.BASE, { params }
  );
  return res.data.data;
};

export const getTicketById = async (id: string): Promise<Ticket> => {
  const res = await axiosInstance.get<ApiResponse<Ticket>>(
    ENDPOINTS.TICKETS.BY_ID(id)
  );
  return res.data.data;
};

export const assignTicket = async (
  id: string, data: AssignTicketRequest
): Promise<Ticket> => {
  const res = await axiosInstance.post<ApiResponse<Ticket>>(
    ENDPOINTS.TICKETS.ASSIGN(id), data
  );
  return res.data.data;
};

export const updateTicketStatus = async (
  id: string, data: UpdateTicketStatusRequest
): Promise<Ticket> => {
  const res = await axiosInstance.put<ApiResponse<Ticket>>(
    ENDPOINTS.TICKETS.STATUS(id), data
  );
  return res.data.data;
};

export const resolveTicket = async (
  id: string, data: ResolveTicketRequest
): Promise<Ticket> => {
  const res = await axiosInstance.post<ApiResponse<Ticket>>(
    ENDPOINTS.TICKETS.RESOLVE(id), data
  );
  return res.data.data;
};

export const escalateTicket = async (
  id: string, data: EscalateTicketRequest
): Promise<Ticket> => {
  const res = await axiosInstance.post<ApiResponse<Ticket>>(
    ENDPOINTS.TICKETS.ESCALATE(id), data
  );
  return res.data.data;
};

export const confirmResolution = async (
  id: string, data: ConfirmResolutionRequest
): Promise<Ticket> => {
  const res = await axiosInstance.post<ApiResponse<Ticket>>(
    ENDPOINTS.TICKETS.CONFIRM(id), data
  );
  return res.data.data;
};

export const reopenTicket = async (
  id: string, data: ReopenTicketRequest
): Promise<Ticket> => {
  const res = await axiosInstance.post<ApiResponse<Ticket>>(
    ENDPOINTS.TICKETS.REOPEN(id), data
  );
  return res.data.data;
};

export const closeTicket = async (id: string): Promise<Ticket> => {
  const res = await axiosInstance.post<ApiResponse<Ticket>>(
    ENDPOINTS.TICKETS.CLOSE(id)
  );
  return res.data.data;
};

export const addComment = async (
  id: string, data: AddCommentRequest
): Promise<TicketComment> => {
  const res = await axiosInstance.post<ApiResponse<TicketComment>>(
    ENDPOINTS.TICKETS.COMMENTS(id), data
  );
  return res.data.data;
};

export const getComments = async (
  id: string, page = 0, size = 50
): Promise<PagedResponse<TicketComment>> => {
  const res = await axiosInstance.get<ApiResponse<PagedResponse<TicketComment>>>(
    ENDPOINTS.TICKETS.COMMENTS(id), { params: { page, size } }
  );
  return res.data.data;
};

export const uploadAttachment = async (
  id: string, file: File
): Promise<TicketAttachment> => {
  const form = new FormData();
  form.append('file', file);
  const res = await axiosInstance.post<ApiResponse<TicketAttachment>>(
    ENDPOINTS.TICKETS.ATTACHMENTS(id), form,
    { headers: { 'Content-Type': 'multipart/form-data' } }
  );
  return res.data.data;
};

export const getAttachments = async (
  id: string
): Promise<TicketAttachment[]> => {
  const res = await axiosInstance.get<ApiResponse<TicketAttachment[]>>(
    ENDPOINTS.TICKETS.ATTACHMENTS(id)
  );
  return res.data.data;
};

export const getActivity = async (
  id: string, page = 0, size = 50
): Promise<PagedResponse<TicketActivity>> => {
  const res = await axiosInstance.get<ApiResponse<PagedResponse<TicketActivity>>>(
    ENDPOINTS.TICKETS.ACTIVITY(id), { params: { page, size } }
  );
  return res.data.data;
};