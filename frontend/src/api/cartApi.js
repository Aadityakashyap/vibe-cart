import { api } from "./client";

export const getCart = async () => {
  const { data } = await api.get("/cart");
  return data;
};

export const addToCart = async (productId, qty = 1) => {
  const { data } = await api.post("/cart", { productId, qty });
  return data;
};

export const removeFromCart = async (productId) => {
  const { data } = await api.delete(`/cart/${productId}`);
  return data;
};

export const updateCartItem = async (productId, qty) => {
  const { data } = await api.patch(`/cart/${productId}`, { qty });
  return data;
};
