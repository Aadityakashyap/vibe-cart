import { api } from "./client";

export const checkout = async (payload) => {
  const { data } = await api.post("/checkout", payload);
  return data;
};
