import { api } from "./client";

export const fetchProducts = async () => {
  const { data } = await api.get("/products");
  return data;
};
