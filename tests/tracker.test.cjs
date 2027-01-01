"use strict";

// Exercise the shipped scripts in index.html order. Only browser APIs and the
// HTTP boundary are simulated. No GitHub or Supabase requests leave this test.
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { webcrypto } = require("node:crypto");
const { empty } = require("../assets/merge.js");
const read = name => fs.readFileSync(path.join(__dirname, "..", name), "utf8");
const html = read("index.html");
const scripts = [...html.matchAll(/<script[^>]+src="([^"]+)"/g)].map(([, src]) => [src, read(src)]);
const home = "https://praveenmsft.github.io/quantlab-48-weeks/";
const key = empty().course;
const settle = () => new Promise(done => setImmediate(done));

function storage(guest) {
  const values = new Map();
  if (guest) values.set(key, JSON.stringify(guest));
  return {
    get length() { return values.size; },
    key: i => [...values.keys()][i],
    getItem: k => values.get(k) ?? null,
    setItem: (k, value) => values.set(k, value),
    removeItem: k => values.delete(k)
  };
}

function service(progress) {
  const user = {
    id: "00000000-0000-4000-8000-000000000001",
    app_metadata: { provider: "github" }, user_metadata: { user_name: "student" }
  };
  const reply = (data, status = 200) => ({
    ok: status < 400, status, json: async () => structuredClone(data)
  });
  const api = {
    user, progress, revision: progress ? 1 : 0, requests: [], writes: 0,
    async fetch(url, options) {
      const route = new URL(url).pathname;
      api.requests.push(route);
      if (route === "/auth/v1/token") {
        return reply({ access_token: "test-access", refresh_token: "test-refresh", expires_in: 3600, user });
      }
      if (options.headers.Authorization !== "Bearer test-access") return reply({}, 401);
      if (route === "/auth/v1/user") return reply(user, api.profileOffline ? 503 : 200);
      if (route === "/auth/v1/logout") return reply({}, 204);
      if (api.offline) return reply({}, 503);
      const stamp = () => ({ revision: api.revision, updated_at: new Date(1000 * api.revision).toISOString() });
      if (route === "/rest/v1/quantlab_progress") {
        return reply(api.progress ? [{ ...stamp(), progress: api.progress }] : []);
      }
      if (route === "/rest/v1/rpc/quantlab_save") {
        const { payload, expected_revision } = JSON.parse(options.body);
        if (expected_revision !== api.revision) return reply({}, 409);
        api.progress = payload;
        api.revision++;
        api.writes++;
        return reply(stamp());
      }
      return reply({}, 404);
    }
  };
  return api;
}

async function page(api, local, session, href = home) {
  const nodes = new Map(), handlers = {}, questions = [], answers = [];
  const location = { href, hash: "", assign: url => { location.redirect = new URL(url); } };
  const listen = (event, fn) => { handlers[event] = fn; };
  function element() {
    return {
      value: "", textContent: "", innerHTML: "", children: [], dataset: {},
      classList: { toggle() {}, add() {}, remove() {} }, style: { setProperty() {} },
      querySelector: () => null, closest: () => null, scrollIntoView() {},
      querySelectorAll: () => boxes,
      showModal() { this.open = true; }, close() { this.open = false; },
      append(...children) { this.children.push(...children); },
      replaceChildren() { this.children = []; }
    };
  }
  for (const [tag, id] of html.matchAll(/<[^>]*\bid="([^"]+)"[^>]*>/g)) {
    nodes.set(id, { ...element(), hidden: /\bhidden\b/.test(tag) });
  }
  const get = id => nodes.get(id);
  const boxes = Array.from({ length: 6 }, (_, i) => ({ ...element(), dataset: { index: i } }));
  get("filter").value = "all";
  Object.defineProperty(get("detail"), "innerHTML", {
    get() { return this.content; },
    set(content) {
      this.content = content;
      nodes.set("daily", element());
      nodes.set("notes", element());
      boxes.forEach((box, i) => { box.checked = content.includes('data-index="' + i + '" checked'); });
    }
  });
  const env = {
    document: { getElementById: get, createElement: element, addEventListener: listen },
    addEventListener: listen, localStorage: local, sessionStorage: session,
    location, history: { replaceState: (_, title, url) => { location.href = url; } },
    confirm(message) { questions.push(message); return answers.shift() ?? false; },
    fetch: api.fetch, crypto: webcrypto, URL, URLSearchParams, TextEncoder, AbortController, btoa,
    setTimeout, clearTimeout, setInterval: fn => listen("poll", fn)
  };
  env.window = env;
  vm.createContext(env);
  for (const [filename, script] of scripts) vm.runInContext(script, env, { filename });
  await settle();
  return {
    get, boxes, location, local, session, answers, questions,
    click: id => get(id).onclick(),
    trigger: async event => { handlers[event](); await settle(); },
    leaveBlocked() {
      const event = { preventDefault() { this.blocked = true; } };
      handlers.beforeunload(event);
      return Boolean(event.blocked);
    },
    week(n) { location.hash = "#week-" + String(n).padStart(2, "0"); handlers.hashchange(); },
    check(i) { boxes[i].checked = true; boxes[i].onchange(); },
    note(value) { get("notes").value = value; get("notes").oninput({ target: get("notes") }); },
    restore: text => get("import").onchange({ target: { files: [{ size: 100, text: () => text }] } })
  };
}

async function signIn(api, guest) {
  const local = storage(guest), session = storage();
  const first = await page(api, local, session);
  assert.equal(first.get("login").hidden, false);
  first.click("login");
  assert.ok(first.get("consent").open);
  first.click("cancelAuth");
  assert.equal(first.location.redirect, undefined);
  first.click("login");
  await first.click("authorize");
  assert.equal(first.location.redirect.searchParams.get("provider"), "github");
  const app = await page(api, local, session, home + "?code=simulated-return");
  assert.equal(app.location.href, home);
  return app;
}

test("local guests can study all weeks, mark sessions, search, reload and restore valid backups", async () => {
  const local = storage(), api = service();
  const open = () => page(api, local, storage(), "file:///course/index.html");
  const app = await open();
  const { get } = app;
  assert.ok(get("account").hidden);
  app.note("<b>& study notes");
  assert.doesNotMatch(get("detail").innerHTML, /<b>& study notes/);
  get("start").onchange({ target: { value: "2027-01-05" } });
  assert.equal(JSON.parse(local.getItem(key)).start, "2027-01-04");
  get("start").onchange({ target: { value: "2027-02-01" } });
  assert.match(get("detail").innerHTML, /1 Feb .*6 Feb 2027/);
  const backup = local.getItem(key);
  get("search").value = "likelihood";
  get("search").oninput();
  assert.match(get("weeklist").innerHTML, /statistical evidence/);
  get("search").value = "";
  for (let n = 1; n <= 48; n++) {
    app.week(n);
    const folder = "weeks/week-" + String(n).padStart(2, "0") + "/";
    for (const link of [folder + "week.pdf", folder + "lab.ipynb", "tree/main/" + folder]) {
      assert.ok(get("detail").innerHTML.includes(link));
    }
    for (let i = 0; i < 6; i++) app.check(i);
  }
  assert.match(get("totals").innerHTML, /480/);
  const fresh = await open();
  assert.equal(fresh.get("percent").textContent, "100%");
  fresh.get("filter").value = "done";
  fresh.get("filter").onchange();
  assert.equal(fresh.get("matches").textContent, "48 / 48");
  await fresh.restore("{}");
  assert.equal(fresh.get("percent").textContent, "100%");
  fresh.answers.push(true);
  await fresh.restore(backup);
  assert.equal(fresh.get("percent").textContent, "0%");
  assert.equal(fresh.get("notes").value, "<b>& study notes");
  assert.deepEqual(api.requests, []);
});

test("only a verified GitHub identity starts account sync, with guest data kept separate", async () => {
  const guest = empty();
  guest.weeks[0].notes = "guest note";
  const api = service();
  const app = await signIn(api, guest);
  assert.match(app.get("identity").textContent, /@student/);
  assert.equal(app.get("notes").value, "");
  assert.equal(app.get("migration").hidden, false);
  assert.equal(api.writes, 0);
  app.click("skipCopy");
  app.note("private note");
  app.check(5);
  assert.equal(app.leaveBlocked(), true);
  await app.click("syncNow");
  assert.equal(app.leaveBlocked(), false);
  assert.equal(api.progress.weeks[0].notes, "private note");
  assert.equal(api.progress.weeks[0].checks[5], true);
  assert.deepEqual(JSON.parse(app.local.getItem(key)), guest);
  assert.equal(app.get("migration").hidden, true);
  const restored = await page(api, app.local, app.session);
  assert.equal(restored.get("notes").value, "private note");
  await restored.click("logout");
  assert.equal(restored.get("notes").value, "guest note");
  assert.equal(restored.boxes[5].checked, false);
  assert.equal(restored.session.length, 0);
  assert.equal(restored.get("login").hidden, false);
  const invalid = service();
  invalid.user.app_metadata.provider = "other";
  const refused = await signIn(invalid, guest);
  assert.equal(refused.get("notes").value, "guest note");
  assert.ok(invalid.requests.every(route => !route.startsWith("/rest/")));
});

test("copying guest progress requires explicit consent and a second choice for conflicting notes", async () => {
  const guest = empty(), cloud = empty();
  guest.weeks[0].notes = "guest";
  guest.weeks[0].checks[1] = true;
  cloud.weeks[0].notes = "cloud";
  cloud.weeks[0].checks[5] = true;
  const api = service(cloud);
  const app = await signIn(api, guest);
  app.answers.push(false, true, false);
  app.click("copyLocal");
  app.click("copyLocal");
  assert.match(app.questions.at(-1), /Week 01 notes/);
  assert.equal(app.get("notes").value, "cloud");
  assert.equal(api.writes, 0);
  app.answers.push(true, true);
  app.click("copyLocal");
  await app.click("syncNow");
  assert.equal(api.writes, 1);
  assert.equal(api.progress.weeks[0].notes, "guest");
  assert.ok(api.progress.weeks[0].checks[1] && api.progress.weeks[0].checks[5]);
  assert.deepEqual(JSON.parse(app.local.getItem(key)), guest);
});

test("manual conflict review uses text and keeps unrelated edits after choosing the cloud note", async () => {
  const api = service(empty());
  const app = await signIn(api);
  app.note("my draft");
  app.check(5);
  api.progress.weeks[0].notes = "<b>other tab</b>";
  api.progress.weeks[0].checks[4] = true;
  api.revision++;
  await app.click("syncNow");
  assert.equal(app.get("conflict").hidden, false);
  const [heading, versions] = app.get("differences").children;
  assert.equal(heading.textContent, "Week 01 notes");
  const [mine, theirs] = versions.children.map(box => box.children[1]);
  assert.equal(mine.textContent, "my draft");
  assert.equal(theirs.textContent, "<b>other tab</b>");
  assert.equal(theirs.innerHTML, "");
  assert.equal(api.writes, 0);
  await app.click("preferRemote");
  assert.equal(app.get("conflict").hidden, true);
  assert.equal(app.get("differences").children.length, 0);
  assert.equal(app.get("notes").value, "<b>other tab</b>");
  assert.ok(api.progress.weeks[0].checks[4] && api.progress.weeks[0].checks[5]);
  assert.equal(app.local.length, 0);
});

test("independent browser sessions converge through polling without sharing guest storage", async () => {
  const api = service();
  const laptop = await signIn(api);
  const phone = await signIn(api);
  laptop.check(0);
  phone.note("phone notes");
  await laptop.click("syncNow");
  await phone.click("syncNow");
  assert.ok(phone.boxes[0].checked);
  assert.equal(laptop.get("notes").value, "");
  await laptop.trigger("poll");
  assert.equal(laptop.get("notes").value, "phone notes");
  assert.equal(api.writes, 2);
  await laptop.click("logout");
  laptop.note("guest on laptop");
  await phone.trigger("focus");
  assert.equal(phone.get("notes").value, "phone notes");
  assert.equal(phone.local.length, 0);
  assert.equal(api.writes, 2);
});

test("offline startup locks uninitialized edits but leaves study links and retries available", async () => {
  const cloud = empty();
  cloud.weeks[0].notes = "existing";
  const api = service(cloud);
  api.offline = true;
  const app = await signIn(api);
  assert.ok(app.get("notes").disabled && app.get("load").disabled && app.boxes[0].disabled);
  assert.match(app.get("detail").innerHTML, /week-01\/week.pdf/);
  assert.equal(app.get("syncNow").disabled, false);
  api.offline = false;
  await app.trigger("online");
  assert.equal(app.get("notes").value, "existing");
  assert.equal(app.get("notes").disabled, false);
  assert.equal(api.writes, 0);
  api.offline = true;
  app.note("unsynced");
  await app.click("syncNow");
  assert.equal(app.leaveBlocked(), true);
  app.answers.push(false);
  await app.click("logout");
  assert.equal(app.get("notes").value, "unsynced");
  assert.equal(api.progress.weeks[0].notes, "existing");
  api.offline = false;
  await app.trigger("focus");
  assert.equal(api.progress.weeks[0].notes, "unsynced");
  assert.equal(app.leaveBlocked(), false);
});

test("guest fallback after failed account verification does not upload guest work on retry", async () => {
  const api = service(empty());
  api.profileOffline = true;
  const app = await signIn(api);
  assert.equal(app.get("syncNow").hidden, false);
  app.note("guest while disconnected");
  api.profileOffline = false;
  await app.click("syncNow");
  assert.match(app.get("identity").textContent, /@student/);
  assert.equal(app.get("notes").value, "");
  assert.equal(api.writes, 0);
  await app.click("logout");
  assert.equal(app.get("notes").value, "guest while disconnected");
});

test("a slow file import cannot cross the sign-out boundary", async () => {
  const api = service(empty());
  const app = await signIn(api);
  let finish;
  const imported = empty();
  imported.weeks[0].notes = "for account only";
  app.answers.push(true);
  const operation = app.restore(new Promise(resolve => { finish = resolve; }));
  await app.click("logout");
  finish(JSON.stringify(imported));
  await operation;
  assert.equal(app.get("notes").value, "");
  assert.equal(app.local.length, 0);
  assert.equal(api.writes, 0);
});
