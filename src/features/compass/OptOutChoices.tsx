import { Pill } from "@/components/ui/Pill";
import type { Question } from "./types";

// Two answers every choice or table question accepts (platform-back `Answer::OPT_OUTS`):
// "Not applicable" leaves the question out of the score, "Don't know" counts as a gap.
export const NOT_APPLICABLE = "not_applicable";
export const DONT_KNOW = "dont_know";
const OPT_OUT_TYPES = new Set(["select", "multiselect", "table"]);

export const isOptOut = (value: unknown): value is string => value === NOT_APPLICABLE || value === DONT_KNOW;

/** The ones this question offers: none twice, when its own choices already say it. */
function optOutsFor(question: Question) {
  const choices = question.options.choices ?? [];
  const hasNotApplicable = choices.some((c) => c.points === null);
  const hasDontKnow = choices.some((c) => /know/i.test(c.value));
  return [
    ...(hasNotApplicable ? [] : [{ value: NOT_APPLICABLE, label: "Not applicable" }]),
    ...(hasDontKnow ? [] : [{ value: DONT_KNOW, label: "Don't know" }]),
  ];
}

interface OptOutChoicesProps {
  question: Question;
  value: unknown;
  onChange: (value: unknown) => void;
}

/** "or: Not applicable · Don't know" under the question's own choices. */
export function OptOutChoices({ question, value, onChange }: OptOutChoicesProps) {
  if (!OPT_OUT_TYPES.has(question.field_type)) return null;
  const options = optOutsFor(question);
  if (options.length === 0) return null;

  return (
    <div role="radiogroup" aria-label={`${question.text} — other answers`} className="mt-3 flex flex-wrap items-center gap-2">
      <span className="text-fx-small text-fx-muted">or</span>
      {options.map((option) => (
        <Pill
          key={option.value}
          role="radio"
          aria-checked={value === option.value}
          selected={value === option.value}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </Pill>
      ))}
    </div>
  );
}
