import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { inWords, Rich } from "./parts";
import type { UseCaseStep } from "./types";

/** The case's walk-through: one closed step per screen, opened to see exactly what to click. */
export function UseCaseSteps({ steps }: { steps: UseCaseStep[] }) {
  // Ephemeral view state: which steps are open. Remounted with each case (keyed by id).
  const [open, setOpen] = useState<boolean[]>(() => steps.map(() => false));
  const allOpen = open.every(Boolean);
  const setStep = (index: number, value: boolean) =>
    setOpen((current) => (current[index] === value ? current : current.map((o, i) => (i === index ? value : o))));

  return (
    <section aria-labelledby="journey" className="mt-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 id="journey" className="text-fx-title text-fx-ink">
            How to do it in {inWords(steps.length)} steps
          </h2>
          <p className="mt-1.5 text-fx-body text-fx-ink2">Open a step to see exactly what to click in FABRIX.</p>
        </div>
        <Button variant="outline" size="sm" aria-expanded={allOpen} onClick={() => setOpen(steps.map(() => !allOpen))}>
          {allOpen ? "Collapse all steps" : "Expand all steps"}
        </Button>
      </div>

      <ol className="mt-6 flex flex-col gap-3">
        {steps.map((step, index) => (
          <li key={step.title}>
            <Card className="p-0">
              <details open={open[index]} onToggle={(event) => setStep(index, event.currentTarget.open)} className="group">
                <summary className="flex cursor-pointer list-none items-center gap-4 p-5 [&::-webkit-details-marker]:hidden">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-fx-emphasis-soft font-fx-display text-fx-small font-extrabold text-fx-emphasis">
                    {index + 1}
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                    <h3 className="text-fx-heading text-fx-ink">{step.title}</h3>
                    <span className="w-fit rounded-full bg-fx-slate-soft px-2.5 py-1 text-fx-small font-bold text-fx-ink2">{step.where}</span>
                  </span>
                  <ChevronDown aria-hidden className="size-5 shrink-0 text-fx-muted transition group-open:rotate-180" />
                </summary>
                <div className="flex flex-col gap-4 border-t border-fx-line px-5 pt-4 pb-5 text-fx-body text-fx-ink2 sm:pl-17">
                  <p>
                    <Rich text={step.summary} />
                  </p>
                  <div>
                    <h4 className="text-fx-body font-bold text-fx-ink">How to do it</h4>
                    <ol className="mt-1.5 flex list-decimal flex-col gap-1 pl-5">
                      {step.how.map((line) => (
                        <li key={line}>
                          <Rich text={line} />
                        </li>
                      ))}
                    </ol>
                  </div>
                  <div className="rounded-fx bg-fx-panel p-4">
                    <p className="text-fx-small font-bold text-fx-ink">Good to know</p>
                    <p className="mt-1 text-fx-small">
                      <Rich text={step.note} />
                    </p>
                  </div>
                </div>
              </details>
            </Card>
          </li>
        ))}
      </ol>
    </section>
  );
}
