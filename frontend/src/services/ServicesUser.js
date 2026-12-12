import { getRequest, postRequest } from "./ApiServicios";

export function getUsers(params = {}) {
  return getRequest("users", { params });
}

export function createUser(userData) {
  return postRequest("users", userData);
}
