import type { OrganizationProfile } from "@/features/organizations/types";

/** A facilitator network: the shared CRM over the organisations it follows. */
export interface Network {
  id: string;
  name: string;
  description: string | null;
  slug: string;
  organizations_count: number;
  center_address: string | null;
  center_lat: number | null;
  center_lon: number | null;
  radius_km: number | null;
  organization: { id: string; name: string; slug: string | null; image_url: string | null } | null;
  /** The API refuses to remove them, and refuses to remove the last member. */
  created_by?: { id: string; name: string } | null;
  /** The Data updates tab is for the network's admins. */
  can_manage_data?: boolean;
}

export interface NetworkOrganizationOrg {
  id: string;
  name: string;
  slug: string | null;
  value_chain_stages?: string[];
  support_roles?: string[];
  support_roles_other?: string | null;
  address: string | null;
  country_code: string | null;
  image_url: string | null;
  lon: number | null;
  lat: number | null;
  description?: string | null;
}

/** Someone from the followed organisation who is on the platform. */
export interface OrgPerson {
  id: string;
  role: string;
  user: { id: string; name: string; email: string; image_url: string | null };
}

export const CONTACT_KINDS: Record<string, string> = {
  call: "Call",
  email: "Email",
  meeting: "Meeting",
  visit: "Visit",
  other: "Other",
};

/** One logged interaction with the organisation. */
export interface ContactPoint {
  id: string;
  kind: string;
  occurred_at: string;
  summary: string;
  created_at: string;
  author: { id: string; name: string; image_url: string | null } | null;
}

/** The CRM record: what this network knows about an organisation it follows. */
export interface NetworkOrganization {
  id: string;
  organization_id: string;
  status: string;
  notes: string | null;
  economic_health: string;
  environmental_score: string;
  specialization: string | null;
  annual_turnover: number | string | null;
  number_of_employees: number | null;
  growth_rate: number | string | null;
  needs: Record<string, unknown>;
  added_at: string | null;
  organization: NetworkOrganizationOrg;
  added_by: { id: string; name: string } | null;
}

/** What an import kept of the organisation's listing elsewhere (contact name, fax, brands…). */
export interface ImportRecord {
  contact_name?: string;
  fax?: string;
  emails?: string[];
  websites?: string[];
  brands?: string[];
  labels?: string[];
  [key: string]: unknown;
}

/** What was read on the organisation's own website, and the words it was read in. */
export interface Citation {
  url: string;
  words: string;
}

/** What public registers and its own website say of it. Facilitators only. */
export interface CompanyData {
  siren?: string;
  company_name?: string;
  status?: "active" | "ceased";
  ceased_on?: string;
  /** "rule": name, address and activity agree; "reviewed": settled by hand. */
  matched_by?: "rule" | "reviewed";
  registered_on?: string;
  naf?: string;
  open_sites?: number;
  // Not sent once the organisation is claimed.
  workforce_band?: string;
  workforce_year?: string;
  site_workforce_band?: string;
  accounts?: { closed_on: string; turnover: number; net_result: number | null }[];
  insolvency?: { date: string; judgment: string | null; url: string | null }[];
  classified_sites?: { code: string; regime: string | null; state: string | null; seveso: string | null; town: string | null }[];
  website?: { url: string; labels_cited: Record<string, Citation>; circular: Record<string, Citation> };
  collected_on?: string;
}

/** Figures the editor keeps within the organisation's team — sent only while it is unclaimed. */
export interface PrivateFigures {
  number_of_workers: number | null;
  /** The register's range of employees ("20-49"), never a headcount. */
  workforce_band: string | null;
  fte: number | null;
  turnover: number | null;
  turnover_band: string | null;
  development_stage: string | null;
  nace_code: string | null;
  secondary_nace_codes: string[] | null;
  reach_nearby_pct: number | null;
  reach_region_pct: number | null;
  reach_continent_pct: number | null;
  reach_world_pct: number | null;
}

/** GET /networks/:slug/organizations/:id — the organisation as a facilitator sees it. */
export type RecordOrganization = OrganizationProfile & {
  import_record: ImportRecord;
  company_data: CompanyData | null;
  private_figures: PrivateFigures | null;
};

export type NetworkOrganizationRecord = Omit<NetworkOrganization, "organization"> & { organization: RecordOrganization };

export interface NetworkTask {
  id: string;
  title: string;
  notes: string | null;
  due_on: string | null;
  /** Null while the task is open — the API has no `done` boolean of its own. */
  done_at: string | null;
  network_organization_id: string | null;
  created_at: string;
  created_by: { id: string; name: string } | null;
  organization: { id: string; name: string; slug: string | null; image_url: string | null } | null;
}

export interface NetworkMember {
  id: string;
  role: string;
  active: boolean;
  created_at: string;
  user: { id: string; name: string; email: string; image_url: string | null };
}

/** A colleague of the central organisation without facilitator access yet. */
export interface NetworkCandidate {
  id: string;
  name: string;
  email: string;
  image_url: string | null;
}

export interface NetworkInvitation {
  id: string;
  email: string;
  status: string;
  expires_at: string;
  created_at: string;
  invited_by?: { id: string; name: string };
}

export const HEALTH_LABELS: Record<string, string> = {
  unknown: "Unknown",
  excellent: "Excellent",
  good: "Good",
  warning: "Warning",
  critical: "Critical",
};

export const HEALTH_TONES: Record<string, "green" | "amber" | "rose" | "slate"> = {
  unknown: "slate",
  excellent: "green",
  good: "green",
  warning: "amber",
  critical: "rose",
};
