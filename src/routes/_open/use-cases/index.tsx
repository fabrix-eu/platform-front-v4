import { createFileRoute } from "@tanstack/react-router";
import { UseCasesLayout } from "@/features/use-cases/UseCasesLayout";
import { UseCasesOverview } from "@/features/use-cases/UseCasesOverview";

// Open to visitors, like the manual: the use cases show what FABRIX is for before signing up.
export const Route = createFileRoute("/_open/use-cases/")({
  component: () => (
    <UseCasesLayout>
      <UseCasesOverview />
    </UseCasesLayout>
  ),
});
