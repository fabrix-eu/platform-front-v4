import type { ReactNode } from "react";
import { TriangleAlert } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { circularLabel } from "../circular";
import type { Citation, CompanyData } from "../types";

const day = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
const euros = (n: number) => `${n < 0 ? "−" : ""}€${Math.abs(Math.round(n)).toLocaleString("en-GB")}`;
const range = (band: string) => band.replace("-", "–");

function Outside({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="text-fx-ink2 underline decoration-fx-line2 underline-offset-2 hover:text-fx-emphasis">
      {children}
    </a>
  );
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="contents">
      <dt className="text-fx-muted">{label}</dt>
      <dd className="min-w-0 text-fx-ink2">{children}</dd>
    </div>
  );
}

/** Each mention links to the page it was read on; the words are in the tooltip. */
function Citations({ title, cited, label }: { title: string; cited: Record<string, Citation>; label: (key: string) => string }) {
  const entries = Object.entries(cited);
  if (entries.length === 0) return null;
  return (
    <Row label={title}>
      <span className="flex flex-wrap gap-x-3 gap-y-1">
        {entries.map(([key, { url, words }]) => (
          <span key={key} title={`“${words}”`}>
            <Outside href={url}>{label(key)}</Outside>
          </span>
        ))}
      </span>
    </Row>
  );
}

/** What public registers and the organisation's website say of it — for the network's facilitators only. */
export function CompanyRecordCard({ data }: { data: CompanyData | null }) {
  if (!data) return null;
  const { accounts = [], insolvency = [], classified_sites: sites = [], website } = data;

  return (
    <Card className="p-5">
      <Eyebrow>Public records</Eyebrow>

      {data.status === "ceased" && (
        <p className="mt-3 flex items-start gap-2 text-fx-small font-bold text-fx-rose">
          <TriangleAlert aria-hidden className="mt-0.5 size-4 shrink-0" />
          This company was struck off the register{data.ceased_on ? ` on ${day(data.ceased_on)}` : ""}. Its business may have been taken over under another name.
        </p>
      )}

      <dl className="mt-3 grid grid-cols-[minmax(0,8rem)_minmax(0,1fr)] gap-x-4 gap-y-2 text-fx-small">
        {data.siren && (
          <Row label="Company">
            <Outside href={`https://annuaire-entreprises.data.gouv.fr/entreprise/${data.siren}`}>{data.company_name ?? data.siren}</Outside>
            {data.matched_by === "reviewed" && <span className="text-fx-muted"> · match settled by hand, worth a check</span>}
          </Row>
        )}
        {data.registered_on && <Row label="Registered">{day(data.registered_on)}</Row>}
        {data.naf && <Row label="Activity (NAF)">{data.naf}</Row>}
        {data.workforce_band && (
          <Row label="Employees">
            {range(data.workforce_band)} in the whole company{data.workforce_year ? ` (${data.workforce_year})` : ""}
            {data.site_workforce_band && `, ${range(data.site_workforce_band)} at this site`}
          </Row>
        )}
        {accounts.length > 0 && (
          <Row label="Turnover">
            {accounts.map((year) => (
              <span key={year.closed_on} className="block tabular-nums">
                {euros(year.turnover)} <span className="text-fx-muted">· year to {day(year.closed_on)}{year.net_result != null && `, result ${euros(year.net_result)}`}</span>
              </span>
            ))}
          </Row>
        )}
        {insolvency.length > 0 && (
          <Row label="Court notices">
            {insolvency.map((notice) => (
              <span key={`${notice.date}-${notice.judgment}`} className="block">
                {day(notice.date)} · {notice.url ? <Outside href={notice.url}>{notice.judgment ?? "Notice"}</Outside> : (notice.judgment ?? "Notice")}
              </span>
            ))}
          </Row>
        )}
        {sites.length > 0 && (
          <Row label="Classified site">
            {sites.map((site) => (
              <span key={site.code} className="block">{[site.regime, site.state, site.town].filter(Boolean).join(" · ")}</span>
            ))}
          </Row>
        )}
        {website && <Citations title="Labels cited" cited={website.labels_cited} label={(key) => key} />}
        {website && <Citations title="Circular practices" cited={website.circular} label={circularLabel} />}
      </dl>

      <p className="mt-4 border-t border-fx-line pt-3 text-fx-label text-fx-muted">
        Company register, published accounts, BODACC, Géorisques and the organisation&apos;s website
        {data.collected_on ? `, read on ${day(data.collected_on)}` : ""}. A label cited on a website is not a certificate. Only facilitators see this.
      </p>
    </Card>
  );
}
