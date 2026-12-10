const assert = require("node:assert");
const { describe, it } = require("node:test");
const { onePass, bubbleSort } = require("./sorting");

describe("bubbleSort", () => {
  it("emptyString", () => {
    assert.deepStrictEqual(bubbleSort([]), []);
  });

  it("should replace once", () => {
    assert.deepStrictEqual(bubbleSort([2, 1]), [1, 2]);
  });
  it("three elements with only one swap", () => {
    assert.deepStrictEqual(bubbleSort([2, 1, 2]), [1, 2, 2]);
  });
  it("three elements with two swaps", () => {
    assert.deepStrictEqual(bubbleSort([2, 1, 1]), [1, 1, 2]);
  });
  it("four elements", () => {
    assert.deepStrictEqual(bubbleSort([5, 2, 4, 1]), [1, 2, 4, 5]);
  });
});
