import { circularLabel } from "../circular";
import { CERTIFICATIONS, optionLabel, SECTORS } from "@/features/organizations/editor/sections/profileOptions";
import type { NetworkInsights } from "./api";
import { BarList } from "./BarList";

const SIZE_LABELS: Record<string, string> = {
  "1-9": "Micro (1–9)",
  "10-49": "Small (10–49)",
  "50-249": "Medium (50–249)",
  "250+": "Large (250+)",
  unknown: "Unknown",
};

/** What the network is made of: kinds of actor, sectors, sizes, materials — and each directory's own lens. */
export function CompositionSection({ insights }: { insights: NetworkInsights }) {
  const total = insights.summary.organizations;
  const { kinds, sectors, sizes, materials, certifications, circular_practices: circular, custom_taxonomies: taxonomies } = insights.composition;
  const knownSizes = sizes.filter((s) => s.key !== "unknown").reduce((sum, s) => sum + s.count, 0);

  return (
    <section className="mt-10">
      <h2 className="font-fx-display text-fx-label text-fx-muted uppercase">A · What the network is made of</h2>
      <div className="mt-3 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <BarList title="Types of actor" total={total} rows={kinds.map((k) => ({ key: k.key, label: k.label ?? k.key, count: k.count, muted: k.key === "other" }))} />
        <BarList
          title="Size"
          total={total}
          rows={sizes.map((s) => ({ key: s.key, label: SIZE_LABELS[s.key] ?? s.key, count: s.count, muted: s.key === "unknown" }))}
          footnote={knownSizes < total / 2 ? "Most sizes are unknown: read this as a first sketch, not the network's shape." : undefined}
        />
        <BarList title="Sectors" total={total} rows={sectors.map((s) => ({ key: s.key, label: optionLabel(SECTORS, s.key), count: s.count }))} footnote="An organisation can be in several sectors." />
        <BarList title="Materials worked" total={total} rows={materials.map((m) => ({ key: m.key, label: m.key, count: m.count }))} />
        <BarList title="Labels & certifications" total={total} rows={certifications.map((c) => ({ key: c.key, label: optionLabel(CERTIFICATIONS, c.key), count: c.count }))} />
        {circular.length > 0 && (
          <BarList
            title="Circular practices mentioned"
            total={total}
            rows={circular.map((c) => ({ key: c.key, label: circularLabel(c.key), count: c.count }))}
            footnote="Read on the organisations' own websites: a lead to follow up, not a proof."
          />
        )}
      </div>

      {taxonomies.map((taxonomy) => (
        <div key={taxonomy.key} className="mt-6">
          <h3 className="text-fx-small font-bold text-fx-ink2">Through the lens of {taxonomy.name}</h3>
          <div className="mt-3 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {taxonomy.dimensions.map((dimension) => (
              <BarList
                key={dimension.key}
                title={dimension.label}
                total={total}
                rows={dimension.terms.map((t) => ({ key: t.label, label: t.label, count: t.count }))}
                footnote={`${dimension.classified} of ${total} organisations classified.`}
              />
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
