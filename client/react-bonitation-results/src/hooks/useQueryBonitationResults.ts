import axiosInstance from "@shared/api/api";
import { useQuery } from "@tanstack/react-query";

export function useQueryBonitationResults(params: any) {
  return useQuery({
    queryKey: ["bonitationResults", params],
    queryFn: async (): Promise<any> => {
      const response = await axiosInstance.post(
        "/bonitation-results/terms",
        params
      );
      return response;
    },
  });
}

export function useQueryYears() {
  return useQuery({
    queryKey: ["years"],
    queryFn: async (): Promise<any> => {
      const response = await axiosInstance.get("/bonitation-results/years");
      return response;
    },
    staleTime: 1000 * 60 * 60 * 24,
    gcTime: 1000 * 60 * 60 * 24,
  });
}
