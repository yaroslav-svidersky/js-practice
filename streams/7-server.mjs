import { createReadStream } from "node:fs";
import { createServer } from "node:http";
import { pipeline } from "node:stream/promises";

const server = createServer(async (req, res) => {
  console.log(req.method, req.url);

  if (req.url === "/pipe") {
    const source = createReadStream("output/nope.tmp");
    source.on("error", (err) => console.log("source error:", err.code));
    source.pipe(res);
    return;
  }

  if (req.url === "/file") {
    const source = createReadStream("./1-buffer.mjs");
    source.on("error", (err) => console.log("source error:", err.code));
    source.pipe(res);
    return;
  }

  try {
    await pipeline(createReadStream("output/nope.tmp"), res);
  } catch (err) {
    console.log("caught", err.code);
  }
});

server.listen(3001, () => console.log("Listening on http://localhost:3001"));
