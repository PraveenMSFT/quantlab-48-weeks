"use strict";

// Execute the actual tracker and tutor bundles in their deployed order. Only
// the browser surface and fetch boundary are simulated. No live credentials.
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { webcrypto } = require("node:crypto");
const tracker = require("../assets/merge.js");
const tutor = require("../assets/tutor/learning.js");
const read = name => fs.readFileSync(path.join(__dirname, "..", name), "utf8");
const html = read("index.html");
const scripts = [...html.matchAll(/<script[^>]+src="([^"]+)"/g)]
  .map(([, filename]) => new vm.Script(read(filename.split("?")[0]), { filename }));
const home = "https://praveenmsft.github.io/quantlab-48-weeks/";
const progress = tracker.empty();
progress.weeks[2].notes = "existing private course text";
progress.weeks[2].checks[0] = true;
const saved = JSON.stringify(progress);
const settle = () => new Promise(done => setImmediate(done));

function store() {
  const data = new Map();
  return {
    get length() { return data.size; },
    key: i => [...data.keys()][i],
    getItem: key => data.get(key) ?? null,
    setItem: (key, value) => data.set(key, value),
    removeItem: key => data.delete(key)
  };
}

function device() {
  const local = store();
  local.setItem(progress.course, saved);
  return { local, session: store(), requests: [], decisions: [], prompts: [], guestEvents() {
    return Object.values(JSON.parse(local.getItem(tutor.course) ?? '{"events":{}}').events);
  } };
}

async function open(d, href = "file:///course/index.html") {
  const nodes = new Map(), get = id => nodes.get(id), handlers = {};
  const listen = (type, fn) => { handlers[type] = fn; };
  const location = { href, hash: "", assign(url) { this.redirect = new URL(url); } };
  const element = id => ({
    id, textContent: "", value: "", innerHTML: "", dataset: {},
    classList: { toggle() {}, add() {}, remove() {} }, style: { setProperty() {} },
    querySelector: () => null, querySelectorAll: () => [], scrollIntoView() {},
    replaceChildren() {}, focus() {}, showModal() { this.open = true; },
    close() { if (this.open) { this.open = false; this.onclose?.(); } }
  });
  function populate(markup) {
    const ids = [];
    for (const [tag, id] of markup.matchAll(/<[^>]*\bid="([^"]+)"[^>]*>/g)) {
      const el = element(id);
      el.hidden = /\bhidden\b/.test(tag);
      nodes.set(id, el);
      ids.push(id);
    }
    return ids;
  }
  populate(html);
  get("filter").value = "all";
  // Replacing a panel discards its controls and their input values.
  for (const id of ["detail", "tutorPanel"]) {
    let markup = "", ids = [];
    Object.defineProperty(get(id), "innerHTML", {
      get() { return markup; },
      set(next) {
        ids.forEach(child => nodes.delete(child));
        ids = populate(markup = next);
      }
    });
  }
  const env = {
    document: { getElementById: get, addEventListener: listen, createElement: element },
    addEventListener: listen, localStorage: d.local, sessionStorage: d.session,
    location, history: { replaceState(_, __, next) { location.href = next; } },
    crypto: webcrypto, URL, URLSearchParams, TextEncoder, AbortController, btoa,
    setTimeout, clearTimeout, setInterval: fn => listen("poll", fn),
    confirm(message) { d.prompts.push(message); return d.decisions.shift() ?? false; },
    async fetch(url, options) {
      const route = new URL(url).pathname;
      d.requests.push({ route, options });
      const reply = (obj, status = 200) => ({ status, ok: status < 400, json: async () => structuredClone(obj) });
      const user = { id: "test-account", app_metadata: { provider: "github" }, user_metadata: { user_name: "student" } };
      if (route === "/auth/v1/token") return reply({ user, access_token: "fixture", refresh_token: "fixture", expires_in: 3600 });
      if (options.headers.Authorization !== "Bearer fixture") return reply({}, 401);
      if (route === "/auth/v1/user") return reply(user);
      if (route === "/auth/v1/logout") return reply({}, 204);
      if (route === "/rest/v1/quantlab_progress") return reply([]);
      if (route === "/rest/v1/quantlab_tutor") return d.offline ? reply({}, 503) : reply(d.cloud ? [d.cloud] : []);
      if (route === "/rest/v1/rpc/quantlab_tutor_save") {
        const body = JSON.parse(options.body);
        if (body.expected_revision !== (d.cloud?.revision ?? 0)) return reply({}, 409);
        const ack = { revision: body.expected_revision + 1, updated_at: new Date().toISOString() };
        d.cloud = { ...ack, progress: body.payload };
        return reply(ack);
      }
      return reply({}, 404);
    }
  };
  env.window = env;
  const context = vm.createContext(env);
  for (const script of scripts) script.runInContext(context);
  await settle();
  const panel = () => get("tutorPanel").innerHTML;
  return {
    get, panel, bank: env.QuantTutorWeeks, location,
    week(n) { location.hash = "#week-" + tutor.pad(n); handlers.hashchange(); },
    click(id) {
      const button = get(id);
      assert.ok(button && !button.hidden && !button.disabled, "Expected enabled control " + id);
      return button.onclick();
    },
    act(action) {
      assert.ok(get("tutorDialog").open);
      const markup = panel() + (get("tPreview")?.innerHTML ?? "");
      assert.ok(markup.includes('data-t="' + action + '"'), "Missing action " + action);
      const button = { dataset: { t: action } };
      get("tutorPanel").onclick({ target: { closest: selector => selector === "[data-t]" ? button : null } });
    },
    enter(value) {
      const target = get("tNumber");
      target.value = value;
      let prevented = false;
      get("tutorPanel").onkeydown({ target, key: "Enter", preventDefault() { prevented = true; } });
      assert.ok(prevented);
    }
  };
}

test("header opens the pilot from a non-pilot week, and exactly five weekly buttons open the selected week", async () => {
  const d = device(), app = await open(d);
  app.click("openTutor");
  assert.deepEqual([...app.panel().matchAll(/data-t="week:(\d+)"/g)].map(m => Number(m[1])), [3, 6, 20, 24, 30]);
  app.click("tutorClose");
  for (let n = 1; n <= 48; n++) {
    app.week(n);
    assert.equal(Boolean(app.get("weekTutor")), tutor.pilots.includes(n), "Week " + n);
    if (!app.get("weekTutor")) continue;
    app.click("weekTutor");
    assert.ok(app.panel().includes('data-t="week:' + n + '" aria-pressed="true"'));
    assert.ok(app.panel().includes(app.bank[n].skills[0].title));
    assert.doesNotMatch(app.panel(), /data-t="ask:5"/);
    app.click("tutorClose");
  }
  assert.equal(d.local.getItem(progress.course), saved);
  assert.equal(d.local.getItem(tutor.course), null);
  assert.deepEqual(d.requests, []);
});

test("diagnostics resume after reload, withhold hints and explanations until the fifth response, and store no raw answers", async () => {
  const d = device();
  let app = await open(d);
  app.week(3);
  app.click("weekTutor");
  app.act("diagnose");
  const questions = app.bank[3].skills.map(s => s.questions[0]);
  app.enter("");
  assert.match(app.get("tMessage").textContent, /valid number/);
  assert.equal(d.guestEvents().length, 0);
  for (const [i, q] of questions.entries()) {
    if (i === 2) {
      app = await open(d);
      app.week(3);
      app.click("openTutor");
      assert.match(app.panel(), /Resume diagnostic/);
      app.act("diagnose");
    }
    assert.ok(app.panel().includes(q.q));
    assert.doesNotMatch(app.panel(), /data-t="(?:hint|explain)"/);
    for (const item of questions) assert.ok(!app.panel().includes(item.why));
    if (i === 0) app.enter("918273645");
    else if (i === 1) app.act("skip");
    else if (q.choices) app.act("choose:" + q.answer);
    else app.enter(String(q.answer));
  }
  for (const q of questions) assert.ok(app.panel().includes(q.why));
  assert.deepEqual(d.guestEvents().map(e => e.score), [0, 0, 2, 2, 2]);
  assert.doesNotMatch(d.local.getItem(tutor.course), /918273645|private course text/);
  assert.equal(d.local.getItem(progress.course), saved);
  assert.equal(app.get("notes").value, progress.weeks[2].notes);
  assert.deepEqual(d.requests, []);
});

test("hints and a second try earn supported credit, while two misses reveal the reasoning", async () => {
  const d = device(), app = await open(d);
  app.click("openTutor");
  app.act("skill:0");
  const skill = app.bank[3].skills[0];
  app.act("ask:1");
  app.act("hint");
  assert.ok(app.panel().includes(skill.questions[1].hint));
  assert.equal(d.guestEvents().length, 0);
  app.enter("75/4");
  assert.match(app.panel(), /Solved with support/);
  app.act("skill:0");
  app.act("ask:2");
  app.enter("-42");
  assert.ok(app.panel().includes(skill.questions[2].hint));
  assert.ok(!app.panel().includes(skill.questions[2].why));
  app.enter("50");
  app.act("skill:0");
  app.act("ask:3");
  app.act("choose:0");
  app.act("choose:1");
  assert.ok(app.panel().includes(skill.questions[3].why));
  assert.deepEqual(d.guestEvents().map(e => [e.q, e.score]), [[1, 1], [2, 1], [3, 0]]);
  assert.equal(d.local.getItem(progress.course), saved);
});

test("VS Code handoff omits notes and requires explicit confirmation of an unchanged week-specific code", async () => {
  const d = device(), app = await open(d);
  app.week(6);
  app.click("weekTutor");
  app.act("skill:4");
  app.act("agent");
  assert.match(app.panel(), /\/quantlab-tutor Week 06, skill 5/);
  assert.match(app.panel(), /weeks\/week-06\/lab\.ipynb/);
  assert.match(app.panel(), /family/);
  assert.doesNotMatch(app.panel(), /private course text/);
  const entry = app.get("tReceipt");
  entry.value = "QL1-W03-S5-DEFENDED";
  app.act("preview");
  assert.equal(app.get("tPreview").innerHTML, "");
  entry.value = "QL1-W06-S5-DEFENDED";
  app.act("preview");
  assert.equal(d.guestEvents().length, 0);
  entry.value = "QL1-W06-S5-GUIDED";
  app.act("accept");
  assert.equal(d.guestEvents().length, 0);
  app.act("preview");
  app.act("accept");
  assert.deepEqual(d.guestEvents().map(e => [e.w, e.s, e.q, e.score]), [[6, 4, 4, 1]]);
  assert.equal(d.local.getItem(progress.course), saved);
  assert.deepEqual(d.requests, []);
});

test("temporary tab practice during a failed first load merges with existing cloud evidence on reconnect", async () => {
  const d = device(), guest = await open(d, home);
  const remote = tutor.add(tutor.merge.empty(), { w: 24, s: 1, q: 2, score: 1, at: Date.UTC(2027, 0, 1) });
  d.cloud = { progress: remote, revision: 7, updated_at: "2027-01-01T00:00:00Z" };
  guest.click("login");
  await guest.click("authorize");
  const app = await open(d, home + "?code=synthetic");
  d.offline = true;
  app.click("openTutor");
  await settle();
  assert.match(app.panel(), /Practise in this tab/);
  app.act("temporary");
  app.act("diagnose");
  app.enter("6");
  await app.click("tutorSync");
  assert.match(app.get("tutorSave").textContent, /Partial history.*Offline/);
  const draftKey = "quantlab-48-weeks:tutor:v1:test-account";
  const pending = JSON.parse(d.session.getItem(draftKey)).draft;
  assert.deepEqual(Object.values(pending.events).map(e => [e.w, e.s, e.q, e.score]), [[3, 0, 0, 2]]);
  assert.deepEqual(d.cloud.progress, remote);
  assert.equal(d.requests.some(r => r.route.includes("/rpc/")), false);
  d.offline = false;
  await app.click("tutorSync");
  assert.deepEqual(d.cloud.progress, tutor.union(remote, pending));
  assert.equal(d.cloud.revision, 8);
  assert.equal(d.session.getItem(draftKey), null);
  assert.match(app.get("tutorSave").textContent, /Tutor synced/);
  assert.doesNotMatch(app.get("tutorSave").textContent, /Partial history/);
  assert.equal(d.local.getItem(tutor.course), null);
  assert.equal(d.local.getItem(progress.course), saved);
});

test("authenticated tutoring loads on demand, isolates guest attempts and never writes the course record", async () => {
  const d = device(), guest = await open(d, home);
  guest.click("openTutor");
  guest.act("diagnose");
  guest.act("skip");
  guest.click("tutorClose");
  const localResults = d.local.getItem(tutor.course);
  assert.equal(d.requests.length, 0);
  guest.click("login");
  await guest.click("authorize");
  assert.equal(guest.location.redirect.searchParams.get("provider"), "github");
  const app = await open(d, home + "?code=synthetic");
  assert.equal(d.requests.some(r => r.route.includes("quantlab_tutor")), false);
  d.offline = true;
  app.click("openTutor");
  await settle();
  assert.match(app.panel(), /History unavailable/);
  assert.doesNotMatch(app.panel(), /data-t="diagnose"/);
  d.offline = false;
  await app.click("tutorSync");
  assert.match(app.panel(), /Start diagnostic/);
  app.act("diagnose");
  app.enter("6");
  await app.click("tutorSync");
  assert.deepEqual(Object.values(d.cloud.progress.events).map(e => [e.w, e.s, e.score]), [[3, 0, 2]]);
  app.click("tutorData");
  app.act("guest");
  assert.equal(d.prompts.length, 1);
  assert.equal(Object.keys(d.cloud.progress.events).length, 1);
  d.decisions.push(true);
  app.act("guest");
  await app.click("tutorSync");
  assert.equal(Object.keys(d.cloud.progress.events).length, 2);
  assert.equal(d.local.getItem(tutor.course), localResults);
  assert.equal(d.local.getItem(progress.course), saved);
  assert.ok(d.requests.every(r => !r.options.body?.includes("private course text")));
  assert.deepEqual(d.requests.filter(r => r.route.includes("/rpc/")).map(r => r.route),
    ["/rest/v1/rpc/quantlab_tutor_save", "/rest/v1/rpc/quantlab_tutor_save"]);
  app.click("tutorClose");
  await app.click("logout");
  app.click("openTutor");
  assert.match(app.panel(), /Resume diagnostic/);
  app.click("tutorData");
  assert.match(app.panel(), /Browser guest/);
  assert.doesNotMatch(app.panel(), /@student|Unaided/);
  assert.equal(d.local.getItem(progress.course), saved);
});
