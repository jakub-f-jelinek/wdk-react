import axiosInstance from "@shared/api/api";
import { useQuery } from "@tanstack/react-query";

export const useGetDogDetail = (slug: string) => {
  return useQuery({
    queryKey: ["dog", slug],
    queryFn: async (): Promise<any> => {
      const response = await axiosInstance.get(`dogs/${slug}`, {
        headers: {
          "Cache-Control": "no-store",
          Pragma: "no-cache",
          Expires: "0",
        },
      });
      return response.data;
    },
    enabled: !!slug,
    staleTime: 0,
    gcTime: 0,
    refetchOnMount: "always",
  });
};
