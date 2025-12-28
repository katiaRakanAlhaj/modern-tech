import client from "../../../api/client";
export const fetchTechnology = async () => {
  const response = await client.get("/technology");
  console.log('response', response.data);
  return response.data || []; // Return empty array if no data
};