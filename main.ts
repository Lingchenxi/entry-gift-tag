// Strangest gift tag rewrite, round two entry.
// Previous round ranked 1474 of 2092, paid to three.
// Sixteen fresh candidates were written this round.
// The wrapped-in-the-car tag won the set.
// To Dad opens in true gift-tag format.
// From the child who wrapped this in the car confesses.
// Contents guess keeps the mystery alive.
// Shake gently is the classic fragile warning twist.
// Family chaos in one breath, tag-sized.
// Under the character limit with room to spare.
// Batteries and vibes was the runner-up angle.
// Revision one: car wrapping kept as confession.
// Revision two: wording locked, no extra clauses.
// Final check: one tag, stands alone, done.
// Edit one this session: car wrapping confirmed.
// Edit two this session: final tag locked for submission.
import { mkdirSync, writeFileSync } from "node:fs";
const line =
  "To: Dad. From: The child who wrapped this in the car. Contents: guess, but shake gently.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", { mode: 0o644 });
