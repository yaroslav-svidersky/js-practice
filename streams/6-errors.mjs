import { createReadStream } from "node:fs";
import { Writable } from "node:stream";
import { pipeline } from "node:stream/promises";

const mode = process.argv[2];
const source = createReadStream("output/nope.tmp");
const target = new Writable({
  write(chunk, encoding, next) {
    next();
  },
});
target.on("finish", () => console.log("target finish"));

if (mode === "pipe") {
  source.on("error", (err) => console.log("source error:", err.code));
  source.pipe(target);
}

if (mode === "pipeline") {
  try {
    await pipeline(source, target);
    console.log("done");
  } catch (err) {
    console.log("caught", err.code);
  }
}

setTimeout(() => {
  console.log("target destroyed:", target.destroyed);
}, 500);
