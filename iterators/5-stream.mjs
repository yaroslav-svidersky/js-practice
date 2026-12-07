import { Readable } from "node:stream";
import { EventEmitter } from "node:events";

const letters = Readable.from(["a", "b"]);
console.log(
  letters instanceof EventEmitter,
  typeof letters[Symbol.asyncIterator],
);
for await (const chunk of letters) {
  console.log("chunk", chunk);
}
for await (const chunk of letters) {
  console.log("again", chunk);
}
console.log("loops finished");

const words = Readable.from(["hel", "lo"]);
words.on("data", (chunk) => console.log("data", chunk));
words.on("end", () => console.log("end"));
console.log("subscribed");

const silent = Readable.from(["x"]);
silent.on("end", () => console.log("silent end"));
