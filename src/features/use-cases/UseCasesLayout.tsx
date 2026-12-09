import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";
import { PageHeader } from "@/components/ui/PageHeader";
import { casesOf, USE_CASE_ROLES } from "./cases";

const LINK = "flex gap-2.5 rounded-fx px-3 py-1.5 text-fx-small transition";

/** The cases beside the page, grouped by role. */
function Contents({ current }: { current?: string }) {
  return (
    <nav
      aria-label="Use cases"
      className="lg:sticky lg:top-8 lg:max-h-[calc(100vh-4rem)] lg:self-start lg:overflow-y-auto lg:pr-2"
    >
      <Link
        to="/use-cases"
        className={cn(LINK, "mb-6 font-bold", current ? "text-fx-ink2 hover:bg-fx-paper hover:text-fx-ink" : "bg-fx-emphasis text-fx-emphasis-ink")}
      >
        Use cases by role
      </Link>
      <div className="flex flex-col gap-7">
        {USE_CASE_ROLES.map((role) => (
          <div key={role.key}>
            <p className="mb-2 font-fx-display text-fx-label text-fx-ink uppercase">{role.label}</p>
            <ul className="flex flex-col gap-0.5">
              {casesOf(role.key).map((useCase) => {
                const active = useCase.id === current;
                return (
                  <li key={useCase.id}>
                    <Link
                      to="/use-cases/$case"
                      params={{ case: useCase.id }}
                      className={cn(
                        LINK,
                        active ? "bg-fx-emphasis font-bold text-fx-emphasis-ink" : "text-fx-ink2 hover:bg-fx-paper hover:text-fx-ink",
                      )}
                    >
                      <span className={cn("w-6 shrink-0 font-fx-display font-extrabold", !active && "text-fx-muted")}>{useCase.code}</span>
                      <span>{useCase.title}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </nav>
  );
}

/** The use cases' own frame: the list beside the page. Without a case, it frames the overview. */
export function UseCasesLayout({ current, children }: { current?: string; children: ReactNode }) {
  return (
    <div className="grid gap-10 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-12">
      <Contents current={current} />
      <div className="min-w-0">
        {!current && (
          <PageHeader
            eyebrow="Resources"
            title="Use cases"
            lede="Situations organisations, facilitators and viewers meet, and how to handle each one in FABRIX, step by step."
            className="mb-8"
          />
        )}
        {children}
      </div>
    </div>
  );
}
