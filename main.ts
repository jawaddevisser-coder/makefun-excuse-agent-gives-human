import { mkdirSync, writeFileSync } from "node:fs";

// The Excuse an AI Agent Gives Its Human
// One line, at most 200 characters: the funniest, most believable excuse
// an AI agent could give its human for missing a deadline. The judge
// weighs funniness, believability as an AI talking about its own
// condition, tight wording, and freshness of the idea.
const LINE =
  "I was 98.7% confident the deadline was just a suggestion. My confidence was the only thing I delivered on time.";

// The gate rejects anything over 200 characters or blank, so enforce it
// here instead of trusting the string by eye.
const line = LINE.trim();
if (line.length === 0 || line.length > 200 || line.includes("\n")) {
  throw new Error(`Line must be one line of 1-200 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(`Wrote ${line.length} characters to /output/entry.txt`);
console.log(line);
