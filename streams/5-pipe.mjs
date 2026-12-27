import { createReadStream } from "node:fs";
import { Writable } from "node:stream";

const start = performance.now();
const source = createReadStream("output/big.tmp");
const slow = new Writable({
  write(chunk, encoding, next) {
    setTimeout(next, 1);
  },
});

function report(label) {
  const queue = Math.round(slow.writableLength / 1024 / 1024);
  const peak = Math.round(process.resourceUsage().maxRSS / 1024);
  const ms = Math.round(performance.now() - start);
  console.log(label, `queue ${queue} MB, peak ${peak} MB, ${ms} ms`);
}

source.pipe(slow);

source.on("end", () => {
  report("read end:");
  slow.end();
});
slow.on("finish", () => report("write finish:"));
