import { Card } from "@/components/ui/Card";
import type { NetworkInsights } from "./api";

function Figure({ value, label, detail }: { value: number; label: string; detail?: string }) {
  return (
    <Card className="p-5">
      <p className="font-fx-display text-fx-display text-fx-ink tabular-nums">{value}</p>
      <p className="mt-1 text-fx-small text-fx-ink2">{label}</p>
      {detail && <p className="text-fx-label text-fx-muted">{detail}</p>}
    </Card>
  );
}

const share = (part: number, total: number) => (total > 0 ? `${Math.round((part / total) * 100)}%` : "—");

/** The headline figures, then what the records are missing — the gaps that limit every chart below. */
export function SummarySection({ insights }: { insights: NetworkInsights }) {
  const { summary, data_gaps: gaps } = insights;
  const total = summary.organizations;

  return (
    <section className="mt-8">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Figure value={total} label="Organisations followed" detail={`${summary.located} located on the map`} />
        <Figure value={summary.on_platform} label="On FABRIX" detail={`${share(summary.on_platform, total)} have claimed their profile`} />
        <Figure value={summary.relations} label="Declared relations" detail={`${summary.isolated} organisations with none yet`} />
        <Figure value={summary.with_size} label="With a known headcount" detail={`${share(summary.with_size, total)} of the network`} />
      </div>

      <Card className="mt-4 p-5">
        <h3 className="font-fx-display text-fx-heading text-fx-ink">Data to complete</h3>
        <p className="mt-1 text-fx-small text-fx-ink2">
          Every insight below is only as good as the records. The emptiest fields first — public registers and the
          organisations&apos; websites can fill most of them.
        </p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {gaps.filter((gap) => gap.missing > 0).map((gap) => (
            <li key={gap.label} className="rounded-full bg-fx-amber-soft px-3 py-1 text-fx-small text-fx-ink2">
              {gap.label} · <span className="font-bold text-fx-ink tabular-nums">{gap.missing}</span> missing
              <span className="text-fx-muted"> ({share(gap.missing, total)})</span>
            </li>
          ))}
        </ul>
      </Card>
    </section>
  );
}
