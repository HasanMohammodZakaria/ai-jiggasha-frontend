import { apiGet, apiPost } from "../../lib/api/client";
import type {
  AuthUserResponse,
  ChangePasswordInput,
  ForgotPasswordInput,
  LoginInput,
  MessageResponse,
  OkResponse,
  RegisterInput,
  ResetPasswordInput,
  User,
} from "../../types/auth";

export async function getCurrentUser(): Promise<User> {
  const result = await apiGet<AuthUserResponse>("/auth/me");
  return result.user;
}

export async function loginRequest(input: LoginInput): Promise<User> {
  const result = await apiPost<AuthUserResponse>("/auth/login", input);
  return result.user;
}

/** Sent as multipart form data because of the optional avatar. */
export async function registerRequest(input: RegisterInput): Promise<User> {
  const body = new FormData();
  body.append("fullName", input.fullName);
  body.append("email", input.email);
  body.append("password", input.password);
  body.append("confirmPassword", input.confirmPassword);
  if (input.avatar) {
    body.append("avatar", input.avatar);
  }
  const result = await apiPost<AuthUserResponse>("/auth/register", body);
  return result.user;
}

export async function googleSignInRequest(credential: string): Promise<User> {
  const result = await apiPost<AuthUserResponse>("/auth/google", { credential });
  return result.user;
}

export function logoutRequest(): Promise<OkResponse> {
  return apiPost<OkResponse>("/auth/logout");
}

export function forgotPasswordRequest(input: ForgotPasswordInput): Promise<MessageResponse> {
  return apiPost<MessageResponse>("/auth/forgot-password", input);
}

export function resetPasswordRequest(input: ResetPasswordInput): Promise<MessageResponse> {
  return apiPost<MessageResponse>("/auth/reset-password", input);
}

export function changePasswordRequest(input: ChangePasswordInput): Promise<MessageResponse> {
  return apiPost<MessageResponse>("/auth/change-password", input);
}
