import client from "../../../api/client";
export const fetchProjectsPage = async () => {
  const response = await client.get("/project-page");
  console.log('response', response.data);
  return response.data || []; // Return empty array if no data
};
export const fetchAllProjects = async ({ page = 1 }) => {
  const response = await client.get(`/projects?page=${page}`);
  return response.data;
};