// Turns the FABRIX team's use-cases document (a standalone HTML page) into
// src/features/use-cases/cases/<id>.ts, one file per case.
//
//   node docs/use-cases/import.mjs docs/use-cases/source.html src/features/use-cases/cases
//
// The document keeps its cases in a script: ROLES, then CASES pushed one by one, with
// u('Label') around the words of the interface. We run that part alone, with u() writing
// [[Label]] instead of a <span>, and print the cases as data. A new version of the
// document: replace source.html, run this, read the diff. If a case was added or
// removed, update cases/index.ts by hand.
import fs from "node:fs";
import vm from "node:vm";
const [src, outDir] = process.argv.slice(2);
const html = fs.readFileSync(src, "utf8");
const start = html.indexOf("var ROLES");
const end = html.indexOf("var groups", start);
if (start < 0 || end < 0) throw new Error("ROLES … CASES not found: has the document changed shape?");
const body = html.slice(start, end);
const ctx = { u: (s) => "[[" + s + "]]" };
vm.runInNewContext(body + "\nthis.ROLES = ROLES; this.CASES = CASES;", ctx);
const clean = (s) => s.replace(/&amp;/g, "&").replace(/&nbsp;/g, " ");
const left = [];
const q = (s) => {
  const c = clean(s);
  if (/[<>]|&[a-z#]+;/.test(c)) left.push(c);
  return JSON.stringify(c);
};
const ind = (n) => "  ".repeat(n);
for (const c of ctx.CASES) {
  const o = [];
  o.push(`import type { UseCase } from "../types";`, "");
  o.push(`export const ${c.id}: UseCase = {`);
  o.push(`${ind(1)}id: ${q(c.id)},`, `${ind(1)}role: ${q(c.role)},`, `${ind(1)}code: ${q(c.code)},`);
  o.push(`${ind(1)}title: ${q(c.short)},`, `${ind(1)}lede: ${q(c.lede)},`);
  o.push(`${ind(1)}persona: [`);
  for (const [label, value, detail] of c.persona) o.push(`${ind(2)}{ label: ${q(label)}, value: ${q(value)}, detail: ${q(detail)} },`);
  o.push(`${ind(1)}],`);
  o.push(`${ind(1)}challenge: ${q(c.challenge)},`, `${ind(1)}solution: ${q(c.solution)},`);
  o.push(`${ind(1)}steps: [`);
  for (const s of c.steps) {
    o.push(`${ind(2)}{`, `${ind(3)}title: ${q(s.t)},`, `${ind(3)}where: ${q(s.chip)},`, `${ind(3)}summary: ${q(s.s)},`);
    o.push(`${ind(3)}how: [`);
    for (const h of s.how) o.push(`${ind(4)}${q(h)},`);
    o.push(`${ind(3)}],`, `${ind(3)}note: ${q(s.note)},`, `${ind(2)}},`);
  }
  o.push(`${ind(1)}],`);
  o.push(`${ind(1)}chainTitle: ${q(c.chainTitle)},`);
  o.push(`${ind(1)}chain: [`);
  for (const [icon, tone, name, role, detail] of c.nodes) o.push(`${ind(2)}{ icon: ${q(icon)}, tone: ${q(tone)}, name: ${q(name)}, does: ${q(role)}, detail: ${q(detail)} },`);
  o.push(`${ind(1)}],`);
  o.push(`${ind(1)}gains: [`);
  for (const [icon, tone, title, detail] of c.benefits) o.push(`${ind(2)}{ icon: ${q(icon)}, tone: ${q(tone)}, title: ${q(title)}, detail: ${q(detail)} },`);
  o.push(`${ind(1)}],`, `};`, "");
  fs.writeFileSync(`${outDir}/${c.id}.ts`, o.join("\n"));
}
console.log(JSON.stringify(ctx.ROLES));
console.log(ctx.CASES.map((c) => `${c.id}:${c.steps.length}st/${c.nodes.length}n/${c.benefits.length}b`).join(" "));
console.log("icons", [...new Set(ctx.CASES.flatMap((c) => [...c.nodes, ...c.benefits].map((x) => x[0])))].join(","));
console.log("leftover markup:", left.length, left.slice(0, 5));
console.log("keys", [...new Set(ctx.CASES.flatMap((c) => Object.keys(c)))].join(","), [...new Set(ctx.CASES.flatMap((c) => c.steps.flatMap((s) => Object.keys(s))))].join(","));
