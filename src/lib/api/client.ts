import axios, {
  type AxiosRequestConfig,
  type InternalAxiosRequestConfig,
} from "axios";

import type { ApiEnvelope } from "../../types/api";
import { LONG_REQUEST_TIMEOUT_MS, REQUEST_TIMEOUT_MS } from "../constants";
import { env } from "../env";
import { ApiError, ERROR_CODES, normalizeApiError } from "./errors";
import { notifySessionExpired } from "./session";

/**
 * Do not set an Origin header here: browsers add it themselves and the backend only
 * checks that it equals FRONTEND_ORIGIN. For uploads pass FormData and leave
 * Content-Type alone so the browser writes the multipart boundary.
 */
const clientConfig: AxiosRequestConfig = {
  baseURL: env.NEXT_PUBLIC_API_URL,
  withCredentials: true,
  timeout: REQUEST_TIMEOUT_MS,
};

export const apiClient = axios.create(clientConfig);

/** Separate instance for the refresh call so it never passes through the interceptor below. */
const refreshClient = axios.create(clientConfig);

/** Use as the third argument for chat, summaries, flashcards, quizzes and uploads. */
export const LONG_REQUEST: AxiosRequestConfig = { timeout: LONG_REQUEST_TIMEOUT_MS };

/** These endpoints never trigger a silent refresh. */
const NO_REFRESH_PATHS = new Set([
  "/auth/login",
  "/auth/register",
  "/auth/google",
  "/auth/refresh",
  "/auth/logout",
]);

type RetriableConfig = InternalAxiosRequestConfig & { retriedAfterRefresh?: boolean };

function canRefresh(config: RetriableConfig, error: ApiError): boolean {
  if (error.status !== 401 || error.code !== ERROR_CODES.UNAUTHENTICATED) {
    return false;
  }
  if (config.retriedAfterRefresh) {
    return false;
  }
  const path = (config.url ?? "").split("?")[0];
  return !NO_REFRESH_PATHS.has(path);
}

/** Single flight: concurrent 401s share one refresh call (the endpoint is rate-limited). */
let refreshPromise: Promise<void> | null = null;

function refreshSession(): Promise<void> {
  refreshPromise ??= refreshClient
    .post("/auth/refresh")
    .then(() => undefined)
    .finally(() => {
      refreshPromise = null;
    });
  return refreshPromise;
}

apiClient.interceptors.response.use(
  (response) => response,
  async (error: unknown) => {
    const apiError = normalizeApiError(error);

    if (!axios.isAxiosError(error) || !error.config) {
      throw apiError;
    }

    const config = error.config as RetriableConfig;
    if (!canRefresh(config, apiError)) {
      throw apiError;
    }

    config.retriedAfterRefresh = true;

    try {
      await refreshSession();
    } catch (refreshError) {
      const failure = normalizeApiError(refreshError);
      if (failure.status === 401) {
        notifySessionExpired();
        throw new ApiError({
          status: 401,
          code: ERROR_CODES.SESSION_EXPIRED,
          message: "Your session has expired. Please log in again.",
        });
      }
      // Network problems, timeouts and rate limits are not proof that the session ended.
      throw failure;
    }

    return apiClient.request(config);
  },
);

/** The helpers below unwrap the { data } envelope so callers receive the payload directly. */
export async function apiGet<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
  const response = await apiClient.get<ApiEnvelope<T>>(url, config);
  return response.data.data;
}

export async function apiPost<T>(
  url: string,
  body?: unknown,
  config?: AxiosRequestConfig,
): Promise<T> {
  const response = await apiClient.post<ApiEnvelope<T>>(url, body, config);
  return response.data.data;
}

export async function apiPatch<T>(
  url: string,
  body?: unknown,
  config?: AxiosRequestConfig,
): Promise<T> {
  const response = await apiClient.patch<ApiEnvelope<T>>(url, body, config);
  return response.data.data;
}

export async function apiDelete<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
  const response = await apiClient.delete<ApiEnvelope<T>>(url, config);
  return response.data.data;
}
