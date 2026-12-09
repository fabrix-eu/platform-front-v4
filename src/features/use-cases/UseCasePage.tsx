import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PageHeader } from "@/components/ui/PageHeader";
import { neighbours, roleLabel } from "./cases";
import type { UseCase } from "./types";
import { UseCaseChain } from "./UseCaseChain";
import { UseCaseSteps } from "./UseCaseSteps";

/** Who the case is for, in three facts. */
function Persona({ useCase }: { useCase: UseCase }) {
  return (
    <dl className="mt-6 grid gap-3 sm:grid-cols-3">
      {useCase.persona.map((fact) => (
        <div key={fact.label} className="border-t border-fx-line pt-3">
          <dt>
            <Eyebrow>{fact.label}</Eyebrow>
          </dt>
          <dd className="mt-1.5 text-fx-body font-bold text-fx-ink">
            {fact.value}
            <span className="block text-fx-small font-normal text-fx-ink2">{fact.detail}</span>
          </dd>
        </div>
      ))}
    </dl>
  );
}

function ReadOn({ id }: { id: string }) {
  const { previous, next } = neighbours(id);
  const linkClass = "flex max-w-sm flex-col gap-1 text-fx-small font-bold text-fx-ink2 hover:text-fx-emphasis";
  const direction = "inline-flex items-center gap-1.5 text-fx-label text-fx-muted uppercase";
  return (
    <nav aria-label="Other use cases" className="mt-16 flex flex-wrap justify-between gap-4 border-t border-fx-line pt-6">
      {previous ? (
        <Link to="/use-cases/$case" params={{ case: previous.id }} className={linkClass}>
          <span className={direction}>
            <ArrowLeft aria-hidden className="size-3.5" />
            Previous case
          </span>
          {previous.code} {previous.title}
        </Link>
      ) : (
        <span />
      )}
      {next && (
        <Link to="/use-cases/$case" params={{ case: next.id }} className={`${linkClass} items-end text-right`}>
          <span className={direction}>
            Next case
            <ArrowRight aria-hidden className="size-3.5" />
          </span>
          {next.code} {next.title}
        </Link>
      )}
    </nav>
  );
}

/** One use case: the situation, the steps in FABRIX, and the chain it sets off. */
export function UseCasePage({ useCase }: { useCase: UseCase }) {
  return (
    <article>
      <PageHeader eyebrow={`${roleLabel(useCase.role)} · ${useCase.code}`} title={useCase.title} lede={useCase.lede} />
      <Persona useCase={useCase} />

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <Card>
          <Eyebrow>The challenge</Eyebrow>
          <p className="mt-2 text-fx-body text-fx-ink2">{useCase.challenge}</p>
        </Card>
        <Card tone="soft">
          <Eyebrow className="text-fx-emphasis">How can FABRIX solve it?</Eyebrow>
          <p className="mt-2 text-fx-body text-fx-ink">{useCase.solution}</p>
        </Card>
      </div>

      <UseCaseSteps key={useCase.id} steps={useCase.steps} />
      <UseCaseChain useCase={useCase} />
      <ReadOn id={useCase.id} />

      <p className="mt-8 text-fx-small text-fx-muted">
        Hypothetical case based on how the FABRIX platform actually works · Horizon Europe project
      </p>
    </article>
  );
}
