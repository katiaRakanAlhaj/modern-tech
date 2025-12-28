import client from "../../../api/client";
export const fetchStatistic = async () => {
  const response = await client.get("/statistic");
  console.log('response', response.data);
  return response.data || []; // Return empty array if no data
};