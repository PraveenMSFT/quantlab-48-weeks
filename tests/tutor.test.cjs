"use strict";

// Exercises the published pilot data, teaching rules and private transport.
// All HTTP calls go to the in-memory service at the end of this file.
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const { webcrypto } = require("node:crypto");
const tutor = require("../assets/tutor/learning.js");
const createAuth = require("../assets/account.js");
const createSync = require("../assets/sync.js");
const tracker = require("../assets/merge.js");
const { merge, day } = tutor;
const weeks = [3, 6, 20, 24, 30];
const start = Date.UTC(2027, 0, 4, 10);
const key = n => n.toString(16).padStart(32, "0");
const event = (q, score = 2, offset = 0, s = 0, w = 3) => ({ w, s, q, score, at: start + offset });
const archive = (...rows) => ({
  course: tutor.course,
  events: Object.fromEntries(rows.map((row, i) => [key(i), row]))
});

test("five weekly banks supply 100 distinct subskill checks and five integrative finals", () => {
  const sandbox = vm.createContext({ window: {} });
  const load = name => vm.runInContext(fs.readFileSync(require.resolve("../assets/" + name), "utf8"),
    sandbox, { filename: name });
  load("course.js");
  load("tutor/learning.js");
  for (const n of weeks) load("tutor/week-" + tutor.pad(n) + ".js");
  const { QuantTutorWeeks: bank, QUANTLAB: course, QuantLearning: browser } = sandbox.window;
  assert.deepEqual(tutor.pilots, weeks);
  assert.deepEqual(Object.keys(bank).map(Number), weeks);
  const unique = new Set();
  for (const n of weeks) {
    const week = bank[n];
    assert.equal(course[n - 1].n, n);
    assert.equal(week.skills.length, 5);
    assert.equal(week.skills.length, course[n - 1].days.length);
    assert.equal(new Set(week.skills.map(s => s.title)).size, 5);
    assert.ok(week.defend.trim());
    for (const skill of week.skills) {
      for (const field of ["title", "goal", "lab"]) assert.ok(skill[field].trim());
      assert.equal(skill.questions.length, 4);
    }
    const questions = week.skills.flatMap(s => s.questions).concat(week.final);
    assert.ok(questions.some(q => q.choices) && questions.some(q => !q.choices));
    for (const item of questions) {
      for (const field of ["q", "hint", "why"]) assert.ok(item[field].trim());
      unique.add(item.q.trim());
      assert.ok(Number.isFinite(item.answer));
      assert.equal(browser.grade(item, String(item.answer)), true, item.q);
      assert.equal(tutor.grade(item, " "), null);
      if (item.choices) {
        assert.equal(item.choices.length, 4);
        assert.equal(new Set(item.choices.map(c => c.trim())).size, 4);
        for (const [index, choice] of item.choices.entries()) {
          assert.ok(choice.trim());
          assert.equal(tutor.grade(item, String(index)), index === item.answer);
        }
      } else {
        const tol = item.tol ?? 1e-6;
        assert.ok(Number.isFinite(tol) && tol >= 0);
        assert.equal(tutor.grade(item, String(item.answer + 2 * tol + 1)), false);
      }
    }
  }
  assert.equal(unique.size, 105);
});

test("grading distinguishes missing input from zero, parses signed fractions and honours absolute tolerances", () => {
  for (const raw of ["", " ", null, undefined, false, "NaN", "Infinity", "1e500", "1/0", "0/0",
    "1/2/3", "/4", "5/", "0x10", "5%", "1+2"]) {
    assert.equal(tutor.grade({ answer: 0 }, raw), null, String(raw));
  }
  for (const raw of ["−.25", "-1 / 4", "1/-4", "-2.5e-1"]) {
    assert.equal(tutor.grade({ answer: -0.25 }, raw), true);
  }
  assert.equal(tutor.grade({ answer: 0 }, "+0"), true);
  assert.equal(tutor.grade({ answer: 2, tol: 0 }, "2.0000001"), false);
  assert.equal(tutor.grade({ answer: 0.3, tol: 0.005 }, "0.305"), true);
  assert.equal(tutor.grade({ answer: 0.3, tol: 0.005 }, ".2949"), false);
  const choice = { choices: ["first", "second", "third", "last"], answer: 0 };
  for (const invalid of ["", "0.5", "-1", "4", "first"]) assert.equal(tutor.grade(choice, invalid), null);
  assert.equal(tutor.grade(choice, "0"), true);
  assert.equal(tutor.grade(choice, "1"), false);
});

test("the tutor archive admits only bounded pilot results and cannot be used as a tracker backup", () => {
  const a = archive(event(0), event(4, 1, 1, 4, 30), event(5, 0, 2, 5, 20));
  const copy = merge.validate(a);
  assert.deepEqual(copy, a);
  copy.events[key(0)].score = 0;
  assert.equal(a.events[key(0)].score, 2);
  assert.throws(() => tracker.validate(a));
  const huge = archive(...Array(4096).fill(event(0)));
  assert.equal(Object.keys(merge.validate(huge).events).length, 4096);
  huge.events[key(4096)] = event(1);
  for (const bad of [null, [], tracker.empty(), huge, { ...a, owner: "me" }, { ...a, events: [] },
    { ...a, events: { id: event(1) } }, { ...a, events: { ["A".repeat(32)]: event(0) } },
    archive(null), archive({}), archive({ ...event(2), notes: "private" })]) {
    assert.throws(() => merge.validate(bad));
  }
  for (const patch of [{ w: 5 }, { w: "3" }, { s: -1 }, { s: 5 }, { q: 5 }, { q: 1.5 },
    { s: 6, q: 6 }, { q: -1 }, { score: 3 }, { score: -1 }, { score: true },
    { at: 999999999999 }, { at: 1e13 }, { at: start + 0.5 }]) {
    assert.throws(() => merge.validate(archive({ ...event(0), ...patch })), JSON.stringify(patch));
  }
});

test("merge deduplicates attempts, orders simultaneous events consistently and rejects ID collisions", () => {
  const left = archive(event(0), event(2, 1, 20));
  const right = { course: tutor.course, events: {
    [key(2)]: event(3, 0, 20), [key(0)]: event(0), [key(3)]: event(1, 2, 10)
  } };
  const { data, conflicts } = merge.threeWay(archive(event(0)), left, right);
  assert.deepEqual(conflicts, []);
  assert.equal(Object.keys(data.events).length, 4);
  assert.deepEqual(tutor.timeline(data, 3, 0).map(e => e.q), [0, 1, 2, 3]);
  assert.ok(merge.equal(data, tutor.union(right, left)));
  assert.ok(merge.equal(data, tutor.union(data, data)));
  assert.throws(() => tutor.union(left, archive(event(0, 0))));
  assert.equal(Object.keys(left.events).length, 2);
  const next = tutor.add(left, event(1));
  assert.equal(Object.keys(next.events).length, 3);
  assert.ok(Object.keys(next.events).every(id => /^[0-9a-f]{32}$/.test(id)));
});

test("independent mastery requires distinct checks including a transfer task and cannot be earned by immediate replay", () => {
  const level = (...rows) => tutor.skill(archive(...rows), 3, 0, start).level;
  assert.equal(level(), 0);
  assert.equal(level(event(0, 0)), 1);
  assert.equal(level(event(0), event(0, 2, day)), 2);
  assert.equal(level(event(0), event(1, 2, 10)), 3);
  assert.ok(level(event(0), event(1, 2, 1), event(2, 1, 2), event(2, 2, 3)) < 4);
  assert.ok(level(event(0), event(2, 0, 1), event(2, 2, 2)) < 4);
  assert.equal(level(event(0), event(2, 0, 1), event(2, 2, day + 1)), 4);
  const isolated = archive(event(0), event(2, 2, 1, 1), event(2, 2, 2, 0, 6));
  assert.equal(tutor.map(isolated, 3).independent, 0);
});

test("reviews mature at 7, 21 and 60 days and a missed review reopens practice", () => {
  const history = [event(0), event(1, 2, 1), event(2, 2, 2)];
  const state = now => tutor.skill(archive(...history), 3, 0, now);
  const firstDue = start + 2 + 7 * day;
  assert.equal(state(start).due, firstDue);
  assert.equal(state(firstDue - 1).overdue, false);
  assert.equal(state(firstDue).overdue, true);
  history.push(event(3, 2, 2 + 7 * day));
  assert.equal(state(firstDue).due, firstDue + 21 * day);
  history.push(event(3, 2, 2 + 28 * day));
  assert.equal(state(start).due, firstDue + 81 * day);
  history.push(event(3, 0, 2 + 88 * day));
  assert.equal(state(start).level, 3);
  assert.equal(state(start).due, start + 2 + 91 * day);
});

test("VS Code return codes bind the outcome to its week and skill, and defence needs edge-case evidence", () => {
  for (const week of weeks) for (let s = 0; s < 5; s++) for (const score of [0, 1, 2]) {
    const code = tutor.code(week, s, score);
    assert.equal(tutor.receipt("  " + code + "\n", week, s), score);
    assert.equal(tutor.receipt(code, week, (s + 1) % 5), undefined);
    assert.equal(tutor.receipt(code, week === 3 ? 6 : 3, s), undefined);
    assert.equal(tutor.receipt(code + " other", week, s), undefined);
  }
  assert.equal(tutor.code(3, 2, 2), "QL1-W03-S3-DEFENDED");
  assert.equal(tutor.receipt("", 3, 2), undefined);
  const events = [event(0, 2, 0, 2), event(1, 2, 1, 2), event(2, 2, 2, 2)];
  const result = () => tutor.skill(archive(...events), 3, 2, start + 10);
  assert.equal(result().target, 5);
  assert.equal(result().level, 4);
  events.push(event(3, 2, 3, 2));
  assert.equal(result().next, 4);
  events.push(event(4, tutor.receipt("QL1-W03-S3-DEFENDED", 3, 2), 4, 2));
  assert.equal(result().level, 5);
  assert.equal(result().due, start + 4 + 90 * day);
});

test("a mixed final and every skill target are required, and a subsequent miss invalidates completion", () => {
  const rows = [];
  for (let s = 0; s < 5; s++) {
    for (let q = 0; q <= 3; q++) rows.push(event(q, 2, rows.length, s));
  }
  const report = () => tutor.map(archive(...rows), 3, start + 100);
  assert.equal(report().placed, 5);
  assert.equal(report().independent, 5);
  assert.equal(report().reached, 4);
  assert.equal(report().audit, true);
  rows.push(event(4, 2, 21, 2));
  assert.equal(report().reached, 5);
  assert.equal(report().complete, false);
  rows.push(event(5, 1, 22, 5));
  assert.equal(report().complete, false);
  rows.push(event(5, 2, 23, 5));
  assert.equal(report().complete, true);
  rows.push(event(3, 0, day, 1));
  assert.equal(report().complete, false);
});

function memory() {
  const data = new Map();
  return {
    get length() { return data.size; },
    key: i => [...data.keys()][i],
    getItem: k => data.get(k) ?? null,
    setItem: (k, v) => data.set(k, v),
    removeItem: k => data.delete(k)
  };
}
const owner = "00000000-0000-4000-8000-000000000001";
function open(t, auth, storage = memory(), id = owner) {
  const view = {};
  view.sync = createSync({ owner: id, auth, merge, storage, tutor: true,
    onData: data => { view.data = data; }, onState: state => { view.status = state.status; }
  });
  t.after(() => view.sync.stop());
  return view;
}

test("offline tutor drafts restore only for the same account and never replace tracker or guest data", async t => {
  const storage = memory();
  const original = ["quantlab-48-weeks:v1", "quantlab-48-weeks:sync:v1:" + owner, tutor.course];
  for (const name of original) storage.setItem(name, "unchanged");
  const offline = () => { throw Object.assign(Error(), { code: "offline" }); };
  const auth = { pull: async () => [], push: offline };
  const first = open(t, auth, storage);
  await first.sync.start();
  const pending = archive(event(2));
  first.sync.update(pending);
  await first.sync.sync();
  assert.equal(first.status, "offline");
  const tabKey = "quantlab-48-weeks:tutor:v1:" + owner;
  assert.deepEqual(JSON.parse(storage.getItem(tabKey)).draft, pending);
  const second = open(t, { pull: offline }, storage);
  await second.sync.start();
  assert.deepEqual(second.data, pending);
  const other = open(t, { pull: offline }, storage, "other");
  await other.sync.start();
  assert.equal(other.data, undefined);
  second.sync.stop();
  assert.equal(storage.getItem(tabKey), null);
  for (const name of original) assert.equal(storage.getItem(name), "unchanged");
});

test("two GitHub sessions racing on a blank tutor record recover from HTTP 409 without touching course progress", async t => {
  const home = "https://praveenmsft.github.io/quantlab-48-weeks/";
  const config = { url: "https://abcdefghijklmnopqrst.supabase.co", key: "sb_publishable_" + "x".repeat(30) };
  const user = { id: owner, app_metadata: { provider: "github" } };
  const requests = [], writes = [];
  let row;
  const response = (data, status = 200) => ({ status, ok: status < 400, json: async () => structuredClone(data) });
  async function fetch(url, options) {
    const path = url.slice(config.url.length);
    if (path === "/auth/v1/token?grant_type=pkce") {
      return response({ user, access_token: "test-access", refresh_token: "test-refresh", expires_in: 3600 });
    }
    if (path === "/auth/v1/user") return response(user);
    requests.push({ path, options });
    if (path === "/rest/v1/quantlab_tutor?select=progress,revision,updated_at") {
      return response(row ? [row] : []);
    }
    if (path !== "/rest/v1/rpc/quantlab_tutor_save") return response({}, 404);
    const { payload, expected_revision } = JSON.parse(options.body);
    writes.push(expected_revision);
    if (expected_revision !== (row?.revision ?? 0)) return response({}, 409);
    row = { progress: payload, revision: expected_revision + 1, updated_at: new Date(start).toISOString() };
    return response({ revision: row.revision, updated_at: row.updated_at });
  }
  async function signIn() {
    const env = { fetch, crypto: webcrypto, location: { href: home, assign() {} },
      history: { replaceState() {} }, sessionStorage: memory() };
    const auth = createAuth(config, env);
    await assert.rejects(auth.tutor.pull(), { code: "auth" });
    await assert.rejects(auth.tutor.push(merge.empty(), 0), { code: "auth" });
    await auth.login();
    env.location.href = home + "?code=fixture";
    assert.equal((await auth.restore()).id, owner);
    return open(t, auth.tutor, env.sessionStorage);
  }
  const a = await signIn(), b = await signIn();
  await Promise.all([a.sync.start(), b.sync.start()]);
  assert.equal(writes.length, 0);
  const left = archive(event(0)), right = { course: tutor.course, events: { [key(1)]: event(1) } };
  a.data = left;
  b.data = right;
  a.sync.update(a.data);
  b.sync.update(b.data);
  await Promise.all([a.sync.sync(), b.sync.sync()]);
  assert.deepEqual(writes, [0, 0, 1]);
  assert.deepEqual(row.progress, tutor.union(left, right));
  await Promise.all([a.sync.sync(), b.sync.sync()]);
  for (const view of [a, b]) {
    assert.equal(view.status, "saved");
    assert.equal(view.sync.pending(), false);
    assert.deepEqual(view.data, row.progress);
  }
  assert.deepEqual(writes, [0, 0, 1]);
  for (const { path, options } of requests) {
    assert.match(path, /^\/rest\/v1\/(?:rpc\/)?quantlab_tutor/);
    assert.equal(options.headers.Authorization, "Bearer test-access");
    if (options.body) {
      const body = JSON.parse(options.body);
      assert.deepEqual(Object.keys(body).sort(), ["expected_revision", "payload"]);
      assert.deepEqual(merge.validate(body.payload), body.payload);
    }
  }
});
