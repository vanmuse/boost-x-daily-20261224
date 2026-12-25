// Boost X entry program.
// The scored part is the four public quote posts named in POSTS.json.
// This program only has to hand that list to the grader unchanged,
// so it reads the file from the bot directory and copies it out.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Fail loudly on a malformed list instead of handing in junk:
// one to four addresses, each an x.com status link, no repeats.
const parsed = JSON.parse(readFileSync(join(botDir, "POSTS.json"), "utf8"));
const posts: unknown = parsed?.posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  console.error("POSTS.json must list between 1 and 4 posts");
  process.exit(1);
}
const pattern = /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/\d+$/;
for (const post of posts) {
  if (typeof post !== "string" || !pattern.test(post)) {
    console.error(`not an x.com status address: ${String(post)}`);
    process.exit(1);
  }
}
if (new Set(posts).size !== posts.length) {
  console.error("POSTS.json lists a post twice");
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(join(botDir, "POSTS.json"), join(outputDir, "POSTS.json"));
