import { useQuery } from "@tanstack/react-query"
import { fetchAllProjects, fetchProjectsPage } from "../api/project-page";

export const useProjectPage = ()=> {
    return useQuery({
        queryKey:["project-page"],
        queryFn:fetchProjectsPage,

    });
}
export const useAllProjects = (page) => {
  return useQuery({
    queryKey: ["projects", page],
    queryFn: () => fetchAllProjects({ page }),

  });
};