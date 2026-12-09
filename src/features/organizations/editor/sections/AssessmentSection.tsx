import { ButtonLink } from "@/components/ui/Button";
import type { OrganizationProfile } from "../../types";

// F · Assessment — the private check is the Impact Compass, which has its own pages.
// The section says what it is and leads there, instead of an empty placeholder.
export function AssessmentSection({ org }: { org: OrganizationProfile }) {
  return (
    <div className="max-w-2xl space-y-4">
      <p className="text-fx-body text-fx-ink2">
        Your assessment is the <strong>Impact Compass</strong>: short questionnaires on how you work, each
        ending with advice and learning resources. Your answers stay private to your team; your profile only
        ever shows that a questionnaire is completed.
      </p>
      <p className="text-fx-body text-fx-ink2">
        Answer what applies to you: it is optional, and not needed to complete your profile.
      </p>
      <ButtonLink to="/$orgSlug/assessments" params={{ orgSlug: org.slug }}>
        Open the Compass
      </ButtonLink>
    </div>
  );
}
