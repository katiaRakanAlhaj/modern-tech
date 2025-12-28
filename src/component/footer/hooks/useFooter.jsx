import { useQuery } from "@tanstack/react-query";
import { fetchFooter } from "../api/footer";

export const useFooter = () => {
  return useQuery({
    queryKey: ["footer"],
    queryFn: fetchFooter,
  });
};
