import client from "../../../api/client";
export const fetchorganizationalStructureGrid = async ({ page = 1 }) => {
  const response = await client.get(`/organizational-structure-content?page=${page}`);
  return response.data;
};