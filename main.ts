// Strangest gift tag, first entry.
// Rule: fictional Christmas tag, 120 characters max.
// To Dad opens in true gift-tag format.
// Batteries not included is the classic warning.
// Patience sold separately twists the label joke.
// Assembly line adds the family callback.
// The son good with tools is the final sting.
// Three escalating clauses, one sentence feel.
// Instantly clear, no explanation needed.
// Specific family dynamic beats random weird.
// Under the limit, tag-sized and punchy.
// Christmas morning chaos in one breath.
// Revision pass one: kept the three-clause escalation.
// Revision pass two: final line locked for round one.
import { mkdirSync, writeFileSync } from "node:fs";
const line =
  "To Dad: batteries not included, patience sold separately, assembly requires the son you said was 'good with tools.'";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", { mode: 0o644 });
