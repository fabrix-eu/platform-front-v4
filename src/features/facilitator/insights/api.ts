import { queryOptions } from "@tanstack/react-query";
import { api, ApiError } from "@/lib/api";
import { networkKey } from "../api";

export interface Count {
  key: string;
  count: number;
  label?: string;
}

export interface Suggestion {
  score: number;
  supplier: { id: string; name: string; slug: string | null };
  client: { id: string; name: string; slug: string | null };
  shared_materials: string[];
  shared_markets: string[];
  distance_km: number | null;
}

/** A supplier → client link of the making path, and who could take it up. */
export interface PartnershipLink {
  from: string;
  from_label: string;
  to: string;
  to_label: string;
  why: string;
  suppliers: number;
  clients: number;
  ratio: number | null;
  suggestions: Suggestion[];
}

export interface PathStep {
  key: string;
  label: string;
  count: number;
  thin: boolean;
  detail: { label: string; count: number }[];
}

/** A company struck off the register, or with a court notice in the last year. */
export interface CompanyAlert {
  kind: "ceased" | "insolvency";
  date: string | null;
  label: string;
  organization: { id: string; name: string; slug: string | null };
}

/** GET /networks/:slug/insights (NetworkInsights on the API). */
export interface NetworkInsights {
  summary: { organizations: number; on_platform: number; relations: number; isolated: number; located: number; with_size: number };
  data_gaps: { label: string; missing: number }[];
  alerts: CompanyAlert[];
  composition: {
    kinds: Count[];
    sectors: Count[];
    sizes: Count[];
    certifications: Count[];
    materials: Count[];
    circular_practices: Count[];
    custom_taxonomies: {
      key: string;
      name: string;
      dimensions: { key: string; label: string; classified: number; terms: { label: string; count: number }[] }[];
    }[];
  };
  value_chain: {
    stages: (Count & { thin: boolean })[];
    support_roles: Count[];
    making_path: PathStep[];
    unplaced: number;
  };
  partnerships: PartnershipLink[];
}

export const networkInsightsQueryOptions = (slug: string) =>
  queryOptions({
    queryKey: [...networkKey(slug), "insights"],
    queryFn: () => api.get<NetworkInsights>(`/networks/${slug}/insights`),
    // A restart of the API (a deploy) lasts a few seconds. A refusal will not change: no retry.
    retry: (failures, error) => failures < 3 && !(error instanceof ApiError && error.status >= 400 && error.status < 500),
  });
