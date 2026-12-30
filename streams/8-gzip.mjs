import { createReadStream, createWriteStream } from "node:fs";
import { stat } from "node:fs/promises";
import { pipeline } from "node:stream/promises";
import { createGzip } from "node:zlib";

const start = performance.now();

await pipeline(
  createReadStream("output/big.tmp"),
  createGzip(),
  createWriteStream("output/big.tmp.gz"),
);

const { size } = await stat("output/big.tmp.gz");
const peak = Math.round(process.resourceUsage().maxRSS / 1024);
const ms = Math.round(performance.now() - start);
console.log(`gz ${size} bytes, peak ${peak} MB, ${ms} ms`);
