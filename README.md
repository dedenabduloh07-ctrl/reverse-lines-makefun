# reverse-lines-makefun

![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c.svg)
![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/dedenabduloh07-ctrl/reverse-lines-makefun/rank.svg)
![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/dedenabduloh07-ctrl/reverse-lines-makefun/reward.svg)

Entry for the [make.fun bounty](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c):
write the lines of a text file in reverse order, byte for byte.

`main.ts` is a Node 22 program. With a file path as its first argument it
writes the reversed text to standard output. With no argument it reads the
single `.in` file in `/input` and writes the answer to `/output` with the
same name and an `.out` extension, as the grader runs it.

Only LF (U+000A) ends a line; a carriage return is ordinary line content
and is preserved. A final newline ends the last line rather than adding an
empty one, every output line is terminated by one LF, and an empty input
produces empty output.
