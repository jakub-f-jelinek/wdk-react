import axiosInstance from "@shared/api/api";
import { useMutation, useQuery } from "@tanstack/react-query";

export const useGetApplications = () => {
  return useQuery({
    queryKey: ["terms"],
    queryFn: async (): Promise<any> => {
      const response = await axiosInstance.get("/terms", {
        headers: {
          "Cache-Control": "no-store",
          Pragma: "no-cache",
          Expires: 0,
        },
      });
      return response;
    },

    staleTime: 0,
    gcTime: 0,
    refetchOnMount: "always",
  });
};

export const usePostApplication = () => {
  return useMutation({
    mutationFn: async (item: {
      id: string;
      [key: string]: any;
    }): Promise<any> => {
      try {
        const { id, ...data } = item;

        const response = await axiosInstance.post(
          "/application/terms/" + id,
          data
        );
        return response.data;
      } catch (error: any) {
        console.error(error);
        if (error.response) {
          console.error("Error response: ", error.response.data);
        }
        throw error;
      }
    },
  });
};

export const usePostMedia = () => {
  return useMutation({
    mutationFn: async (formData: FormData): Promise<any> => {
      const response = await axiosInstance.post("/upload-media", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      return response.data;
    },
  });
};

export const useUserDogs = (
  params?: any,
  userId?: number,
  enabled: boolean = true
) => {
  return useQuery({
    queryKey: ["dogs", params],
    queryFn: async (): Promise<any> => {
      const response = await axiosInstance.post(`/user/${userId}/dogs`, params);
      return response.data;
    },
    enabled: enabled,
  });
};

export const useGetUser = () => {
  return useQuery({
    queryKey: ["user"],
    queryFn: async (): Promise<any> => {
      const response = await axiosInstance.get("/user").then((res) => res.data);
      return response;
    },

    staleTime: 0,
    gcTime: 0,
    refetchOnMount: "always",
  });
};
