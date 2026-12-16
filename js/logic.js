const BN="০১২৩৪৫৬৭৮৯";
function bnDigits(s){return String(s).replace(/[0-9]/g,d=>BN[+d]);}
function num(v,lang){return lang==="bn"?bnDigits(v):String(v);}
function filterSpecies(list,query,evidence){
  const q=(query||"").trim().toLowerCase();
  return list.filter(s=>{
    if(evidence&&evidence!=="all"&&s.evidence!==evidence)return false;
    if(!q)return true;
    return (s.en+" "+s.bn+" "+s.sci).toLowerCase().includes(q);
  });
}
/* Identify: features -> graded shortlist. features: pouch, blueRings, longArms, dayActive, large, whiteSpots */
function identify(f){
  const keys=Object.keys(f||{}).filter(k=>f[k]);
  if(!keys.length)return{empty:true,matches:[]};
  const danger=!!f.blueRings;
  const scores=[
    {id:"cistopus-taiwanicus",score:(f.pouch?3:0)+(f.large?1:0)},
    {id:"cistopus-indicus",score:(f.pouch?3:0)+(f.large?1:0)},
    {id:"cistopus-chinensis",score:(f.pouch?3:0)+(f.whiteSpots?3:0)},
    {id:"octopus-vulgaris",score:(f.large?2:0)+(!f.pouch?1:0)},
    {id:"octopus-cyanea",score:(f.dayActive?3:0)+(f.large?1:0)},
    {id:"macrotritopus-defilippi",score:(f.longArms?3:0)+(!f.large?1:0)}
  ].filter(m=>m.score>0).sort((a,b)=>b.score-a.score);
  const top=scores.length?scores[0].score:0;
  const matches=scores.slice(0,3).map(m=>({...m,grade:m.score>=5?"strong":m.score>=3?"possible":"weak",isTop:m.score===top}));
  return{empty:false,danger,matches};
}
/* Squeeze lab: beak is the limiting hard part. gap must exceed beak width. */
function squeezeCheck(beakCm,gapCm){
  const b=Number(beakCm),g=Number(gapCm);
  if(!isFinite(b)||!isFinite(g)||b<=0||g<=0||b>20||g>500)return{ok:false,error:"range"};
  const ratio=+(g/b).toFixed(2);
  return{ok:true,canPass:g>b,ratio,marginCm:+(g-b).toFixed(2),
    verdict:g>b?(ratio>=3?"easy":ratio>=1.5?"comfortable":"tight"):"blocked"};
}
/* Neuron split model anchored to ~500M for a common octopus; labelled illustrative. */
function neuronSplit(totalMillions){
  const t=Number(totalMillions);
  if(!isFinite(t)||t<=0||t>5000)return{ok:false,error:"range"};
  const arms=Math.round(t*2/3),brain=t-arms;
  return{ok:true,total:t,arms,brain,perArm:+(arms/8).toFixed(1),armPct:Math.round(arms/t*100)};
}
function isRealDate(s){
  if(!/^\d{4}-\d{2}-\d{2}$/.test(s||""))return false;
  const d=new Date(s+"T00:00:00Z");
  return !isNaN(d)&&d.toISOString().slice(0,10)===s;
}
function validateSighting(v,today){
  const errors=[];
  if(!isRealDate(v.date))errors.push("date");
  else if(v.date>today)errors.push("future");
  if(!v.place||!String(v.place).trim())errors.push("place");
  if(String(v.place||"").length>80)errors.push("place-long");
  const c=Number(v.count);
  if(!Number.isInteger(c)||c<1||c>10000)errors.push("count");
  if(!v.species)errors.push("species");
  return{ok:errors.length===0,errors};
}
function sightingStats(list){
  return{entries:list.length,total:list.reduce((a,s)=>a+Number(s.count||0),0),
    places:new Set(list.map(s=>String(s.place).trim().toLowerCase())).size};
}
function parseImport(text,speciesIds){
  let data;try{data=JSON.parse(text);}catch(e){return{ok:false,error:"json"};}
  if(!Array.isArray(data))return{ok:false,error:"not-array"};
  const today=new Date().toISOString().slice(0,10);
  for(const s of data){
    if(!s||typeof s!=="object")return{ok:false,error:"entry"};
    if(!speciesIds.includes(s.species))return{ok:false,error:"species"};
    const v=validateSighting(s,today);
    if(!v.ok)return{ok:false,error:v.errors[0]};
  }
  return{ok:true,items:data.map(s=>({date:s.date,place:String(s.place).trim(),species:s.species,count:Number(s.count)}))};
}
function quizScore(quiz,answers){
  let score=0;quiz.forEach((q,i)=>{if(answers[i]===q.a)score++;});
  return{score,total:quiz.length};
}
if(typeof module!=="undefined")module.exports={bnDigits,num,filterSpecies,identify,squeezeCheck,neuronSplit,isRealDate,validateSighting,sightingStats,parseImport,quizScore};
