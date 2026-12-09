/** The three readers the use cases are written for. */
export type UseCaseRole = "org" | "fac" | "view";

/** The colour of a chain link or a gain: d1 soft brand, d2 warm, d3 solid brand, d4 neutral. */
export type UseCaseTone = "d1" | "d2" | "d3" | "d4";

export type UseCaseIcon =
  | "badge" | "bars" | "bell" | "book" | "calendar" | "check" | "compass" | "database" | "edit"
  | "eye" | "gear" | "info" | "leaf" | "link" | "lock" | "map" | "message" | "org" | "people"
  | "pin" | "post" | "refresh" | "search" | "shop" | "swap" | "target" | "user";

/**
 * Text fields may wrap a label of the interface in double brackets — `[[Directory]]` —
 * so it reads as the word on the screen.
 */
export interface UseCaseStep {
  title: string;
  /** Where it happens in FABRIX: "Profile → Public view". */
  where: string;
  summary: string;
  how: string[];
  note: string;
}

export interface UseCase {
  id: string;
  role: UseCaseRole;
  code: string;
  title: string;
  lede: string;
  persona: { label: string; value: string; detail: string }[];
  challenge: string;
  solution: string;
  steps: UseCaseStep[];
  chainTitle: string;
  chain: { icon: UseCaseIcon; tone: UseCaseTone; name: string; does: string; detail: string }[];
  gains: { icon: UseCaseIcon; tone: UseCaseTone; title: string; detail: string }[];
}
