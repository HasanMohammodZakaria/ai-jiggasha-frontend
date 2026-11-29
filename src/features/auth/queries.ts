import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { normalizeApiError } from "../../lib/api/errors";
import { queryKeys } from "../../lib/api/query-keys";
import type { RegisterInput, User } from "../../types/auth";
import {
  changePasswordRequest,
  forgotPasswordRequest,
  getCurrentUser,
  googleSignInRequest,
  loginRequest,
  logoutRequest,
  registerRequest,
  resetPasswordRequest,
} from "./api";

/**
 * The signed-in user, or null when nobody is signed in. A 401 is an answer here, not a
 * failure: by then the client has already tried a silent refresh. Other errors
 * (network, server) stay errors so the UI can offer a retry.
 */
export function useCurrentUser() {
  return useQuery({
    queryKey: queryKeys.auth.me(),
    queryFn: async (): Promise<User | null> => {
      try {
        return await getCurrentUser();
      } catch (error) {
        const apiError = normalizeApiError(error);
        if (apiError.status === 401) {
          return null;
        }
        throw apiError;
      }
    },
    retry: false,
  });
}

function useSignedInUser() {
  const queryClient = useQueryClient();
  return (user: User) => {
    queryClient.setQueryData(queryKeys.auth.me(), user);
  };
}

export function useLogin() {
  const setUser = useSignedInUser();
  return useMutation({ mutationFn: loginRequest, onSuccess: setUser });
}

/**
 * The API signs a new account in as part of registration. Students are sent to the login
 * page first, so that session is ended again right away. If ending it fails, the student
 * simply stays signed in and the login page forwards them to the dashboard.
 */
export function useRegister() {
  return useMutation({
    mutationFn: async (input: RegisterInput): Promise<void> => {
      await registerRequest(input);
      try {
        await logoutRequest();
      } catch {
        // Nothing useful to do: the account exists, which is what matters here.
      }
    },
  });
}

export function useGoogleSignIn() {
  const setUser = useSignedInUser();
  return useMutation({ mutationFn: googleSignInRequest, onSuccess: setUser });
}

export function useLogout() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: logoutRequest,
    onSuccess: () => {
      queryClient.clear();
    },
  });
}

export function useForgotPassword() {
  return useMutation({ mutationFn: forgotPasswordRequest });
}

export function useResetPassword() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: resetPasswordRequest,
    // The server ends every session after a reset, so nothing cached is valid anymore.
    onSuccess: () => {
      queryClient.clear();
    },
  });
}

export function useChangePassword() {
  return useMutation({ mutationFn: changePasswordRequest });
}
