"use strict";
(() => {
  const byId = id => document.getElementById(id);
  const weeks = window.QUANTLAB;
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
  function validate(data) {
    if (data?.course !== key || !monday(data.start) || !Array.isArray(data.weeks)
        || data.weeks.length !== weeks.length) throw Error("This is not a QuantLab backup.");
    const entries = data.weeks.map(w => {
      if (!Array.isArray(w?.checks) || w.checks.length !== 6 ||
          w.checks.some(x => typeof x !== "boolean") ||
          typeof w.notes !== "string" || w.notes.length > 10000) {
        throw Error("The backup contains an invalid week.");
      }
      return {checks:w.checks.slice(), notes:w.notes};
    });
    return {course:key,start:data.start,weeks:entries};
  }
  let data = {course:key,start:"2027-01-04",weeks:weeks.map(() => ({checks:Array(6).fill(false),notes:""}))};
  const warning = () => {
    byId("saved").classList.add("warn");
    byId("saved").textContent = "Local save unavailable. Export a backup.";
  };
  let safeToSave = true;
  try {
    const stored = localStorage.getItem(key);
    if (stored !== null) data = validate(JSON.parse(stored));
  } catch {
    safeToSave = false;
    warning();
  }
  function save() {
    if (!safeToSave) return;
    try {
      localStorage.setItem(key, JSON.stringify(data));
      byId("saved").textContent = "Saved on this device";
      byId("saved").classList.remove("warn");
    } catch { warning(); }
  }
  const checks = n => data.weeks[n-1].checks;
  const state = n => checks(n).every(Boolean) ? "done" : checks(n).some(Boolean) ? "progress" : "open";
  const count = n => checks(n).slice(0,5).filter(Boolean).length;
  const firstOpen = () => weeks.find(w => state(w.n)!=="done")?.n || 48;
  function hashWeek() {
    const n = Number(location.hash.match(/^#week-(\d\d?)$/)?.[1]);
    return weeks[n-1] ? n : firstOpen();
  }
  let selected = hashWeek();
  function list() {
    const find = byId("search").value.toLowerCase().trim();
    const filter = byId("filter").value;
    const shown = weeks.filter(w => {
      const s = state(w.n);
      const fields = [pad(w.n), "week "+w.n, "week "+pad(w.n), w.title,w.block,w.lab,w.goal,...w.extra,
        ...w.days.map(d=>[d.title,d.section,d.task,d.source].join(" "))];
      return (filter==="all" || filter===s || (filter==="open" && s!=="done"))
        && fields.join(" ").toLowerCase().includes(find);
    });
    byId("matches").textContent = shown.length + " / 48";
    const panel = byId("weeklist");
    const top = panel.scrollTop;
    panel.innerHTML = shown.map((w,i) => {
      const s = state(w.n), active = w.n===selected;
      const group = w.group===shown[i-1]?.group ? "" : '<div class="sectionname">'+escape(w.block)+'</div>';
      return group+'<button class="wk '+s+(active?' active':'')+'" data-week="'+w.n+'" aria-current="'+active+
        '"><span>'+pad(w.n)+'</span><span>'+escape(w.title)+'</span><span aria-label="'+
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
      const tip = "Week "+pad(n)+" · "+escape(w.title)+" · "+count(n)+"/5 sessions"+(checks(n)[5]?" · Lab complete":"");
      return '<button class="'+s+(n===selected?' active':'')+'" data-week="'+n+'" title="'+tip+
        '" aria-label="'+tip+'" aria-current="'+(n===selected)+'"></button>';
    }).join("");
    const percentage = (total/240*100).toFixed(1).replace(/\.0$/,"")+"%";
    byId("percent").textContent = percentage;
    byId("ring").style.setProperty("--pct",percentage);
    byId("resume").textContent = complete===48 ? "Review →" : "Continue · W"+pad(firstOpen())+" →";
    byId("totals").innerHTML = [[total+"/240","sessions"],[complete+"/48","weeks"],[labs+"/48","labs"],[2*total,"hours"]]
      .map(([num,label])=>"<span><strong>"+num+"</strong> "+label+"</span>").join("");
    list();
  }
  const dateLabel = (i,year=false) => {
    const day = new Date(data.start+"T00:00Z");
    day.setUTCDate(day.getUTCDate()+7*(selected-1)+[0,1,3,4,5][i]);
    return day.toLocaleDateString("en-GB",{day:"numeric",month:"short",year:year?"numeric":undefined,timeZone:"UTC"});
  };
  const link = (url,text,cls="") => '<a target="_blank" rel="noopener noreferrer" class="'+cls+'" href="'+
    escape(url)+'">'+escape(text)+' ↗</a>';
  function detail() {
    const w=weeks[selected-1], id=pad(w.n), base="weeks/week-"+id+"/";
    const check = i => '<input type="checkbox" id="check'+i+'" data-index="'+i+'"'+(checks(w.n)[i]?' checked':'')+'>';
    byId("detail").innerHTML =
      '<div class="datehead"><div class="kicker">WEEK '+id+' &nbsp;/&nbsp; '+escape(w.block.toUpperCase())+
      '</div><span>'+dateLabel(0)+' – '+dateLabel(4,true)+'</span></div><h2 class="weekly-title">'+escape(w.title)+
      '</h2><p>'+escape(w.goal)+'</p><div class="resources">'+link(base+"week.pdf","Study PDF","action primary")+
      '<a class="action" download="QuantLab-W'+id+'.ipynb" href="'+base+'lab.ipynb">Notebook ↓</a>'+
      link(repo+"/tree/main/"+base,"Weekly folder","action")+link(base+"README.md","Local notes","action")+
      '</div><div class="rowhead"><h2>Five sessions</h2><span id="daily">'+count(w.n)+'/5 done · 2 h each</span></div>'+
      w.days.map((d,i)=>'<div class="session'+(checks(w.n)[i]?' finished':'')+'">'+check(i)+
        '<div class="day">'+d.day.slice(0,3)+'<span>'+dateLabel(i)+'</span></div><div class="body"><label for="check'+i+'">'+
        escape(d.title)+'</label><p>'+escape(d.task)+'</p>'+link(d.url,d.source+" · "+d.section)+'</div></div>').join("")+
      '<div class="labbox"><div class="labhead">'+check(5)+'<label for="check5">Lab · '+escape(w.lab)+
      '</label></div><p>'+escape(w.proof)+'</p>'+link(repo+"/blob/main/"+base+"lab.ipynb","Preview notebook")+
      w.extra.map(file=>link(base+file,file)).join("")+(w.worked?link("guide/QuantLab.pdf#page="+w.worked,"Worked example"):"")+
      '</div><label for="notes"><b>My notes</b></label><textarea id="notes" maxlength="10000" placeholder="What did you test? What would change your conclusion?"></textarea>'+
      '<div class="navweek"><button data-week="'+(w.n-1)+'" '+(w.n===1?"disabled":"")+'>← Previous</button>'+
      '<span class="count">'+id+' / 48</span><button data-week="'+(w.n+1)+'" '+(w.n===48?"disabled":"")+'>Next →</button></div>';
    byId("notes").value = data.weeks[w.n-1].notes;
    byId("notes").oninput = e => {data.weeks[w.n-1].notes=e.target.value;save();};
    byId("detail").querySelectorAll("[data-index]").forEach(box => box.onchange = () => {
      checks(w.n)[Number(box.dataset.index)] = box.checked;
      box.closest(".session")?.classList.toggle("finished",box.checked);
      byId("daily").textContent = count(w.n)+"/5 done · 2 h each";
      save(); summary();
    });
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
    if (!weeks[n-1]) return;
    const hash="#week-"+pad(n);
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
    if (!file) return;
    try {
      if (file.size>4000000) throw Error("Unexpected backup size.");
      const backup=validate(JSON.parse(await file.text()));
      if (!confirm("Replace all current checkmarks, dates and notes with this backup?")) return;
      data=backup; safeToSave=true;save();byId("start").value=data.start;render();
      status("Progress restored.");
    } catch {status("Could not read this backup. Choose a valid QuantLab JSON export.");}
  };
  render();
})();
