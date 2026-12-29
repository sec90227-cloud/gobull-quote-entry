import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const inputPath = join(here, "POST.json");

let raw: string;
try {
  raw = readFileSync(inputPath, "utf8");
} catch {
  throw new Error(`POST.json not found next to main.ts (expected at ${inputPath})`);
}

let data: unknown;
try {
  data = JSON.parse(raw);
} catch (err) {
  throw new Error(`POST.json is not valid JSON: ${(err as Error).message}`);
}

if (data === null || typeof data !== "object" || Array.isArray(data)) {
  throw new Error('POST.json must be a JSON object like {"url":"https://x.com/<user>/status/<id>"}');
}

const keys = Object.keys(data as Record<string, unknown>);
const extra = keys.filter((k) => k !== "url");
if (extra.length > 0) {
  throw new Error(`POST.json: unexpected field(s): ${extra.sort().join(", ")} (only "url" is allowed)`);
}

const url = (data as Record<string, unknown>).url;
if (typeof url !== "string" || url.length === 0) {
  throw new Error('POST.json: "url" must be a non-empty string');
}

// X post URL: https://x.com/<handle>/status/<numeric id>
// Handle: 1-15 chars, letters/digits/underscore. No query, fragment, or trailing slash.
const pattern = /^https:\/\/x\.com\/[A-Za-z0-9_]{1,15}\/status\/\d+$/;
if (!pattern.test(url)) {
  throw new Error(
    `POST.json: invalid X post url "${url}" — expected https://x.com/<handle>/status/<numeric id> with no query string or trailing slash`,
  );
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "POST.json");
// Deterministic output: fixed key order, compact JSON, single trailing newline, no timestamps.
const output = JSON.stringify({ url }) + "\n";
writeFileSync(outputPath, output, "utf8");
process.stdout.write(output);
