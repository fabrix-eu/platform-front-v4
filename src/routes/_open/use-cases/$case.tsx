import { createFileRoute, notFound } from "@tanstack/react-router";
import { useCaseFor, useCaseIdSchema } from "@/features/use-cases/cases";
import { UseCasePage } from "@/features/use-cases/UseCasePage";
import { UseCasesLayout } from "@/features/use-cases/UseCasesLayout";

// One case per address (/use-cases/o1), where the source document used a #hash.
export const Route = createFileRoute("/_open/use-cases/$case")({
  beforeLoad: ({ params }) => {
    if (!useCaseIdSchema.safeParse(params.case).success) throw notFound();
  },
  component: RouteComponent,
});

function RouteComponent() {
  const { case: id } = Route.useParams();
  const useCase = useCaseFor(id);
  if (!useCase) return null;

  return (
    <UseCasesLayout current={useCase.id}>
      <UseCasePage useCase={useCase} />
    </UseCasesLayout>
  );
}
