"use strict";
(() => {
  const byId = id => document.getElementById(id);
  // n is the permanent storage slot. order is the chronological position.
  const slots = window.QUANTLAB;
  const weeks = [...slots].sort((a,b) => a.order-b.order);
  const totalSessions = weeks.length * 5;
  const ids = new Map(weeks.map(w => [w.id,w.n]));
  if (slots.length!==64 || ids.size!==64 || slots.some((w,i) =>
      w.n!==i+1 || w.id!==window.QuantMerge.weekID(w.n) || weeks[w.order-1]!==w)) {
    byId("detail").textContent = "Course update incomplete. Reload before editing progress.";
    return;
  }
  const pad = n => String(n).padStart(2, "0");
  const repo = "https://github.com/PraveenMSFT/quantlab-48-weeks";
  const key = "quantlab-48-weeks:v1";
  const escape = text => String(text).replaceAll("&","&amp;").replaceAll("<","&lt;")
    .replaceAll(">","&gt;").replaceAll('"',"&quot;");
  const monday = s => {
    if (typeof s !== "string" || !/^[1-9]\d{3}-\d\d-\d\d$/.test(s)) return false;
    const date = new Date(s + "T00:00Z");
    return date.getUTCDay() === 1 && date.toISOString().slice(0,10) === s;
  };
  const merge = window.QuantMerge, validate = merge.validate;
  const auth = window.QuantAuth(window.QuantLabCloud);
  const tutor = window.QuantTutor?.create(auth);
  let data = merge.empty(), guest, account = null, engine = null;
  let loading = false, ready = true, dismissed = false, syncStatus = "";
  const warning = () => {
    byId("saved").classList.add("warn");
    byId("saved").textContent = "Local save unavailable. Export a backup.";
  };
  let safeToSave = true, localError = false;
  function readGuest() {
    try {
      const stored = localStorage.getItem(key);
      data = stored === null ? merge.empty() : validate(JSON.parse(stored));
      safeToSave = true;
      localError = false;
    } catch {
      safeToSave = false;
      localError = true;
      data = merge.empty();
      warning();
    }
    guest = data;
  }
  readGuest();
  function save() {
    if (!ready || loading) return;
    if (account) {
      engine.update(data);
      return;
    }
    guest = data;
    if (!safeToSave) return;
    try {
      localStorage.setItem(key, JSON.stringify(data));
      localError = false;
      byId("saved").textContent = "Saved on this device";
      byId("saved").classList.remove("warn");
    } catch { localError = true; warning(); }
  }
  const checks = n => data.weeks[n-1].checks;
  const state = n => checks(n).every(Boolean) ? "done" : checks(n).some(Boolean) ? "progress" : "open";
  const count = n => checks(n).slice(0,5).filter(Boolean).length;
  const firstOpen = () => weeks.find(w => state(w.n)!=="done")?.n || 48;
  function hashWeek() {
    const raw=location.hash.match(/^#week-(\d{1,2})([AB]?)$/i);
    return raw && ids.get(pad(raw[1])+raw[2].toUpperCase()) || firstOpen();
  }
  let selected = hashWeek();
  function list() {
    const find = byId("search").value.toLowerCase().trim();
    const filter = byId("filter").value;
    const shown = weeks.filter(w => {
      const s = state(w.n);
      const fields = [w.id, "W"+w.id, "week "+w.id, w.n<=48?"week "+w.n:"practice", w.applied, ...w.refs.map(r=>r.name+" "+r.kind+" "+r.source), w.title,w.block,w.lab,w.goal,...w.extra,
        ...w.days.map(d=>[d.title,d.section,d.task,d.source].join(" "))];
      return (filter==="all" || (filter==="practice" && w.n>48) || filter===s || (filter==="open" && s!=="done"))
        && fields.join(" ").toLowerCase().includes(find);
    });
    byId("matches").textContent = shown.length + " / "+weeks.length;
    const panel = byId("weeklist");
    const top = panel.scrollTop;
    panel.innerHTML = shown.map((w,i) => {
      const s = state(w.n), active = w.n===selected;
      const group = w.group===shown[i-1]?.group ? "" : '<div class="sectionname">'+escape(w.block)+'</div>';
      return group+'<button class="wk '+s+(active?' active':'')+'" data-week="'+w.n+'" aria-current="'+active+
        '"><span>'+w.id+'</span><span>'+escape(w.title)+'</span><span aria-label="'+
        ({progress:"In progress",open:"Unstarted",done:"Completed"})[s]+'">'+
        ({done:"✓",progress:"◐",open:"○"})[s]+'</span></button>';
    }).join("") || '<p class="sectionname">No matches. Try a different topic or filter.</p>';
    panel.scrollTop = top;
  }
  function summary() {
    let total = 0, complete = 0, labs = 0;
    byId("timeline").innerHTML = weeks.map(w => {
      const n = w.n, s = state(n);
      total += count(n); complete += Number(s==="done"); labs += Number(checks(n)[5]);
      const tip = "Week "+w.id+" · "+escape(w.title)+" · "+count(n)+"/5 sessions"+(checks(n)[5]?" · Lab complete":"");
      return '<button class="'+s+(n===selected?' active':'')+'" data-week="'+n+'" title="'+tip+
        '" aria-label="'+tip+'" aria-current="'+(n===selected)+'"></button>';
    }).join("");
    const percentage = (total/totalSessions*100).toFixed(1).replace(/\.0$/,"")+"%";
    byId("percent").textContent = percentage;
    byId("ring").style.setProperty("--pct",percentage);
    byId("resume").textContent = complete===weeks.length ? "Review →" : "Continue · W"+slots[firstOpen()-1].id+" →";
    byId("totals").innerHTML = [[total+"/"+totalSessions,"sessions"],[complete+"/"+weeks.length,"weeks"],[labs+"/"+weeks.length,"labs"],[2*total,"hours"]]
      .map(([num,label])=>"<span><strong>"+num+"</strong> "+label+"</span>").join("");
    if (!ready) {
      byId("percent").textContent = "—";
      byId("totals").textContent = "Progress unavailable until the account loads.";
      byId("resume").textContent = "Browse weeks";
    }
    list();
  }
  const dateLabel = (i,year=false) => {
    const day = new Date(data.start+"T00:00Z");
    day.setUTCDate(day.getUTCDate()+7*(slots[selected-1].order-1)+[0,1,3,4,5][i]);
    return day.toLocaleDateString("en-GB",{day:"numeric",month:"short",year:year?"numeric":undefined,timeZone:"UTC"});
  };
  const link = (url,text,cls="") => '<a target="_blank" rel="noopener noreferrer" class="'+cls+'" href="'+
    escape(url)+'">'+escape(text)+' ↗</a>';
  function detail() {
    const w=slots[selected-1], id=w.id, base="weeks/week-"+id+"/";
    const check = i => '<input type="checkbox" id="check'+i+'" data-index="'+i+'"'+(checks(w.n)[i]?' checked':'')+'>';
    byId("detail").innerHTML =
      '<div class="datehead"><div class="kicker">WEEK '+id+' &nbsp;/&nbsp; '+"STEP "+w.order+" OF "+weeks.length+" &nbsp;/&nbsp; "+escape(w.block.toUpperCase())+
      '</div><span>'+dateLabel(0)+' – '+dateLabel(4,true)+'</span></div><h2 class="weekly-title">'+escape(w.title)+
      '</h2><p>'+escape(w.goal)+'</p><div class="resources">'+link(base+"week.pdf","Study PDF","action primary")+
      '<a class="action" download="QuantLab-W'+id+'.ipynb" href="'+base+'lab.ipynb">Notebook ↓</a>'+
      link(repo+"/tree/main/"+base,"Weekly folder","action")+link(base+"README.md","Local notes","action")+
      (tutor?.supports(w.n) ? '<button id="weekTutor">Socratic tutor</button>' : "")+
      '</div><section class="study-links" aria-label="Applied exercise"><div class="rowhead"><h2>'+
      (w.n>48?'Practice lab':'Applied exercise')+'</h2>'+link("guide/sources.html#W"+id,"Source index")+
      '</div><p>'+escape(w.applied)+'</p><div class="sourcecards">'+
      w.refs.map((r,j)=>'<a rel="noopener noreferrer" target="_blank" href="'+escape(r.url)+'"><small>'+
        (j===0?"Start here · ":"")+escape(r.kind)+'</small><b>'+escape(r.name)+' ↗</b><span>'+escape(r.source)+'</span></a>').join("")+
      '</div><p class="pass">'+escape(w.evidence)+'</p></section><div class="rowhead"><h2>Five sessions</h2><span id="daily">'+count(w.n)+'/5 done · 2 h each</span></div>'+
      w.days.map((d,i)=>'<div class="session'+(checks(w.n)[i]?' finished':'')+'">'+check(i)+
        '<div class="day">'+d.day.slice(0,3)+'<span>'+dateLabel(i)+'</span></div><div class="body"><label for="check'+i+'">'+
        escape(d.title)+'</label><p>'+escape(d.task)+'</p>'+link(d.url,d.source+" · "+d.section)+'</div></div>').join("")+
      '<div class="labbox"><div class="labhead">'+check(5)+'<label for="check5">Lab · '+escape(w.lab)+
      '</label></div><p>'+escape(w.proof)+'</p>'+link(repo+"/blob/main/"+base+"lab.ipynb","Preview notebook")+
      w.extra.map(file=>link(base+file,file)).join("")+(w.worked?link("guide/QuantLab.pdf#page="+w.worked,"Worked example"):"")+
      '</div><label for="notes"><b>My notes</b></label><textarea id="notes" maxlength="10000" placeholder="What did you test? What would change your conclusion?"></textarea>'+
      '<div class="navweek"><button data-week="'+(weeks[w.order-2]?.n||0)+'" '+(w.order===1?"disabled":"")+'>← Previous</button>'+
      '<span class="count">'+w.order+' / '+weeks.length+'</span><button data-week="'+(weeks[w.order]?.n||0)+'" '+(w.order===weeks.length?"disabled":"")+'>Next →</button></div>';
    tutor?.select(w.n);
    byId("notes").value = data.weeks[w.n-1].notes;
    byId("notes").oninput = e => {data.weeks[w.n-1].notes=e.target.value;save();};
    byId("detail").querySelectorAll("[data-index]").forEach(box => box.onchange = () => {
      checks(w.n)[Number(box.dataset.index)] = box.checked;
      box.closest(".session")?.classList.toggle("finished",box.checked);
      byId("daily").textContent = count(w.n)+"/5 done · 2 h each";
      save(); summary();
    });
    lockInputs();
  }
  function render(scroll=false) {
    selected=hashWeek();
    summary(); detail();
    const el=byId("weeklist").querySelector(".active"), panel=byId("weeklist");
    if (el) {
      const delta=el.getBoundingClientRect().top-panel.getBoundingClientRect().top;
      if (delta<0 || delta+el.offsetHeight>panel.clientHeight) panel.scrollTop+=delta-panel.clientHeight/3;
    }
    if (scroll) byId("detail").scrollIntoView({block:"start"});
  }
  function go(n) {
    if (!slots[n-1]) return;
    const hash="#week-"+slots[n-1].id;
    if (location.hash===hash) render(true); else location.hash=hash;
  }
  document.addEventListener("click",e => {
    const button=e.target.closest("[data-week]");
    if (button) go(Number(button.dataset.week));
  });
  window.addEventListener("hashchange",()=>render(true));
  byId("resume").onclick=()=>go(firstOpen());
  byId("search").oninput=byId("filter").onchange=()=>{list();byId("weeklist").scrollTop=0;};
  const status = msg => {byId("status").textContent=msg;};
  byId("backup").onclick=()=>{
    status(""); byId("start").value=data.start; byId("settings").showModal();
  };
  byId("close").onclick=()=>byId("settings").close();
  byId("start").onchange=e=>{
    if (!monday(e.target.value)) {
      e.target.value=data.start;
      return status("Select a Monday. Your current dates are unchanged.");
    }
    data.start=e.target.value;save();detail();status("Calendar updated.");
  };
  byId("export").onclick=()=>{
    const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:"application/json"}));
    const a=document.createElement("a");
    a.href=url;a.download="quantlab-progress-"+new Date().toISOString().slice(0,10)+".json";
    document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);
  };
  byId("load").onclick=()=>byId("import").click();
  byId("import").onchange=async e=>{
    const file=e.target.files[0]; e.target.value="";
    if (!file || !ready || loading) return;
    const target = account;
    try {
      if (file.size>5000000) throw Error("Unexpected backup size.");
      const raw=JSON.parse(await file.text());
      const backup=validate(raw);
      if (target !== account || !ready || loading) return;
      const where = account ? "in the cloud for @" + account.login : "in this browser";
      const legacy=raw.weeks.length===48;
      if (!confirm("Replace "+(legacy?"the original 48 weeks and date ":"all progress and notes ") + where +
          " with this backup?"+(legacy?" Your added weeks will be retained.":""))) return;
      if (legacy) backup.weeks.splice(48,16,...validate(data).weeks.slice(48));
      data=backup; if (!account) safeToSave=true;
      save();byId("start").value=data.start;render();
      status("Progress restored.");
    } catch {status("Could not read this backup. Choose a valid QuantLab JSON export.");}
  };
  function lockInputs() {
    const lock = loading || !ready;
    for (const id of ["load","start","export","notes"]) byId(id).disabled = lock;
    byId("detail").querySelectorAll("[data-index]").forEach(box => box.disabled = lock);
    if (!ready) byId("daily").textContent = "Progress unavailable";
  }

  function display(snapshot, reset = false) {
    const notes = byId("notes");
    const focused = !reset && document.activeElement === notes;
    const range = focused && [notes.selectionStart, notes.selectionEnd, notes.scrollTop];
    data = snapshot;
    ready = true;
    byId("start").value = data.start;
    if (reset) render();
    else { summary(); detail(); }
    if (focused) {
      const next = byId("notes");
      next.focus({ preventScroll: true });
      next.setSelectionRange(range[0],range[1]);
      next.scrollTop = range[2];
    }
  }

  const visible = (id, show) => byId(id).hidden = !show;
  const say = (id, message) => byId(id).textContent = message;
  function guestMode(message = "", retry = false) {
    tutor?.activate(null);
    loading = false;
    ready = true;
    account = engine = null;
    syncStatus = "";
    say("identity","Private cloud sync");
    say("syncMessage",message || "Sign in to keep your checkmarks, notes and calendar across devices.");
    say("scope","You are editing the guest copy in this browser.");
    say("saved","Saved on this device");
    byId("saved").classList.remove("warn");
    if (localError) warning();
    byId("account").classList.toggle("attention",Boolean(message));
    visible("login",true);
    visible("logout",false);
    visible("syncNow",retry);
    say("syncNow","Retry connection");
    byId("syncNow").disabled = false;
    for (const id of ["conflict","migration"]) visible(id,false);
    lockInputs();
  }

  function offerCopy() {
    const offer = !dismissed && !merge.isEmpty(guest) && !merge.equal(data,guest);
    visible("migration",offer);
    if (!offer) return;
    const total = guest.weeks.reduce((sum,w)=>sum + w.checks.filter(Boolean).length,0);
    const notes = guest.weeks.filter(w=>w.notes).length;
    say("migrationText","This browser has a separate guest copy with " + total +
      " checkmarks and " + notes + " weeks of notes. " +
      (merge.isEmpty(data) ? "Copy it into your account to continue here?" :
        "You can add it to your account. Different notes or dates will need your review."));
  }

  function compareFields(items) {
    const panel = byId("differences");
    panel.replaceChildren();
    for (const {label,here,there} of items) {
      const heading = document.createElement("h3");
      heading.textContent = label;
      const pair = document.createElement("div");
      pair.className = "versions";
      for (const [caption,value] of [["This tab",here],["Cloud",there]]) {
        const box = document.createElement("div"), title = document.createElement("b");
        const text = document.createElement("p");
        title.textContent = caption;
        text.textContent = value || "(empty)";
        box.append(title,text);
        pair.append(box);
      }
      panel.append(heading,pair);
    }
  }

  function report({status:state,updatedAt,cached}) {
    syncStatus = state;
    const time = updatedAt && new Date(updatedAt).toLocaleString(undefined,
      {month:"short",day:"numeric",hour:"numeric",minute:"2-digit"});
    const message = {
      loading:"Loading private progress…",
      syncing:"Checking for changes…",
      saved:time ? "Synced · Last saved " + time : "Connected. Your first edit will save automatically.",
      pending:"Saving changes… Keep this tab open until sync finishes.",
      offline:"Cannot reach the cloud. Keep this tab open and retry when connected.",
      service:"Sync failed. Retry or export a backup before closing the tab.",
      auth:"Session expired. Sign in again with the same account to resume.",
      conflict:"Two versions need your review. Other edits will be combined."
    }[state];
    const warn = ["auth","offline","service","conflict"].includes(state);
    byId("account").classList.toggle("attention",warn);
    byId("saved").classList.toggle("warn",warn);
    say("syncMessage",message + (!cached && engine.pending() ? " No tab backup. Export your changes now." : ""));
    say("saved",state === "saved" ? "Private cloud sync" :
      (warn ? "Sync needs attention" : state === "loading" ? "Loading…" : "Syncing…"));
    visible("login",state==="auth");
    visible("syncNow",state!=="auth" && state!=="conflict");
    byId("syncNow").disabled = ["loading","syncing"].includes(state);
    visible("conflict",state==="conflict");
    visible("migration",false);
    if (state==="saved") offerCopy();
    if (state==="conflict") {
      say("conflictText","Choose which version to use for the fields below. Export a backup first if you want both.");
      compareFields(engine.differences());
    } else byId("differences").replaceChildren();
    lockInputs();
  }

  async function connect() {
    if (loading || account) return;
    tutor?.pause();
    loading = true;
    lockInputs();
    visible("login",false);
    byId("syncNow").disabled = true;
    say("syncMessage","Checking sign-in…");
    let verified;
    try { verified = await auth.restore(); }
    catch (e) {
      const error = {
        offline:"Unable to verify sign-in. You can work as a guest and retry here.",
        auth:"Sign-in was cancelled or expired. Your guest progress is unchanged.",
        storage:"This browser blocks session storage. Enable it to use GitHub sign-in."
      }[e.code] || "Sign-in is unavailable. You can still study as a guest.";
      return guestMode(error,e.code==="offline");
    }
    if (!verified) return guestMode();
    account = verified;
    tutor?.activate(account);
    loading = false;
    ready = false;
    dismissed = false;
    data = merge.empty();
    render();
    visible("logout",true);
    say("identity","@" + account.login + " · Private progress");
    say("scope","Edits and imports sync to @" + account.login + ". Keep exported notes private.");
    say("syncNow","Sync now");
    let storage;
    try { storage = window.sessionStorage; } catch { storage = null; }
    engine = window.QuantSync({
      auth,merge,storage,owner:account.id,
      onData: snapshot => display(snapshot,!ready),
      onState: report
    });
    await engine.start();
  }

  byId("copyLocal").onclick = () => {
    if (!account || !ready || syncStatus !== "saved") return;
    const combined = merge.threeWay(merge.empty(),guest,data);
    const question = "Copy guest checkmarks, notes and dates to @" + account.login +
      "? The original browser copy will stay here.";
    if (!confirm(question)) return;
    const next = combined.data;
    if (combined.conflicts.length) {
      // The guest and cloud snapshots have no shared history. Never infer
      // deletions from an unchecked box or an empty guest note.
      const fields = combined.conflicts.join(", ");
      if (!confirm("Replace the following cloud fields with guest values? " + fields +
        ". Cancel to leave both copies untouched.")) return;
    }
    dismissed = true;
    display(next);
    save();
  };
  byId("skipCopy").onclick = () => { dismissed = true; visible("migration",false); };
  byId("preferLocal").onclick = () => engine?.resolve("local");
  byId("preferRemote").onclick = () => engine?.resolve("remote");
  byId("syncNow").onclick = () => engine ? engine.sync() : connect();
  byId("login").onclick = () => {
    if (!account && localError && !merge.isEmpty(guest) &&
        !confirm("Guest changes may be lost on redirect. Cancel to export a backup first.")) return;
    byId("consent").showModal();
  };
  byId("cancelAuth").onclick = () => byId("consent").close();
  byId("authorize").onclick = async () => {
    byId("consent").close();
    loading = true;
    lockInputs();
    visible("login",false);
    try { await auth.login(); }
    catch (e) {
      loading = false;
      lockInputs();
      visible("login",true);
      say("syncMessage",e.code==="storage" ? "Allow session storage to sign in." : "Could not start sign-in. Please retry.");
    }
  };
  byId("logout").onclick = async () => {
    if (loading || !account) return;
    if ((engine.pending() || tutor?.pending()) && !confirm("Discard unsynced edits and sign out? Cancel to sync or export a backup first.")) return;
    tutor?.pause();
    loading = true;
    engine.stop();
    engine = account = null;
    readGuest();
    display(guest,true);
    visible("logout",false);
    visible("syncNow",false);
    visible("login",false);
    visible("conflict",false);
    visible("migration",false);
    byId("differences").replaceChildren();
    byId("settings").close();
    say("scope","You are editing the guest copy in this browser.");
    say("identity","Signing out…");
    say("syncMessage","");
    try { await auth.logout(); guestMode(); }
    catch (e) { guestMode(e.code==="storage" ? "Storage blocked. Close this tab to finish signing out." :
      "Signed out of this tab. The server could not confirm session revocation."); }
  };
  function refresh() {
    if (!document.hidden && !loading) tutor?.refresh();
    if (!document.hidden && !loading && engine && !["auth","conflict"].includes(syncStatus)) engine.sync();
  }
  window.addEventListener("online",refresh);
  // A browser can restore a frozen pre-login or signed-in page from history.
  // Revalidate this tab's active session before exposing another account's data.
  window.addEventListener("pageshow",e => {
    if (e.persisted && auth.available) window.location.reload();
  });
  window.addEventListener("focus",refresh);
  document.addEventListener("visibilitychange",refresh);
  window.addEventListener("beforeunload",e => {
    if (!loading && (engine?.pending() || tutor?.pending())) { e.preventDefault(); e.returnValue = true; }
  });
  render();
  if (auth.available) {
    visible("account",true);
    visible("hosted",false);
    setInterval(refresh,60000);
    connect();
  } else tutor?.activate(null);
})();
