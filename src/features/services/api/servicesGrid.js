import client from "../../../api/client";
export const fetchServicesGrid= async ({ page = 1 }) => {
  const response = await client.get(`/services?page=${page}`);
  return response.data;
};