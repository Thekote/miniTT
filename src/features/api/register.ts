import { api } from "@/api/axios";

export async function registerUser(data: {
  name: string;
  email: string;
  password: string;
}) {
  const response = await api.post("/api/auth/register", data);
  return response.data;
}
