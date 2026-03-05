import { useQuery } from "@tanstack/react-query";
import { api } from "@shared/routes";

function parseWithLogging<T>(schema: any, data: unknown, label: string): T {
  const result = schema.safeParse(data);
  if (!result.success) {
    console.error(`[Zod] ${label} validation failed:`, result.error.format());
    throw result.error;
  }
  return result.data;
}

export function useTimetables() {
  return useQuery({
    queryKey: [api.timetables.list.path],
    queryFn: async () => {
      const res = await fetch(api.timetables.list.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch timetables");
      const data = await res.json();
      return parseWithLogging(api.timetables.list.responses[200], data, "timetables.list");
    },
  });
}
