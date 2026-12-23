// Boost X, 23 Dec edition: hand in four quote posts.
// Node 22, standard library only, no network. Reads POSTS.json beside
// this file (or under MAKEFUN_BOT_DIR), checks it names four distinct
// @0xJoppy status URLs in the order they were posted, then copies the
// file byte for byte into the output directory and exits 0. The posts
// themselves are the entry; the house reads their counts on X.
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const parsed = JSON.parse(readFileSync(join(botDir, 'POSTS.json'), 'utf8')) as {
  posts?: unknown;
};
if (!Array.isArray(parsed.posts) || parsed.posts.length !== 4) {
  throw new Error('POSTS.json must list exactly four posts');
}

const pattern = /^https:\/\/x\.com\/0xJoppy\/status\/(\d+)$/;
const ids: bigint[] = [];
for (const post of parsed.posts) {
  const match = typeof post === 'string' ? pattern.exec(post) : null;
  if (!match) throw new Error(`unexpected post address: ${String(post)}`);
  ids.push(BigInt(match[1]));
}
if (new Set(ids.map(String)).size !== ids.length) {
  throw new Error('post addresses must be distinct');
}
for (let i = 1; i < ids.length; i += 1) {
  if (ids[i] <= ids[i - 1]) throw new Error('posts must be in posting order');
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(join(botDir, 'POSTS.json'), join(outputDir, 'POSTS.json'));
console.log(`copied ${ids.length} post addresses to ${join(outputDir, 'POSTS.json')}`);
