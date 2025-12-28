import { useQuery } from "@tanstack/react-query";
import { fetchSlider } from "../api/Slider";

export const useSlider = () => {
  return useQuery({
    queryKey: ["slider"],
    queryFn: fetchSlider,
        // staleTime: 0

  });
};
