import { useQuery } from "@tanstack/react-query"
import { fetchStatistic } from "../api/statistic";

export const useStatistic = ()=> {
    return useQuery({
        queryKey:["statistic"],
        queryFn:fetchStatistic,

    });
}