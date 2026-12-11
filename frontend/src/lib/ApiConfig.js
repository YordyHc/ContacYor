export function getApiUrl(endpoint = "") {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL?.trim();

  if (!baseUrl) {
    throw new Error("Define NEXT_PUBLIC_API_URL en el archivo .env del frontend.");
  }

  const normalizedBaseUrl = baseUrl.replace(/\/+$/, "");
  const normalizedEndpoint = endpoint.replace(/^\/+/, "");

  return normalizedEndpoint
    ? `${normalizedBaseUrl}/${normalizedEndpoint}`
    : normalizedBaseUrl;
}