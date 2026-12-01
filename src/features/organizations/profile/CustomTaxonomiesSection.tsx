import { ExternalLink } from "lucide-react";
import type { CustomTaxonomy, CustomTaxonomyTerm } from "../types";
import { ProfileSection } from "./ProfileSections";

/** A dimension's terms nested: each top-level term with everything below it, in tree order. */
export function groupTerms(terms: CustomTaxonomyTerm[]) {
  const ids = new Set(terms.map((t) => t.id));
  const rootOf = new Map<string, string>();
  for (const term of terms) {
    const parentRoot = term.parent_id && ids.has(term.parent_id) ? rootOf.get(term.parent_id) : undefined;
    rootOf.set(term.id, parentRoot ?? term.id);
  }
  return terms
    .filter((t) => rootOf.get(t.id) === t.id)
    .map((root) => ({ root, below: terms.filter((t) => t.id !== root.id && rootOf.get(t.id) === root.id) }));
}

/** One taxonomy's dimensions with the organisation's terms, and a link to its listing there. */
export function CustomTaxonomyBody({ taxonomy }: { taxonomy: CustomTaxonomy }) {
  return (
    <>
      <dl className="space-y-5">
        {taxonomy.dimensions.map((dimension) => (
          <div key={dimension.key}>
            <dt className="text-fx-small font-bold text-fx-ink2">{dimension.label}</dt>
            <dd className="mt-2 space-y-2">
              {groupTerms(dimension.terms).map(({ root, below }) => (
                <div key={root.id} className="flex flex-wrap items-baseline gap-x-2 gap-y-1.5">
                  <span className="text-fx-body text-fx-ink">{root.label}</span>
                  {below.map((term) => (
                    <span key={term.id} className="rounded-full bg-fx-slate-soft px-2.5 py-0.5 text-fx-small text-fx-ink2">
                      {term.label}
                    </span>
                  ))}
                </div>
              ))}
            </dd>
          </div>
        ))}
      </dl>
      {taxonomy.organization_url && (
        <a
          href={taxonomy.organization_url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-1.5 text-fx-small text-fx-muted hover:text-fx-emphasis"
        >
          See the listing in this directory <ExternalLink className="size-3.5" />
        </a>
      )}
    </>
  );
}

// How another directory classifies the organisation (the UIT's markets, materials,
// activities…), kept in its own words next to Fabrix's position in the value chain.
export function CustomTaxonomiesSection({ taxonomies }: { taxonomies: CustomTaxonomy[] }) {
  return (
    <>
      {taxonomies.map((taxonomy) => (
        <ProfileSection key={taxonomy.key} title={taxonomy.name}>
          <CustomTaxonomyBody taxonomy={taxonomy} />
        </ProfileSection>
      ))}
    </>
  );
}
