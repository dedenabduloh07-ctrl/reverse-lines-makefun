// Reverse the lines of a text file, byte for byte.
//
// The work is done on the raw bytes rather than on decoded text, so every
// character survives exactly as it arrived: a byte-order mark at the start
// of the file, carriage returns inside a line, NUL and other control
// characters, combining marks and characters outside the basic plane are
// all just bytes that belong to some line. Only the LF byte (0x0A) ends a
// line; nothing else is treated as a line ending, and nothing is trimmed.
//
// Line boundaries follow the brief: lines are separated by a single LF and
// the output ends with a final LF after the last line. A newline at the end
// of the input therefore ends the last line instead of starting an extra
// empty one, while a last line with no newline after it is still a line
// and gains its LF in the output. An empty input produces empty output.
//
// Two ways of running are supported. With a file path as the first
// command-line argument, the reversed bytes go to standard output, as the
// brief describes. With no argument, the program reads the one file in
// /input and writes the answer to /output under the same name with an
// .out extension, which is how the grader runs it.

const fs = require("node:fs");
const path = require("node:path");

const LF = 0x0a;

// Return a new Buffer holding the input's lines in reverse order, each
// line followed by one LF. The result is exactly as long as the input,
// or one byte longer when the input does not end with a newline.
function reverseLines(input) {
  if (input.length === 0) {
    return Buffer.alloc(0);
  }

  // Record where each line starts. A line starts at the beginning of the
  // file and just after every LF, except that an LF in the very last
  // position ends the final line and starts nothing after it.
  const starts = [0];
  let newlineAt = input.indexOf(LF);
  while (newlineAt !== -1) {
    if (newlineAt + 1 < input.length) {
      starts.push(newlineAt + 1);
    }
    newlineAt = input.indexOf(LF, newlineAt + 1);
  }

  // The last line ends at the final LF when the file has one, and at the
  // end of the file when it does not. Every earlier line ends just before
  // the LF that precedes the next line's start.
  const endsWithNewline = input[input.length - 1] === LF;
  const lastLineEnd = endsWithNewline ? input.length - 1 : input.length;

  const output = Buffer.alloc(input.length + (endsWithNewline ? 0 : 1));
  let written = 0;
  for (let i = starts.length - 1; i >= 0; i--) {
    const start = starts[i];
    const end = i + 1 < starts.length ? starts[i + 1] - 1 : lastLineEnd;
    input.copy(output, written, start, end);
    written += end - start;
    output[written] = LF;
    written += 1;
  }
  return output;
}

// Write every byte to standard output, looping because a single write to
// a pipe is allowed to accept only part of a large buffer.
function writeAllToStdout(buffer) {
  let offset = 0;
  while (offset < buffer.length) {
    offset += fs.writeSync(1, buffer, offset, buffer.length - offset);
  }
}

function main() {
  const inputPath = process.argv[2];
  if (inputPath !== undefined) {
    writeAllToStdout(reverseLines(fs.readFileSync(inputPath)));
    return;
  }

  // Grader mode: /input holds exactly one file, named <id>.in, and the
  // answer belongs in /output/<id>.out. The file is written synchronously
  // so it is complete before the program ends, even when it is empty.
  const names = fs.readdirSync("/input").filter((name) => name.endsWith(".in"));
  const name = names.length > 0 ? names[0] : fs.readdirSync("/input")[0];
  const answer = reverseLines(fs.readFileSync(path.join("/input", name)));
  fs.mkdirSync("/output", { recursive: true });
  fs.writeFileSync(path.join("/output", name.replace(/\.in$/, "") + ".out"), answer);
}

main();
