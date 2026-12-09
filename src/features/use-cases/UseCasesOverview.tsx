import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { casesOf, USE_CASE_ROLES } from "./cases";

/** The front page: every case, under the role it is written for. */
export function UseCasesOverview() {
  return (
    <div className="flex flex-col gap-10">
      {USE_CASE_ROLES.map((role) => (
        <section key={role.key} aria-labelledby={`role-${role.key}`}>
          <h2 id={`role-${role.key}`} className="text-fx-title text-fx-ink">
            {role.label}
          </h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {casesOf(role.key).map((useCase) => (
              <li key={useCase.id}>
                <Link to="/use-cases/$case" params={{ case: useCase.id }} className="group block h-full">
                  <Card className="flex h-full flex-col gap-2 transition group-hover:border-fx-emphasis">
                    <Eyebrow>{useCase.code}</Eyebrow>
                    <p className="text-fx-heading text-fx-ink">{useCase.title}</p>
                    <p className="text-fx-small text-fx-ink2">{useCase.lede}</p>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-fx-small font-bold text-fx-emphasis">
                      Read the case
                      <ArrowRight aria-hidden className="size-4 transition group-hover:translate-x-0.5" />
                    </span>
                  </Card>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
