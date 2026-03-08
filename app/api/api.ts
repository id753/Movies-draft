import axios, { AxiosError } from "axios";

export const api = axios.create({
  baseURL: "https://next-v1-notes-api.goit.study",
});

export type ApiError = AxiosError<{ error: string }>;
