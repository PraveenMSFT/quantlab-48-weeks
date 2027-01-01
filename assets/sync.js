"use strict";

// Each instance is bound to one verified GitHub session. Guest progress is
// managed separately by the tracker, never read from here.
(() => {
  function createSync({ auth, merge, storage, owner, onData, onState, tutor=false }) {
    const prefix = tutor ? "quantlab-48-weeks:tutor:v1:" : "quantlab-48-weeks:sync:v1:";
    if (typeof owner !== "string" || !owner.trim()) throw Error("Missing account ID.");
    const key = prefix + owner;
    let started = false, stopped = false, cached = Boolean(storage);
    let timer, running;
    // head is the last agreed revision. draft is a detached, replace-only
    // snapshot, so a response can never overwrite edits made during a request.
    let head = null, draft = null, conflict = null, sending = null;

    function pending() {
      return !stopped && Boolean(sending || (head && !merge.equal(head.progress, draft)));
    }

    function notify(status) {
      if (!stopped) onState({
        status,
        conflicts: conflict ? [...conflict.labels] : [],
        updatedAt: conflict?.row.updated_at ?? head?.updated_at ?? null,
        cached
      });
    }

    function backup() {
      if (!storage || stopped) return;
      try {
        if (pending()) storage.setItem(key, JSON.stringify({ owner, head, draft, sending }));
        else storage.removeItem(key);
        cached = true;
      } catch {
        cached = false;
      }
    }

    function revisionInfo(row) {
      if (!Number.isSafeInteger(row?.revision) || row.revision < 1 ||
          typeof row.updated_at !== "string" || !row.updated_at) {
        throw Error("Invalid cloud revision.");
      }
      return { revision: row.revision, updated_at: row.updated_at };
    }

    function readRow(row) {
      return { ...revisionInfo(row), progress: merge.validate(row.progress) };
    }

    const newAccount = () => ({ revision: 0, updated_at: null, progress: merge.empty() });

    function restore() {
      if (!storage) return;
      try {
        const saved = JSON.parse(storage.getItem(key));
        if (!saved || saved.owner !== owner) return;
        const base = saved.head.revision === 0 ? newAccount() : readRow(saved.head);
        const edits = merge.validate(saved.draft);
        const sent = saved.sending ? merge.validate(saved.sending) : null;
        head = base;
        draft = edits;
        sending = sent;
      } catch {
        cached = false;
      }
    }

    function adopt(row, next) {
      const changed = !merge.equal(draft, next);
      head = row;
      draft = next;
      conflict = null;
      sending = null;
      backup();
      if (changed && !stopped) onData(merge.validate(draft));
    }

    function reconcile(rows) {
      if (!Array.isArray(rows) || rows.length > 1) throw Error("Invalid progress response.");
      const row = rows.length ? readRow(rows[0]) : newAccount();
      if (head && (row.revision < head.revision ||
          (row.revision === head.revision && !merge.equal(row.progress, head.progress)))) {
        throw Error("Inconsistent cloud revision.");
      }
      if (!head) return adopt(row, row.progress);

      // A lost response can hide a successful write. Recognize the submitted
      // snapshot before merging, so even an undo during that write survives.
      if (sending && row.revision > head.revision && merge.equal(row.progress, sending)) {
        return adopt(row, draft);
      }
      sending = null;
      const result = merge.threeWay(head.progress, draft, row.progress);
      if (result.conflicts.length) {
        // Keep the original common ancestor until the user chooses a side.
        conflict = { row, labels: result.conflicts };
        backup();
        return;
      }
      adopt(row, result.data);
    }

    async function run() {
      if (stopped) return;
      notify(head ? "syncing" : "loading");
      let retries = 0;
      fetchLatest: while (!stopped) {
        const rows = await auth.pull();
        if (stopped) return;
        reconcile(rows);
        if (stopped) return;
        if (conflict) return notify("conflict");
        while (!stopped && pending()) {
          clearTimeout(timer);
          sending = draft;
          backup();
          let ack;
          try {
            ack = await auth.push(merge.validate(sending), head.revision);
          } catch (error) {
            if (stopped || error?.code !== "conflict") throw error;
            // A competing writer won. Read their exact revision and merge
            // again before retrying. Bound retries under sustained contention.
            sending = null;
            backup();
            if (++retries > 3) return notify("service");
            continue fetchLatest;
          }
          if (stopped) return;
          const info = revisionInfo(ack);
          if (info.revision !== head.revision + 1) throw Error("Unexpected save revision.");
          head = { ...info, progress: sending };
          sending = null;
          retries = 0;
          backup();
        }
        clearTimeout(timer);
        return notify("saved");
      }
    }

    // Focus, polling and explicit saves share one in-flight operation.
    function sync() {
      if (stopped) return Promise.resolve();
      if (!started) return start();
      clearTimeout(timer);
      if (!running) {
        running = Promise.resolve().then(run).catch(error => {
          const code = error?.code;
          notify(code === "offline" || code === "auth" ? code : "service");
        }).finally(() => { running = null; });
      }
      return running;
    }

    function start() {
      if (!started && !stopped) {
        started = true;
        restore();
        if (draft) onData(merge.validate(draft));
      }
      return sync();
    }

    function update(snapshot) {
      if (stopped) return;
      if (!head) throw Error("Wait for cloud progress to load before editing.");
      draft = merge.validate(snapshot);
      backup();
      clearTimeout(timer);
      if (conflict) {
        conflict.labels = merge.threeWay(head.progress, draft, conflict.row.progress).conflicts;
        if (conflict.labels.length) return notify("conflict");
        conflict = null;
      }
      timer = setTimeout(sync, 700);
      notify("pending");
    }

    function resolve(choice) {
      if (choice !== "local" && choice !== "remote") throw Error("Invalid conflict choice.");
      if (stopped || !conflict) return Promise.resolve();
      const { row } = conflict;
      const result = merge.threeWay(head.progress, draft, row.progress, choice);
      adopt(row, result.data);
      // Recheck the server in case another edit arrived while the person chose.
      return running ? running.then(sync) : sync();
    }

    function stop() {
      stopped = true;
      clearTimeout(timer);
      head = draft = conflict = sending = null;
      if (!storage) return;
      try {
        storage.removeItem(key);
        for (let i = storage.length - 1; i >= 0; i--) {
          const name = storage.key(i);
          if (name?.startsWith(prefix)) storage.removeItem(name);
        }
      } catch {
        cached = false;
      }
    }

    // Expose only the exact fields in dispute, detached from the saved snapshots.
    function differences() {
      if (!conflict) return [];
      const other = conflict.row.progress;
      const values = [];
      function compare(label, before, here, there) {
        if (here !== before && there !== before && here !== there) {
          values.push({ label, here, there });
        }
      }
      compare("Course start date", head.progress.start, draft.start, other.start);
      draft.weeks.forEach((week, i) => {
        compare("Week " + String(i+1).padStart(2,"0") + " notes",
          head.progress.weeks[i].notes, week.notes, other.weeks[i].notes);
      });
      return values;
    }

    // Tutor events only ever merge by ID. A blank practice session can safely
    // start offline because run() must pull and union the server history before
    // sending any edits. The original tracker never gets this fallback.
    function practiseOffline() {
      if (!tutor || stopped || !started || head || running) return false;
      const blank = newAccount();
      adopt(blank, blank.progress);
      return true;
    }
    return { start, update, sync, resolve, stop, pending, differences,
      ...(tutor ? {practiseOffline} : {}) };
  }

  createSync.createSync = createSync;
  if (typeof window !== "undefined") window.QuantSync = createSync;
  if (typeof module !== "undefined" && module.exports) module.exports = createSync;
})();
