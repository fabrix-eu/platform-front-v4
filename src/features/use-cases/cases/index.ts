import { z } from "zod";
import type { UseCase, UseCaseRole } from "../types";
import { f1 } from "./f1";
import { f2 } from "./f2";
import { f3 } from "./f3";
import { f4 } from "./f4";
import { f5 } from "./f5";
import { f6 } from "./f6";
import { o1 } from "./o1";
import { o2 } from "./o2";
import { o3 } from "./o3";
import { o4 } from "./o4";
import { o5 } from "./o5";
import { o6 } from "./o6";
import { o7 } from "./o7";
import { v1 } from "./v1";
import { v2 } from "./v2";
import { v3 } from "./v3";

/**
 * The use cases, in reading order. The text comes as is from the FABRIX team's
 * document (docs/use-cases/source.html); docs/use-cases/import.mjs regenerates
 * these files, one per case, from a new version of it.
 */
export const USE_CASES: UseCase[] = [o1, o2, o3, o4, o5, o6, o7, f1, f2, f3, f4, f5, f6, v1, v2, v3];

export const USE_CASE_ROLES: { key: UseCaseRole; label: string }[] = [
  { key: "org", label: "Organisation" },
  { key: "fac", label: "Facilitator" },
  { key: "view", label: "Viewer" },
];

export const useCaseIdSchema = z.enum(USE_CASES.map((c) => c.id) as [string, ...string[]]);

export const useCaseFor = (id: string) => USE_CASES.find((c) => c.id === id);

export const casesOf = (role: UseCaseRole) => USE_CASES.filter((c) => c.role === role);

export const roleLabel = (role: UseCaseRole) => USE_CASE_ROLES.find((r) => r.key === role)?.label ?? "";

export function neighbours(id: string) {
  const index = USE_CASES.findIndex((c) => c.id === id);
  return { previous: USE_CASES[index - 1], next: USE_CASES[index + 1] };
}
