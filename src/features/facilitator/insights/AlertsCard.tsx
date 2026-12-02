import { Link } from "@tanstack/react-router";
import { TriangleAlert } from "lucide-react";
import { Card } from "@/components/ui/Card";
import type { CompanyAlert } from "./api";

const day = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

/** The companies a facilitator should look at first, from public registers. Nobody else sees this. */
export function AlertsCard({ networkSlug, alerts }: { networkSlug: string; alerts: CompanyAlert[] }) {
  if (alerts.length === 0) return null;

  return (
    <Card className="mt-4 p-5">
      <h3 className="flex items-center gap-2 font-fx-display text-fx-heading text-fx-ink">
        <TriangleAlert aria-hidden className="size-4 text-fx-rose" />
        Companies to check <span className="font-normal text-fx-muted tabular-nums">{alerts.length}</span>
      </h3>
      <p className="mt-1 text-fx-small text-fx-ink2">
        Struck off the company register, or with a court notice in the last year. The business may have been taken over under
        another name: check before acting. Only facilitators see this.
      </p>
      <ul className="mt-3 grid max-h-96 gap-x-8 overflow-y-auto md:grid-cols-2">
        {alerts.map((alert) => (
          <li key={alert.organization.id} className="border-t border-fx-line py-2.5 text-fx-small">
            <Link
              to="/facilitator/$networkSlug/organizations/$recordId"
              params={{ networkSlug, recordId: alert.organization.slug || alert.organization.id }}
              preload="intent"
              className="font-bold text-fx-ink hover:text-fx-emphasis"
            >
              {alert.organization.name}
            </Link>
            <p className="text-fx-muted">
              {alert.label}
              {alert.date && ` · ${day(alert.date)}`}
            </p>
          </li>
        ))}
      </ul>
    </Card>
  );
}
