"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const { empty, validate, equal, isEmpty, threeWay } = require("../assets/merge.js");

test("the classic browser script requires neither a server nor a module loader", () => {
  const window = {};
  vm.runInNewContext(fs.readFileSync(require.resolve("../assets/merge.js"), "utf8"), { window });
  assert.deepEqual(JSON.parse(JSON.stringify(window.QuantMerge.empty())), empty());
  assert.equal(window.QuantMerge.threeWay(empty(), empty(), empty()).conflicts.length, 0);
});

test("v1 starts with 48 independent weeks and 288 unchecked controls", () => {
  const a = empty();
  assert.equal(a.course, "quantlab-48-weeks:v1");
  assert.equal(a.start, "2027-01-04");
  assert.equal(a.weeks.length, 48);
  for (const week of a.weeks) assert.deepEqual(week, { checks: Array(6).fill(false), notes: "" });
  a.weeks[0].checks[5] = true;
  assert.equal(a.weeks[1].checks[5], false);
  assert.equal(isEmpty(a), false);
  assert.equal(isEmpty(empty()), true);
  assert.equal(isEmpty({ ...empty(), start: "2027-01-11" }), false);
  const b = empty();
  b.weeks[47].notes = " ";
  assert.equal(isEmpty(b), false);
});

test("validation strips foreign properties and detaches all arrays without dropping notes", () => {
  const original = empty();
  original.weeks[23].notes = "é\n<markup> 📘";
  original.weeks[47].notes = "x".repeat(10000);
  const input = structuredClone(original);
  input.owner_id = "untrusted";
  input.weeks[23].other = "ignored";
  const copy = validate(input);
  assert.deepEqual(copy, original);
  copy.weeks[23].checks[1] = true;
  assert.equal(input.weeks[23].checks[1], false);
  assert.equal(input.owner_id, "untrusted");
});

test("reject malformed v1 snapshots, rollover dates, sparse arrays and non-boolean checks", () => {
  for (const value of [null, {}, [], { ...empty(), course: "wrong" }]) {
    assert.throws(() => validate(value));
  }
  for (const start of [null, "2027-01-05", "2027-02-29", "2027-01-4", "2027-01-04T00:00Z"]) {
    assert.throws(() => validate({ ...empty(), start }));
  }
  for (const corrupt of [
    w => w.pop(), w => w.push(w[0]), w => delete w[7], w => { w[8] = null; },
    w => w[0].checks.pop(), w => delete w[0].checks[2],
    w => { w[0].checks[5] = 1; }, w => { w[0].checks[0] = "false"; },
    w => { w[0].notes = 0; }, w => { w[47].notes = "x".repeat(10001); }
  ]) {
    const value = empty();
    corrupt(value.weeks);
    assert.throws(() => validate(value));
  }
});

test("equality handles database key order, date, notes and every session and lab", () => {
  const a = empty();
  const b = {
    weeks: a.weeks.map(w => ({ notes: w.notes, checks: [...w.checks] })),
    start: a.start,
    course: a.course
  };
  assert.ok(equal(a, b));
  for (const week of b.weeks) {
    for (let j = 0; j < 6; j++) {
      week.checks[j] = true;
      assert.ok(!equal(a, b));
      week.checks[j] = false;
    }
  }
  b.weeks[47].notes = "review";
  assert.ok(!equal(a, b));
  assert.ok(!equal(a, { ...a, start: "2027-01-11" }));
});

test("merge independent edits, removals and matching changes without conflicts", () => {
  const base = empty();
  base.weeks[0].checks[1] = true;
  base.weeks[47].notes = "clear me";
  const local = structuredClone(base);
  const remote = structuredClone(base);
  local.weeks[0].checks[1] = false;
  local.weeks[0].checks[5] = true;
  remote.weeks[0].checks[4] = true;
  remote.weeks[47].notes = "";
  remote.start = "2027-01-11";
  local.weeks[3].notes = remote.weeks[3].notes = "same";
  const expected = empty();
  expected.start = remote.start;
  expected.weeks[0].checks[4] = expected.weeks[0].checks[5] = true;
  expected.weeks[3].notes = "same";
  const result = threeWay(base, local, remote);
  assert.deepEqual(result, { data: expected, conflicts: [] });
  assert.deepEqual(threeWay(base, remote, local), result);
});

test("retain both sides' unrelated work while surfacing concurrent edits by week", () => {
  const base = empty();
  base.weeks[0].notes = "first";
  const local = structuredClone(base);
  const remote = structuredClone(base);
  local.start = "2027-01-11";
  remote.start = "2027-01-18";
  local.weeks[0].notes = "";
  remote.weeks[0].notes = "revised";
  local.weeks[47].notes = "private local text";
  remote.weeks[47].notes = "private remote text";
  local.weeks[47].checks[5] = true;
  remote.weeks[0].checks[0] = true;
  const before = structuredClone([base, local, remote]);
  for (const [choice, preferred] of [[undefined, local], ["remote", remote]]) {
    const { data, conflicts } = threeWay(base, local, remote, choice);
    assert.deepEqual(conflicts, ["Course start date", "Week 01 notes", "Week 48 notes"]);
    assert.equal(data.start, preferred.start);
    assert.equal(data.weeks[0].notes, preferred.weeks[0].notes);
    assert.equal(data.weeks[47].notes, preferred.weeks[47].notes);
    assert.ok(data.weeks[47].checks[5] && data.weeks[0].checks[0]);
    data.weeks[2].checks[0] = true;
    data.weeks[1].notes = "detached";
  }
  assert.deepEqual([base, local, remote], before);
});
