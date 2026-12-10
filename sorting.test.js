const assert = require("node:assert");
const { describe, it } = require("node:test");
const { onePass } = require("./sorting");

describe("onePass", () => {
  it("emptyString", () => {
    assert.deepStrictEqual(onePass([]), []);
  });

  it("should replace once", () => {
    assert.deepStrictEqual(onePass([2, 1]), [1, 2]);
  });
});
