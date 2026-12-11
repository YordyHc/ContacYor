import axios from "axios";
import { getRequest, postRequest } from "./ApiServicios";

export function login(credentials) {
  return postRequest("login", credentials);
}

export async function getCurrentUser() {
  try {
    return await getRequest("user");
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      return null;
    }

    throw error;
  }
}

export function logout() {
  return postRequest("logout");
}
