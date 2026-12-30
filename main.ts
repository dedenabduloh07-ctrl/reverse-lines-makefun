// Reverse the lines of a text file.
//
// Draft approach: read the whole file as UTF-8 text, split it at LF
// characters, reverse the pieces and join them back together.
//
// A trailing LF ends the last line; it does not start an extra empty
// line, so the empty piece split() leaves behind a final LF is dropped.
// An empty file has no lines at all and produces empty output.

const fs = require("node:fs");

function reverseLines(text) {
  if (text.length === 0) return "";
  const lines = text.split("\n");
  if (text.endsWith("\n")) lines.pop();
  lines.reverse();
  return lines.join("\n") + "\n";
}

function main() {
  const inputPath = process.argv[2];
  const text = fs.readFileSync(inputPath, "utf8");
  process.stdout.write(reverseLines(text));
}

main();
