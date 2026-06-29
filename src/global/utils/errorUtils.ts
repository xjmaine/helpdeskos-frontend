import { AxiosError } from 'axios';
import type { ApiErrorResponse, FieldError } from '../types';
import { toast } from '../components/Toast';

export class AppError extends Error {
  public readonly code: string | null;
  public readonly status: number | null;
  public readonly fieldErrors: FieldError[] | null;

  constructor(
    message: string,
    options?: {
      code?: string | null;
      status?: number | null;
      fieldErrors?: FieldError[] | null;
    }
  ) {
    super(message);
    this.name = 'AppError';
    this.code = options?.code ?? null;
    this.status = options?.status ?? null;
    this.fieldErrors = options?.fieldErrors ?? null;
  }
}

export function extractErrorMessage(error: unknown): string {
  if (error instanceof AppError) {
    return error.message;
  }

  if (error instanceof AxiosError) {
    const data = error.response?.data as ApiErrorResponse | undefined;
    if (data?.message) {
      return data.message;
    }
    if (error.response?.status === 401) {
      return 'Session expired. Please log in again.';
    }
    if (error.response?.status === 403) {
      return 'You do not have permission to perform this action.';
    }
    if (error.response?.status === 404) {
      return 'The requested resource was not found.';
    }
    if (error.response?.status === 409) {
      return 'This action conflicts with the current state.';
    }
    if (error.response && error.response.status >= 500) {
      return 'A server error occurred. Please try again later.';
    }
    if (error.code === 'ERR_NETWORK') {
      return 'Unable to connect to the server. Please check your connection.';
    }
    if (error.code === 'ECONNABORTED') {
      return 'Request timed out. Please try again.';
    }
    return error.message || 'An unexpected error occurred.';
  }

  if (error instanceof Error) {
    return error.message;
  }

  return 'An unexpected error occurred.';
}

export function handleApiError(
  error: unknown,
  fallbackMessage?: string
): AppError {
  let appError: AppError;

  if (error instanceof AppError) {
    appError = error;
  } else if (error instanceof AxiosError) {
    const data = error.response?.data as ApiErrorResponse | undefined;
    appError = new AppError(
      data?.message ?? fallbackMessage ?? extractErrorMessage(error),
      {
        code: error.code,
        status: error.response?.status,
        fieldErrors: data?.errors ?? null,
      }
    );
  } else if (error instanceof Error) {
    appError = new AppError(
      error.message
    );
  } else {
    appError = new AppError(
      fallbackMessage ?? 'An unexpected error occurred.'
    );
  }

  toast.error(appError.message);
  return appError;
}
