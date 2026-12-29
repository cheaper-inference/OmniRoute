/** Cleans long error texts with many separators, and prints the length of each result. */
import {
  redactErrorPaths,
  stripErrorStackTail,
  stripRecognizedErrorStackTail,
} from "../../../open-sse/utils/errorPathRedaction.ts";

const LENGTH = 150_000;
const long = (part: string) => part.repeat(Math.ceil(LENGTH / part.length)).slice(0, LENGTH);

const results = [
  redactErrorPaths(long("a/")),
  redactErrorPaths(long("a\\")),
  redactErrorPaths(long("'\\")),
  redactErrorPaths(long("GET /a,/b but ")),
  redactErrorPaths(`/home/a ${long("but ")} b/c`),
  stripErrorStackTail(long("\\n")),
  stripErrorStackTail(long("\\na@")),
  stripRecognizedErrorStackTail(long("\n")),
];
process.stdout.write(`RESULT ${JSON.stringify(results.map((text) => text.length))}\n`);
