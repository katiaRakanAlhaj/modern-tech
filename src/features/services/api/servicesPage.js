import client from "../../../api/client";
export const fetchServicesPage = async () => {
  const response = await client.get("/service-page");
  console.log('response', response.data);
  return response.data || []; // Return empty array if no data
};