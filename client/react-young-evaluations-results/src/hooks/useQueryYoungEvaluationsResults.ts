import axiosInstance from "@shared/api/api";
import { useQuery } from "@tanstack/react-query";

export function useQueryYoungEvaluationsResults(params: any) {
  return useQuery({
    queryKey: ["young-evaluations-results", params],
    queryFn: async (): Promise<any> => {
      const response = await axiosInstance.post(
        "/young-evaluation-results/terms",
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
      const response = await axiosInstance.get(
        "/young-evaluation-results/years"
      );
      return response;
    },
    staleTime: 1000 * 60 * 60 * 24,
    gcTime: 1000 * 60 * 60 * 24,
  });
}
