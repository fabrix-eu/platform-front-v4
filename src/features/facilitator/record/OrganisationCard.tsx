import { Card } from "@/components/ui/Card";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { CustomTaxonomyBody } from "@/features/organizations/profile/CustomTaxonomiesSection";
import type { RecordOrganization } from "../types";
import { organisationFacts, type Fact } from "./organisationFacts";

function FactValue({ fact }: { fact: Fact }) {
  if (fact.tags) {
    return (
      <div className="flex flex-wrap gap-1.5">
        {fact.tags.map((tag) => (
          <span key={tag} className="rounded-full bg-fx-slate-soft px-2.5 py-0.5 text-fx-small text-fx-ink2">{tag}</span>
        ))}
      </div>
    );
  }
  if (fact.href) {
    const external = fact.href.startsWith("http");
    return (
      <a
        href={fact.href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className="break-all text-fx-ink2 hover:text-fx-emphasis"
      >
        {fact.text}
      </a>
    );
  }
  return <span className="text-fx-ink2">{fact.text}</span>;
}

/**
 * Everything known of the organisation itself — its profile, what an import kept
 * (contact person, fax, brands), and its figures when it has no team of its own yet.
 */
export function OrganisationCard({ org }: { org: RecordOrganization }) {
  const groups = organisationFacts(org);
  if (!org.description && groups.length === 0) return null;

  return (
    <Card className="p-5">
      <Eyebrow>Organisation</Eyebrow>
      {org.description && <p className="mt-3 text-fx-body whitespace-pre-line text-fx-ink2">{org.description}</p>}
      {groups.map((group) => (
        <div key={group.title} className="mt-5">
          <p className="text-fx-small font-bold text-fx-ink">{group.title}</p>
          <dl className="mt-2 grid grid-cols-[minmax(0,8rem)_minmax(0,1fr)] gap-x-4 gap-y-2 text-fx-small">
            {group.facts.map((fact, index) => (
              <div key={`${fact.label}-${index}`} className="contents">
                <dt className="text-fx-muted">{fact.label}</dt>
                <dd className="min-w-0">
                  <FactValue fact={fact} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
    </Card>
  );
}

/** Other directories' classifications of the organisation (the UIT's markets, materials…). */
export function ClassificationCards({ org }: { org: RecordOrganization }) {
  return (
    <>
      {(org.custom_taxonomies ?? []).map((taxonomy) => (
        <Card key={taxonomy.key} className="p-5">
          <Eyebrow>{taxonomy.name}</Eyebrow>
          <div className="mt-4">
            <CustomTaxonomyBody taxonomy={taxonomy} />
          </div>
        </Card>
      ))}
    </>
  );
}
