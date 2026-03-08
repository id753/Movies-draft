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

axios.defaults.baseURL = "https://next-v1-notes-api.goit.study";

export const getDrafts = async (categoryId?: string) => {
  const response = await axios.get<DraftListResponse>("/notes", {
    params: { categoryId },
  });
  return response.data;
};

export const getSingleDraft = async (id: string) => {
  const response = await axios.get<Draft>(`/notes/${id}`);
  return response.data;
};

export const getCategories = async () => {
  const response = await axios.get<Category[]>("/categories");
  return response.data;
};

export const createDraft = async (data: NewDraftData) => {
  const response = await axios.post<Draft>("/notes", data);
  return response.data;
};
