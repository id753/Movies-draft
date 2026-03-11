import { nextServer } from "./api";

export type Draft = {
  id: string;

  title: string;

  content: string;

  categoryId: string;

  userId: string;

  tags: string;

  createdAt: string;

  updatedAt: string;
};

export type DraftListResponse = {
  notes: Draft[];
  selectedCategoryId: string;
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

export type LoginRequest = {
  email: string;

  password: string;
};

export type CheckSessionRequest = {
  success: boolean;
};

export type UpdateUserRequest = {
  userName?: string;

  photoUrl?: string;
};

export const getDrafts = async (search?: string, categoryId?: string) => {
  const response = await nextServer.get<DraftListResponse>("/drafts", {
    params: {
      ...(search && { search }),

      ...(categoryId && { categoryId }),
    },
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

export const deleteDraft = async (id: string) => {
  const response = await nextServer.delete(`/drafts/${id}`);

  return response.data;
};

export const editDraft = async (id: string, data: NewDraftData) => {
  const response = await nextServer.patch(`/drafts/${id}`, data);

  return response.data;
};

export const register = async (data: RegisterRequest) => {
  const response = await nextServer.post<User>("/auth/register", data);

  return response.data;
};

export const login = async (data: LoginRequest) => {
  const response = await nextServer.post<User>("/auth/login", data);

  return response.data;
};

export const checkSession = async () => {
  const response = await nextServer.get<CheckSessionRequest>("/auth/session");

  return response.data.success;
};

export const getMe = async () => {
  const response = await nextServer.get<User>("/auth/me");

  return response.data;
};

export const logout = async (): Promise<void> => {
  await nextServer.post("/auth/logout");
};

export const updateMe = async (payload: UpdateUserRequest) => {
  const response = await nextServer.put<User>("/auth/me", payload);

  return response.data;
};

export const uploadImage = async (file: File): Promise<string> => {
  const formData = new FormData();

  formData.append("file", file);

  const { data } = await nextServer.post("/upload", formData);

  return data.url;
};
