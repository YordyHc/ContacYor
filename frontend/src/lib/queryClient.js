import { isServer, QueryClient } from "@tanstack/react-query";

function createQueryClient() {
  return new QueryClient();
}

let browserQueryClient;

export function getQueryClient() {
  if (isServer) {
    return createQueryClient();
  }

  if (!browserQueryClient) {
    browserQueryClient = createQueryClient();
  }

  return browserQueryClient;
}