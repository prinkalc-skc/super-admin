import { api } from "./base";


export const getAdmins = async (token: string) => {
  return api("/admin", "GET", null, token);
};


export const updateAdmin = async (
  id: number,
  data: any,
  token: string
) => {
  return api(`/admin/${id}`, "PUT", data, token);
};


export const deleteAdmin = async (id: number, token: string) => {
  return api(`/admin/${id}`, "DELETE", null, token);
};