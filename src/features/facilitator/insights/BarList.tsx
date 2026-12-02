import type { ReactNode } from "react";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/utils";

export interface BarRow {
  key: string;
  label: string;
  count: number;
  /** Shown under the bar ("Tissage 117 · Tricotage 69"). */
  note?: string;
  /** Recessive: "unknown", "other" — counted, not a category of its own. */
  muted?: boolean;
}

interface BarListProps {
  title: string;
  /** What the percentages are of — the network's organisations, usually. */
  total: number;
  rows: BarRow[];
  limit?: number;
  footnote?: ReactNode;
}

const pct = (count: number, total: number) => (total > 0 ? Math.round((count / total) * 100) : 0);

/**
 * One measure across categories: horizontal bars drawn to the largest row, with the
 * count and its share of the network beside each. A single series, so one colour and
 * no legend — the title names it.
 */
export function BarList({ title, total, rows, limit = 8, footnote }: BarListProps) {
  const shown = rows.slice(0, limit);
  const max = Math.max(1, ...shown.map((row) => row.count));

  return (
    <Card className="p-5">
      <h3 className="font-fx-display text-fx-heading text-fx-ink">{title}</h3>
      {shown.length === 0 ? (
        <p className="mt-3 text-fx-small text-fx-muted">Nothing recorded yet.</p>
      ) : (
        <ol className="mt-4 grid grid-cols-[minmax(0,1fr)] gap-3">
          {shown.map((row) => (
            <li key={row.key} title={`${row.label}: ${row.count} (${pct(row.count, total)}%)`} className="text-fx-small">
              <div className="flex items-baseline justify-between gap-3">
                <span className={cn("min-w-0 truncate", row.muted ? "text-fx-muted" : "text-fx-ink2")}>{row.label}</span>
                <span className="shrink-0 tabular-nums">
                  <span className="font-bold text-fx-ink">{row.count}</span>
                  <span className="ml-1.5 text-fx-muted">{pct(row.count, total)}%</span>
                </span>
              </div>
              <span className="mt-1 block h-2 overflow-hidden rounded-full bg-fx-slate-soft">
                <span
                  className={cn("block h-full rounded-full", row.muted ? "bg-fx-line2" : "bg-fx-emphasis")}
                  style={{ width: `${row.count > 0 ? Math.max(2, (row.count / max) * 100) : 0}%` }}
                />
              </span>
              {row.note && <span className="mt-1 block truncate text-fx-label text-fx-muted">{row.note}</span>}
            </li>
          ))}
        </ol>
      )}
      {footnote && <p className="mt-4 border-t border-fx-line pt-3 text-fx-small text-fx-muted">{footnote}</p>}
    </Card>
  );
}
