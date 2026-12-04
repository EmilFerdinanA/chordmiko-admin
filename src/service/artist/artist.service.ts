import { httpClient } from "@/lib/axios/httpClient";
import type { IArtist } from "./artist.type";

export const ArtistService = {
  getAll: async (params: any): Promise<IArtist[]> => {
    const response = await httpClient.get("artists", { params });
    return response.data;
  },
  create: async (artistData: any) => {
    const response = await httpClient.post("artists", artistData);
    return response.data;
  },
};
