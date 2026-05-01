import { useQuery } from "@tanstack/react-query";
import {
  fetchResume,
  fetchSettings,
  fetchTemplates,
  fetchDegreeLevels,
  fetchStreams,
  searchUniversities,
} from "../api/resumeApi";
import { normalizeResumeData } from "../resumeData";

export function useResume() {
  return useQuery({
    queryKey: ["resume"],
    queryFn: async () => {
      const raw = await fetchResume();
      return normalizeResumeData(raw);
    },
    staleTime: 1000 * 60 * 2,
    retry: 1,
  });
}

export function useSettings() {
  return useQuery({
    queryKey: ["settings"],
    queryFn: fetchSettings,
    staleTime: 1000 * 60 * 2,
    retry: 1,
  });
}

export function useDegreeLevels() {
  return useQuery({
    queryKey: ["degreeLevels"],
    queryFn: fetchDegreeLevels,
    staleTime: 1000 * 60 * 30,
  });
}

export function useStreams(degreeLevelId) {
  return useQuery({
    queryKey: ["streams", degreeLevelId],
    queryFn: () => fetchStreams(degreeLevelId),
    enabled: !!degreeLevelId,
    staleTime: 1000 * 60 * 10,
  });
}

export function useUniversitySearch(query) {
  return useQuery({
    queryKey: ["universities", query],
    queryFn: () => searchUniversities(query),
    enabled: query?.trim().length >= 2,
    staleTime: 1000 * 60 * 5,
  });
}

export function useTemplates() {
  return useQuery({
    queryKey: ["templates"],
    queryFn: fetchTemplates,
    staleTime: 1000 * 60 * 30,
  });
}
