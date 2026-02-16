import axiosInstance from "@shared/api/api";
import { useQuery } from "@tanstack/react-query";

interface RegionQueryParams {
  pageIndex: number;
  pageSize: number;
  filters: {
    regionCodes?: string[];
  };
}

export const useRegionPostQuery = (params?: RegionQueryParams) => {
  return useQuery({
    queryKey: ["region", params],
    queryFn: async () => {
      try {
        const response = await axiosInstance.post("/breeder-stations", params);
        return response.data;
      } catch (error) {
        console.error("API breeder-stations error", error);
      }
    },
    refetchOnWindowFocus: false,
  });
};

export const useGetRegionStats = (params?: RegionQueryParams) => {
  return useQuery({
    queryKey: ["region-stats", params],
    queryFn: async () => {
      try {
        const response = await axiosInstance.get("/breeder-stations-stats", {
          params,
          headers: {
            "Cache-control": "no-store",
            Pragma: "no-cache",
            Expires: 0,
          },
        });
        return response.data;
      } catch (error) {
        console.error("API breeder-stations-stats error", error);
      }
    },
    enabled: true,
    refetchOnWindowFocus: false,
    // 5 minutes
    staleTime: 5 * 60 * 1000,
    gcTime: 5 * 60 * 1000,
  });
};
