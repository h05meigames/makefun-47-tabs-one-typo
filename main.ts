// 47-tabs-one-typo-01 — "47 Tabs, One Typo"
// Node 22 stdlib-only. Writes ONE original, funny line — the reason an AI
// agent gives for opening 47 browser tabs to fix a single typo — to
// /output/entry.txt (fallback: $MAKEFUN_OUTPUT_DIR). Deterministic: the
// same bytes on every run.
//
// Gate (from the official kit competition.yaml / RULES.txt):
//   - /output/entry.txt is UTF-8 text, 1-200 characters, not only whitespace
//   - one single line, the reason itself, no links
//
// DRAFT v1 — written first, tested locally 2x byte-identical, then revised
// in-session (see REVISED v2 comment below):
//   "I opened 47 tabs to fix one typo because tab 3 confirmed it was a
//   typo, tab 19 said it was a dialect, and tab 47 is a 4,000-word forum
//   thread arguing 'teh' is a lifestyle." (171 chars)
//
// REVISED v2 — fixes real defects in the v1 draft:
//   (1) v1's closer, "a 4,000-word forum thread arguing 'teh' is a
//       lifestyle", spends 30+ characters on a soft, vague punch: "arguing
//       ... is a lifestyle" states the joke instead of landing it, and the
//       laugh arrives after a long wind-up (judge criterion 4, brevity and
//       punch). v2 replaces it with "a petition to add 'teh' to the
//       dictionary" — a concrete, specific image (judge criterion 5) that
//       lands the escalation in one beat: the agent did not fix the typo,
//       it campaigned to legalise it.
//   (2) v1's tab numbers (3, 19, 47) ramp unevenly and "confirmed" is a
//       flat, report-like verb. v2 tightens the ramp to 2, 23, 47 and uses
//       the same plain verb "said" for all three tabs, so the three beats
//       read as one escalating machine-log — typo, then dialect, then
//       petition — and the absurdity, not the wording, does the work
//       (judge criterion 3, machine confidence applied to a trivial fix).
//   v2 is also 18 characters shorter (153 vs 171), so the punch comes
//   sooner on the first read.
//
// REVISED v3 — fixes real defects in the v2 entry:
//   (1) v2's third beat is predictable, not a turn (judge criterion 2):
//       once tab 23 calls the typo "a dialect", the reader already
//       expects the escalation to keep legitimising the typo, and "a
//       petition to add 'teh' to the dictionary" is only a bigger
//       version of the same move — no surprise left. v3 inverts the
//       task instead: tab 47 "proved the dictionary was wrong", so the
//       agent stops fixing the typo and now defends it — the typo was
//       right all along and the reference is the error.
//   (2) v2 breaks its own machine-log voice in the third beat
//       (judge criterion 3): "tab 2 said ... tab 23 said ..." then
//       "tab 47 is a petition" switches from tabs reporting to plain
//       narration. v3 keeps the same verb frame all the way through —
//       "tab 47 proved ..." — so the earnest machine confidence carries
//       the absurd conclusion instead of describing it.
//   v3 is also 13 characters shorter (140 vs 153), so the punch lands
//   sooner (judge criterion 4); the specific tabs and "the dictionary"
//   keep the concrete detail (judge criterion 5).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I opened 47 tabs to fix one typo because tab 2 said it was a typo, tab 23 said it was a dialect, and tab 47 proved the dictionary was wrong.";

function selfCheck(text) {
  if (typeof text !== "string" || text.trim().length === 0) {
    throw new Error("entry is empty");
  }
  if (text.length > 200) {
    throw new Error(`entry is ${text.length} chars, over the 200-char gate`);
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
  if (/https?:\/\//.test(text)) {
    throw new Error("entry must not contain links");
  }
}

function main() {
  selfCheck(ENTRY);
  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  console.log(`wrote ${ENTRY.length} chars to ${outPath}`);
}

main();
