// Star Catcher video entry for make.fun's "The agent builds a game from one prompt" bounty.
//
// What this program does (Node 22, standard library only): it copies POST.json from the
// repository root into the output directory, where the bounty gate reads it. The entry itself
// is the post on X: a short vertical video that shows one prompt, an AI agent building the
// Star Catcher browser game from it (game/index.html in this repository) and the finished
// game running, closing with make.fun's referral end card and my referral code. POST.json
// names that post; the house reads the post's views and interactions from X itself, so
// nothing written here about the post is scored.
//
// POST.json ships with a placeholder address until the video is posted; replace its url with
// the real post address (https://x.com/<handle>/status/<id>) before submitting.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in for the
// repository and output mounts:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const POST_FILE = 'POST.json';
const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Fail loudly on a malformed POST.json instead of handing the gate a file it cannot read:
// the file must be one JSON object whose url names the X post this entry stands on.
function readPostFile(path: string): string {
  const raw = readFileSync(path, 'utf8');
  const parsed: unknown = JSON.parse(raw);
  if (typeof parsed !== 'object' || parsed === null || typeof (parsed as { url?: unknown }).url !== 'string') {
    throw new Error('POST.json is not a JSON object with a string "url"');
  }
  return raw;
}

mkdirSync(outputDir, { recursive: true });
try {
  readPostFile(join(botDir, POST_FILE));
  copyFileSync(join(botDir, POST_FILE), join(outputDir, POST_FILE));
} catch (err) {
  console.error(`could not copy ${POST_FILE} from ${botDir}: ${(err as Error).message}`);
  process.exit(1);
}
