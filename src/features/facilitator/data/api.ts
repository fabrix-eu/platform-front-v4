import { queryOptions } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { networkKey } from "../api";

export type DataSource = "companies" | "directory";
export type DataUpdateStatus = "queued" | "collecting" | "ready" | "applying" | "applied" | "failed" | "cancelled";

/** One refresh of the network's data: collected in the background, then applied — or not. */
export interface DataUpdate {
  id: string;
  source: DataSource;
  status: DataUpdateStatus;
  /** Where a collection is: "Reading the websites · 120 of 396". */
  progress: string | null;
  changes: { key: string; label: string; items: string[] }[];
  result: {
    created?: number;
    updated?: number;
    left_claimed?: number;
    left_other_company?: number;
    failed?: { name: string; error: string }[];
  };
  error: string | null;
  created_at: string;
  collected_at: string | null;
  applied_at: string | null;
  requested_by: { id: string; name: string } | null;
}

interface DataUpdates {
  data: DataUpdate[];
  meta: { sources: DataSource[] };
}

const RUNNING: DataUpdateStatus[] = ["queued", "collecting", "applying"];

export const isRunning = (update: DataUpdate) => RUNNING.includes(update.status);

const path = (slug: string) => `/networks/${slug}/data_updates`;

export const dataUpdatesKey = (slug: string) => [...networkKey(slug), "data-updates"];

export const dataUpdatesQueryOptions = (slug: string) =>
  queryOptions({
    queryKey: dataUpdatesKey(slug),
    queryFn: () => api.get<DataUpdates>(path(slug)),
    // Only while something is under way: the collection takes about an hour.
    refetchInterval: (query) => (query.state.data?.data.some(isRunning) ? 5_000 : false),
  });

export const startDataUpdate = (slug: string, source: DataSource) => api.post<DataUpdate>(path(slug), { source });

export const applyDataUpdate = (slug: string, id: string, follow_new_members: boolean) =>
  api.post<DataUpdate>(`${path(slug)}/${id}/apply`, { follow_new_members });

export const cancelDataUpdate = (slug: string, id: string) => api.post<DataUpdate>(`${path(slug)}/${id}/cancel`, {});
