import { useQuery } from "@tanstack/react-query"
import { fetchorganizationalStructurePage } from "../api/OrganizationalStructurePage";
export const useOrganizationalStructurePage = ()=> {
    return useQuery({
        queryKey:["organizational-structure-page"],
        queryFn:fetchorganizationalStructurePage,

    });
}
