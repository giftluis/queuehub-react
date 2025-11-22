// src/api/auth.ts
import http from "./http";
import type { AuthResponse } from "../types/api";

export const loginApi = async (
  username: string,
  password: string
): Promise<AuthResponse> => {
  const res = await http.post<AuthResponse>("/auth/token/", {
    username,
    password,
  });
  return res.data;
};