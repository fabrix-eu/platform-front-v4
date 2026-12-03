import { useEffect, useRef } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { networkKey } from "../api";
import type { Network } from "../types";
import { dataUpdatesKey, dataUpdatesQueryOptions, isRunning, startDataUpdate, type DataSource } from "./api";
import { PastUpdates } from "./PastUpdates";
import { ReviewCard } from "./ReviewCard";
import { RunningCard } from "./RunningCard";
import { SOURCES } from "./sources";

/** Refreshing what public sources say of the network's organisations. For its admins. */
export function DataTab({ network }: { network: Network }) {
  const queryClient = useQueryClient();
  const { data: updates } = useQuery(dataUpdatesQueryOptions(network.slug));
  const start = useMutation({
    mutationFn: (source: DataSource) => startDataUpdate(network.slug, source),
    onSettled: () => queryClient.invalidateQueries({ queryKey: dataUpdatesKey(network.slug) }),
  });

  const running = updates?.data.find(isRunning);
  const ready = updates?.data.find((update) => update.status === "ready");
  const applying = running?.status === "applying";

  // Once applied, the organisations, their count and the insights have changed.
  const wasApplying = useRef(false);
  useEffect(() => {
    if (wasApplying.current && !applying) queryClient.invalidateQueries({ queryKey: networkKey(network.slug) });
    wasApplying.current = applying;
  }, [applying, network.slug, queryClient]);

  if (!updates) return null;

  return (
    <div className="mt-8 max-w-3xl space-y-6">
      <p className="text-fx-body text-fx-ink2">
        Read again what public sources say of the organisations you follow. It runs in the background; you then see what
        changes, and nothing is written until you apply it.
      </p>

      {running && <RunningCard networkSlug={network.slug} update={running} />}
      {ready && <ReviewCard key={ready.id} network={network} update={ready} />}

      {updates.meta.sources.map((source) => (
        <Card key={source} className="flex flex-wrap items-start gap-4 p-5">
          <div className="min-w-0 flex-1 basis-80">
            <h2 className="font-fx-display text-fx-heading text-fx-ink">{SOURCES[source].title}</h2>
            <p className="mt-1 text-fx-small text-fx-ink2">{SOURCES[source].body}</p>
            <p className="mt-2 text-fx-label text-fx-muted">{SOURCES[source].duration}</p>
          </div>
          <Button
            variant="secondary"
            aria-label={`Start: ${SOURCES[source].title}`}
            disabled={start.isPending || Boolean(running ?? ready)}
            onClick={() => start.mutate(source)}
          >
            Start
          </Button>
        </Card>
      ))}

      <PastUpdates updates={updates.data.filter((update) => !isRunning(update) && update.status !== "ready")} />
    </div>
  );
}
