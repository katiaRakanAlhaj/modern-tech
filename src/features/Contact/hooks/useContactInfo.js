import { useQuery } from "@tanstack/react-query"
import { fetchContactInfo } from "../api/contactInfo";

export const useContactInfo= ()=> {
    return useQuery({
        queryKey:["contact-us-page"],
        queryFn:fetchContactInfo,

    });
}