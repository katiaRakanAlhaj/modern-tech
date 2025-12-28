import { useQuery } from "@tanstack/react-query";
import { fetchTechnology } from "../api/Technology";

export const useTechnology = () => {
  return useQuery({
    queryKey: ["technologies"],
    queryFn: fetchTechnology,
        // staleTime: 0

  });
};
