import { useAuth } from "@/auth/useAuth";
import { useMutation } from "@tanstack/react-query"
import { loginUser } from "../api/login";

export function useLogin() {
  const { login } = useAuth()

  return useMutation({
    mutationFn: loginUser,
    onSuccess: (data) => {
      login(data.token);
    },
  });
}
