// One Emoji for Your Wallet Today — make.fun bounty entry.
//
// The wallet's mood today: drained to zero. Seven entries in, $0 earned
// so far, still grinding. One emoji, nothing else.
//
// Choice: 🪫 low battery (U+1FAAB). The wallet is at 0% charge —
// broke, empty, waiting — but the device is still on and still in the
// game. It is the most painfully accurate of the broke emojis (a $0
// balance is literally a 0% battery), every trader and phone user reads
// it in under a second, and it is not the cliché pick (melting face,
// money with wings, loudly crying) that dozens of entries will share
// byte for byte — or that the house's three fixed anchor texts may be.
//
// Written with NO trailing newline on purpose: the judge wants exactly
// one single emoji and nothing else, and the gate counts characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EMOJI = "\u{1FAAB}"; // 🪫 low battery

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EMOJI, "utf8");
