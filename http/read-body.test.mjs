import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { Readable } from "node:stream";
import { readBody } from "./read-body.mjs";

describe("readBody", () => {
  test("joins all chunks into one string", async () => {
    const stream = Readable.from([Buffer.from("hel"), Buffer.from("lo")]);
    const body = await readBody(stream);
    assert.equal(body, "hello");
  });

  test("returns an empty string for an empty body", async () => {
    const stream = Readable.from([]);
    const body = await readBody(stream);
    assert.equal(body, "");
  });

  test("keeps a multi-byte character split between chunks", async () => {
    const bytes = Buffer.from("привет");
    const stream = Readable.from([bytes.subarray(0, 3), bytes.subarray(3)]);
    const body = await readBody(stream);
    assert.equal(body, "привет");
  });

  test("rejects when the stream fails", async () => {
    async function* brokenChunks() {
      yield Buffer.from("hel");
      throw new Error("connection lost");
    }
    const stream = Readable.from(brokenChunks());
    await assert.rejects(readBody(stream), { message: "connection lost" });
  });

  test("rejects with 413 when the body is larger than the limit", async () => {
    const stream = Readable.from([Buffer.from("hel"), Buffer.from("lo")]);
    await assert.rejects(readBody(stream, 4), {
      statusCode: 413,
      message: "body must not exceed 4 bytes",
    });
  });

  test("reads a body exactly at the limit", async () => {
    const stream = Readable.from([Buffer.from("hel"), Buffer.from("lo")]);
    const body = await readBody(stream, 5);
    assert.equal(body, "hello");
  });
});
