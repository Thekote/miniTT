import { useAuth } from "@/auth/useAuth";
import { useMutation } from "@tanstack/react-query";
import { logoutUser } from "../api/logout";

export function useLogout() {
  const { logout } = useAuth();

  return useMutation({
    mutationFn: logoutUser,
    onSuccess: () => {
      logout();
    },
  });
}
