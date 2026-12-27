// Balanced brackets checker.
// Reads every .in file in the input directory (one UTF-8 text file of
// lines per test) and writes the matching .out file with one verdict
// per line: "true" when the line's brackets are balanced, else "false".
// Only the six characters ( ) [ ] { } count; everything else is ignored.
// A line passes when every bracket opened on it is closed later on the
// same line, in reverse order of opening. The empty line passes.

import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "fs";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const OPEN = new Set(["(", "[", "{"]);
const MATCH: Record<string, string> = { ")": "(", "]": "[", "}": "{" };

function isBalanced(line: string): boolean {
  const stack: string[] = [];
  for (const ch of line) {
    if (OPEN.has(ch)) {
      stack.push(ch);
    } else if (ch in MATCH) {
      if (stack.pop() !== MATCH[ch]) return false;
    }
    // every other character is ignored
  }
  return stack.length === 0;
}

function verdicts(text: string): string {
  if (text === "") return "";
  const lines = text.split("\n");
  // A trailing newline terminates the last line; it does not add one.
  if (lines[lines.length - 1] === "") lines.pop();
  return (
    lines
      .map((line) => (isBalanced(line.replace(/\r$/, "")) ? "true" : "false"))
      .join("\n") + "\n"
  );
}

mkdirSync(outputDir, { recursive: true });
for (const name of readdirSync(inputDir).sort()) {
  if (!name.endsWith(".in")) continue;
  const text = readFileSync(`${inputDir}/${name}`, "utf8");
  writeFileSync(`${outputDir}/${name.slice(0, -3)}.out`, verdicts(text), {
    mode: 0o644,
  });
}
