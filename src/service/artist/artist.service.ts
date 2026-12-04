import { httpClient } from "@/lib/axios/httpClient";
import type { IArtist } from "./artist.type";
import type { IReponse } from "@/interface";

const ARTISTS = "artists";

export const ArtistService = {
  getAll: async (params: any): Promise<IReponse<IArtist[]>> => {
    const response = await httpClient.get(ARTISTS, { params });
    return response.data;
  },
  create: async (artistData: any) => {
    const response = await httpClient.post(ARTISTS, artistData);
    return response.data;
  },
  delete: async (id: string) => {
    const response = await httpClient.delete(`${ARTISTS}/${id}`);
    return response.data;
  },
};
