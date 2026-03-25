import { api } from "./base";

export const loginApi = async (data: {
  email: string;
  password: string;
}) => {
  return api("/auth/login", "POST", data);
};

export const registerApi = async (data: any) => {
  const res = await fetch("/api/auth/register", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return res.json();
};