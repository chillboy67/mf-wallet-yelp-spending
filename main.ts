// Entry for make.fun bounty u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd.
// One line, written verbatim to entry.txt; deterministic, no external
// references.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });

const line =
  "1/5 stars. He feeds me receipts, starves me before payday, then acts surprised when the card declines at a place called 'Treat Yourself Tuesdays.'";

writeFileSync(outDir + '/entry.txt', line);

// The coins have started a support group. The loyalty card leads it.
