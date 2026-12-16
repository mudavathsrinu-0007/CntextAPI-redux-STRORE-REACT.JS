import axios from "axios";

export function getApiError(error: unknown): string {
  if (axios.isAxiosError(error)) {
    if (!error.response) {
      return "Unable to connect to the server";
    }

    const message = error.response.data?.message;

    return typeof message === "string"
      ? message
      : "Request failed. Please try again";
  }

  return "Something went wrong";
}
