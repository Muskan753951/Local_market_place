import api from "./api";

export const placeOrder = async (deliveryAddress) => {
  const { data } = await api.post("/order/place", { deliveryAddress });
  return data;
};

export const getMyOrders = async () => {
  const { data } = await api.get("/order/my-orders");
  return data;
};

export const getVendorOrders = async () => {
  const { data } = await api.get("/order/vendor-orders");
  return data;
};

export const updateOrderStatus = async (orderId, orderStatus) => {
  const { data } = await api.put(`/order/status/${orderId}`, { orderStatus });
  return data;
};
