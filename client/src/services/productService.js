import api from "./api";

export const getProducts = async () => {
  const { data } = await api.get("/product");
  return data;
};

export const getProductById = async (productId) => {
  const { data } = await api.get(`/product/${productId}`);
  return data;
};

export const searchProducts = async (keyword) => {
  const { data } = await api.get("/product/search", {
    params: { keyword },
  });
  return data;
};

export const searchStoreProducts = async (keyword) => {
  const { data } = await api.get("/product/store-search", {
    params: { keyword },
  });
  return data;
};

export const getProductsByCategory = async (categoryId) => {
  const { data } = await api.get(`/product/category/${categoryId}`);
  return data;
};

export const createProduct = async (productData) => {
  const formData = new FormData();

  if (productData.productName) formData.append("productName", productData.productName);
  if (productData.description) formData.append("description", productData.description);
  if (productData.category) formData.append("category", productData.category);
  if (productData.price) formData.append("price", productData.price);
  if (productData.stock) formData.append("stock", productData.stock);
  if (productData.returnEligible !== undefined) formData.append("returnEligible", productData.returnEligible);
  if (productData.image) formData.append("image", productData.image);

  const { data } = await api.post("/product/create", formData);
  return data;
};

export const updateProduct = async (productId, productData) => {
  const formData = new FormData();

  if (productData.productName) formData.append("productName", productData.productName);
  if (productData.description) formData.append("description", productData.description);
  if (productData.category) formData.append("category", productData.category);
  if (productData.price) formData.append("price", productData.price);
  if (productData.stock) formData.append("stock", productData.stock);
  if (productData.returnEligible !== undefined) formData.append("returnEligible", productData.returnEligible);
  if (productData.image) formData.append("image", productData.image);

  const { data } = await api.put(`/product/update/${productId}`, formData);
  return data;
};

export const deleteProduct = async (productId) => {
  const { data } = await api.delete(`/product/delete/${productId}`);
  return data;
};
