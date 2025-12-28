import { useQuery } from "@tanstack/react-query"
import { fetchTestimonies } from "../api/testimonies";
export const useTestimonies = ()=> {
    return useQuery({
        queryKey:["testimonies"],
        queryFn:fetchTestimonies,

    });
}