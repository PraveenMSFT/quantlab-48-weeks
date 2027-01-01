"use strict";
// No model calls or remote assets. Only scored events cross the tutor API boundary.
(() => {
  const L = window.QuantLearning, weeks = window.QuantTutorWeeks;
  if (!L || !weeks || !L.pilots.every(w=>weeks[w])) return;
  const $ = id=>document.getElementById(id);
  const h = value=>String(value).replaceAll("&","&amp;").replaceAll("<","&lt;")
    .replaceAll(">","&gt;").replaceAll('"',"&quot;");
  const {pad,pilots,map,merge} = L;
  const kinds = ["Diagnostic","Practice","Transfer","Review","Teach-back","Final challenge"];
  const levels = ["Unassessed","Revisit","Familiar","With support","Independent","Can teach"];
  const outcome = ["Revisit","With help","Unaided"];
  const short = {3:"Probability",6:"Statistics",20:"Order books",24:"Temporal data",30:"Backtesting"};
  const prerequisites = {
    6:[[3,2]], 20:[[3,1]], 24:[[20,0]], 30:[[6,4],[20,4],[24,3]]
  };
  const date = t=>new Date(t).toLocaleDateString(undefined,{month:"short",day:"numeric",year:"numeric"});
  const btn = (a,label,cls="")=>`<button type="button" data-t="${a}" class="${cls}">${h(label)}</button>`;
  const primary = (a,label)=>btn(a,label,"primary");
  const actions = (...items)=>`<div class="controls">${items.join("")}</div>`;
  const title = text=>`<h3 class="tTitle">${h(text)}</h3>`;
  const tag = text=>`<div class="kicker">${h(text)}</div>`;
  const guestKey = L.course;
  const supports = n=>pilots.includes(n);
  function create(auth) {
    const dialog = $("tutorDialog"), panel = $("tutorPanel"), launch=$("openTutor");
    let user=null, engine=null, active=false, data=null, current=3, w=3, s=0;
    let page="week", problem=null, state="", epoch=0, localBlock=false;
    let pendingReceipt, syncWarning=false, provisional=false;
    const snapshot=()=>map(data,w);
    const all=()=>pilots.map(n=>({w:n,...map(data,n)}));
    const count=()=>Object.keys(data.events).length;
    function saveStatus(text,warn=false) {
      $("tutorSave").textContent=text;
      $("tutorSave").classList.toggle("tWarn",warn);
      $("tutorNotice").hidden=!warn;
      $("tutorNotice").textContent=warn ? "Socratic tutor · "+text : "";
    }
    function refreshLabel() {
      if(!active || !data) return;
      const due=all().reduce((sum,x)=>sum+x.skills.filter(k=>k.overdue).length,0);
      launch.textContent="Socratic tutor"+(due ? " · "+due+" due":"");
    }
    function report(info) {
      state=info.status;
      if(state==="saved") provisional=false;
      const warn=["offline","auth","service"].includes(state);
      syncWarning=warn;
      const words={
        loading:"Loading…", syncing:"Syncing…", saved:"Tutor synced",
        pending:"Waiting to sync…", offline:"Offline. Keep this tab open and retry.",
        auth:"Session expired. Sign in again to sync.", service:"Could not sync. Retry or export your history."
      };
      saveStatus("@"+user.login+" · "+(provisional?"Partial history · ":"")+words[state]+
        (!info.cached && engine.pending()?" Export before closing.":""),warn);
      $("tutorSync").disabled=["loading","syncing"].includes(state);
      if(dialog.open && !data) show();
    }
    function begin() {
      if(!active || engine) return;
      if(!user) {
        if(data) return;
        let raw;
        try { raw=localStorage.getItem(guestKey); }
        catch { localBlock=true; }
        try { data=raw?merge.validate(JSON.parse(raw)):merge.empty(); }
        catch { localBlock=true; data=merge.empty(); }
        saveStatus(localBlock?"Browser save unavailable. Export before closing.":"Guest · Saved in this browser",localBlock);
        return;
      }
      let storage=null;
      try { storage=window.sessionStorage; } catch {}
      engine=window.QuantSync({auth:auth.tutor,merge,storage,owner:user.id,tutor:true,
        onData:snapshot=>{
          const first=!data;
          data=snapshot;
          refreshLabel();
          if(dialog.open && (first || ["week","history","skill"].includes(page))) show();
        },onState:report});
      engine.start();
    }
    function pause() {
      ++epoch;
      if(dialog.open) dialog.close();
      panel.innerHTML="";
      engine?.stop();
      engine=null; user=null; data=null; problem=null; pendingReceipt=undefined;
      state=""; active=false; localBlock=false; syncWarning=false; provisional=false;
      launch.disabled=true; launch.textContent="Socratic tutor";
      if($("weekTutor")) $("weekTutor").disabled=true;
      saveStatus("");
    }
    function activate(account) {
      if(active) pause();
      user=account; active=true;
      launch.hidden=false; launch.disabled=false;
      if($("weekTutor")) $("weekTutor").disabled=false;
      $("tutorSync").hidden=!user;
      // Start cloud sync on demand, and automatically recover a pending tab draft.
      let recover=false;
      try { recover=!!user && !!window.sessionStorage.getItem("quantlab-48-weeks:tutor:v1:"+user.id); } catch {}
      if(!user || recover) begin();
      refreshLabel();
    }
    function select(n) {
      current=n;
      const button=$("weekTutor");
      if(button && supports(n)) {
        button.disabled=!active;
        button.onclick=()=>open(n);
      }
    }
    function open(n) {
      if(!active) return;
      if(supports(n)) w=n;
      page="week"; problem=null;
      begin();
      dialog.showModal();
      show();
    }
    function commit(next) {
      if(!data || !active) return false;
      if(engine) engine.update(next);
      else {
        try {
          if(localBlock) throw Error();
          const previous=localStorage.getItem(guestKey);
          if(previous) next=L.union(merge.validate(JSON.parse(previous)),next);
          localStorage.setItem(guestKey,JSON.stringify(next));
          saveStatus("Guest · Saved in this browser");
        } catch { saveStatus("Browser save unavailable. Export before closing.",true); }
      }
      data=next;
      refreshLabel();
      return true;
    }
    function record(q,score) {
      try {
        return commit(L.add(data,{w,s:q===5?5:s,q,score,at:Date.now()}));
      } catch { message("Unable to record this attempt. Export your history before continuing."); return false; }
    }
    function message(text) {
      if($("tMessage")) $("tMessage").textContent=text;
    }
    function tabs() {
      return `<div class="tTabs" role="group" aria-label="Pilot weeks">${pilots.map(n=>
        `<button data-t="week:${n}" aria-pressed="${w===n}"><b>W${pad(n)}</b><span>${short[n]}</span></button>`).join("")}</div>`;
    }
    const meter=level=>`<span class="tMeter" aria-hidden="true">${[1,2,3,4,5].map(i=>`<i class="${level>=i?"lit":""}"></i>`).join("")}</span>`;
    function weekView() {
      const group=weeks[w], course=window.QUANTLAB[w-1], m=snapshot(), graded=m.placed===5;
      const due=all().flatMap(x=>x.skills.map((k,i)=>({...k,i,w:x.w}))).filter(x=>x.overdue).sort((a,b)=>a.due-b.due);
      const next=m.skills.map((k,i)=>({...k,i})).sort((a,b)=>a.level-b.level || (a.due||0)-(b.due||0))[0];
      const lead=graded ? (m.reached===5 ? primary("ask:5",m.complete?"Review final challenge":"Start final challenge") :
        primary("resume:"+next.i,"Practise weakest skill")) :
        primary("diagnose",m.placed?"Resume diagnostic · "+m.placed+"/5":"Start diagnostic");
      const earlier=(prerequisites[w]||[]).filter(([n,i])=>map(data,n).skills[i].level<4);
      return tabs()+`<div class="tIntro">${tag("Week "+pad(w)+" · "+m.reached+"/5 targets met")}
        ${title(course.title)}
        <p>${graded?"Choose a skill or revisit your weakest area. Each check is separate from your course completion.":"Start with five short questions, one per skill. You’ll see the explanations after all five. Your course checkmarks stay separate."}</p>
        ${actions(lead,btn("lab","Study in VS Code"),graded?btn("diagnosticResults","See answers"):"")}
        </div>`+
        (due.length?`<div class="tDue"><b>${due.length} reviews due across the pilot</b>
          ${btn("due:"+due[0].w+":"+due[0].i,"Review W"+pad(due[0].w)+" · "+weeks[due[0].w].skills[due[0].i].title)}</div>`:"")+
        `<div class="tHead"><b>Skill map</b><span>${m.independent}/5 independent</span></div>
        <div class="tSkills">${group.skills.map((item,i)=>{
          const k=m.skills[i];
          return `<button data-t="skill:${i}"><span class="tIndex">0${i+1}</span><span class="tGrow"><strong>${h(item.title)}</strong>
            <small>${levels[k.level]} · Target ${k.target}${k.due ? (k.overdue?" · Review due":" · Review "+date(k.due)):""}</small></span>
            ${meter(k.level)}<span class="tLevel">${k.level}/5</span><span aria-hidden="true">›</span></button>`;
        }).join("")}</div>
        <div class="tFinish"><b>${m.complete?"Weekly assessment passed":"Final challenge"}</b>
        <p>${m.audit?"Combine the five ideas in a new case. Reach all five targets and pass this challenge unaided to finish.":"Attempt one transfer question per skill to unlock the combined case."}</p>
        ${m.audit ? btn("ask:5",m.final?"Retry final challenge":"Start final challenge"):""}</div>
        ${earlier.length ? `<div class="tPrereq"><b>Useful earlier skills</b>${actions(...earlier.map(([n,i])=>btn("prior:"+n+":"+i,"W"+pad(n)+" · "+weeks[n].skills[i].title)))}</div>`:""}
        <p class="tNote">Curated checks use the Jane Street Socratic Tutor method. No AI service runs on this page. Only question IDs, scores and times are saved.</p>`;
    }
    function skillView() {
      const item=weeks[w].skills[s], k=snapshot().skills[s], source=window.QUANTLAB[w-1].days[s];
      const text=k.next===4?"Defend in VS Code":k.next===0?"Start diagnostic":"Continue · "+kinds[k.next];
      return tag("Week "+pad(w)+" · Skill "+(s+1)+" · "+levels[k.level])+title(item.title)+
        `<p>${h(item.goal)}</p>
        <div class="tHead"><b>${k.level}/5 · Target ${k.target}</b>${meter(k.level)}</div>
        ${actions(primary("resume:"+s,text),btn("agent","Discuss in VS Code"))}
        <div class="tBox"><b>In your notebook</b><p>${h(item.lab)}</p>
        <a target="_blank" rel="noopener noreferrer" href="${h(source.url)}">${h(source.source)} · ${h(source.section)} ↗</a></div>
        <b>Choose a check</b>
        <div class="tChecks">${[1,2,3].map(q=>{
          const a=k.attempts.get(q);
          return btn("ask:"+q,kinds[q]+(a?" · "+outcome[a.score]:""));
        }).join("")}</div>
        <p class="tNote">Two different unaided checks including transfer can earn Level 4. Level 5 also requires an unaided review and a confirmed teach-back. Repeating an identical question within 24 hours cannot raise your level.</p>
        ${k.due?`<p class="tNote">Next review · ${date(k.due)}</p>`:""}`;
    }
    function results() {
      const m=snapshot();
      return tag("Week "+pad(w)+" · Diagnostic")+title("Your starting point")+
        `<p>Review the reasoning, then try a different problem without help.</p>`+
        weeks[w].skills.map((item,i)=>`<div class="tBox"><b>${h(item.title)} · ${outcome[m.skills[i].attempts.get(0).score]}</b>
          <p>${h(item.questions[0].q)}</p><p>${h(item.questions[0].why)}</p>${btn("practice:"+i,"Practise this skill")}</div>`).join("");
    }
    function ask(q) {
      if(q===4) return move("agent");
      if(q===0) {
        const first=snapshot().skills.findIndex(k=>!k.attempts.has(0));
        if(first<0) return move("diagnosticResults");
        s=first;
      }
      const item=q===5?weeks[w].final:weeks[w].skills[s].questions[q];
      problem={q,item,tries:0,hinted:false,done:false};
      move("question");
    }
    function exercise() {
      const {q,item,hinted,tries,done,score}=problem;
      const label=q===0?"Diagnostic "+(snapshot().placed+1)+"/5":kinds[q];
      const k=q===5?null:snapshot().skills[s];
      let out=tag("Week "+pad(w)+" · "+label)+title(q===5?short[w]+" in context":weeks[w].skills[s].title)+
        `<p class="tQuestion">${h(item.q)}</p>`;
      if(done) {
        return out+`<div class="tBox"><b>${["Review the reasoning","Solved with support","Correct"][score]}</b>
          <p>${h(item.why)}</p>${k?`<small>${levels[k.level]} · Level ${k.level} of 5</small>`:""}</div>`+
          actions(primary("week:"+w,"See skill map"),q===5?btn("lab","Defend the week"):btn("skill:"+s,"Continue skill"));
      }
      if(hinted) out+=`<div class="tBox tHint"><b>${tries?"Try a smaller step":"Think it through"}</b><p>${h(item.hint)}</p></div>`;
      out+=item.choices ? `<div class="tOptions">${item.choices.map((v,i)=>`<button data-t="choose:${i}"><span>${String.fromCharCode(65+i)}</span>${h(v)}</button>`).join("")}</div>` :
        `<label for="tNumber">Your answer${item.unit?" ("+h(item.unit)+")":""}</label>
        <div class="tEntry"><input type="text" inputmode="text" autocomplete="off" id="tNumber" placeholder="Number or fraction">${primary("check","Check answer")}</div>`;
      if(q===0) out+=actions(btn("skip","I’m unsure"));
      else out+=actions(!hinted?btn("hint","Give me a hint"):"",btn("explain","Show reasoning"));
      return out+`<p class="tNote">${q===0?"One attempt per diagnostic. Explanations follow the fifth answer.":"Using a hint or retry earns supported practice credit."}</p>`;
    }
    function submit(raw,skip=false) {
      if(!problem || problem.done || !active) return;
      const {q,item}=problem;
      const ok=skip?false:L.grade(item,raw);
      if(ok===null) return message("Enter a valid number or fraction. Omit units and percent signs.");
      if(!ok && !skip && q!==0 && ++problem.tries<2) {
        problem.hinted=true; show(); return;
      }
      const score=ok?(problem.hinted?1:2):0;
      if(!record(q,score)) return;
      problem.done=true;
      problem.score=score;
      if(q===0) return ask(0);
      show();
    }

    function handoff() {
      const group=weeks[w], item=group.skills[s], k=snapshot().skills[s];
      const roles=[0,1,2].map(v=>L.code(w,s,v)).join(", ");
      const prompt=[
        "/quantlab-tutor Week "+pad(w)+", skill "+(s+1)+" of 5 — "+item.title+".",
        "Use the QuantLab tutor instructions in .github/skills/quantlab-tutor/SKILL.md if available.",
        "Teach me one question at a time. Begin with a prediction and wait for my answer. Give a narrower question when I get stuck.",
        "My current level is "+k.level+"/5. My target is "+k.target+"/5.",
        "Goal — "+item.goal, "Notebook — weeks/week-"+pad(w)+"/lab.ipynb. "+item.lab,
        "For the weekly synthesis — "+group.defend,
        "Ask for relevant output. Do not edit or execute my notebook, reveal solutions, use network tools or touch a sealed holdout.",
        "Only when I request assessment, give one result line for this skill. Choose one of "+roles+".",
        "Use DEFENDED only after two independent checks including unaided recall, an edge case and a clear teach-back supported by lab evidence. GUIDED means I needed help. RETRY means a gap remains."
      ].join("\n");
      return tag("Week "+pad(w)+" · Skill "+(s+1))+title("Continue in VS Code")+
        `<p>Copy this prompt into a compatible assistant you already use. Choose a free model or check your plan first. QuantLab sends nothing automatically.</p>
        <label for="tPrompt">Prompt for ${h(item.title)}</label>
        <textarea id="tPrompt" readonly>${h(prompt)}</textarea>
        ${actions(primary("copy","Copy prompt"),btn("changeSkill","Choose another skill"))}
        <div class="tBox"><b>Check your notebook locally</b>
        <p>Use the VS Code task <strong>QuantLab: Inspect tutor lab</strong> or run this command from the repository root.</p>
        <code>python tools/tutor_lab.py ${w}</code>
        <p>Review the output before sharing. The inspector reads structure and saved execution counts without running any notebook cells.</p></div>
        <label for="tReceipt">Return an optional assessment code</label>
        <div class="tEntry"><input id="tReceipt" autocomplete="off" placeholder="QL1-W${pad(w)}-S${s+1}-…">${btn("preview","Review result")}</div>
        <div id="tPreview"></div><p class="tNote">Imported results are self-reported. They cannot mark a lab complete. A Level 5 also requires independent browser evidence.</p>`;
    }
    function history() {
      const events=Object.values(data.events).sort((a,b)=>b.at-a.at);
      const totals=all();
      const due=totals.flatMap(row=>row.skills.filter(k=>k.overdue)).length;
      const rows=events.slice(0,30).map(e=>`<li><small>${date(e.at)} · W${pad(e.w)} · ${kinds[e.q]}</small>
        <b>${e.q===5?short[e.w]:h(weeks[e.w].skills[e.s].title)}</b> · ${e.q===4?["Retry","Guided","Defended"][e.score]+" (reported)":outcome[e.score]}</li>`);
      return tag("All five weeks · "+count()+" checks")+title("Tutor history")+
        `<p>${totals.reduce((a,x)=>a+x.independent,0)}/25 independent · ${due} reviews due</p>
        <div class="tBox"><b>${user?"Private account · @"+h(user.login):"Browser guest"}</b>
        <p>Save a separate tutor backup. Import adds missing results and keeps your current history. Your course progress and notes are untouched.</p>
        ${actions(btn("export","Export tutor JSON"),btn("import","Merge tutor JSON"),user?btn("guest","Copy guest results"):"")}</div>
        <b>Most recent checks</b><ol class="tLog">${rows.join("")||"<li>No checks yet.</li>"}</ol>`;
    }
    function move(next) {
      page=next; pendingReceipt=undefined;
      show();
    }
    function show() {
      if(!dialog.open) return;
      $("tutorData").disabled=!data;
      if(!data) {
        panel.innerHTML=title(syncWarning?"History unavailable":"Loading tutor history…")+
          (syncWarning && state!=="auth" ? "<p>Retry to load private results, or practise with a temporary skill map. Changes wait in this tab and merge when connected. Export a tutor backup before closing.</p>"+
            btn("temporary","Practise in this tab") :
            "<p>You can still use the course. Sign in again if your session has expired.</p>");
        return;
      }
      const view = {week:weekView,skill:skillView,question:exercise,diagnosticResults:results,agent:handoff,history};
      panel.innerHTML=(page==="week"?"":`<div class="tBack">${btn("week:"+w,"← Week "+pad(w)+" · Skill map")}</div>`)+
        view[page]()+`<p id="tMessage" role="status"></p>`;
      panel.scrollTop=0;
      panel.focus?.({preventScroll:true});
    }
    const resume = i=>{ s=i; ask(snapshot().skills[s].next); };
    function download() {
      const url=URL.createObjectURL(new Blob([JSON.stringify(data)],{type:"application/json"}));
      const a=document.createElement("a");
      a.href=url; a.download="quantlab-tutor-"+new Date().toISOString().slice(0,10)+".json";
      a.click(); setTimeout(()=>URL.revokeObjectURL(url),30000);
    }
    function importResults(raw) {
      try {
        if(!raw) return message("No saved guest results in this browser.");
        const next=L.union(data,merge.validate(JSON.parse(raw)));
        const added=Object.keys(next.events).length-count();
        if(!added) return message("No new results to add.");
        if(confirm("Add "+added+" tutoring results to "+(user?"@"+user.login:"this browser")+"? Existing history will stay.")) {
          commit(next); show(); message("Merged "+added+" results.");
        }
      } catch {message("Use a valid QuantLab tutor backup. The combined limit is 4,096 attempts.");}
    }
    $("tutorFile").onchange=async e=>{
      const file=e.target.files[0], id=epoch;
      e.target.value="";
      if(!file) return;
      if(file.size>750000) return message("This file exceeds the tutor backup limit.");
      try {
        const raw=await file.text();
        if(epoch===id && active && dialog.open && page==="history") importResults(raw);
      } catch { message("Unable to read the selected backup."); }
    };
    async function copyPrompt() {
      const area=$("tPrompt");
      try {
        await navigator.clipboard.writeText(area.value);
        message("Prompt copied. Paste it into your chosen assistant.");
      } catch {
        area.focus(); area.select(); message("Copy the selected text using your device’s Copy command.");
      }
    }
    function preview() {
      const score=L.receipt($("tReceipt").value,w,s);
      pendingReceipt=score;
      $("tPreview").innerHTML="";
      if(score===undefined) return message("Check the week and skill. Paste only the result line from the tutor.");
      message("");
      $("tPreview").innerHTML=`<div class="tBox"><b>${h(weeks[w].skills[s].title)} · ${["Retry","Guided","Defended"][score]}</b>
        <p>Record this as your reported assessment? Only the result and time will be saved.</p>
        ${primary("accept","Confirm result")}</div>`;
    }
    function act(action) {
      if(action==="temporary" && active && !data && syncWarning && state!=="auth") {
        provisional=true;
        if(!engine?.practiseOffline()) provisional=false;
        return;
      }
      if(!data || !active) return;
      const [key,first,second]=action.split(":"), a=Number(first), b=Number(second);
      switch(key) {
        case "week": w=a; return move("week");
        case "prior": w=a; s=b; return move("skill");
        case "due": w=a; s=b; return ask(3);
        case "skill": s=a; return move("skill");
        case "diagnose": return ask(0);
        case "diagnosticResults": return move("diagnosticResults");
        case "practice": s=a; return ask(1);
        case "resume": return resume(a);
        case "ask": return ask(a);
        case "hint": problem.hinted=true; return show();
        case "skip": case "explain": return submit(null,true);
        case "check": return submit($("tNumber").value);
        case "choose": return submit(a);
        case "lab": s=snapshot().skills.reduce((worst,k,i,list)=>k.level<list[worst].level?i:worst,0); return move("agent");
        case "agent": return move("agent");
        case "changeSkill": return move("week");
        case "copy": return copyPrompt();
        case "preview": return preview();
        case "accept":
          if(pendingReceipt!==undefined && pendingReceipt===L.receipt($("tReceipt").value,w,s) &&
              record(4,pendingReceipt)) return move("skill");
          return message("Review the current result before confirming.");
        case "export": return download();
        case "import": return $("tutorFile").click();
        case "guest":
          try { return importResults(localStorage.getItem(guestKey)); }
          catch { return message("Browser storage unavailable."); }
      }
    }
    panel.onclick=e=>{
      const button=e.target.closest("[data-t]");
      if(button && !button.disabled) act(button.dataset.t);
    };
    panel.onkeydown=e=>{
      if(e.key==="Enter" && e.target.id==="tNumber") { e.preventDefault(); act("check"); }
      if(e.key==="Enter" && e.target.id==="tReceipt") { e.preventDefault(); act("preview"); }
    };
    launch.onclick=()=>open(current);
    $("tutorClose").onclick=()=>dialog.close();
    $("tutorData").onclick=()=>move("history");
    $("tutorSync").onclick=()=>engine?.sync();
    dialog.onclose=()=>{
      panel.innerHTML=""; problem=null; pendingReceipt=undefined;
      if(engine?.pending()) engine.sync();
    };
    const refresh=()=>{
      if(active && engine && state!=="auth" && (dialog.open || engine.pending())) engine.sync();
      if(active && !user && data && !localBlock) {
        try {
          const stored=localStorage.getItem(guestKey);
          if(stored) {
            const updated=L.union(data,merge.validate(JSON.parse(stored)));
            if(!merge.equal(data,updated)) {
              data=updated;
              if(dialog.open && ["week","history","skill"].includes(page)) show();
            }
          }
        } catch {saveStatus("Browser history unavailable. Export before closing.",true);}
      }
      refreshLabel();
    };
    return {pause,activate,select,supports,refresh,pending:()=>!!engine?.pending()};
  }
  window.QuantTutor={create};
})();
