/** OrganizationBlueprint :basic view — what /organizations/search returns. */
export interface OrganizationSummary {
  id: string;
  name: string;
  slug?: string;
  value_chain_stages?: string[];
  support_roles?: string[];
  support_roles_other?: string | null;
  address: string | null;
  image_url: string | null;
  lon: number | null;
  lat: number | null;
  /** Someone manages it: it cannot be claimed, only joined. */
  claimed: boolean;
}

export interface OrganizationPhoto {
  id: string;
  url: string;
  caption: string | null;
  position: number;
}

export interface OrganizationRelation {
  id: string;
  from_organization_id: string;
  to_organization_id: string;
  relation_type: string;
  description: string | null;
}

export type SocialNetwork = "facebook" | "x" | "pinterest" | "youtube" | "tiktok";

export interface CustomTaxonomyTerm {
  id: string;
  label: string;
  parent_id: string | null;
}

/** A custom taxonomy on a profile: its dimensions, each with the organisation's terms, parents first. */
export interface CustomTaxonomy {
  key: string;
  name: string;
  source_url: string | null;
  /** The organisation's own page in that directory, when it came from it. */
  organization_url: string | null;
  dimensions: { key: string; label: string; terms: CustomTaxonomyTerm[] }[];
}

/** GET /organizations/:id — OrganizationBlueprint :extended view (public, no auth). */
export interface OrganizationProfile {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  address: string | null;
  country_code: string | null;
  lon: number | null;
  lat: number | null;
  image_url: string | null;
  cover_url: string | null;
  website: string | null;
  email: string | null;
  phone: string | null;
  linkedin: string | null;
  instagram: string | null;
  /** Networks without a column of their own: facebook, x, pinterest, youtube, tiktok. */
  social_links: Partial<Record<SocialNetwork, string>>;
  /** The directory it was imported from ("uit"), and its page there. */
  source: string | null;
  source_url: string | null;
  /** Other directories' classifications of it (the UIT's markets, materials…). */
  custom_taxonomies: CustomTaxonomy[];
  claimed: boolean;
  relations_count: number;
  legal_form: string | null;
  vat_code: string | null;
  // The profile editor's prototype fields (Organization::OrganizationProfile on the API).
  tagline: string | null;
  site_name: string | null;
  site_relation: string | null;
  founded_year: number | null;
  registration_number: string | null;
  no_identifier: boolean;
  no_identifier_description: string | null;
  support_only: boolean;
  value_chain_stages: string[];
  support_roles: string[];
  support_roles_other: string | null;
  sectors: string[];
  materials: string[];
  certifications: string[];
  video_urls: string[];
  /** EU size class of the headcount — the only size the public sees. */
  size_band: string | null;
  // Private data: only returned to members and system admins (absent for everyone else).
  /** Another profile shares the registration number: site name and relation become required. */
  registration_shared?: boolean;
  number_of_workers?: number | null;
  fte?: number | null;
  turnover_band?: string | null;
  reach_nearby_pct?: number | null;
  reach_region_pct?: number | null;
  reach_continent_pct?: number | null;
  reach_world_pct?: number | null;
  development_stage?: string | null;
  nace_code?: string | null;
  secondary_nace_codes?: string[] | null;
  facility_types?: string[] | null;
  processing_types?: string[] | null;
  relations: OrganizationRelation[];
  /** :basic view, which also carries the default fields (slug, claimed…). */
  related_organizations: (OrganizationSummary & { slug: string })[];
  organization_photos: OrganizationPhoto[];
  networks: { id: string; name: string; slug: string }[];
  profile_completion?: { sections: Record<string, boolean>; completed: number; total: number };
}

/** The fields a new organisation needs: name, address, and where it sits — a stage or a support role. */
export interface OrganizationDraft {
  name: string;
  address: string;
  country_code: string;
  lat: number | null;
  lon: number | null;
  value_chain_stages: string[];
  support_roles: string[];
  support_roles_other: string | null;
}
