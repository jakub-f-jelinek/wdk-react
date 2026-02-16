import axiosInstance from "@shared/api/api";
import { useQuery } from "@tanstack/react-query";

export function useQueryLitters(params: any, enabled: boolean = true) {
  return useQuery({
    queryKey: ["litters", params],
    queryFn: async (): Promise<any> => {
      // Remove id from filter if it's null
      const cleanedParams = {
        ...params,
        filters: {
          ...params.filters,
          ...(params.filters.id !== null && { id: params.filters.id }),
        },
      };

      // If id is not present, remove it completely from object
      if (params.filters.id === null) {
        delete cleanedParams.filters.id;
      }

      const response = await axiosInstance.post("/litters", cleanedParams);
      return response;
    },
    enabled,
    refetchOnWindowFocus: false,
  });
}

export function useQueryYears() {
  return useQuery({
    queryKey: ["years"],
    queryFn: async (): Promise<any> => {
      const response = await axiosInstance.get("/litters/years");
      return response;
    },
    staleTime: 1000 * 60 * 60 * 24,
    gcTime: 1000 * 60 * 60 * 24,
  });
}
