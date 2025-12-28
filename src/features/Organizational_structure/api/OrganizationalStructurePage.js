import client from "../../../api/client";
export const fetchorganizationalStructurePage= async () => {
  const response = await client.get(`organizational-structure-page`);
  return response.data;
};