import axios from "axios";
import { getApiUrl } from "../config/ApiConfig";

const api = axios.create({
  withCredentials: true,
  headers: {
    Accept: "application/json",
  },
});

export async function getRequest(endpoint, config = {}) {
  const response = await api.get(getApiUrl(endpoint), config);
  return response.data;
}

export async function postRequest(endpoint, payload, config = {}) {
  const response = await api.post(getApiUrl(endpoint), payload, config);
  return response.data;
}

export async function patchRequest(endpoint, payload, config = {}) {
  const response = await api.patch(getApiUrl(endpoint), payload, config);
  return response.data;
}

export async function deleteRequest(endpoint, config = {}) {
  const response = await api.delete(getApiUrl(endpoint), config);
  return response.data;
}