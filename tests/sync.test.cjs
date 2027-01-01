"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const merge = require("../assets/merge.js");
const createSync = require("../assets/sync.js");

const owner = "00000000-0000-4000-8000-000000000001";
const other = "00000000-0000-4000-8000-000000000002";
const accountKey = "quantlab-48-weeks:sync:v1:" + owner;
const fail = code => { throw Object.assign(new Error(code), { code }); };
function deferred() {
  let resolve;
  const promise = new Promise(done => { resolve = done; });
  return { promise, resolve };
}
function memory() {
  const map = new Map();
  return {
    get length() { return map.size; },
    key: i => [...map.keys()][i],
    getItem: key => map.get(key) ?? null,
    setItem: (key, value) => map.set(key, value),
    removeItem: key => map.delete(key)
  };
}
function cloud() {
  const api = {
    rows: [], writes: [], reads: 0,
    async pull() {
      api.reads++;
      return structuredClone(api.rows);
    },
    async push(data, expected) {
      api.writes.push(expected);
      if (expected !== (api.rows[0]?.revision ?? 0)) fail("conflict");
      const ack = { revision: expected + 1, updated_at: new Date(1000 * (expected + 1)).toISOString() };
      api.rows = [{ ...ack, progress: structuredClone(data) }];
      return ack;
    }
  };
  return api;
}
function open(auth, storage = memory(), id = owner) {
  const ui = { states: [], snapshots: [], storage };
  ui.sync = createSync({
    auth, storage, merge, owner: id,
    onState(value) { ui.state = value; ui.states.push(value.status); },
    onData(value) { ui.data = value; ui.snapshots.push(value); }
  });
  ui.edit = change => { change(ui.data); ui.sync.update(ui.data); };
  return ui;
}

test("classic script and CommonJS expose the same factory interface", () => {
  const window = {};
  vm.runInNewContext(fs.readFileSync(require.resolve("../assets/sync.js"), "utf8"), { window });
  assert.equal(typeof window.QuantSync, "function");
  assert.equal(window.QuantSync.createSync, window.QuantSync);
  assert.equal(createSync.createSync, createSync);
  assert.throws(() => open(cloud(), memory(), ""));
});

test("start and manual sync share one pull and never upload a blank or guest snapshot", async () => {
  const auth = cloud();
  const ui = open(auth);
  ui.storage.setItem(merge.empty().course, "guest private notes");
  await Promise.all([ui.sync.start(), ui.sync.sync(), ui.sync.start()]);
  assert.equal(auth.reads, 1);
  assert.deepEqual(auth.writes, []);
  assert.deepEqual(ui.states, ["loading", "saved"]);
  assert.deepEqual(ui.data, merge.empty());
  ui.edit(p => { p.weeks[0].checks[0] = true; });
  assert.equal(ui.state.status, "pending");
  assert.ok(ui.sync.pending());
  assert.equal(ui.state.cached, true);
  assert.ok(ui.storage.getItem(accountKey));
  ui.data.weeks[0].notes = "unsent UI mutation";
  await Promise.all([ui.sync.sync(), ui.sync.sync()]);
  assert.deepEqual(auth.writes, [0]);
  assert.equal(auth.rows[0].progress.weeks[0].notes, "");
  assert.equal(auth.rows[0].progress.weeks[0].checks[0], true);
  assert.equal(ui.state.updatedAt, auth.rows[0].updated_at);
  assert.equal(ui.sync.pending(), false);
  assert.equal(ui.storage.getItem(accountKey), null);
  assert.equal(ui.storage.getItem(merge.empty().course), "guest private notes");
});

test("debounce coalesces successive edits before saving automatically", async () => {
  const auth = cloud();
  const ui = open(auth);
  await ui.sync.start();
  ui.edit(p => { p.weeks[1].notes = "first"; });
  ui.edit(p => { p.weeks[1].notes = "second"; });
  assert.equal(auth.writes.length, 0);
  await new Promise(done => setTimeout(done, 760));
  assert.deepEqual(auth.writes, [0]);
  assert.equal(auth.rows[0].progress.weeks[1].notes, "second");
  assert.equal(ui.state.status, "saved");
});

test("offline, expired or malformed first load cannot be mistaken for a new account", async () => {
  const auth = cloud();
  const pull = auth.pull;
  const ui = open(auth);
  for (const status of ["offline", "auth", "service"]) {
    auth.pull = async () => fail(status);
    await ui.sync.start();
    assert.equal(ui.state.status, status);
    assert.throws(() => ui.sync.update(merge.empty()));
  }
  for (const response of [null, {}, [{}], [{}, {}], [{ revision: 1, updated_at: "x", progress: {} }]]) {
    auth.pull = async () => response;
    await ui.sync.sync();
    assert.equal(ui.state.status, "service");
  }
  assert.equal(ui.snapshots.length, 0);
  assert.equal(auth.writes.length, 0);
  assert.equal(ui.sync.pending(), false);
  auth.pull = pull;
  const server = merge.empty();
  server.weeks[2].notes = "existing cloud notes";
  await auth.push(server, 0);
  await ui.sync.sync();
  assert.deepEqual(ui.data, server);
  auth.rows = [];
  ui.edit(p => { p.weeks[1].checks[5] = true; });
  await ui.sync.sync();
  assert.equal(ui.state.status, "service");
  assert.equal(ui.sync.pending(), true);
  assert.equal(auth.writes.length, 1);
});

test("pending backups survive an offline reload only for the same verified owner", async () => {
  const auth = cloud();
  const ui = open(auth);
  await ui.sync.start();
  const pull = auth.pull;
  auth.pull = async () => fail("offline");
  ui.edit(p => { p.weeks[0].notes = "pending note"; });
  await ui.sync.sync();
  assert.equal(ui.state.status, "offline");
  const stranger = open(auth, ui.storage, other);
  await stranger.sync.start();
  assert.equal(stranger.snapshots.length, 0);
  const restored = open(auth, ui.storage);
  await restored.sync.start();
  assert.deepEqual(restored.data, ui.data);
  assert.ok(restored.sync.pending());
  assert.equal(restored.state.status, "offline");
  const concurrent = merge.empty();
  concurrent.weeks[47].checks[5] = true;
  await auth.push(concurrent, 0);
  auth.pull = pull;
  await restored.sync.sync();
  assert.equal(restored.data.weeks[0].notes, "pending note");
  assert.equal(restored.data.weeks[47].checks[5], true);
  assert.deepEqual(auth.rows[0].progress, restored.data);
  assert.equal(restored.state.status, "saved");
  assert.equal(restored.storage.length, 0);
});

test("edits during pull and push survive serial requests, including an undo", async () => {
  const auth = cloud();
  const ui = open(auth);
  await ui.sync.start();
  const remote = merge.empty();
  remote.weeks[4].notes = "server change";
  await auth.push(remote, 0);
  const pull = auth.pull, push = auth.push;
  const reading = deferred(), writing = deferred(), request = deferred(), response = deferred();
  auth.pull = async () => { reading.resolve(); await request.promise; return pull(); };
  auth.push = async (data, rev) => { writing.resolve(); await response.promise; return push(data, rev); };
  const inFlight = ui.sync.sync();
  await reading.promise;
  ui.edit(p => { p.weeks[1].checks[1] = true; });
  request.resolve();
  await writing.promise;
  assert.equal(ui.data.weeks[4].notes, "server change");
  ui.edit(p => { p.weeks[1].checks[1] = false; p.weeks[2].checks[3] = true; });
  assert.equal(ui.sync.pending(), true);
  const another = ui.sync.sync();
  response.resolve();
  await Promise.all([inFlight, another]);
  assert.deepEqual(auth.writes, [0, 1, 2]);
  assert.deepEqual(auth.rows[0].progress, ui.data);
  assert.equal(ui.data.weeks[1].checks[1], false);
  assert.equal(ui.data.weeks[2].checks[3], true);
  assert.equal(ui.sync.pending(), false);
});

test("a lost write acknowledgement followed by an undo survives a reload", async () => {
  const auth = cloud();
  const ui = open(auth);
  await ui.sync.start();
  const push = auth.push;
  auth.push = async (data, rev) => {
    await push(data, rev);
    ui.edit(p => { p.weeks[2].checks[1] = false; });
    fail("offline");
  };
  ui.edit(p => { p.weeks[2].checks[1] = true; });
  await ui.sync.sync();
  assert.equal(auth.rows[0].progress.weeks[2].checks[1], true);
  assert.ok(ui.sync.pending());
  auth.push = push;
  const fresh = open(auth, ui.storage);
  await fresh.sync.start();
  assert.deepEqual(auth.writes, [0, 1]);
  assert.equal(auth.rows[0].progress.weeks[2].checks[1], false);
  assert.equal(fresh.sync.pending(), false);
  ui.sync.stop();
});

test("a 409 pulls the winning revision and safely retries unrelated edits", async () => {
  const auth = cloud();
  const ui = open(auth);
  await ui.sync.start();
  const push = auth.push;
  auth.push = async (data, revision) => {
    const second = merge.empty();
    second.weeks[15].checks[0] = true;
    await push(second, 0);
    auth.push = push;
    return push(data, revision);
  };
  ui.edit(p => { p.weeks[25].checks[2] = true; });
  await ui.sync.sync();
  assert.deepEqual(auth.writes, [0, 0, 1]);
  assert.equal(ui.state.status, "saved");
  assert.ok(ui.data.weeks[15].checks[0] && ui.data.weeks[25].checks[2]);
  assert.deepEqual(auth.rows[0].progress, ui.data);
});

for (const choice of ["local", "remote"]) {
  test("conflict resolution preserves other edits when preferring " + choice, async () => {
    const auth = cloud();
    const ui = open(auth);
    await ui.sync.start();
    const remote = merge.empty();
    remote.weeks[1].notes = "theirs";
    remote.weeks[5].checks[0] = true;
    await auth.push(remote, 0);
    ui.edit(p => { p.weeks[1].notes = "mine"; p.weeks[1].checks[5] = true; });
    await ui.sync.sync();
    assert.equal(ui.state.status, "conflict");
    assert.deepEqual(ui.state.conflicts, ["Week 02 notes"]);
    assert.ok(ui.sync.pending());
    assert.deepEqual(auth.writes, [0]);
    ui.edit(p => { p.weeks[4].checks[3] = true; });
    assert.equal(ui.state.status, "conflict");
    assert.throws(() => ui.sync.resolve("other"));
    await ui.sync.resolve(choice);
    assert.deepEqual(auth.writes, [0, 1]);
    assert.equal(ui.data.weeks[1].notes, choice === "remote" ? "theirs" : "mine");
    assert.ok(ui.data.weeks[5].checks[0] && ui.data.weeks[1].checks[5] && ui.data.weeks[4].checks[3]);
    assert.deepEqual(auth.rows[0].progress, ui.data);
    assert.deepEqual(ui.state.conflicts, []);
  });
}

test("an intervening change during resolution requires a fresh decision", async () => {
  const auth = cloud();
  const ui = open(auth);
  await ui.sync.start();
  const remote = merge.empty();
  remote.start = "2027-02-01";
  await auth.push(remote, 0);
  ui.edit(p => { p.start = "2027-02-08"; });
  await ui.sync.sync();
  remote.start = "2027-02-15";
  await auth.push(remote, 1);
  await ui.sync.resolve("local");
  assert.equal(ui.state.status, "conflict");
  assert.deepEqual(ui.state.conflicts, ["Course start date"]);
  await ui.sync.resolve("remote");
  assert.equal(ui.data.start, remote.start);
  assert.equal(ui.sync.pending(), false);
  assert.deepEqual(auth.writes, [0, 1]);
});

test("blocked session storage, expired saves and sustained contention never discard edits", async () => {
  for (const store of [null, { getItem: () => fail("blocked"), setItem: () => fail("blocked") }]) {
    const auth = cloud();
    const ui = open(auth, store);
    await ui.sync.start();
    ui.edit(p => { p.weeks[7].notes = "retained"; });
    assert.equal(ui.state.cached, false);
    const push = auth.push;
    auth.push = async () => fail("auth");
    await ui.sync.sync();
    assert.equal(ui.state.status, "auth");
    assert.ok(ui.sync.pending());
    let attempts = 0;
    auth.push = async () => { attempts++; fail("conflict"); };
    await ui.sync.sync();
    assert.equal(ui.state.status, "service");
    assert.ok(attempts > 1 && attempts <= 5 && ui.sync.pending());
    auth.push = async () => ({ revision: 999, updated_at: "wrong" });
    await ui.sync.sync();
    assert.equal(ui.state.status, "service");
    assert.ok(ui.sync.pending());
    auth.push = push;
    await ui.sync.sync();
    assert.equal(auth.rows[0].progress.weeks[7].notes, "retained");
    assert.equal(ui.state.status, "saved");
    ui.sync.stop();
  }
});

test("stop clears only private progress caches and ignores late pulls and pushes", async () => {
  for (const operation of ["pull", "push"]) {
    const auth = cloud();
    const ui = open(auth);
    await ui.sync.start();
    const begun = deferred(), finish = deferred();
    auth[operation] = async () => { begun.resolve(); await finish.promise; fail("auth"); };
    ui.storage.setItem(accountKey + "older", "another cache");
    ui.storage.setItem(merge.empty().course, "guest data");
    ui.edit(p => { p.weeks[6].notes = "private"; });
    const inFlight = ui.sync.sync();
    await begun.promise;
    const events = ui.states.length;
    ui.sync.stop();
    finish.resolve();
    await inFlight;
    await ui.sync.sync();
    assert.equal(ui.sync.pending(), false);
    assert.equal(ui.states.length, events);
    assert.equal(ui.snapshots.length, 1);
    assert.equal(ui.storage.length, 1);
    assert.equal(ui.storage.getItem(merge.empty().course), "guest data");
  }
});
