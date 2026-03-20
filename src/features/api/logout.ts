import { api } from "@/api/axios";

export async function logoutUser() {
  const response = await api.post("/auth/logout");
  return response.data;
}
