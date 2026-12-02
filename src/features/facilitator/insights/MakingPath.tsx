import { TriangleAlert } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/utils";
import type { PathStep } from "./api";

const BAR_MAX = 140;

/**
 * The making path as columns, fibre to recovery: height = organisations at that step.
 * A single measure, so one colour; a thin step is flagged with an icon and a word,
 * never colour alone.
 */
export function MakingPath({ steps, unplaced }: { steps: PathStep[]; unplaced: number }) {
  const max = Math.max(1, ...steps.map((s) => s.count));

  return (
    <Card className="p-5">
      <h3 className="font-fx-display text-fx-heading text-fx-ink">The making path</h3>
      <p className="mt-1 text-fx-small text-fx-ink2">
        Organisations at each step, from fibre to recovery — placed by their activities when a directory gives them,
        by their value-chain stage otherwise. Many work at several steps.
      </p>

      <div className="mt-6 overflow-x-auto">
        <ol className="grid min-w-[720px] grid-cols-10 items-end gap-2">
          {steps.map((step) => (
            <li
              key={step.key}
              className="flex flex-col items-center text-center"
              title={[`${step.label}: ${step.count}`, ...step.detail.map((d) => `${d.label} ${d.count}`)].join("\n")}
            >
              <span className="text-fx-small font-bold text-fx-ink tabular-nums">{step.count}</span>
              <span
                className={cn("mt-1 w-full max-w-12 rounded-t", step.count > 0 ? "bg-fx-emphasis" : "bg-fx-line")}
                style={{ height: `${step.count > 0 ? Math.max(4, (step.count / max) * BAR_MAX) : 2}px` }}
              />
            </li>
          ))}
        </ol>
        <ol className="grid min-w-[720px] grid-cols-10 gap-2 border-t border-fx-line2 pt-2">
          {steps.map((step) => (
            <li key={step.key} className="text-center">
              <span className="block text-fx-label leading-tight text-fx-ink2">{step.label}</span>
              {step.thin && (
                <span className="mt-1 inline-flex items-center gap-1 text-fx-label font-bold text-fx-rose">
                  <TriangleAlert aria-hidden className="size-3" /> {step.count === 0 ? "missing" : "thin"}
                </span>
              )}
              {step.detail.length > 1 && (
                <span className="mt-1 block text-fx-label leading-tight text-fx-muted">
                  {step.detail.slice(0, 3).map((d) => `${d.label} ${d.count}`).join(" · ")}
                </span>
              )}
            </li>
          ))}
        </ol>
      </div>

      {unplaced > 0 && (
        <p className="mt-4 border-t border-fx-line pt-3 text-fx-small text-fx-muted">
          {unplaced} organisation{unplaced === 1 ? " is" : "s are"} placed nowhere yet: no activity nor stage recorded.
        </p>
      )}
    </Card>
  );
}
