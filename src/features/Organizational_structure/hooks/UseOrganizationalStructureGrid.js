import { useQuery } from "@tanstack/react-query";
import { fetchorganizationalStructureGrid } from "../api/OrganizationalStructureGrid";
export const useOrganizationalStructureGrid = (page) => {
  return useQuery({
    queryKey: ["organizational-structure-content", page],
    queryFn: () => fetchorganizationalStructureGrid({ page }),

  });
};