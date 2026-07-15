import api from "./api";

export const getAdminDashboard = async () => {
  const { data } = await api.get("/admin/dashboard");
  return data;
};

export const getAllVendors = async () => {
  const { data } = await api.get("/admin/vendors");
  return data;
};

export const approveVendor = async (vendorId) => {
  const { data } = await api.put(`/admin/approve/${vendorId}`);
  return data;
};

export const rejectVendor = async (vendorId) => {
  const { data } = await api.put(`/admin/reject/${vendorId}`);
  return data;
};

export const getAdminStores = async () => {
  const { data } = await api.get("/admin/stores");
  return data;
};

export const enableStore = async (storeId) => {
  const { data } = await api.put(`/admin/store-enable/${storeId}`);
  return data;
};

export const disableStore = async (storeId) => {
  const { data } = await api.put(`/admin/store-disable/${storeId}`);
  return data;
};

export const getAdminProducts = async () => {
  const { data } = await api.get("/admin/products");
  return data;
};

export const deleteAdminProduct = async (productId) => {
  const { data } = await api.delete(`/admin/product/${productId}`);
  return data;
};

export const getAdminOrders = async () => {
  const { data } = await api.get("/admin/orders");
  return data;
};
