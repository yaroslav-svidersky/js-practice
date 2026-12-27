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

let total = 0;
let refused = 0;
slow.on("drain", () => source.resume());
source.on("data", (chunk) => {
  const ok = slow.write(chunk);
  total += 1;
  if (!ok) {
    source.pause();
    refused += 1;
  }
});
source.on("end", () => {
  report("read end:");
  console.log(`write() returned false ${refused} times of ${total}`);
  slow.end();
});
slow.on("finish", () => report("write finish:"));
