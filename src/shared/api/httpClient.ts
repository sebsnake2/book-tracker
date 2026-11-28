import axios from "axios";

const baseURL = import.meta.env.VITE_OPEN_LIBRARY_API_URL;

if (!baseURL) {
  throw new Error("VITE_OPEN_LIBRARY_API_URL is not configured.");
}

export const httpClient = axios.create({
  baseURL,
  timeout: 10000,
});

export function getApiErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    if (error.response) {
      return `Request failed with status ${error.response.status}.`;
    }

    if (error.request) {
      return "Unable to connect to Open Library.";
    }

    return error.message;
  }

  if (error instanceof Error) {
    return error.message;
  }

  return "Unexpected error.";
}
