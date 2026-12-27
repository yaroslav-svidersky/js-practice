import { createReadStream } from "node:fs";
import { readFile } from "node:fs/promises";

const mode = process.argv[2];
const start = performance.now();

function report(label) {
  const peak = Math.round(process.resourceUsage().maxRSS / 1024);
  const ms = Math.round(performance.now() - start);
  console.log(label, `peak ${peak} MB`, `${ms} ms`);
}

if (mode === "small") {
  for await (const chunk of createReadStream("output/small.tmp")) {
    console.log(chunk.length);
  }
}

if (mode === "whole") {
  report("before");
  const data = await readFile("output/big.tmp");
  report(`read ${data.length} bytes`);
}

if (mode === "stream") {
  report("before");
  let size = 0;
  for await (const chunk of createReadStream("output/big.tmp")) {
    size += chunk.length;
  }
  report(`read ${size} bytes`);
}

if (mode === "missing") {
  const stream = createReadStream("output/nope.tmp");
  stream.on("data", (chunk) => console.log(chunk.length));
  stream.on("error", (err) => console.log("cannot read: ", err.code));
  console.log("after createReadStream");
}

if (mode === "missing-await") {
  try {
    for await (const chunk of createReadStream("output/nope.tmp")) {
      console.log(chunk.length);
    }
    console.log("after createReadStream");
  } catch (err) {
    console.log("caught", err.code);
  }
}
