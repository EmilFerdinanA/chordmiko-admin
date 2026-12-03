import { httpClient } from "@/lib/axios/httpClient";

export const ArtistService = {
  create: async (artistData: any) => {
    const response = await httpClient.post("artists", artistData);
    return response.data;
  },
};
