import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { cancelDataUpdate, dataUpdatesKey, type DataUpdate } from "./api";
import { SOURCES, when } from "./sources";

const STATUS: Partial<Record<DataUpdate["status"], string>> = {
  queued: "Waiting to start",
  collecting: "Starting",
  applying: "Writing to the organisations",
};

export function RunningCard({ networkSlug, update }: { networkSlug: string; update: DataUpdate }) {
  const queryClient = useQueryClient();
  const stop = useMutation({
    mutationFn: () => cancelDataUpdate(networkSlug, update.id),
    onSettled: () => queryClient.invalidateQueries({ queryKey: dataUpdatesKey(networkSlug) }),
  });

  return (
    <Card className="flex flex-wrap items-center gap-4 p-5">
      <Loader2 aria-hidden className="size-5 shrink-0 animate-spin text-fx-emphasis" />
      <div className="min-w-0 flex-1" role="status">
        <p className="font-bold text-fx-ink">{SOURCES[update.source].title}</p>
        <p className="text-fx-small text-fx-ink2 tabular-nums">{update.progress ?? STATUS[update.status]}</p>
        <p className="text-fx-label text-fx-muted">
          Started {when(update.created_at)}
          {update.requested_by && ` by ${update.requested_by.name}`}. You can leave this page{update.status !== "applying" && ": whoever started it is notified when it is ready"}.
        </p>
      </div>
      {update.status !== "applying" && (
        <Button variant="ghost" size="sm" disabled={stop.isPending} onClick={() => stop.mutate()}>
          Stop
        </Button>
      )}
    </Card>
  );
}
