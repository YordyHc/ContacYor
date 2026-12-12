import { getRequest } from "./ApiServicios";

export function getUsers(params = {}) {
  return getRequest("users", { params });
}
