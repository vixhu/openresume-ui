import { useQuery } from "@tanstack/react-query";
import {
  fetchResume,
  fetchSettings,
  fetchTemplates,
  fetchDegreeLevels,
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

export function useTemplates() {
  return useQuery({
    queryKey: ["templates"],
    queryFn: fetchTemplates,
    staleTime: 1000 * 60 * 30,
  });
}
