import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { contactKeys } from "./QueryContacts";
import {
  getCurrentUser,
  login,
  logout,
} from "../services/ServicesAuth";

export const authKeys = {
  all: ["auth"],
  currentUser: () => [...authKeys.all, "current-user"],
};

export function useCurrentUser() {
  return useQuery({
    queryKey: authKeys.currentUser(),
    queryFn: getCurrentUser,
    retry: false,
  });
}

export function useLogin() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: login,
    onSuccess: ({ user }) => {
      queryClient.setQueryData(authKeys.currentUser(), user);
    },
  });
}

export function useLogout() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: logout,
    onSuccess: () => {
      queryClient.setQueryData(authKeys.currentUser(), null);
      queryClient.removeQueries({ queryKey: contactKeys.all });
    },
  });
}
