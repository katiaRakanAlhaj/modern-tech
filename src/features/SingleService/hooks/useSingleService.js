import { useQuery } from "@tanstack/react-query";
import { fetchSingleService } from "../api/singleService";
export const useSingleService = (id) => {
  return useQuery({
    queryKey: ["service", id], // Include id in queryKey for proper caching
    queryFn: () => fetchSingleService(id),
  });
};