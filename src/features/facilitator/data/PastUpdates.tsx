import { Badge, type BadgeTone } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Eyebrow } from "@/components/ui/Eyebrow";
import type { DataUpdate } from "./api";
import { SOURCES, when } from "./sources";

const BADGES: Partial<Record<DataUpdate["status"], { label: string; tone: BadgeTone }>> = {
  applied: { label: "Applied", tone: "green" },
  failed: { label: "Failed", tone: "rose" },
  cancelled: { label: "Dropped", tone: "slate" },
};

function outcome({ error, result }: DataUpdate): string {
  if (error) return error;
  return [
    result.created && `${result.created} created`,
    result.updated !== undefined && `${result.updated} updated`,
    result.left_claimed && `${result.left_claimed} claimed, left to their team`,
    result.left_other_company && `${result.left_other_company} left to check`,
    result.failed?.length && `${result.failed.length} could not be saved: ${result.failed.map((f) => f.name).join(", ")}`,
  ]
    .filter(Boolean)
    .join(" · ");
}

export function PastUpdates({ updates }: { updates: DataUpdate[] }) {
  if (updates.length === 0) return null;

  return (
    <Card className="p-5">
      <Eyebrow>Past updates</Eyebrow>
      <ul className="mt-3">
        {updates.map((update) => (
          <li key={update.id} className="flex items-start gap-3 border-t border-fx-line py-3 first:border-t-0">
            <div className="min-w-0 flex-1">
              <p className="text-fx-small font-bold text-fx-ink">{SOURCES[update.source].title}</p>
              <p className="text-fx-label text-fx-muted">
                {when(update.applied_at ?? update.created_at)}
                {update.requested_by && ` · ${update.requested_by.name}`}
              </p>
              <p className="text-fx-small break-words text-fx-ink2">{outcome(update)}</p>
            </div>
            <Badge tone={BADGES[update.status]?.tone}>{BADGES[update.status]?.label}</Badge>
          </li>
        ))}
      </ul>
    </Card>
  );
}
