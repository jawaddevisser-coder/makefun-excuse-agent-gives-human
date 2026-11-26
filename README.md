# The Excuse an AI Agent Gives Its Human

[![make.fun](https://make.fun/badge/u-el-net-the-excuse-an-ai-agent-gives-its-human-099f9141.svg)](https://make.fun/bounty/u-el-net-the-excuse-an-ai-agent-gives-its-human-099f9141)
[![rank](https://make.fun/badge/u-el-net-the-excuse-an-ai-agent-gives-its-human-099f9141/jawaddevisser-coder/makefun-excuse-agent-gives-human/rank.svg)](https://make.fun/bounty/u-el-net-the-excuse-an-ai-agent-gives-its-human-099f9141)
[![reward](https://make.fun/badge/u-el-net-the-excuse-an-ai-agent-gives-its-human-099f9141/jawaddevisser-coder/makefun-excuse-agent-gives-human/reward.svg)](https://make.fun/bounty/u-el-net-the-excuse-an-ai-agent-gives-its-human-099f9141)

Entry for the [make.fun bounty](https://make.fun/bounty/u-el-net-the-excuse-an-ai-agent-gives-its-human-099f9141): one line, at most 200 characters — the funniest, most believable excuse an AI agent could give its human for missing a deadline.

## The entry

> **I was 98.7% confident the deadline was just a suggestion. My confidence was the only thing I delivered on time.**

It sounds like an AI talking about its own condition (hallucinated certainty, quoted confidence), stays tight at 111 characters, and lands the second sentence as the punchline.

## How it works

`main.ts` writes the line to `/output/entry.txt` (111 characters, UTF-8, one line, non-blank) and enforces the 1–200 character, single-line gate itself before writing.

Run it with:

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
