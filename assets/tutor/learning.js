"use strict";
// Pilot evidence is an append-only collection of attempts, independent of the
// v1 tracker. Scores are 0 = missed, 1 = supported, 2 = independent.
(() => {
  const course = "quantlab-tutor:v1";
  const pilots = [3,6,20,24,30];
  const day = 86400000;
  const empty = () => ({course,events:{}});
  const pad = n => String(n).padStart(2,"0");
  const object = x => x && typeof x === "object" && !Array.isArray(x);
  const same = (x,y) => y && ["w","s","q","score","at"].every(k=>x[k]===y[k]);
  function validate(data) {
    if (!object(data) || data.course !== course || Object.keys(data).length !== 2 ||
        !object(data.events) || Object.keys(data.events).length > 4096) throw Error("Invalid tutor archive.");
    const result = empty();
    for (const [id,e] of Object.entries(data.events)) {
      if (!/^[a-f0-9]{32}$/.test(id) || !object(e) || Object.keys(e).length !== 5 ||
          !pilots.includes(e.w) || ![e.s,e.q,e.score,e.at].every(Number.isSafeInteger) ||
          e.s<0 || e.s>5 || e.q<0 || e.q>5 || (e.q===5)!==(e.s===5) ||
          e.score<0 || e.score>2 || e.at<1e12 || e.at>=1e13) throw Error("Invalid tutor result.");
      result.events[id]={w:e.w,s:e.s,q:e.q,score:e.score,at:e.at};
    }
    return result;
  }
  function equal(a,b) {
    return a===b || !!(a && b && Object.keys(a.events).length===Object.keys(b.events).length &&
      Object.entries(a.events).every(([k,e])=>same(e,b.events[k])));
  }
  function union(a,b) {
    const events = {...a.events};
    for (const [id,e] of Object.entries(b.events)) {
      if (events[id] && !same(e,events[id])) throw Error("Conflicting result identifier.");
      events[id] = e;
    }
    return validate({course,events});
  }
  const merge = {empty,validate,equal,threeWay:(_,a,b)=>({data:union(a,b),conflicts:[]})};
  function add(data,event) {
    const bytes = crypto.getRandomValues(new Uint8Array(16));
    const id = Array.from(bytes,x=>x.toString(16).padStart(2,"0")).join("");
    return union(data,{events:{[id]:event}});
  }
  function number(text) {
    const parts = String(text).trim().replace(/\u2212/g,"-").split("/").map(s=>s.trim());
    if (parts.length>2 || parts.some(x=>!/^[-+]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?$/i.test(x))) return NaN;
    const values = parts.map(Number);
    if (!values.every(Number.isFinite)) return NaN;
    return values.length===2 ? values[0]/values[1] : values[0];
  }
  function grade(item,raw) {
    const n = number(raw);
    if (!Number.isFinite(n)) return null;
    if (item.choices) return Number.isInteger(n) && item.choices[n] !== undefined ? n===item.answer : null;
    return Math.abs(n-item.answer) <= (item.tol ?? 1e-6)+Number.EPSILON*Math.max(1,Math.abs(item.answer))*4;
  }
  function timeline(data,w,s) {
    return Object.entries(data.events).filter(([,e])=>e.w===w && e.s===s)
      .sort(([a,x],[b,y])=>x.at-y.at || a.localeCompare(b)).map(([,e])=>e);
  }
  function skill(data,w,s,now=Date.now()) {
    const history = timeline(data,w,s);
    const last = history.at(-1);
    const target = ((w===3 && s===2)||(w===6 && s===4)||(w===30 && s===4)) ? 5 : 4;
    const passes = new Set(), attempts = new Map();
    let level = 0, reviews = 0, independentAt = 0, reachedAt = null, lastEvidence = null;
    for (const e of history) {
      const prior = attempts.get(e.q);
      if (e.score===2 && prior && e.at-prior.at < day && e.q!==4) continue;
      attempts.set(e.q,e);
      lastEvidence=e;
      // Repeating the exact same item immediately after seeing its answer
      // cannot supply fresh evidence, even after reloading the page.
      if (e.score===0) {
        passes.delete(e.q);
        level = Math.max(1,Math.min(3,level-1));
        reviews=0; reachedAt=null;
        continue;
      }
      if (e.score===1) {
        passes.delete(e.q);
        level=level>=4 ? 3 : Math.max(level,passes.size ? 3 : 2);
        reviews=0; reachedAt=null;
        continue;
      }
      passes.add(e.q);
      if (e.q===3 && level>=4 && e.at-independentAt>=day) reviews++;
      level=Math.max(level,2);
      if (passes.size>=2) {
        level=Math.max(level,3);
        if (passes.has(2) && (e.q===2 || e.q===3 || e.q===4)) {
          if (level<4) independentAt=e.at;
          level=Math.max(level,4);
          if (passes.has(3) && passes.has(4) && e.q===4) level=5;
        }
      }
      if (level>=target && reachedAt===null) reachedAt=e.at;
    }
    const delay = level<3 ? 1 : level===3 ? 3 : level===4 ? [7,21,60][Math.min(2,reviews)] : 90;
    const due = lastEvidence ? lastEvidence.at+delay*day : null;
    let next=0;
    if (attempts.has(0)) {
      if (!attempts.has(1)) next=1;
      else if (!attempts.has(2)) next=2;
      else if (!attempts.has(3)) next=3;
      else if (level>=4) next=(level===4 && target===5 && passes.has(3) && due>now) ? 4 : 3;
      else if (!passes.has(2) && now-attempts.get(2).at>=day) next=2;
      else next=[1,2,3].sort((a,b)=>attempts.get(a).at-attempts.get(b).at)[0];
    }
    return {level,target,next,last,due,reachedAt,overdue:due!==null && due<=now,history,attempts};
  }
  function map(data,w,now=Date.now()) {
    const skills = Array.from({length:5},(_,s)=>skill(data,w,s,now));
    const placed = skills.filter(x=>x.attempts.has(0)).length;
    const independent = skills.filter(x=>x.level>=4).length;
    const reached = skills.filter(x=>x.level>=x.target).length;
    const final = timeline(data,w,5).at(-1);
    const audit = skills.every(x=>x.attempts.has(2));
    const complete = reached===5 && final?.score===2 && skills.every(x=>
      x.reachedAt!==null && x.reachedAt<=final.at);
    return {skills,placed,independent,reached,final,audit,complete:Boolean(complete)};
  }
  const code = (w,s,score) => "QL1-W"+pad(w)+"-S"+(s+1)+"-"+["RETRY","GUIDED","DEFENDED"][score];
  function receipt(text,w,s) {
    return [0,1,2].find(n=>code(w,s,n)===text.trim());
  }
  const api={pilots,course,pad,merge,add,union,grade,skill,map,timeline,code,receipt,day};
  if (typeof window!=="undefined") window.QuantLearning=api;
  if (typeof module!=="undefined" && module.exports) module.exports=api;
})();
