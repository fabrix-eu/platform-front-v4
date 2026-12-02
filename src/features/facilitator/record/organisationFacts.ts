import {
  CERTIFICATIONS,
  DEVELOPMENT_STAGES,
  LEGAL_FORMS,
  optionLabel,
  REACHES,
  SECTORS,
  TURNOVER_OPTIONS,
} from "@/features/organizations/editor/sections/profileOptions";
import type { RecordOrganization } from "../types";

/** One line of the organisation card: a text, a link, or a list of tags. */
export type Fact = { label: string; text?: string; href?: string; tags?: string[] };

const SOCIAL_LABELS: Record<string, string> = { facebook: "Facebook", x: "X", pinterest: "Pinterest", youtube: "YouTube", tiktok: "TikTok" };
const withProtocol = (url: string) => (/^https?:\/\//i.test(url) ? url : `https://${url}`);
const bare = (url: string) => url.replace(/^https?:\/\/(www\.)?/i, "").replace(/\/$/, "");
const euros = (n: number) => `€${n.toLocaleString("en-GB")}`;

function contactFacts(org: RecordOrganization): Fact[] {
  const imported = org.import_record ?? {};
  const emails = [...new Set([org.email, ...(imported.emails ?? [])].filter(Boolean) as string[])];
  const socials: { label: string; href: string }[] = [
    ...(org.linkedin ? [{ label: "LinkedIn", href: withProtocol(org.linkedin) }] : []),
    ...(org.instagram ? [{ label: "Instagram", href: withProtocol(org.instagram) }] : []),
    ...Object.entries(org.social_links ?? {}).map(([network, url]) => ({ label: SOCIAL_LABELS[network] ?? network, href: url })),
  ];
  return [
    { label: "Contact person", text: imported.contact_name },
    ...emails.map((email) => ({ label: "Email", text: email, href: `mailto:${email}` })),
    { label: "Phone", text: org.phone ?? undefined, href: org.phone ? `tel:${org.phone}` : undefined },
    { label: "Fax", text: imported.fax },
    { label: "Website", text: org.website ? bare(org.website) : undefined, href: org.website ? withProtocol(org.website) : undefined },
    ...socials.map((s) => ({ ...s, text: bare(s.href) })),
  ];
}

function identityFacts(org: RecordOrganization): Fact[] {
  return [
    { label: "Founded", text: org.founded_year?.toString() },
    { label: "Legal form", text: org.legal_form ? optionLabel(LEGAL_FORMS, org.legal_form) : undefined },
    { label: "Registration no.", text: org.registration_number ?? undefined },
    { label: "VAT", text: org.vat_code ?? undefined },
  ];
}

// Exact figures only come for an unclaimed organisation; otherwise the public size band.
function sizeFacts(org: RecordOrganization): Fact[] {
  const f = org.private_figures;
  const people = f?.number_of_workers
    ? `${f.number_of_workers} people${f.fte ? ` (${f.fte} FTE)` : ""}`
    : f?.workforce_band
      ? `${f.workforce_band.replace("-", "–")} employees (company register)`
      : org.size_band
      ? `${org.size_band} people`
      : undefined;
  const reach = f
    ? REACHES.filter((r) => f[r.name] != null).map((r) => `${r.label} ${f[r.name]}%`).join(" · ")
    : "";
  return [
    { label: "Size", text: people },
    { label: "Turnover", text: f?.turnover ? euros(f.turnover) : f?.turnover_band ? optionLabel(TURNOVER_OPTIONS, f.turnover_band) : undefined },
    { label: "Stage", text: f?.development_stage ? optionLabel(DEVELOPMENT_STAGES, f.development_stage) : undefined },
    { label: "NACE", text: [f?.nace_code, ...(f?.secondary_nace_codes ?? [])].filter(Boolean).join(", ") || undefined },
    { label: "Reach", text: reach || undefined },
  ];
}

// The import adds the brands to the description already.
function activityFacts(org: RecordOrganization): Fact[] {
  return [
    { label: "Sectors", tags: org.sectors?.map((s) => optionLabel(SECTORS, s)) },
    { label: "Materials", tags: org.materials },
    { label: "Certifications", tags: org.certifications?.map((c) => optionLabel(CERTIFICATIONS, c)) },
  ];
}

const present = (fact: Fact) => Boolean(fact.text || (fact.tags && fact.tags.length > 0));

/** The organisation's known facts, grouped, without the empty ones. */
export function organisationFacts(org: RecordOrganization) {
  return [
    { title: "Contact", facts: contactFacts(org).filter(present) },
    { title: "Identity & size", facts: [...identityFacts(org), ...sizeFacts(org)].filter(present) },
    { title: "Activity", facts: activityFacts(org).filter(present) },
  ].filter((group) => group.facts.length > 0);
}
