import { publicApi } from "@/lib/api";
import { useQuery } from "@tanstack/react-query";

export const usePublicProfile = (username: string) => {
  return useQuery({
    queryKey: ['public-profile', username],
    queryFn: () => publicApi.getPublicProfile(username),
    enabled: !!username,
  });
};