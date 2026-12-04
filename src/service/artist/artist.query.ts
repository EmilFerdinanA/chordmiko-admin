import { queryOptions } from "@tanstack/react-query";
import { ArtistService } from "./artist.service";

export const artistQuery = {
  all: () => ["artists"] as const,
  lists: () => [artistQuery.all(), "list"] as const,
  getAll: (params?: any) => {
    return queryOptions({
      queryKey: [...artistQuery.lists(), params],
      queryFn: () => ArtistService.getAll(params),
    });
  },
};
