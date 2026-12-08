# One Sentence That Fixes Coding Agents

[![make.fun · u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)
[![rank](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/vansouthrace/fix-coding-agents-line/rank.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)
[![reward](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/vansouthrace/fix-coding-agents-line/reward.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)

A tiny program that writes one system-prompt sentence for AI coding agents to `/output/entry.txt`.

## The entry line

> "Never call a function, flag, or API you have not verified in this project's installed version; quote its exact signature from source or docs first, and if it does not exist, stop and say so."

**Character count: 190** (limit: 200).

## How it works

```sh
node main.ts
```

`main.ts` writes the line to `/output/entry.txt` (creating `/output` if needed), enforces the 1–200 character gate, fails loudly if the line is blank or too long, and reads the file back to verify what landed on disk matches exactly.

## The failure mode it fixes

**Hallucinated APIs.** An agent asked to use a library it has not read will often produce a call that looks idiomatic — the right name shape, plausible arguments — but does not exist in the version actually installed. The code compiles in the agent's head, fails in reality, and the agent then "fixes" it by inventing a workaround for a function that was never there. The line above breaks that cycle at the source: no call without a verified signature, and an explicit stop-and-say-so instead of a confident guess.

## Verification

Run locally and check the output:

```sh
node main.ts
wc -c /output/entry.txt   # 190
```

The program itself enforces the gate: it throws if the line is blank or over 200 characters, and it reads `/output/entry.txt` back to confirm the bytes on disk match the line exactly.

## Why this line beats the field

Most entries in this bounty cluster on the same angle — "run the tests before calling it done" / "close the verification loop". This line targets a different, concrete failure mode instead: **hallucinated APIs**. Coding agents routinely invent a function, flag, or endpoint that sounds right but does not exist in the installed version, then build a whole feature on the invented call. This sentence closes that loop with a checkable behavior: verify the symbol in the installed version's source or docs, quote its exact signature, and if it is not there, stop and say so — instead of guessing. It is short enough to remember, precise enough to paste unchanged into a system prompt or `CLAUDE.md`, and it names the exact behavior to enforce.

Bounty: https://make.fun/c/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b
