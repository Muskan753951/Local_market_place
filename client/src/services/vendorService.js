import api from "./api";

const buildStoreFormData = (data) => {
  const formData = new FormData();

  if (data.storeName) formData.append("storeName", data.storeName);
  if (data.description) formData.append("description", data.description);
  if (data.address) formData.append("address", data.address);
  if (data.storeCategory) formData.append("storeCategory", data.storeCategory);
  if (data.city) formData.append("city", data.city);
  if (data.state) formData.append("state", data.state);
  if (data.pincode) formData.append("pincode", data.pincode);
  if (data.phone) formData.append("phone", data.phone);
  if (data.image) formData.append("image", data.image);

  return formData;
};

export const getMyStore = async () => {
  const { data } = await api.get("/store/my-store");
  return data;
};

export const createStore = async (storeData) => {
  const formData = buildStoreFormData(storeData);
  const { data } = await api.post("/store/create", formData);
  return data;
};

export const updateStore = async (storeData) => {
  const formData = buildStoreFormData(storeData);
  const { data } = await api.put("/store/update", formData);
  return data;
};

export const deleteStore = async () => {
  const { data } = await api.delete("/store/delete");
  return data;
};

export const getStores = async () => {
  const { data } = await api.get("/store/all");
  return data;
};
