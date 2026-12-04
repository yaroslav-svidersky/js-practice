import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { take } from "./take.mjs";

describe("take", () => {
  test("gives the first count values in order", () => {
    const result = [...take([10, 20, 30, 40], 2)];
    assert.deepEqual(result, [10, 20]);
  });

  test("if there are fewer values then count, it returns all of them and finishes", () => {
    const result = [...take([10, 20, 30], 4)];
    assert.deepEqual(result, [10, 20, 30]);
  });

  test("when count is 0, it returns nothing", () => {
    const result = [...take(["a", "b", "c"], 0)];
    assert.deepEqual(result, []);
  });

  test("works with an infinite source", () => {
    function* naturals() {
      let n = 1;
      while (true) {
        yield n;
        n += 1;
      }
    }

    const result = [...take(naturals(), 3)];
    assert.deepEqual(result, [1, 2, 3]);
  });

  test("takes no more values from the source than are needed", () => {
    let produced = 0;
    function* source() {
      while (true) {
        produced += 1;
        yield produced;
      }
    }

    const result = [...take(source(), 2)];
    assert.deepEqual(result, [1, 2]);
    assert.equal(produced, 2);
  });

  test("takes nothing from the source when count is 0", () => {
    let produced = 0;
    function* source() {
      while (true) {
        produced += 1;
        yield produced;
      }
    }

    const result = [...take(source(), 0)];
    assert.deepEqual(result, []);
    assert.equal(produced, 0);
  });
});
