import { ChevronDown } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { ToneIcon } from "./parts";
import type { UseCase } from "./types";

/** Who does what once the steps are done, link by link, and what it brings. */
export function UseCaseChain({ useCase }: { useCase: UseCase }) {
  return (
    <Card className="mt-12 p-6 sm:p-8">
      <section aria-labelledby="chain">
        <h2 id="chain" className="text-fx-title text-fx-ink">
          {useCase.chainTitle}
        </h2>
        <p className="mt-1.5 text-fx-body text-fx-ink2">Open each link to see its part.</p>

        <ol className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {useCase.chain.map((node) => (
            <li key={node.name}>
              <details className="group h-full rounded-fx-lg border border-fx-line bg-fx-panel p-4">
                <summary className="flex cursor-pointer list-none flex-col gap-3 [&::-webkit-details-marker]:hidden">
                  <ToneIcon icon={node.icon} tone={node.tone} />
                  <span className="flex items-center justify-between gap-2 text-fx-body font-bold text-fx-ink">
                    {node.name}
                    <ChevronDown aria-hidden className="size-4 shrink-0 text-fx-muted transition group-open:rotate-180" />
                  </span>
                  <span className="text-fx-small text-fx-ink2">{node.does}</span>
                </summary>
                <p className="mt-3 border-t border-fx-line pt-3 text-fx-small text-fx-ink2">{node.detail}</p>
              </details>
            </li>
          ))}
        </ol>

        <div className="mt-8 border-t border-fx-line pt-6">
          <h3 className="text-fx-heading text-fx-ink">What you have gained</h3>
          <ul className="mt-4 grid gap-5 md:grid-cols-3">
            {useCase.gains.map((gain) => (
              <li key={gain.title} className="flex gap-3">
                <ToneIcon icon={gain.icon} tone={gain.tone} />
                <div>
                  <p className="text-fx-body font-bold text-fx-ink">{gain.title}</p>
                  <p className="mt-0.5 text-fx-small text-fx-ink2">{gain.detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </Card>
  );
}
