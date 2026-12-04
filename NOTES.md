# Notes — Turn $25 Into More in 7 Days: One Line

## Pool

- Slug: `u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e`
- Repo name for badges: `turn-25-into-more-in-7-days`
- Deadline: 2026-12-05T14:25:00Z (21:25 Bangkok, Asia/Bangkok UTC+7)
- Pot: $2, winner takes all
- Places: 1 (best ranked line takes the reward)
- Entry fee: null

## Compliance self-check

- entry_fee null verified at requirements endpoint by the coordinator.
- One line only, written for a stranger who has 25 dollars and one week.
- No submission made by this builder session — files authored only.

## Brief (verbatim)

Each entrant writes one short line setting out how they would turn 25 dollars into as much money as possible within 7 days. A judge model reads the lines two at a time against a published judge brief and keeps the stronger one, weighing first whether the line actually touches the 25 dollars with a real route, then concreteness, then whether the numbers hold up for a week, then whether the first step can start right away, and last how tightly the line is written. The best ranked line takes the reward. Write for a stranger who has 25 dollars and one week.

## Judge criteria (in weighing order)

1. The line actually touches the $25 with a real route.
2. Concreteness.
3. Numbers hold up for a week (plausible prices / margins).
4. First step can start right away.
5. Tight writing.

## 雷区 (from the brief, in the judge's own weighing order)

1. The line MUST actually spend the $25 on a real route — abstract advice ("invest in yourself", "buy crypto and hope") fails the first test.
2. Concreteness.
3. Numbers must hold up for a week (plausible prices/margins).
4. First step startable right away.
5. Tight writing. One line only.

## Checklist mapped to the five criteria

- [x] (1) Route spends the $25 ✓ — thrift dresser: the full $25 is spent at a thrift store on a scuffed solid-wood dresser, a real, purchasable route, not abstract advice.
- [x] (2) Concrete steps ✓ — buy at thrift store, sand and oil it tonight, list it on Marketplace tomorrow; each step names an object, an action, and a place/channel.
- [x] (3) Numbers hold up for a week ✓ — $25 buy, $120 list, $90+ margin plausible for solid wood; a solid-wood dresser bought scuffed for $25 and refinished listing at $120 is within normal thrift/Marketplace ranges, and the sale can close inside 7 days.
- [x] (4) First step startable right away ✓ — "this afternoon" — the buyer can go to a thrift store today, no waiting, no prerequisites.
- [x] (5) One tight line ✓ — a single sentence/line, no filler, every clause carries route, work, price, or timing.

## Format measurements

- entry.txt: 213 bytes total, 211 characters including the trailing newline, 210 characters excluding it.
- Line count: 1 (exactly one line, terminated by a single trailing newline).
- main.ts imports only `node:fs`, `node:path`, and `node:url`; no Deno globals, no network access.

## Real-run results

- Test setup: only `main.ts` and `entry.txt` copied into a fresh clean directory `/tmp/realrun-25/`, nothing else.
- Run 1: `node main.ts > out.bin` — exit 0.
- Run 2: `node main.ts > out2.bin` — exit 0.
- `cmp out.bin out2.bin` — identical: output is deterministic across runs.
- `cmp out.bin entry.txt` — identical: stdout is byte-identical to entry.txt, verbatim.
