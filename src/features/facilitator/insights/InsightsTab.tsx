import { useQuery } from "@tanstack/react-query";
import { Banner } from "@/components/ui/Banner";
import { Button } from "@/components/ui/Button";
import type { Network } from "../types";
import { networkInsightsQueryOptions } from "./api";
import { AlertsCard } from "./AlertsCard";
import { CompositionSection } from "./CompositionSection";
import { PartnershipsSection } from "./PartnershipsSection";
import { SummarySection } from "./SummarySection";
import { ValueChainSection } from "./ValueChainSection";

/**
 * Understand the network: what it is made of, how it covers the value chain, and
 * who could work with whom. A draft read from the records as they are — it gets
 * sharper as the data is completed.
 */
export function InsightsTab({ network }: { network: Network }) {
  const insights = useQuery(networkInsightsQueryOptions(network.slug));

  if (insights.isPending) return <p className="mt-8 text-fx-small text-fx-muted">Reading the network…</p>;
  // A refresh that failed leaves what was read before on screen.
  if (!insights.data) {
    return (
      <Banner
        tone="danger"
        className="mt-8"
        action={
          <Button size="sm" variant="secondary" disabled={insights.isFetching} onClick={() => insights.refetch()}>
            {insights.isFetching ? "Trying…" : "Try again"}
          </Button>
        }
      >
        The insights could not be loaded.
      </Banner>
    );
  }

  const data = insights.data;
  if (data.summary.organizations === 0) {
    return <p className="mt-8 text-fx-body text-fx-ink2">Follow organisations first: the insights are read from them.</p>;
  }

  return (
    <div className="pb-12">
      <SummarySection insights={data} />
      <AlertsCard networkSlug={network.slug} alerts={data.alerts} />
      <CompositionSection insights={data} />
      <ValueChainSection insights={data} />
      <PartnershipsSection networkSlug={network.slug} links={data.partnerships} />
    </div>
  );
}
