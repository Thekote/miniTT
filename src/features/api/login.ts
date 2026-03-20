import { api } from "@/api/axios";

export async function loginUser(data: {
  email: string
  password: string 
}) {
  const response = await api.post("/auth/login", data);
  return response.data;
}
