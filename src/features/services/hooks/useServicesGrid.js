import { useQuery } from "@tanstack/react-query"
import { fetchServicesGrid } from "../api/servicesGrid";

export const useServicesGrid = (page) => {
  return useQuery({
    queryKey: ["services", page],
    queryFn: () => fetchServicesGrid({ page }),

  });
};