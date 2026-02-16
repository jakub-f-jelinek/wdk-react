import axiosInstance from "@shared/api/api";
import { DogsRequest, DogsResponse } from "@shared/types/types";
import { useQuery } from "@tanstack/react-query";

export function useGetDogs(params: DogsRequest, enabled: boolean = true) {
  return useQuery({
    queryKey: ["dogs", params],
    queryFn: async (): Promise<DogsResponse> => {
      const response = await axiosInstance.post("/dogs", params);
      return response.data;
    },
    enabled: enabled,
    refetchOnWindowFocus: false,
  });
}
