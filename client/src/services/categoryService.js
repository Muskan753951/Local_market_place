import api from "./api";

export const getCategories = async () => {
  const { data } = await api.get("/category");
  return data;
};

export const createCategory = async (categoryData) => {
  const { data } = await api.post("/category/create", categoryData);
  return data;
};

export const updateCategory = async (categoryId, categoryData) => {
  const { data } = await api.put(`/category/update/${categoryId}`, categoryData);
  return data;
};

export const deleteCategory = async (categoryId) => {
  const { data } = await api.delete(`/category/delete/${categoryId}`);
  return data;
};