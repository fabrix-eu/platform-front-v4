import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Banner } from "@/components/ui/Banner";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Checkbox } from "@/components/ui/Toggles";
import type { Network } from "../types";
import { applyDataUpdate, cancelDataUpdate, dataUpdatesKey, type DataUpdate } from "./api";
import { SOURCES, when } from "./sources";

/** What a collection found, before anything is written. */
export function ReviewCard({ network, update }: { network: Network; update: DataUpdate }) {
  const [follow, setFollow] = useState(true);
  const queryClient = useQueryClient();
  const onSettled = () => queryClient.invalidateQueries({ queryKey: dataUpdatesKey(network.slug) });
  const apply = useMutation({ mutationFn: () => applyDataUpdate(network.slug, update.id, follow && joined > 0), onSettled });
  const discard = useMutation({ mutationFn: () => cancelDataUpdate(network.slug, update.id), onSettled });
  const pending = apply.isPending || discard.isPending;
  const joined = update.changes.find((group) => group.key === "joined")?.items.length ?? 0;

  return (
    <Card className="p-5">
      <Eyebrow>To review</Eyebrow>
      <h2 className="mt-2 font-fx-display text-fx-heading text-fx-ink">{SOURCES[update.source].title}</h2>
      {update.collected_at && <p className="text-fx-label text-fx-muted">Collected {when(update.collected_at)}. Nothing is written yet.</p>}
      {update.error && (
        <Banner tone="danger" className="mt-4">
          {update.error}
        </Banner>
      )}

      {update.changes.length === 0 && <p className="mt-4 text-fx-body text-fx-ink2">No notable change since the last time.</p>}
      {update.changes.map((group) => (
        <details key={group.key} open={group.items.length <= 10} className="mt-4 border-t border-fx-line pt-3">
          <summary className="cursor-pointer text-fx-body font-bold text-fx-ink">
            {group.label} <span className="font-normal text-fx-muted tabular-nums">{group.items.length}</span>
          </summary>
          <ul className="mt-2 max-h-72 space-y-1 overflow-y-auto text-fx-small text-fx-ink2">
            {group.items.map((item, index) => (
              <li key={`${index}-${item}`}>{item}</li>
            ))}
          </ul>
        </details>
      ))}

      {joined > 0 && (
        <Checkbox
          className="mt-5"
          label={`Also add the new members to ${network.name}`}
          checked={follow}
          onChange={(event) => setFollow(event.target.checked)}
        />
      )}
      <div className="mt-5 flex flex-wrap gap-3">
        <Button disabled={pending} onClick={() => apply.mutate()}>
          Apply
        </Button>
        <Button variant="ghost" disabled={pending} onClick={() => discard.mutate()}>
          Discard
        </Button>
      </div>
    </Card>
  );
}
