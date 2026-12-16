import {spawn} from "node:child_process";import fs from "node:fs";import os from "node:os";import path from "node:path";
const shell=fs.readdirSync(path.join(os.homedir(),".cache/ms-playwright")).find(d=>d.startsWith("chromium_headless_shell"));
const bin=path.join(os.homedir(),".cache/ms-playwright",shell,"chrome-linux","headless_shell");
const url="file://"+path.resolve("index.html");
let pass=0,fail=0;const check=(name,ok)=>{ok?pass++:fail++;console.log(ok?"ok":"FAIL",name);};
for(const width of [1280,390]){
 const port=9900+width%90;
 const chrome=spawn(bin,["--headless","--no-sandbox","--disable-gpu",`--remote-debugging-port=${port}`,"about:blank"],{stdio:"ignore"});
 try{
  let targets;for(let i=0;i<50;i++){try{targets=await(await fetch(`http://127.0.0.1:${port}/json`)).json();break;}catch{await new Promise(r=>setTimeout(r,200));}}
  const ws=new WebSocket(targets[0].webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);
  let id=0;const pending=new Map();const errors=[];const net=[];
  ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id&&pending.has(m.id)){pending.get(m.id)(m);pending.delete(m.id);}
   if(m.method==="Runtime.exceptionThrown")errors.push(m.params.exceptionDetails.text);
   if(m.method==="Network.requestWillBeSent"&&/^https?:/.test(m.params.request.url))net.push(m.params.request.url);};
  const send=(method,params={})=>new Promise(res=>{const i=++id;pending.set(i,res);ws.send(JSON.stringify({id:i,method,params}));});
  await send("Runtime.enable");await send("Network.enable");await send("Page.enable");
  await send("Emulation.setDeviceMetricsOverride",{width,height:900,deviceScaleFactor:1,mobile:width<500});
  await send("Page.navigate",{url});await new Promise(r=>setTimeout(r,800));
  const ev=async expr=>{const r=await send("Runtime.evaluate",{expression:expr,returnByValue:true});return r.result?.result?.value;};
  await ev(`localStorage.clear();location.reload()`);await new Promise(r=>setTimeout(r,600));
  check(`${width} title`,await ev(`document.title.includes("Octopus BD")`));
  check(`${width} 6 tabs`,await ev(`document.querySelectorAll("#tabs button").length===6`));
  check(`${width} 6 fact cards`,await ev(`document.querySelectorAll("#tab-guide .card .big").length===6`));
  check(`${width} no overflow`,await ev(`document.documentElement.scrollWidth<=${width}+1`));
  await ev(`document.querySelectorAll("#tabs button")[1].click()`);
  check(`${width} 6 species`,await ev(`document.querySelectorAll("#spList .card").length===6`));
  await ev(`document.getElementById("q").value="Cistopus";document.getElementById("q").dispatchEvent(new Event("input"))`);
  check(`${width} search Cistopus=3`,await ev(`document.querySelectorAll("#spList .card").length===3`));
  await ev(`document.getElementById("q").value="";document.getElementById("q").dispatchEvent(new Event("input"));document.getElementById("evidence").value="regional";document.getElementById("evidence").dispatchEvent(new Event("change"))`);
  check(`${width} regional=3`,await ev(`document.querySelectorAll("#spList .card").length===3`));
  await ev(`document.querySelectorAll("#tabs button")[2].click();document.getElementById("idBtn").click()`);
  check(`${width} identify empty verdict`,await ev(`document.getElementById("idOut").textContent.includes("at least one")`));
  await ev(`document.querySelector('.feat[value="pouch"]').click();document.querySelector('.feat[value="whiteSpots"]').click();document.getElementById("idBtn").click()`);
  check(`${width} identify chinensis`,await ev(`document.getElementById("idOut").textContent.includes("White-spotted")`));
  await ev(`document.querySelector('.feat[value="blueRings"]').click();document.getElementById("idBtn").click()`);
  check(`${width} blue-ring danger`,await ev(`document.getElementById("idOut").textContent.includes("Do not touch")`));
  await ev(`document.querySelectorAll("#tabs button")[3].click();document.getElementById("sqBtn").click()`);
  check(`${width} squeeze can pass`,await ev(`document.getElementById("sqOut").textContent.includes("Can pass")`));
  await ev(`document.getElementById("gap").value="1";document.getElementById("sqBtn").click()`);
  check(`${width} squeeze blocked`,await ev(`document.getElementById("sqOut").textContent.includes("Blocked")`));
  await ev(`document.getElementById("neBtn").click()`);
  check(`${width} neuron split 333M`,await ev(`document.getElementById("neOut").textContent.includes("333M")`));
  await ev(`document.querySelectorAll("#tabs button")[4].click();document.getElementById("lAdd").click()`);
  check(`${width} empty log rejected`,await ev(`document.getElementById("lMsg").textContent.length>0`));
  await ev(`document.getElementById("lDate").value=new Date().toISOString().slice(0,10);document.getElementById("lPlace").value="Cox's Bazar";document.getElementById("lCount").value="2";document.getElementById("lAdd").click()`);
  check(`${width} log stats`,await ev(`document.getElementById("tab-log").textContent.includes("1 entries")`));
  await ev(`document.querySelectorAll("#tabs button")[5].click()`);
  check(`${width} 32 quiz options`,await ev(`document.querySelectorAll("#tab-quiz input[type=radio]").length===32`));
  await ev(`document.querySelector('input[name=q0][value="2"]').click();document.getElementById("qBtn").click()`);
  check(`${width} quiz score 1`,await ev(`document.getElementById("qOut").textContent.includes("1/8")`));
  await ev(`document.getElementById("langBtn").click()`);
  check(`${width} BN toggle`,await ev(`document.body.textContent.includes("অক্টোপাস")`));
  check(`${width} BN digits`,await ev(`document.body.textContent.includes("৬৫১")`));
  check(`${width} no overflow BN`,await ev(`document.documentElement.scrollWidth<=${width}+1`));
  check(`${width} 0 page errors`,errors.length===0);
  check(`${width} 0 network requests`,net.length===0);
  ws.close();
 }finally{chrome.kill();}
}
console.log(`\n${pass}/${pass+fail} passed`);
process.exit(fail?1:0);
