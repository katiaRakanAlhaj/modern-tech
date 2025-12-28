import { useQuery } from "@tanstack/react-query"
import { fetchServicesPage } from "../api/servicesPage";

export const useServicesPage = ()=> {
    return useQuery({
        queryKey:["service-page"],
        queryFn:fetchServicesPage,

    });
}