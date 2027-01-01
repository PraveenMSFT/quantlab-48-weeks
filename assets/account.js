"use strict";

// The Pages client knows only a publishable key. Supabase handles the GitHub
// secret, and database policies enforce the owner on every read and write.
(() => {
  const HOME = "https://praveenmsft.github.io/quantlab-48-weeks/";
  const READ = "/rest/v1/quantlab_progress?select=progress,revision,updated_at";
  const SAVE = "/rest/v1/rpc/quantlab_save";
  const TUTOR_READ = "/rest/v1/quantlab_tutor?select=progress,revision,updated_at";
  const TUTOR_SAVE = "/rest/v1/rpc/quantlab_tutor_save";
  const TOKEN = "/auth/v1/token?grant_type=";
  const LOGOUT = "/auth/v1/logout?scope=local";
  const error = code => Object.assign(new Error(code), { code });
  const nonempty = value => typeof value === "string" && value.length > 0;
  const validRevision = row => Number.isSafeInteger(row?.revision) && row.revision > 0 &&
    nonempty(row.updated_at) && Number.isFinite(Date.parse(row.updated_at));

  function createAuth(config, env = window) {
    const { url, key } = config || {};
    const canonical = env.location?.href?.split(/[?#]/)[0];
    const onSite = canonical === HOME || canonical === HOME + "index.html";
    const available = Boolean(onSite &&
      typeof url === "string" && /^https:\/\/[a-z0-9]{20}\.supabase\.co\/?$/.test(url) &&
      typeof key === "string" && /^sb_publishable_[A-Za-z0-9_-]{20,128}$/.test(key) &&
      env.crypto?.subtle?.digest && env.crypto?.getRandomValues && env.fetch &&
      env.history?.replaceState && env.location.assign && typeof AbortController === "function");
    const base = available ? url.replace(/\/$/, "") : "";
    const slot = "quantlab-48-weeks:auth:" + base;
    let session = null;
    let verified = false;
    let generation = 0;
    let refreshing, restoring;

    // Never use a device-wide store for session or provider credentials.
    function store(value) {
      try {
        if (value) env.sessionStorage.setItem(slot, JSON.stringify(value));
        else env.sessionStorage.removeItem(slot);
      } catch { throw error("storage"); }
    }

    function read() {
      let raw;
      try { raw = env.sessionStorage.getItem(slot); }
      catch { throw error("storage"); }
      try { return JSON.parse(raw); }
      catch { throw error("auth"); }
    }

    function clear() {
      ++generation;
      verified = false;
      session = refreshing = restoring = null;
      store(null);
    }

    // A response from before sign-out must never re-create a session or
    // deliver a previous learner's progress to the next one.
    function check(epoch) {
      if (epoch !== generation) throw error("auth");
    }

    async function request(path, token, data) {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 15000);
      const headers = { apikey: key };
      if (token) headers.Authorization = "Bearer " + token;
      if (data) headers["Content-Type"] = "application/json";
      try {
        const response = await env.fetch(base + path, {
          method: data || path === LOGOUT ? "POST" : "GET",
          headers, body: data && JSON.stringify(data), signal: controller.signal,
          redirect: "error", credentials: "omit", cache: "no-store", referrerPolicy: "no-referrer"
        });
        const status = response.status;
        if (status === 409 && (path === SAVE || path === TUTOR_SAVE)) throw error("conflict");
        if (status === 401 || status === 403 ||
            (path.startsWith(TOKEN) && (status === 400 || status === 422))) throw error("auth");
        if (status >= 500 || status === 408 || status === 429) throw error("offline");
        if (!response.ok) throw error("service");
        if (path !== LOGOUT) return await response.json();
      } catch (e) {
        if (["auth", "conflict", "offline", "service"].includes(e?.code)) throw e;
        throw error(e instanceof SyntaxError ? "service" : "offline");
      } finally {
        clearTimeout(timer);
      }
    }

    function base64url(bytes) {
      return btoa(String.fromCharCode(...bytes)).replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/, "");
    }

    async function login() {
      if (!available) throw error("service");
      clear();
      const epoch = generation;
      let verifier, hash;
      try {
        verifier = base64url(env.crypto.getRandomValues(new Uint8Array(32)));
        hash = await env.crypto.subtle.digest("SHA-256", new TextEncoder().encode(verifier));
      } catch { throw error("service"); }
      check(epoch);
      const params = new URLSearchParams({
        provider: "github", scopes: "user:email", redirect_to: HOME,
        code_challenge: base64url(new Uint8Array(hash)), code_challenge_method: "s256"
      });
      store({ verifier, started: Date.now() });
      try { env.location.assign(base + "/auth/v1/authorize?" + params); }
      catch {
        clear();
        throw error("service");
      }
    }

    function callback() {
      const { searchParams, hash } = new URL(env.location.href);
      const fragment = new URLSearchParams(hash.slice(1));
      const unsafe = ["error", "error_code", "error_description", "access_token",
        "refresh_token", "provider_token"].some(k => searchParams.has(k) || fragment.has(k));
      if (!unsafe && !searchParams.has("code")) return null;
      // Strip the entire OAuth response synchronously, including any errors.
      try { env.history.replaceState(null, "", HOME); }
      catch { throw error("service"); }
      const codes = searchParams.getAll("code");
      if (unsafe || codes.length !== 1 || !codes[0]) throw error("auth");
      return codes[0];
    }

    function accept(tokens, epoch, owner) {
      check(epoch);
      const id = tokens?.user?.id;
      if (!nonempty(id) || (owner && id !== owner)) throw error("auth");
      if (!nonempty(tokens.access_token) || !nonempty(tokens.refresh_token) ||
          !Number.isFinite(tokens.expires_in) || tokens.expires_in <= 0) throw error("service");
      // Whitelist fields. In particular, never persist a GitHub provider_token.
      session = {
        id, access: tokens.access_token, refresh: tokens.refresh_token,
        expires: Date.now() + tokens.expires_in * 1000
      };
      store(session);
    }

    function refresh(epoch) {
      if (!refreshing) {
        const { id, refresh } = session;
        refreshing = request(TOKEN + "refresh_token", null, { refresh_token: refresh })
          .then(tokens => accept(tokens, epoch, id))
          .finally(() => { if (epoch === generation) refreshing = null; });
      }
      return refreshing;
    }

    async function authorized(path, data) {
      if (!available) throw error("service");
      if (!session || (!verified && path !== "/auth/v1/user")) throw error("auth");
      const epoch = generation;
      try {
        if (session.expires <= Date.now() + 30000) await refresh(epoch);
        check(epoch);
        const access = session.access;
        let result;
        try { result = await request(path, access, data); }
        catch (e) {
          check(epoch);
          if (e.code !== "auth") throw e;
          if (session.access === access) await refresh(epoch);
          check(epoch);
          result = await request(path, session.access, data);
        }
        check(epoch);
        return result;
      } catch (e) {
        if (e.code === "auth" && generation === epoch) clear();
        throw e;
      }
    }

    async function resume(epoch) {
      try {
        verified = false;
        const code = callback();
        const saved = read();
        if (session && session.id !== saved?.id) throw error("auth");
        if (code && !saved?.verifier) throw error("auth");
        if (!saved) return null;
        if (saved.verifier) {
          if (!code && !saved.code) return null;
          if (!Number.isFinite(saved.started) || Date.now() - saved.started > 15 * 60000 ||
              !/^[A-Za-z0-9_-]{43}$/.test(saved.verifier)) throw error("auth");
          // Keep the one-use code in this tab only until a successful exchange,
          // so a connection failure after URL cleanup can be retried.
          if (code) store({ ...saved, code });
          const tokens = await request(TOKEN + "pkce", null, {
            auth_code: code || saved.code, code_verifier: saved.verifier
          });
          accept(tokens, epoch);
        } else {
          if (!nonempty(saved.id) || !nonempty(saved.access) ||
              !nonempty(saved.refresh) || !Number.isFinite(saved.expires)) throw error("auth");
          session = saved;
        }
        const user = await authorized("/auth/v1/user");
        check(epoch);
        if (user?.id !== session.id || user.app_metadata?.provider !== "github" ||
            user.is_anonymous) throw error("auth");
        const profile = Array.isArray(user.identities) &&
          user.identities.find(item => item?.provider === "github")?.identity_data;
        const login = profile?.user_name || profile?.preferred_username || user.user_metadata?.user_name;
        verified = true;
        return { id: user.id, login: nonempty(login) && /^[a-z0-9_-]{1,100}$/i.test(login) ? login : "GitHub" };
      } catch (e) {
        if (epoch === generation && e.code === "auth") clear();
        throw e;
      }
    }

    async function restore() {
      if (!available) return null;
      if (!restoring) {
        const epoch = generation;
        restoring = resume(epoch).finally(() => { if (generation === epoch) restoring = null; });
      }
      return restoring;
    }

    async function readRecord(path) {
      const rows = await authorized(path);
      if (!Array.isArray(rows) || rows.length > 1 ||
          rows.some(row => !validRevision(row) || !row.progress)) throw error("service");
      return rows;
    }

    async function writeRecord(path, payload, expected_revision) {
      if (!Number.isSafeInteger(expected_revision) || expected_revision < 0) throw error("service");
      const row = await authorized(path, { payload, expected_revision });
      if (!validRevision(row) || row.revision !== expected_revision + 1) throw error("service");
      return { revision: row.revision, updated_at: row.updated_at };
    }

    async function logout() {
      if (!available) return;
      let token;
      try { token = session?.access || read()?.access; }
      finally { clear(); }
      if (nonempty(token)) await request(LOGOUT, token);
    }

    function storeApi(readPath, writePath) {
      return Object.freeze({pull:()=>readRecord(readPath),
        push:(snapshot,revision)=>writeRecord(writePath,snapshot,revision)});
    }
    return Object.freeze({ available, login, restore, ...storeApi(READ,SAVE), logout,
      tutor:storeApi(TUTOR_READ,TUTOR_SAVE) });
  }

  if (typeof window !== "undefined") window.QuantAuth = createAuth;
  if (typeof module !== "undefined" && module.exports) module.exports = createAuth;
})();
