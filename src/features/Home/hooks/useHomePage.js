import { useQuery } from "@tanstack/react-query";
import { fetchHomePage } from "../api/HomePage";

export const useHomePage = () => {
  return useQuery({
    queryKey: ["homePage"],
    queryFn: fetchHomePage,
        // staleTime: 0// 5 minutes stale time
  });
};
