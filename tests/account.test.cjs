"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const { webcrypto, createHash } = require("node:crypto");
const createAuth = require("../assets/account.js");

const home = "https://praveenmsft.github.io/quantlab-48-weeks/";
const url = "https://abcdefghijklmnopqrst.supabase.co";
const config = { url, key: "sb_publishable_" + "x".repeat(30) };
const user = {
  id: "user-a", app_metadata: { provider: "github" },
  identities: [{ provider: "github", identity_data: { user_name: "learner" } }]
};
const account = { id: user.id, login: "learner" };
const tokens = {
  user, access_token: "access1", refresh_token: "refresh1", expires_in: 3600,
  provider_token: "discard-github-credential", provider_refresh_token: "discard-this-too"
};
const revision = { revision: 1, updated_at: "2027-01-01T00:00:00Z" };
const payload = { course: "quantlab-48-weeks:v1", weeks: [] };
const offline = () => { throw new TypeError("private network detail"); };
const failure = code => ({ code, message: code });

// A tab has its own volatile storage. No test calls the real network.
function tab(href = home) {
  const calls = [], responses = [], storage = new Map();
  const env = {
    crypto: webcrypto,
    location: { href, assign(target) { this.href = target; } },
    history: { replaceState(_, __, target) { env.location.href = target; } },
    sessionStorage: {
      getItem: k => storage.get(k) ?? null,
      setItem: (k, v) => storage.set(k, v),
      removeItem: k => storage.delete(k)
    },
    get localStorage() { throw new Error("Unexpected persistent storage access"); },
    async fetch(target, options) {
      calls.push({ target, ...options, href: env.location.href });
      const next = responses.shift();
      const result = typeof next === "function" ? await next() : next;
      const status = typeof result === "number" ? result : 200;
      return { status, ok: status >= 200 && status < 300, json: async () => result };
    }
  };
  const auth = createAuth(config, env);
  return { auth, env, calls, responses, storage };
}

async function returning(t, response = tokens) {
  await t.auth.login();
  t.env.location.href = home + "?code=one-use";
  t.responses.push(response, user);
  const client = createAuth(config, t.env);
  assert.deepEqual(await client.restore(), account);
  return client;
}

test("only the canonical Pages site and hosted public config enable account traffic", async () => {
  for (const [href, cfg] of [
    [home, null], [home, {}], [home, { ...config, key: "sb_secret_" + "x".repeat(30) }],
    [home, { ...config, key: "eyJ.legacy.token" }], [home, { ...config, url: url + ".example" }],
    [home, { ...config, url: url + "/redirect" }], [home, { ...config, url: url.replace("https", "http") }],
    ["file:///C:/index.html", config], ["https://praveenmsft.github.io/other/", config],
    [home + "extra/", config], ["https://example.com/?next=" + home, config]
  ]) {
    const t = tab(href);
    const auth = createAuth(cfg, t.env);
    assert.equal(auth.available, false);
    assert.equal(await auth.restore(), null);
    await assert.rejects(auth.login(), failure("service"));
    await assert.rejects(auth.pull(), failure("service"));
    await assert.rejects(auth.push(payload, 0), failure("service"));
    await auth.logout();
    assert.equal(t.calls.length, 0);
    assert.equal(t.env.location.href, href);
  }
});

test("PKCE uses only email scope, a fixed return URL and an ephemeral verifier", async () => {
  const t = tab(home + "index.html#week-01");
  assert.equal(await t.auth.restore(), null);
  const auth = await returning(t);
  assert.equal(t.calls.length, 2);
  const [exchange, verify] = t.calls;
  assert.equal(exchange.target, url + "/auth/v1/token?grant_type=pkce");
  assert.equal(exchange.method, "POST");
  assert.equal(exchange.headers.apikey, config.key);
  assert.equal(exchange.headers.Authorization, undefined);
  assert.equal(exchange.href, home);
  assert.equal(verify.target, url + "/auth/v1/user");
  assert.equal(verify.headers.Authorization, "Bearer access1");
  const body = JSON.parse(exchange.body);
  assert.equal(body.auth_code, "one-use");
  assert.match(body.code_verifier, /^[a-zA-Z0-9_-]{43}$/);
  const [saved] = t.storage.values();
  assert.doesNotMatch(saved, /discard|one-use|verifier|learner/);
  // Reloading in this tab checks the user again. Other tabs start as guests.
  t.responses.push(user);
  assert.deepEqual(await createAuth(config, t.env).restore(), account);
  assert.equal(await tab().auth.restore(), null);
  await auth.logout();

  await t.auth.login();
  const redirect = new URL(t.env.location.href);
  const { verifier } = JSON.parse([...t.storage.values()][0]);
  assert.notEqual(verifier, body.code_verifier);
  assert.equal(redirect.origin + redirect.pathname, url + "/auth/v1/authorize");
  assert.deepEqual(Object.fromEntries(redirect.searchParams), {
    provider: "github", scopes: "user:email", redirect_to: home,
    code_challenge_method: "s256",
    code_challenge: createHash("sha256").update(verifier).digest("base64url")
  });
});

test("unsolicited callbacks, implicit credentials and provider errors are stripped and rejected", async () => {
  for (const suffix of ["?code=unknown", "?code=a&code=b", "#access_token=private",
    "?error=denied&error_description=private", "#error=denied"]) {
    const t = tab(home + suffix);
    await assert.rejects(t.auth.restore(), failure("auth"));
    assert.equal(t.env.location.href, home);
    assert.equal(t.calls.length, 0);
  }
});

test("blocked storage prevents redirect, and malformed state fails closed", async () => {
  const t = tab();
  t.env.sessionStorage.setItem = () => { throw new Error("blocked"); };
  await assert.rejects(t.auth.login(), failure("storage"));
  assert.equal(t.env.location.href, home);
  t.env.sessionStorage.getItem = () => "malformed";
  await assert.rejects(t.auth.restore(), failure("auth"));
  assert.equal(t.calls.length, 0);
});

test("retry an offline exchange and user check without showing unverified progress", async () => {
  const t = tab();
  await t.auth.login();
  t.env.location.href = home + "?code=retry";
  t.responses.push(offline, tokens, offline, user);
  await assert.rejects(t.auth.restore(), failure("offline"));
  assert.equal(t.env.location.href, home);
  await assert.rejects(t.auth.restore(), failure("offline"));
  await assert.rejects(t.auth.pull(), failure("auth"));
  assert.deepEqual(await t.auth.restore(), account);
  assert.equal(t.calls[0].body, t.calls[1].body);
  assert.equal(t.calls.length, 4);
});

test("reject a non-GitHub identity or an unexpected account", async () => {
  for (const invalid of [{ ...user, id: "user-b" }, { ...user, app_metadata: { provider: "email" } }]) {
    const t = tab();
    await t.auth.login();
    t.env.location.href = home + "?code=test";
    t.responses.push(tokens, invalid);
    await assert.rejects(t.auth.restore(), failure("auth"));
    await assert.rejects(t.auth.pull(), failure("auth"));
    assert.equal(t.storage.size, 0);
  }
});

test("RLS read and compare-and-swap RPC use only the signed-in JWT and expected revision", async () => {
  const t = tab();
  const auth = await returning(t);
  const rows = [{ ...revision, progress: payload }];
  t.responses.push([], revision, rows, 409, 400, 503, [...rows, ...rows]);
  assert.deepEqual(await auth.pull(), []);
  assert.deepEqual(await auth.push(payload, 0), revision);
  assert.deepEqual(await auth.pull(), rows);
  await assert.rejects(auth.push(payload, 1), failure("conflict"));
  await assert.rejects(auth.push(payload, 1), failure("service"));
  await assert.rejects(auth.pull(), failure("offline"));
  await assert.rejects(auth.pull(), failure("service"));
  assert.equal(t.calls[2].target, url + "/rest/v1/quantlab_progress?select=progress,revision,updated_at");
  assert.equal(t.calls[3].target, url + "/rest/v1/rpc/quantlab_save");
  assert.deepEqual(JSON.parse(t.calls[3].body), { payload, expected_revision: 0 });
  for (const call of t.calls.slice(2)) {
    assert.equal(call.headers.Authorization, "Bearer access1");
    assert.equal(call.headers.apikey, config.key);
    assert.equal(call.credentials, "omit");
    assert.equal(call.redirect, "error");
    assert.equal(call.referrerPolicy, "no-referrer");
    assert.ok(call.signal instanceof AbortSignal);
  }
});

test("concurrent expired requests share one token rotation and reject invalid refreshes", async () => {
  const t = tab();
  const auth = await returning(t);
  t.responses.push(401, 401, { ...tokens, access_token: "access2", refresh_token: "refresh2" }, [], []);
  assert.deepEqual(await Promise.all([auth.pull(), auth.pull()]), [[], []]);
  assert.equal(t.calls[4].target, url + "/auth/v1/token?grant_type=refresh_token");
  assert.deepEqual(JSON.parse(t.calls[4].body), { refresh_token: "refresh1" });
  assert.equal(t.calls[5].headers.Authorization, "Bearer access2");
  assert.equal(t.calls[6].headers.Authorization, "Bearer access2");
  t.responses.push(401, 400);
  await assert.rejects(auth.pull(), failure("auth"));
  assert.deepEqual(JSON.parse(t.calls.at(-1).body), { refresh_token: "refresh2" });
  assert.equal(t.storage.size, 0);
});

test("refresh refuses tokens belonging to another account before sending a write", async () => {
  const t = tab();
  const auth = await returning(t);
  t.responses.push(401, { ...tokens, user: { ...user, id: "user-b" } });
  await assert.rejects(auth.push(payload, 0), failure("auth"));
  assert.equal(t.calls.length, 4);
  assert.equal(t.storage.size, 0);
});

test("a near-expiry session refreshes first, and offline verification is retried", async () => {
  const t = tab();
  const auth = await returning(t);
  const [key] = t.storage.keys();
  const saved = JSON.parse(t.storage.get(key));
  t.storage.set(key, JSON.stringify({ ...saved, expires: Date.now() + 5000 }));
  t.responses.push(offline, { ...tokens, access_token: "access2", refresh_token: "refresh2" }, user);
  await assert.rejects(auth.restore(), failure("offline"));
  await assert.rejects(auth.pull(), failure("auth"));
  assert.equal(JSON.parse(t.storage.get(key)).refresh, "refresh1");
  assert.deepEqual(await auth.restore(), account);
  assert.equal(t.calls.at(-1).headers.Authorization, "Bearer access2");
  assert.equal(JSON.parse(t.storage.get(key)).refresh, "refresh2");
});

test("sign-out during a pending exchange cannot re-create the old session", async () => {
  const t = tab();
  await t.auth.login();
  t.env.location.href = home + "?code=pending";
  let respond;
  t.responses.push(() => new Promise(resolve => { respond = resolve; }));
  const pending = t.auth.restore();
  await t.auth.logout();
  respond(tokens);
  await assert.rejects(pending, failure("auth"));
  assert.equal(t.storage.size, 0);
  assert.equal(await t.auth.restore(), null);
});

test("offline sign-out clears this tab immediately and discards delayed progress", async () => {
  const t = tab();
  const auth = await returning(t);
  let respond;
  t.responses.push(() => new Promise(resolve => { respond = resolve; }), offline);
  const pending = auth.pull();
  const signout = auth.logout();
  assert.equal(t.storage.size, 0);
  await assert.rejects(signout, failure("offline"));
  assert.equal(t.calls.at(-1).target, url + "/auth/v1/logout?scope=local");
  assert.equal(t.calls.at(-1).method, "POST");
  assert.equal(await auth.restore(), null);
  respond([{ ...revision, progress: payload }]);
  await assert.rejects(pending, failure("auth"));
  assert.equal(t.storage.size, 0);
});
