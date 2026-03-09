// lib\api.ts
import axios from "axios";

export type Draft = {
  id: string;
  title: string;
  content: string;
  categoryId: string;
  userId: string;
  createdAt: string;
  updatedAt: string;
};

export type DraftListResponse = {
  notes: Draft[];
  total: number;
};

export type Category = {
  id: string;
  name: string;
  description: string;
  createdAt: string;
  updatedAt: string;
};

export type NewDraftData = {
  title: string;
  content: string;
  categoryId: string;
  tags: string;
};

export type RegisterRequest = {
  email: string;
  password: string;
  userName: string;
};

export type User = {
  id: string;
  email: string;
  userName?: string;
  photoUrl?: string;
  createdAt: Date;
  updatedAt: Date;
};

const nextServer = axios.create({
  baseURL: "http://localhost:3000/api",
  withCredentials: true,
});

export const getDrafts = async (categoryId?: string) => {
  const response = await nextServer.get<DraftListResponse>("/drafts", {
    params: { categoryId },
  });
  return response.data;
};

export const getSingleDraft = async (id: string) => {
  const response = await nextServer.get<Draft>(`/drafts/${id}`);
  return response.data;
};

export const getCategories = async () => {
  const response = await nextServer.get<Category[]>("/categories");
  return response.data;
};

export const createDraft = async (data: NewDraftData) => {
  const response = await nextServer.post<Draft>("/drafts", data);
  return response.data;
};

export const register = async (data: RegisterRequest) => {
  const response = await nextServer.post<User>("/auth/register", data);
  return response.data;
};
