import api from "./api";

export const getStores = async () => {
  const { data } = await api.get("/store/all");
  return data;
};