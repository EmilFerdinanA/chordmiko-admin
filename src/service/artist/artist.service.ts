import { httpClient } from "@/lib/axios/httpClient";
import type { IArtist } from "./artist.type";

export const ArtistService = {
  getAll: async (): Promise<IArtist[]> => {
    const response = await httpClient.get("artists");
    return response.data;
  },
  create: async (artistData: any) => {
    const response = await httpClient.post("artists", artistData);
    return response.data;
  },
};
