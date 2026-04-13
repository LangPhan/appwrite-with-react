import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import {
  getCurrentUser,
  loginWithEmailPassword,
  logoutCurrentUser,
  registerWithEmailPassword,
} from "../services/auth";

const CURRENT_USER_QUERY_KEY = [
  "auth",
  "current-user",
] as const;

type Credentials = {
  email: string;
  password: string;
};

export function useAuth() {
  const queryClient = useQueryClient();

  const currentUserQuery = useQuery({
    queryKey: CURRENT_USER_QUERY_KEY,
    queryFn: getCurrentUser,
  });

  const loginMutation = useMutation({
    mutationFn: ({
      email,
      password,
    }: Credentials) =>
      loginWithEmailPassword(
        email,
        password,
      ),
    onSuccess: (user) => {
      queryClient.setQueryData(
        CURRENT_USER_QUERY_KEY,
        user,
      );
    },
  });

  const registerMutation = useMutation({
    mutationFn: ({
      email,
      password,
    }: Credentials) =>
      registerWithEmailPassword(
        email,
        password,
      ),
    onSuccess: (user) => {
      queryClient.setQueryData(
        CURRENT_USER_QUERY_KEY,
        user,
      );
    },
  });

  const logoutMutation = useMutation({
    mutationFn: logoutCurrentUser,
    onSuccess: () => {
      queryClient.setQueryData(
        CURRENT_USER_QUERY_KEY,
        null,
      );
    },
  });

  return {
    user: currentUserQuery.data ?? null,
    isLoadingUser:
      currentUserQuery.isLoading,
    login: loginMutation.mutateAsync,
    register:
      registerMutation.mutateAsync,
    logout: logoutMutation.mutateAsync,
    isAuthPending:
      loginMutation.isPending ||
      registerMutation.isPending ||
      logoutMutation.isPending,
  };
}
