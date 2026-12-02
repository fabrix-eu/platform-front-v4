import { roleName, stageName } from "@/features/organizations/position";
import type { NetworkInsights } from "./api";
import { BarList } from "./BarList";
import { MakingPath } from "./MakingPath";

/** Where the network sits: the making path in detail, then Fabrix's value-chain stages and support roles. */
export function ValueChainSection({ insights }: { insights: NetworkInsights }) {
  const total = insights.summary.organizations;
  const { stages, support_roles: roles, making_path: path, unplaced } = insights.value_chain;

  return (
    <section className="mt-10">
      <h2 className="font-fx-display text-fx-label text-fx-muted uppercase">B · The value chain — coverage and who is at each step</h2>
      <div className="mt-3">
        <MakingPath steps={path} unplaced={unplaced} />
      </div>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <BarList
          title="Value-chain stages"
          total={total}
          limit={7}
          rows={stages.map((s) => ({ key: s.key, label: stageName(s.key), count: s.count, note: s.thin ? "Thin: a dependency, or a gap" : undefined }))}
        />
        <BarList title="Supporting the chain" total={total} rows={roles.map((r) => ({ key: r.key, label: roleName(r.key), count: r.count }))} />
      </div>
    </section>
  );
}
