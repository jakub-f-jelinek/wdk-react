import axiosInstance from "@shared/api/api";
import { useQuery } from "@tanstack/react-query";

export const useGetEvaluationDetail = (slug: string) => {
  return useQuery({
    queryKey: ["evaluation", slug],
    queryFn: async (): Promise<any> => {
      const response = await axiosInstance.get(
        `young-evaluations/terms/${slug}/results`,
        {
          headers: {
            "Cache-Control": "no-store",
            Pragma: "no-cache",
            Expires: "0",
          },
        }
      );
      return response.data;
    },
    enabled: !!slug,
    staleTime: 0,
    gcTime: 0,
    refetchOnMount: "always",
  });
};
