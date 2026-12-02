import { Link } from "@tanstack/react-router";
import { ArrowRight, TriangleAlert } from "lucide-react";
import { Card } from "@/components/ui/Card";
import type { PartnershipLink, Suggestion } from "./api";

// A link is lopsided when one side is missing, or each supplier would carry many clients.
const BOTTLENECK_RATIO = 4;

function signal(link: PartnershipLink): string | null {
  if (link.suppliers === 0) return `No ${link.from_label.toLowerCase()} in the network`;
  if (link.clients === 0) return `No ${link.to_label.toLowerCase()} in the network`;
  if (link.ratio !== null && link.ratio >= BOTTLENECK_RATIO) return `${link.ratio} clients for each supplier — a bottleneck`;
  return null;
}

function OrgLink({ networkSlug, org }: { networkSlug: string; org: Suggestion["supplier"] }) {
  return (
    <Link
      to="/facilitator/$networkSlug/organizations/$recordId"
      params={{ networkSlug, recordId: org.slug || org.id }}
      preload="intent"
      className="font-bold text-fx-ink hover:text-fx-emphasis"
    >
      {org.name}
    </Link>
  );
}

function SuggestionRow({ networkSlug, suggestion }: { networkSlug: string; suggestion: Suggestion }) {
  const reasons = [
    suggestion.shared_materials.length > 0 && `both work ${suggestion.shared_materials.join(", ")}`,
    suggestion.shared_markets.length > 0 && `both serve ${suggestion.shared_markets.join(", ")}`,
    suggestion.distance_km !== null && `${suggestion.distance_km} km apart`,
  ].filter(Boolean);

  return (
    <li className="border-t border-fx-line py-2.5 first:border-t-0">
      <p className="flex flex-wrap items-center gap-x-2 text-fx-small">
        <OrgLink networkSlug={networkSlug} org={suggestion.supplier} />
        <ArrowRight aria-label="could supply" className="size-3.5 text-fx-muted" />
        <OrgLink networkSlug={networkSlug} org={suggestion.client} />
      </p>
      <p className="mt-0.5 text-fx-label text-fx-muted">{reasons.join(" · ")}</p>
    </li>
  );
}

function LinkCard({ networkSlug, link }: { networkSlug: string; link: PartnershipLink }) {
  const warning = signal(link);
  return (
    <Card className="p-5">
      <h3 className="flex flex-wrap items-center gap-2 font-fx-display text-fx-heading text-fx-ink">
        {link.from_label} <ArrowRight aria-hidden className="size-4 text-fx-muted" /> {link.to_label}
      </h3>
      <p className="mt-1 text-fx-small text-fx-ink2">{link.why}</p>
      <p className="mt-2 text-fx-small text-fx-ink2 tabular-nums">
        <span className="font-bold text-fx-ink">{link.suppliers}</span> could supply ·{" "}
        <span className="font-bold text-fx-ink">{link.clients}</span> could buy
      </p>
      {warning && (
        <p className="mt-2 inline-flex items-center gap-1.5 text-fx-small font-bold text-fx-rose">
          <TriangleAlert aria-hidden className="size-4" /> {warning}
        </p>
      )}
      {link.suggestions.length > 0 && (
        <>
          <p className="mt-4 text-fx-label text-fx-muted uppercase">Who could talk first</p>
          <ul className="mt-1">
            {link.suggestions.map((s) => (
              <SuggestionRow key={`${s.supplier.id}-${s.client.id}`} networkSlug={networkSlug} suggestion={s} />
            ))}
          </ul>
        </>
      )}
    </Card>
  );
}

/**
 * Who could work with whom, and why: each supplier → client link of the making path,
 * how balanced it is, and the pairs most worth introducing — not yet related, with
 * the materials, markets and distance they have in common.
 */
export function PartnershipsSection({ networkSlug, links }: { networkSlug: string; links: PartnershipLink[] }) {
  return (
    <section className="mt-10">
      <h2 className="font-fx-display text-fx-label text-fx-muted uppercase">C · Who could work with whom, and why</h2>
      <p className="mt-2 max-w-3xl text-fx-small text-fx-ink2">
        Rule-based, not a black box: suppliers and clients are read from the making path, and a pair ranks higher
        the more specific the materials and markets they share, and the closer they are. Pairs already related are left out.
      </p>
      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        {links.map((link) => (
          <LinkCard key={`${link.from}-${link.to}`} networkSlug={networkSlug} link={link} />
        ))}
      </div>
    </section>
  );
}
