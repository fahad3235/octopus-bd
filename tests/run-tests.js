const assert=require("assert");
const {FACTS,SPECIES,QUIZ}=require("../js/data.js");
const L=require("../js/logic.js");
let pass=0,fail=0;
const check=(name,fn)=>{try{fn();pass++;console.log("ok",name);}catch(e){fail++;console.log("FAIL",name,e.message);}};

check("6 facts with sources",()=>{assert.strictEqual(FACTS.length,6);FACTS.forEach(f=>{assert(f.en&&f.bn&&f.src);});});
check("6 species, unique ids",()=>{assert.strictEqual(SPECIES.length,6);assert.strictEqual(new Set(SPECIES.map(s=>s.id)).size,6);});
check("evidence levels valid",()=>SPECIES.forEach(s=>assert(["bd-study","bd-range","reported","regional"].includes(s.evidence))));
check("exactly 1 bd-study + 1 bd-range",()=>{
  assert.strictEqual(SPECIES.filter(s=>s.evidence==="bd-study").length,1);
  assert.strictEqual(SPECIES.filter(s=>s.evidence==="bd-range").length,1);});
check("8 quiz, 4 opts, valid answer",()=>{assert.strictEqual(QUIZ.length,8);QUIZ.forEach(q=>{assert.strictEqual(q.optsEn.length,4);assert.strictEqual(q.optsBn.length,4);assert(q.a>=0&&q.a<4);});});
check("bnDigits",()=>assert.strictEqual(L.bnDigits("651"),"৬৫১"));
check("filter all",()=>assert.strictEqual(L.filterSpecies(SPECIES,"","all").length,6));
check("filter Cistopus = 3",()=>assert.strictEqual(L.filterSpecies(SPECIES,"cistopus","all").length,3));
check("filter regional = 3",()=>assert.strictEqual(L.filterSpecies(SPECIES,"","regional").length,3));
check("filter bd-study = taiwanicus",()=>assert.strictEqual(L.filterSpecies(SPECIES,"","bd-study")[0].id,"cistopus-taiwanicus"));
check("filter Bengali query",()=>assert(L.filterSpecies(SPECIES,"অক্টোপাস","all").length>=1));
check("filter no match",()=>assert.strictEqual(L.filterSpecies(SPECIES,"zzzz","all").length,0));
check("identify empty",()=>assert.strictEqual(L.identify({}).empty,true));
check("identify pouch+whiteSpots top chinensis strong",()=>{
  const r=L.identify({pouch:true,whiteSpots:true});
  assert.strictEqual(r.matches[0].id,"cistopus-chinensis");assert.strictEqual(r.matches[0].grade,"strong");});
check("identify blueRings danger flag",()=>assert.strictEqual(L.identify({blueRings:true}).danger,true));
check("identify longArms top macrotritopus",()=>assert.strictEqual(L.identify({longArms:true}).matches[0].id,"macrotritopus-defilippi"));
check("identify dayActive top cyanea",()=>assert.strictEqual(L.identify({dayActive:true}).matches[0].id,"octopus-cyanea"));
check("identify max 3 matches sorted",()=>{
  const r=L.identify({pouch:true,large:true,dayActive:true});
  assert(r.matches.length<=3);assert(r.matches[0].score>=r.matches[1].score);});
check("squeeze easy",()=>{const r=L.squeezeCheck(2,6);assert(r.ok&&r.canPass&&r.verdict==="easy"&&r.ratio===3);});
check("squeeze tight",()=>assert.strictEqual(L.squeezeCheck(2,2.5).verdict,"tight"));
check("squeeze blocked when gap<=beak",()=>{const r=L.squeezeCheck(3,3);assert(!r.canPass&&r.verdict==="blocked");});
check("squeeze margin",()=>assert.strictEqual(L.squeezeCheck(2,5).marginCm,3));
check("squeeze rejects zero/negative/huge",()=>{
  assert(!L.squeezeCheck(0,5).ok);assert(!L.squeezeCheck(2,-1).ok);assert(!L.squeezeCheck(99,5).ok);assert(!L.squeezeCheck("x",5).ok);});
check("neuronSplit 500 -> 333/167",()=>{const r=L.neuronSplit(500);assert.strictEqual(r.arms,333);assert.strictEqual(r.brain,167);assert.strictEqual(r.armPct,67);});
check("neuronSplit perArm",()=>assert.strictEqual(L.neuronSplit(500).perArm,41.6));
check("neuronSplit rejects bad",()=>{assert(!L.neuronSplit(0).ok);assert(!L.neuronSplit(99999).ok);});
check("isRealDate",()=>{assert(L.isRealDate("2026-12-16"));assert(!L.isRealDate("2026-02-30"));assert(!L.isRealDate("16-12-2026"));});
const today="2026-12-16";
check("validate ok",()=>assert(L.validateSighting({date:today,place:"Cox's Bazar",species:"cistopus-taiwanicus",count:2},today).ok));
check("validate future rejected",()=>assert(L.validateSighting({date:"2026-12-17",place:"X",species:"a",count:1},today).errors.includes("future")));
check("validate empty place",()=>assert(L.validateSighting({date:today,place:"  ",species:"a",count:1},today).errors.includes("place")));
check("validate count bounds",()=>{
  assert(L.validateSighting({date:today,place:"X",species:"a",count:0},today).errors.includes("count"));
  assert(L.validateSighting({date:today,place:"X",species:"a",count:10001},today).errors.includes("count"));
  assert(L.validateSighting({date:today,place:"X",species:"a",count:1.5},today).errors.includes("count"));});
check("stats",()=>{const s=L.sightingStats([{place:"A",count:2},{place:"a",count:3},{place:"B",count:1}]);
  assert.deepStrictEqual(s,{entries:3,total:6,places:2});});
check("import ok",()=>{const r=L.parseImport(JSON.stringify([{date:"2020-01-01",place:" Teknaf ",species:"cistopus-indicus",count:1}]),SPECIES.map(s=>s.id));
  assert(r.ok&&r.items[0].place==="Teknaf");});
check("import rejects bad json/species/future",()=>{
  assert(!L.parseImport("{nope",[]).ok);
  assert(!L.parseImport(JSON.stringify([{date:"2020-01-01",place:"X",species:"nope",count:1}]),SPECIES.map(s=>s.id)).ok);
  assert(!L.parseImport(JSON.stringify([{date:"2999-01-01",place:"X",species:"cistopus-indicus",count:1}]),SPECIES.map(s=>s.id)).ok);});
check("quizScore perfect + zero",()=>{
  assert.strictEqual(L.quizScore(QUIZ,QUIZ.map(q=>q.a)).score,8);
  assert.strictEqual(L.quizScore(QUIZ,QUIZ.map(()=>-1)).score,0);});
console.log(`\n${pass}/${pass+fail} passed`);
process.exit(fail?1:0);
