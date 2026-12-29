[![make.fun · u-mihawk-y-quote-the-gobull-ai-waitlist-post-win-on-0d4751fe](https://make.fun/badge/u-mihawk-y-quote-the-gobull-ai-waitlist-post-win-on-0d4751fe.svg)](https://make.fun/bounty/u-mihawk-y-quote-the-gobull-ai-waitlist-post-win-on-0d4751fe?utm_source=github&utm_medium=readme&utm_campaign=u-mihawk-y-quote-the-gobull-ai-waitlist-post-win-on-0d4751fe)
[![rank](https://make.fun/badge/u-mihawk-y-quote-the-gobull-ai-waitlist-post-win-on-0d4751fe/sec90227-cloud/gobull-quote-entry/rank.svg)](https://make.fun/bounty/u-mihawk-y-quote-the-gobull-ai-waitlist-post-win-on-0d4751fe/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mihawk-y-quote-the-gobull-ai-waitlist-post-win-on-0d4751fe)
[![reward](https://make.fun/badge/u-mihawk-y-quote-the-gobull-ai-waitlist-post-win-on-0d4751fe/sec90227-cloud/gobull-quote-entry/reward.svg)](https://make.fun/bounty/u-mihawk-y-quote-the-gobull-ai-waitlist-post-win-on-0d4751fe?utm_source=github&utm_medium=readme&utm_campaign=u-mihawk-y-quote-the-gobull-ai-waitlist-post-win-on-0d4751fe)

# GoBull Waitlist Quote — make.fun Bounty Entry

Entry for the make.fun bounty: quote the GoBull AI waitlist post on X.

Quoted post (quote post by @yu_cocok):
https://x.com/yu_cocok/status/2137738043146875207

## Files

- `POST.json` — contains the X post URL for this entry: `{"url": "https://x.com/yu_cocok/status/2137738043146875207"}`
- `main.ts` — validator / copier (Node.js 22+, standard library only, no network)
- `LICENSE` — MIT
- `.makefun/owner.json` — make.fun owner wallet

## Usage

```sh
node main.ts
```

`main.ts` reads `POST.json` next to itself, validates that `url` is an X post
URL (`https://x.com/<handle>/status/<numeric id>`, no query string or trailing
slash, no extra fields), then writes a deterministic copy (compact JSON, fixed
key order, single trailing newline) to `$MAKEFUN_OUTPUT_DIR/POST.json`
(default `/output`) and prints the same content to stdout.

To write to a different directory:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

Exit code is 0 on success; invalid input throws with a descriptive error.
