let lang=localStorage.getItem("octopusbd-lang")||"en";
let favs=new Set(JSON.parse(localStorage.getItem("octopusbd-favs")||"[]"));
let log=JSON.parse(localStorage.getItem("octopusbd-log")||"[]");
let best=Number(localStorage.getItem("octopusbd-best")||0);
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const T={
en:{tabs:["Guide","Species","Identify","Body Lab","My Sightings","Quiz"],sub:"Three hearts, blue blood, eight thinking arms — the octopuses of Bangladesh & the Bay of Bengal.",langBtn:"বাংলা",
spHint:"Evidence badges are honest: only the first two entries are tied to Bangladesh by a study or a reported range. Regional neighbours are labelled as such — this is not a complete national checklist.",
ev:{"bd-study":"Bangladesh study","bd-range":"Bangladesh in range","reported":"Reported (SE coast)","regional":"Regional neighbour"},
noSp:"No species match that search.",size:"typical length up to ~",
idHint:"Tick what you saw. This gives a graded shortlist, not a certain ID — octopus identification often needs expert examination. Never handle a wild octopus.",
feats:{pouch:"Web pouch between the arms",blueRings:"Bright blue rings",longArms:"Very long thin arms",dayActive:"Active / hunting by day",large:"Large (over ~50 cm)",whiteSpots:"White spots on body"},
identify:"Identify",pickOne:"Tick at least one feature first.",danger:"⚠ Blue rings can mean a venomous blue-ringed octopus. Do not touch it. Keep distance and do not try to move it.",
grades:{strong:"strong match",possible:"possible",weak:"weak match"},
sq:"Squeeze Lab",sqHint:"The beak is the only hard part. Model: a gap wider than the beak can be passed; a narrower gap cannot. Illustrative, not a handling guide — never test this on a real animal.",
beak:"Beak width (cm)",gap:"Gap width (cm)",check:"Check",rangeErr:"Enter a beak of 0.1–20 cm and a gap of 0.1–500 cm.",
can:"Can pass",cannot:"Blocked",margin:"margin",ratio:"gap ÷ beak",
verdicts:{easy:"easy squeeze",comfortable:"comfortable squeeze",tight:"tight squeeze",blocked:"the beak does not fit"},
ne:"Neuron Split",neHint:"Anchored to ~500 million neurons for a common octopus, about two-thirds in the arms. Illustrative model — real counts vary by species.",
neLabel:"Total neurons (millions)",split:"Split",arms:"in the 8 arms",brain:"in the central brain",perArm:"per arm (average)",
logHint:"Private log, stored only in this browser (localStorage). Ships empty — no sightings are pre-filled or sent anywhere.",
place:"Place (e.g. Cox's Bazar landing)",add:"Add",entries:"entries",totalSeen:"animals seen",places:"places",
logErr:{date:"Enter a real date.",future:"Date cannot be in the future.",place:"Place is required.",count:"Count must be a whole number 1–10,000.",species:"Pick a species."},
added:"Sighting added.",deleted:"Deleted.",exported:"Exported JSON.",imported:"Imported.",importErr:"Import failed: file is not a valid sightings list.",
eraseHint:"Type DELETE to erase everything.",erased:"All sightings erased.",noLog:"No sightings yet.",
quizBtn:"Check answers",best:"Best score",score:"Score",
footer:"Octopus BD · Factory run #651 · Offline, no network requests, no tracking. Facts: Bioresearch Communications 10(1) 2024 (Bangladesh cephalopods); CMFRI Marine Fisheries Information Service No. 207, 2011 (Cistopus indicus); Smithsonian Ocean & Natural History Museum, London (general anatomy). Sizes are typical/approximate. Identify is a shortlist, not a certain ID."},
bn:{tabs:["গাইড","প্রজাতি","শনাক্ত","শরীর ল্যাব","আমার দেখা","কুইজ"],sub:"তিনটি হৃৎপিণ্ড, নীল রক্ত, আটটি ভাবুক বাহু — বাংলাদেশ ও বঙ্গোপসাগরের অক্টোপাস।",langBtn:"English",
spHint:"প্রমাণের ব্যাজ সৎ: প্রথম দুটি প্রজাতিই গবেষণা বা বিস্তৃতি দিয়ে বাংলাদেশের সঙ্গে যুক্ত। আঞ্চলিক প্রতিবেশীদের তেমনই চিহ্নিত করা হয়েছে — এটি সম্পূর্ণ জাতীয় তালিকা নয়।",
ev:{"bd-study":"বাংলাদেশি গবেষণা","bd-range":"বিস্তৃতিতে বাংলাদেশ","reported":"রিপোর্ট করা (দক্ষিণ-পূর্ব উপকূল)","regional":"আঞ্চলিক প্রতিবেশী"},
noSp:"এই অনুসন্ধানে কোনো প্রজাতি মেলেনি।",size:"সাধারণ দৈর্ঘ্য প্রায় ~",
idHint:"যা দেখেছেন টিক দিন। এটি ধাপে ধাপে সংক্ষিপ্ত তালিকা, নিশ্চিত শনাক্ত নয়। বন্য অক্টোপাস কখনো ধরবেন না।",
feats:{pouch:"বাহুর মাঝে থলি (ওয়েব পাউচ)",blueRings:"উজ্জ্বল নীল বলয়",longArms:"খুব লম্বা সরু বাহু",dayActive:"দিনে সক্রিয় / শিকার করে",large:"বড় (প্রায় ৫০ সেমি-এর বেশি)",whiteSpots:"শরীরে সাদা দাগ"},
identify:"শনাক্ত করুন",pickOne:"আগে অন্তত একটি বৈশিষ্ট্যে টিক দিন।",danger:"⚠ নীল বলয় মানে বিষাক্ত নীল-বলয় অক্টোপাস হতে পারে। ছোঁবেন না। দূরত্ব রাখুন।",
grades:{strong:"শক্তিশালী মিল",possible:"সম্ভাব্য",weak:"দুর্বল মিল"},
sq:"গলে-যাওয়া ল্যাব",sqHint:"ঠোঁটই একমাত্র শক্ত অংশ। মডেল: ঠোঁটের চেয়ে বড় ফাঁক পার হওয়া যায়; ছোট ফাঁক নয়। এটি শুধু ধারণা — আসল প্রাণীর ওপর পরীক্ষা করবেন না।",
beak:"ঠোঁটের প্রস্থ (সেমি)",gap:"ফাঁকের প্রস্থ (সেমি)",check:"যাচাই",rangeErr:"ঠোঁট ০.১–২০ সেমি ও ফাঁক ০.১–৫০০ সেমি দিন।",
can:"পার হতে পারবে",cannot:"আটকে যাবে",margin:"ব্যবধান",ratio:"ফাঁক ÷ ঠোঁট",
verdicts:{easy:"সহজে গলে যাবে",comfortable:"আরামে গলে যাবে",tight:"কষ্টে গলে যাবে",blocked:"ঠোঁট ঢুকবে না"},
ne:"নিউরন ভাগ",neHint:"সাধারণ অক্টোপাসের ~৫০ কোটি নিউরনের ওপর ভিত্তি করে, প্রায় দুই-তৃতীয়াংশ বাহুতে। এটি ধারণামূলক মডেল।",
neLabel:"মোট নিউরন (মিলিয়ন)",split:"ভাগ করুন",arms:"আটটি বাহুতে",brain:"কেন্দ্রীয় মস্তিষ্কে",perArm:"প্রতি বাহুতে (গড়)",
logHint:"ব্যক্তিগত লগ, শুধু এই ব্রাউজারে সংরক্ষিত। খালি অবস্থায় আসে — কোনো তথ্য কোথাও পাঠানো হয় না।",
place:"স্থান (যেমন কক্সবাজার অবতরণ)",add:"যোগ করুন",entries:"টি এন্ট্রি",totalSeen:"টি প্রাণী দেখা",places:"টি স্থান",
logErr:{date:"সঠিক তারিখ দিন।",future:"তারিখ ভবিষ্যতে হতে পারবে না।",place:"স্থান আবশ্যক।",count:"সংখ্যা ১–১০,০০০ পূর্ণ সংখ্যা হতে হবে।",species:"প্রজাতি বেছে নিন।"},
added:"দেখা যোগ হয়েছে।",deleted:"মুছে ফেলা হয়েছে।",exported:"JSON রপ্তানি হয়েছে।",imported:"আমদানি হয়েছে।",importErr:"আমদানি ব্যর্থ: ফাইলটি বৈধ তালিকা নয়।",
eraseHint:"সব মুছতে DELETE লিখুন।",erased:"সব দেখা মুছে ফেলা হয়েছে।",noLog:"এখনো কোনো দেখা নেই।",
quizBtn:"উত্তর যাচাই",best:"সেরা স্কোর",score:"স্কোর",
footer:"অক্টোপাস বিডি · ফ্যাক্টরি রান #৬৫১ · অফলাইন, কোনো নেটওয়ার্ক অনুরোধ নেই। তথ্যসূত্র: Bioresearch Communications 10(1) 2024; CMFRI No. 207, 2011; Smithsonian Ocean ও Natural History Museum, London। আকার সাধারণ/আনুমানিক।"}
};
const t=()=>T[lang];
const N=v=>num(v,lang);
let activeTab=0;
function renderTabs(){
  $("tabs").innerHTML=t().tabs.map((x,i)=>`<button type="button" data-i="${i}" aria-selected="${i===activeTab}">${x}</button>`).join("");
  document.querySelectorAll("#tabs button").forEach(b=>b.onclick=()=>{activeTab=+b.dataset.i;showTab();});
  const ids=["guide","species","identify","lab","log","quiz"];
  ids.forEach((id,i)=>$("tab-"+id).hidden=i!==activeTab);
}
function showTab(){renderTabs();}
function renderGuide(){
  $("tab-guide").innerHTML=`<div class="grid">${FACTS.map(f=>`<article class="card"><div class="big">${esc(lang==="bn"?f.bigBn:f.big)}</div><p>${esc(lang==="bn"?f.bn:f.en)}</p><p class="src">${esc(f.src)}</p></article>`).join("")}</div>`;
}
function renderSpecies(){
  const list=filterSpecies(SPECIES,$("q").value,$("evidence").value);
  $("spList").innerHTML=list.map(s=>`<article class="card">
    <button class="fav" type="button" data-fav="${s.id}" aria-label="favourite">${favs.has(s.id)?"★":"☆"}</button>
    <span class="badge ${s.evidence==="regional"?"warn":""}">${esc(t().ev[s.evidence])}</span>
    <h3>${esc(lang==="bn"?s.bn:s.en)}</h3>
    <div class="sci">${esc(s.sci)}</div>
    <div class="bar"><i style="width:${Math.min(100,s.sizeCm)}%"></i></div>
    <div class="hint">${esc(t().size)}${N(s.sizeCm)} ${lang==="bn"?"সেমি":"cm"}</div>
    <p>${esc(lang==="bn"?s.noteBn:s.noteEn)}</p></article>`).join("");
  $("spEmpty").hidden=list.length>0;$("spEmpty").textContent=t().noSp;
  document.querySelectorAll("[data-fav]").forEach(b=>b.onclick=()=>{
    favs.has(b.dataset.fav)?favs.delete(b.dataset.fav):favs.add(b.dataset.fav);
    localStorage.setItem("octopusbd-favs",JSON.stringify([...favs]));renderSpecies();});
}
function renderIdentify(){
  $("featList").innerHTML=Object.entries(t().feats).map(([k,v])=>`<label><input type="checkbox" class="feat" value="${k}"> ${esc(v)}</label>`).join("");
  $("idBtn").textContent=t().identify;$("idOut").innerHTML="";
}
function doIdentify(){
  const f={};document.querySelectorAll(".feat").forEach(c=>f[c.value]=c.checked);
  const r=identify(f);
  if(r.empty){$("idOut").innerHTML=`<p>${esc(t().pickOne)}</p>`;return;}
  let html=r.danger?`<div class="card danger">${esc(t().danger)}</div>`:"";
  html+=r.matches.map(m=>{const s=SPECIES.find(x=>x.id===m.id);return `<div class="card"><span class="badge">${esc(t().grades[m.grade])} · ${N(m.score)}/${N(6)}</span><h3>${esc(lang==="bn"?s.bn:s.en)}</h3><div class="sci">${esc(s.sci)}</div><p>${esc(lang==="bn"?s.noteBn:s.noteEn)}</p></div>`;}).join("");
  $("idOut").innerHTML=html||`<p>${esc(t().pickOne)}</p>`;
}
function doSqueeze(){
  const r=squeezeCheck($("beak").value,$("gap").value);
  $("sqOut").innerHTML=!r.ok?`<p>${esc(t().rangeErr)}</p>`:
   `<p><strong>${esc(r.canPass?t().can:t().cannot)}</strong> — ${esc(t().verdicts[r.verdict])}.<br>${esc(t().ratio)}: ${N(r.ratio)} · ${esc(t().margin)}: ${N(r.marginCm)} ${lang==="bn"?"সেমি":"cm"}</p>`;
}
function doNeurons(){
  const r=neuronSplit($("neurons").value);
  $("neOut").innerHTML=!r.ok?`<p>${esc(t().rangeErr)}</p>`:
   `<p><strong>${N(r.arms)}M</strong> ${esc(t().arms)} (${N(r.armPct)}%)<br><strong>${N(r.brain)}M</strong> ${esc(t().brain)}<br>${N(r.perArm)}M ${esc(t().perArm)}</p>
    <div class="bar"><i style="width:${r.armPct}%"></i></div>`;
}
function saveLog(){localStorage.setItem("octopusbd-log",JSON.stringify(log));}
function renderLog(){
  const st=sightingStats(log);
  $("lStats").textContent=`${N(st.entries)} ${t().entries} · ${N(st.total)} ${t().totalSeen} · ${N(st.places)} ${t().places}`;
  $("lList").innerHTML=log.length?log.map((s,i)=>{const sp=SPECIES.find(x=>x.id===s.species);
    return `<div class="logItem"><span>${esc(N(s.date))} · ${esc(s.place)} · ${esc(sp?(lang==="bn"?sp.bn:sp.en):s.species)} × ${N(s.count)}</span><button type="button" data-del="${i}">✕</button></div>`;}).join("")
    :`<p class="empty">${esc(t().noLog)}</p>`;
  document.querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{log.splice(+b.dataset.del,1);saveLog();renderLog();$("lMsg").textContent=t().deleted;});
}
function renderQuiz(){
  $("quizList").innerHTML=QUIZ.map((q,i)=>`<div class="quizQ"><strong>${N(i+1)}. ${esc(lang==="bn"?q.qBn:q.qEn)}</strong>${
    (lang==="bn"?q.optsBn:q.optsEn).map((o,j)=>`<label><input type="radio" name="q${i}" value="${j}"> ${esc(o)}</label>`).join("")}</div>`).join("");
  $("qBtn").textContent=t().quizBtn;$("qOut").innerHTML=best?`<p class="hint">${esc(t().best)}: ${N(best)}/${N(QUIZ.length)}</p>`:"";
}
function renderAll(){
  document.documentElement.lang=lang==="bn"?"bn":"en";
  $("subtitle").textContent=t().sub;$("langBtn").textContent=t().langBtn;
  $("spHint").textContent=t().spHint;$("idHint").textContent=t().idHint;
  $("sqTitle").textContent=t().sq;$("sqHint").textContent=t().sqHint;
  $("beakLabel").textContent=t().beak;$("gapLabel").textContent=t().gap;$("sqBtn").textContent=t().check;
  $("neTitle").textContent=t().ne;$("neHint").textContent=t().neHint;$("neLabel").textContent=t().neLabel;$("neBtn").textContent=t().split;
  $("logHint").textContent=t().logHint;$("lPlace").placeholder=t().place;$("lAdd").textContent=t().add;
  $("footer").textContent=t().footer;
  $("lSpecies").innerHTML=SPECIES.map(s=>`<option value="${s.id}">${esc(lang==="bn"?s.bn:s.en)}</option>`).join("");
  renderTabs();renderGuide();renderSpecies();renderIdentify();renderLog();renderQuiz();
}
$("langBtn").onclick=()=>{lang=lang==="en"?"bn":"en";localStorage.setItem("octopusbd-lang",lang);renderAll();};
$("q").oninput=renderSpecies;$("evidence").onchange=renderSpecies;
$("idBtn").onclick=doIdentify;$("sqBtn").onclick=doSqueeze;$("neBtn").onclick=doNeurons;
$("lAdd").onclick=()=>{
  const v={date:$("lDate").value,place:$("lPlace").value,species:$("lSpecies").value,count:$("lCount").value};
  const r=validateSighting(v,new Date().toISOString().slice(0,10));
  if(!r.ok){$("lMsg").textContent=t().logErr[r.errors[0]]||r.errors[0];return;}
  log.push({date:v.date,place:v.place.trim(),species:v.species,count:Number(v.count)});
  saveLog();renderLog();$("lMsg").textContent=t().added;$("lPlace").value="";
};
$("lExport").onclick=()=>{
  const a=document.createElement("a");
  a.href=URL.createObjectURL(new Blob([JSON.stringify(log,null,2)],{type:"application/json"}));
  a.download="octopus-bd-sightings.json";a.click();URL.revokeObjectURL(a.href);
  $("lMsg").textContent=t().exported;
};
$("lImport").onchange=async e=>{
  const file=e.target.files[0];if(!file)return;
  const r=parseImport(await file.text(),SPECIES.map(s=>s.id));
  if(!r.ok){$("lMsg").textContent=t().importErr;return;}
  log=r.items;saveLog();renderLog();$("lMsg").textContent=t().imported;
};
$("lErase").onclick=()=>{
  if($("lEraseText").value!=="DELETE"){$("lMsg").textContent=t().eraseHint;return;}
  log=[];saveLog();renderLog();$("lEraseText").value="";$("lMsg").textContent=t().erased;
};
$("qBtn").onclick=()=>{
  const answers=QUIZ.map((_,i)=>{const el=document.querySelector(`input[name=q${i}]:checked`);return el?+el.value:-1;});
  const r=quizScore(QUIZ,answers);
  if(r.score>best){best=r.score;localStorage.setItem("octopusbd-best",String(best));}
  $("qOut").innerHTML=`<p><strong>${esc(t().score)}: ${N(r.score)}/${N(r.total)}</strong> · ${esc(t().best)}: ${N(best)}/${N(r.total)}</p>`+
    QUIZ.map((q,i)=>`<p>${answers[i]===q.a?"✓":"✕"} ${esc(lang==="bn"?q.whyBn:q.whyEn)}</p>`).join("");
};
renderAll();
