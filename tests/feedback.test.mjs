import test from "node:test";
import assert from "node:assert/strict";
import * as d from "../src/domain/feedback.ts";
test("feedback rules", () => {
  const x = { likes: 0 };
  assert.equal(d.applaud(x).likes, 1);
  assert.equal(x.likes, 0);
});
