// hooks/useProject.ts
import { useQuery } from "@tanstack/react-query";
import { fetchSingleProject } from "../api/singleProject";

export const useSingleProject = (id) => {
  return useQuery({
    queryKey: ["project", id], // Include id in queryKey for proper caching
    queryFn: () => fetchSingleProject(id),
    refetchOnMount: true // or 'always'

  });
};