
const CATS=["Khana","Pani","Stay (Room)","Travel/Gaadi","Shopping","Entry/Ticket","Other"];
const LOGIN_ID="avinashkumachouhan44@gmail.com";
const LOGIN_PASSWORD="Avinash@774411";
const isAuthenticated=()=>sessionStorage.getItem("dj_session")===LOGIN_PASSWORD;
function processLogin(){
 const id=document.getElementById("loginId").value.trim();
 const password=document.getElementById("loginPassword").value;
 const error=document.getElementById("loginError");
 if(id!==LOGIN_ID||password!==LOGIN_PASSWORD){error.textContent="Wrong ID or password";return false}
 sessionStorage.setItem("dj_session",LOGIN_PASSWORD);error.textContent="";render();return true;
}
let S={m:[],d:[],e:[],l:[],days:7,notify:true},tab="sum",ed=null,cf=null,DB=null,ST="Connect ho raha hai...";
try{S.notify=localStorage.getItem("dj_notify")!=="0"}catch(x){}
const save=()=>{try{localStorage.setItem("dj_notify",S.notify?"1":"0")}catch(x){}};
const persist=()=>{try{localStorage.setItem("dj_trip_data",JSON.stringify({m:S.m,d:S.d,e:S.e,l:S.l,days:S.days}))}catch(x){}};
try{const saved=JSON.parse(localStorage.getItem("dj_trip_data")||"null");if(saved){S.m=Array.isArray(saved.m)?saved.m:[];S.d=Array.isArray(saved.d)?saved.d:[];S.e=Array.isArray(saved.e)?saved.e:[];S.l=Array.isArray(saved.l)?saved.l:[];S.days=+saved.days||7}}catch(x){}
const COL={m:"members",d:"deposits",e:"expenses"};
const esc=o=>{for(const k in o)if(typeof o[k]==="string")o[k]=o[k].replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));return o};
const bad=()=>{ST="⚠️ Save nahi hua. Shayad aapke paas edit access nahi hai (Contributor access chahiye).";render()};
function logit(t){return t?DB.collection("log").doc(uid()).set({t,ts:Date.now()}):0}
async function put(k,o,t){
 const i=S[k].findIndex(x=>x.id===o.id);
 if(i>=0)S[k][i]=o;else S[k].push(o);
 persist();rr();
 if(!DB)return;
 try{await DB.collection(COL[k]).doc(o.id).set(o);await logit(t)}catch(x){ST="⚠️ Local save hua, cloud update nahi hua.";persist();render()}
}
async function rem(k,id,t){
 S[k]=S[k].filter(x=>x.id!==id);persist();rr();
 if(!DB)return;
 try{await DB.collection(COL[k]).doc(id).delete();await logit(t)}catch(x){ST="⚠️ Local save hua, cloud update nahi hua.";persist();render()}
}
const later=f=>setTimeout(()=>notify(f()),700);
const sum=a=>a.reduce((s,x)=>s+ +x.amt,0);
function setDays(){persist();try{if(DB)DB.doc("meta/cfg").set({days:S.days})}catch(x){}render()}
function rr(){const a=document.activeElement;if(a&&/INPUT|SELECT/.test(a.tagName)&&document.getElementById("v").contains(a))return;render()}
const uid=()=>Math.random().toString(36).slice(2,9);
const ru=n=>"₹"+Math.round(n).toLocaleString("en-IN");
const nm=id=>id==="fund"?"Common Fund":(S.m.find(m=>m.id===id)||{name:"?"}).name;
function notify(txt){
  if(!S.notify||!S.m.length)return;
  const ph=S.m.map(m=>m.phone).filter(Boolean).join(","),em=S.m.map(m=>m.email).filter(Boolean).join(",");
  const whatsapp=S.m.filter(m=>m.phone).map(m=>{
   let number=(m.phone||"").replace(/\D/g,"");
   if(number.length===10)number="91"+number;
   return `<a target="_blank" rel="noopener" href="https://wa.me/${number}?text=${encodeURIComponent("Sikkim Trip Update: "+txt)}"><button type="button">WhatsApp · ${m.name}</button></a>`;
  }).join(" ");
  const el=document.getElementById("nt");el.classList.remove("hide");
  el.innerHTML=`<b>📣 Sabko batao:</b><div class="mu" style="margin:4px 0 8px">${txt}</div>
  ${whatsapp}
  <a href="sms:${ph}?body=${encodeURIComponent("Sikkim Trip: "+txt)}"><button class="p" type="button">SMS bhejo</button></a>
  <a href="mailto:?bcc=${encodeURIComponent(em)}&subject=${encodeURIComponent("Sikkim Trip Update")}&body=${encodeURIComponent(txt)}"><button type="button">Email bhejo</button></a>
  <button type="button" onclick="this.parentNode.classList.add('hide')">Band</button>`;
}
function tabs(){const T=[["sum","📊 Hisab"],["m","👥 Log"],["d","💰 Jama"],["e","🧾 Kharcha"],["map","🗺️ Map/Roadmap"]];
 document.getElementById("tabs").innerHTML=T.map(t=>`<button class="${tab==t[0]?"on":""}" onclick="tab='${t[0]}';ed=null;render()">${t[1]}</button>`).join("")}
function delBtn(k,id){return cf===id?`<button class="d" onclick="del('${k}','${id}')">Pakka delete?</button>`:`<button class="d" onclick="cf='${id}';render()">🗑</button>`}
function del(k,id){const it=S[k].find(x=>x.id===id);
 let t=k=="m"?`${it.name} ko list se hataya`:k=="d"?`Jama DELETE: ${nm(it.mid)} ${ru(it.amt)}`:`Kharcha DELETE: ${it.cat} ${ru(it.amt)} (${it.note||""})`;
 cf=null;if(k=="m")S.d.filter(x=>x.mid===id).forEach(x=>rem("d",x.id,""));rem(k,id,t);render();later(()=>t+". "+short())}
function short(){const c=sum(S.d),s=sum(S.e),f=sum(S.e.filter(x=>x.by==="fund"));return `Fund bacha: ${ru(c-f)}, total kharcha: ${ru(s)}.`}
function edit(k,id){ed={k,id};render()}
function memberView(){const e=ed&&ed.k=="m"?S.m.find(x=>x.id==ed.id):{};
 return `<div class="card"><h2>${e.id?"Edit":"Naya"} member</h2><form onsubmit="return sm(event,'${e.id||""}')">
 <input name="n" placeholder="Naam" required value="${e.name||""}"><input name="p" type="tel" placeholder="Mobile number" value="${e.phone||""}">
 <input class="w" name="em" type="email" placeholder="Email" value="${e.email||""}"><button class="p w">Save</button></form></div>
 <div class="card"><h2>Members (${S.m.length})</h2>${S.m.map(m=>`<div class="row"><div><b>${m.name}</b><div class="mu">${m.phone||"-"} · ${m.email||"-"}</div></div><div><button onclick="edit('m','${m.id}')">✏️</button> ${delBtn("m",m.id)}</div></div>`).join("")||'<div class="mu">Abhi koi nahi</div>'}</div>
 <div class="card"><label><input type="checkbox" ${S.notify?"checked":""} onchange="S.notify=this.checked;save()"> Har badlav pe WhatsApp/SMS/Email ka option dikhao</label>
 <div class="mu">Note: WhatsApp/SMS/Email aapke phone ki app se khulega. Har member ke naam ka button dabakar update send karna hoga.</div></div>`}
function sm(ev,id){ev.preventDefault();const f=ev.target,o={id:id||uid(),name:f.n.value.trim(),phone:f.p.value.trim(),email:f.em.value.trim()};
 ed=null;const t=id?`${o.name} ki detail update hui.`:`${o.name} trip me add hua.`;put("m",o,t);render();later(()=>t);return false}
function depView(){const e=ed&&ed.k=="d"?S.d.find(x=>x.id==ed.id):{};
 return `<div class="card"><h2>${e.id?"Edit":"Naya"} jama paisa</h2><form onsubmit="return sd(event,'${e.id||""}')">
 <select name="m" required><option value="">Kisne diya?</option>${S.m.map(m=>`<option value="${m.id}" ${e.mid==m.id?"selected":""}>${m.name}</option>`).join("")}</select>
 <input name="a" type="number" min="1" placeholder="Rupaye" required value="${e.amt||""}">
 <input class="w" name="nt" placeholder="Note (optional)" value="${e.note||""}"><button class="p w">Save</button></form></div>
 <div class="card"><h2>Jama history · ${ru(sum(S.d))}</h2>${S.d.map(x=>`<div class="row"><div><b>${nm(x.mid)}</b> ${ru(x.amt)}<div class="mu">${x.date} ${x.note||""}</div></div><div><button onclick="edit('d','${x.id}')">✏️</button> ${delBtn("d",x.id)}</div></div>`).join("")||'<div class="mu">Kuch nahi</div>'}</div>`}
function sd(ev,id){ev.preventDefault();const f=ev.target,o={id:id||uid(),mid:f.m.value,amt:+f.a.value,note:f.nt.value,date:new Date().toLocaleDateString("en-IN")};
 ed=null;const t=`${id?"Jama UPDATE":"Jama"}: ${nm(o.mid)} ne ${ru(o.amt)} diye`;put("d",o,t);render();later(()=>t+". "+short());return false}
function expView(){const e=ed&&ed.k=="e"?S.e.find(x=>x.id==ed.id):{};
 return `<div class="card"><h2>${e.id?"Edit":"Naya"} kharcha</h2><form onsubmit="return se(event,'${e.id||""}')">
 <select name="c">${CATS.map(c=>`<option ${e.cat==c?"selected":""}>${c}</option>`).join("")}</select>
 <input name="a" type="number" min="1" placeholder="Rupaye" required value="${e.amt||""}">
 <select class="w" name="b"><option value="fund">Common Fund se diya</option>${S.m.map(m=>`<option value="${m.id}" ${e.by==m.id?"selected":""}>${m.name} ne apni jeb se diya</option>`).join("")}</select>
 <input class="w" name="nt" placeholder="Kis cheez ka? (e.g. Momos, Room Hotel X)" value="${e.note||""}"><button class="p w">Save</button></form></div>
 <div class="card"><h2>Kharcha history · ${ru(sum(S.e))}</h2>${S.e.map(x=>`<div class="row"><div><b>${x.cat}</b> ${ru(x.amt)}<div class="mu">${nm(x.by)} · ${x.date} · ${x.note||""}</div></div><div><button onclick="edit('e','${x.id}')">✏️</button> ${delBtn("e",x.id)}</div></div>`).join("")||'<div class="mu">Kuch nahi</div>'}</div>`}
function se(ev,id){ev.preventDefault();const f=ev.target,o={id:id||uid(),cat:f.c.value,amt:+f.a.value,by:f.b.value,note:f.nt.value,date:new Date().toLocaleDateString("en-IN")};
 ed=null;const t=`${id?"Kharcha UPDATE":"Kharcha"}: ${o.cat} ${ru(o.amt)} (${o.note||"-"}), ${nm(o.by)} ne diya`;put("e",o,t);render();later(()=>t+". "+short());return false}
function sumView(){
 const dep=sum(S.d),sp=sum(S.e),fs=sum(S.e.filter(x=>x.by==="fund")),left=dep-fs,n=S.m.length||1,share=sp/n;
 const bc={};CATS.forEach(c=>bc[c]=sum(S.e.filter(x=>x.cat==c)));
 const mx=Math.max(1,...Object.values(bc));
 const net=S.m.map(m=>{const c=sum(S.d.filter(x=>x.mid==m.id))+sum(S.e.filter(x=>x.by==m.id));return{m,c,n:c-share}});
 const top=Object.entries(bc).sort((a,b)=>b[1]-a[1])[0];
 const ins=[];
 if(!S.m.length)ins.push("Pehle Log tab me members add karo.");
 if(sp>0&&top[1]>0)ins.push(`Sabse zyada kharcha <b>${top[0]}</b> pe: ${ru(top[1])} (${Math.round(top[1]/sp*100)}%).`);
 if(sp>0)ins.push(`Per person kharcha ${ru(share)}; per din ≈ ${ru(sp/S.days)} (${S.days} din ke hisab se).`);
 if(dep>0&&left<dep*0.2)ins.push(`⚠️ Fund me sirf ${ru(left)} bacha (${Math.round(left/dep*100)}%). Aur paisa jama karo.`);
 if(left<0)ins.push(`⚠️ Fund minus me hai ${ru(left)}.`);
 if(bc["Khana"]>0&&bc["Khana"]/Math.max(sp,1)>0.4)ins.push("Khana 40% se upar hai, local dhaba/thali try karo.");
 if(bc["Pani"]>0&&bc["Pani"]/Math.max(sp,1)>0.08)ins.push("Pani pe kharcha zyada: ek bada can/filter bottle refill karo.");
 if(S.days>0&&dep>0&&sp>0)ins.push(`Isi raftaar se trip ke end tak ≈ ${ru(sp/S.days*S.days)} kharcha, fund ke ${ru(dep)} me ${dep>=sp?"fit hai ✅":"nahi aayega ❌"}.`);
 const settle=net.filter(x=>Math.abs(x.n)>=1).map(x=>`<div class="row"><span>${x.m.name} <span class="mu">(diya ${ru(x.c)})</span></span><b class="${x.n>=0?"g":"r"}">${x.n>=0?"Wapas milega "+ru(x.n):"Dena hai "+ru(-x.n)}</b></div>`).join("");
 return `<div class="mu" style="margin-bottom:8px">${ST}</div><div class="card"><div class="stats">
 <div class="stat">Total jama<b>${ru(dep)}</b></div><div class="stat">Total kharcha<b>${ru(sp)}</b></div>
 <div class="stat">Fund me bacha<b class="${left<0?"r":"g"}">${ru(left)}</b></div><div class="stat">Per person<b>${ru(share)}</b></div></div>
 <div style="margin-top:8px">Trip ke din: <input type="number" min="1" style="width:70px" value="${S.days}" onchange="S.days=Math.max(1,+this.value);setDays()"></div></div>
 <div class="card"><h2>🧠 Analysis</h2>${ins.map(i=>`<div class="row">${i}</div>`).join("")||'<div class="mu">Data daalo, analysis yahan aayega</div>'}</div>
 <div class="card"><h2>Category-wise (khana, pani, stay...)</h2>${CATS.map(c=>`<div style="margin:6px 0"><div style="display:flex;justify-content:space-between"><span>${c}</span><b>${ru(bc[c])}</b></div><div class="bar" style="width:${bc[c]/mx*100}%"></div></div>`).join("")}</div>
 <div class="card"><h2>Kisko kitna lena/dena</h2>${settle||'<div class="mu">Sab barabar ya data nahi</div>'}</div>
 <div class="card"><h2>🔔 Live updates (kisne kya badla)</h2>${S.l.slice(0,15).map(x=>`<div class="row"><span>${x.t}<div class="mu">${new Date(x.ts).toLocaleString("en-IN")}</div></span></div>`).join("")||'<div class="mu">Abhi koi update nahi</div>'}</div>`}
const G=q=>"https://www.google.com/maps/search/"+encodeURIComponent(q+" Sikkim");
const isOnline=()=>navigator.onLine;
const L=a=>a.map(x=>`<div class="row"><span><b>${x[0]}</b><div class="mu">${x[1]}</div></span>${isOnline()?`<a target="_blank" rel="noopener" href="${G(x[0])}">Map</a>`:`<span class="mu">Offline route saved</span>`}</div>`).join("");
const STP=[["Siliguri","Khana, saaman, cash/ATM (aage ATM kam)"],["Teesta / Melli","River view, chai stop"],["Rangpo Check Post","Sikkim entry, permit/ID check"],["Singtam","Bazaar, khana, petrol"],["Gangtok","Base camp: hotel, market, permit agents"],["Seven Sisters Waterfall","Gangtok-Mangan road pe photo stop"],["Naga Falls","Road ke paas jharna"],["Kabi Lungchok","Itihasik jagah, Mangan se pehle"],["Mangan","North Sikkim ka headquarter, permit check, last bada bazaar"],["Singhik Viewpoint","Kanchenjunga ka view (mausam saaf ho to)"],["Chungthang","Lachung/Lachen ka mod, Teesta ka sangam"],["Lachung","Raat ka stay, Yumthang ka base"],["Lachen","Raat ka stay, Gurudongmar ka base"]];
const PL=[["Yumthang Valley","Phoolon ki ghati, ~25 km Lachung se"],["Zero Point (Yumthang)","Barf wali jagah, aur upar ~15 km"],["Gurudongmar Lake","Lachen se, bahut unchai (~17,800 ft), subah jaldi niklo"],["Chopta Valley","Lachen-Gurudongmar raste pe, sundar ghati"],["Bhim Nala Waterfall","Lachen road pe bada jharna"],["Tsomgo (Changu) Lake","Gangtok se ~40 km, permit chahiye"],["Baba Mandir","Tsomgo ke aage, army ka mandir"],["Nathula Pass","India-China border, alag permit, mostly sirf kuch din khulta hai"],["Rumtek Monastery","Gangtok se ~24 km"],["Enchey Monastery","Gangtok shehar ke andar"],["Tashi View Point","Sunrise + Kanchenjunga"],["Hanuman Tok","Mandir + shehar ka view"],["Ganesh Tok","Chhota mandir, view"],["Gangtok Ropeway","Shehar ka cable car view"],["Banjhakri Falls","Energy park + jharna"]];
const MK=[["MG Marg Gangtok","Gaadi-free market, cafe, shopping, shaam ko ghumna"],["Lal Bazaar Gangtok","Local sabzi, saaman, sasta kapda"],["Tibet Road Gangtok","Garam kapde, handicraft"],["Mangan Bazaar","North Sikkim se pehle last badi dukaan, paani, snacks"],["Momo / Thukpa Gangtok","Local momos, thukpa, sael roti"]];
const RD=[["Din 1","NJP/Bagdogra → Siliguri → Rangpo → Singtam → Gangtok (~4-5 ghante). Hotel, shaam ko MG Marg."],["Din 2","Gangtok local: Tashi View, Ganesh Tok, Hanuman Tok, Enchey, Ropeway. Permit ka kaam bhi aaj nipta lo."],["Din 3","Gangtok → Mangan → Chungthang → Lachen (raste me waterfalls, Singhik). Lachen me raat."],["Din 4","Subah Gurudongmar Lake (jaldi niklo) → Lachen wapas → Chungthang → Lachung. Lachung me raat."],["Din 5","Yumthang Valley + Zero Point → wapas Gangtok (~6-7 ghante)."],["Din 6","Tsomgo Lake + Baba Mandir ya Rumtek. Shaam ko Lal Bazaar/MG Marg shopping."],["Din 7","Gangtok → NJP/Bagdogra wapsi (~4-5 ghante). Train/flight se 5-6 ghante pehle niklo."]];
function mapView(){
 const offlineStatus=isOnline()?"<b class=\"g\">🟢 Online: live Google Map links available</b>":"<b class=\"r\">📴 Offline: saved route, stops and roadmap available</b>";
 const P=[[30,230,"NJP/Bagdogra",8,4,"start"],[75,205,"Siliguri",0,-10,"middle"],[125,175,"Rangpo",0,18,"middle"],[170,150,"Singtam",0,-10,"middle"],[215,120,"Gangtok",0,18,"middle"],[255,90,"Mangan",0,18,"middle"],[290,62,"Chungthang",-8,-10,"middle"]];
 return `<div class="card">${offlineStatus}<h2 style="margin-top:8px">Route (offline schematic): NJP → Gangtok → North Sikkim</h2><svg viewBox="0 0 400 250" width="100%" role="img" aria-label="Offline route map">
 <path d="M30 230 L75 205 L125 175 L170 150 L215 120 L255 90 L290 62 L345 30" fill="none" stroke="var(--ac)" stroke-width="4" stroke-dasharray="8 5"/>
 <path d="M290 62 L345 100" fill="none" stroke="var(--ac)" stroke-width="4" stroke-dasharray="8 5"/>
 ${P.map((p,i)=>`<circle cx="${p[0]}" cy="${p[1]}" r="7" fill="${i==4?"var(--bad)":"var(--ac)"}"/><text x="${p[0]+p[3]}" y="${p[1]+p[4]}" text-anchor="${p[5]}" font-size="11" fill="var(--tx)">${p[2]}</text>`).join("")}
 <circle cx="345" cy="30" r="7" fill="var(--bad)"/><text x="354" y="34" font-size="11" fill="var(--tx)">Lachung</text><text x="300" y="20" font-size="10" fill="var(--mu)">Yumthang/Zero Pt</text>
 <circle cx="345" cy="100" r="7" fill="var(--bad)"/><text x="354" y="104" font-size="11" fill="var(--tx)">Lachen</text><text x="300" y="120" font-size="10" fill="var(--mu)">Gurudongmar</text>
 </svg><div class="mu">Yeh andaaza wala naksha hai. NJP se Gangtok ≈ 120 km, Gangtok se Lachung/Lachen ≈ 120 km (6-7 ghante, pahadi raasta). Live route ke liye neeche link dabao.</div>
 ${isOnline()?`<a href="https://www.google.com/maps/dir/New+Jalpaiguri+Junction/Gangtok" target="_blank" rel="noopener"><button class="p" type="button">NJP → Gangtok</button></a>
 <a href="https://www.google.com/maps/dir/Gangtok/Lachung" target="_blank" rel="noopener"><button type="button">Gangtok → Lachung</button></a>
 <a href="https://www.google.com/maps/dir/Gangtok/Lachen" target="_blank" rel="noopener"><button type="button">Gangtok → Lachen</button></a>`:`<div class="mu">Network na hone par bhi upar ka route, stopping points aur 7-din roadmap available hain.</div>`}</div>
 <div class="card"><h2>⚠️ North Sikkim ke liye zaroori</h2>
 <div class="row">Lachen, Lachung, Yumthang, Zero Point aur Gurudongmar ke liye <b>permit</b> lagta hai. Gangtok me registered travel agent ya tourism office se banwao, ID proof saath rakho.</div>
 <div class="row">Unchai ki dikkat (AMS) ho sakti hai, khaaskar Gurudongmar pe: paani piyo, dheere chalo, dawai doctor se pooch lo.</div>
 <div class="row">Mobile network aur ATM kam milte hain. Cash saath rakho, offline map download karo.</div>
 <div class="row">Baarish me landslide se road band ho sakti hai, jaane se pehle mausam aur road status check karo. Permit/timing ke niyam badalte rehte hain.</div></div>
 <div class="card"><h2>🛑 Raste ke stopping point</h2>${L(STP)}</div>
 <div class="card"><h2>📍 Ghumne ki jagah</h2>${L(PL)}</div>
 <div class="card"><h2>🛍️ Marketing / Shopping / Khana</h2>${L(MK)}</div>
 <div class="card"><h2>🧭 Roadmap (7 din)</h2>${RD.map(x=>`<div class="row"><span><b>${x[0]}</b><div class="mu">${x[1]}</div></span></div>`).join("")}<div class="mu">Mausam aur permit ke hisab se din aage-peeche ho sakte hain.</div></div>`}
function render(){
 const loginView=document.getElementById("loginView"),appView=document.getElementById("appView");
 if(!isAuthenticated()){
  loginView.classList.remove("hide");appView.classList.add("hide");return;
 }
 loginView.classList.add("hide");appView.classList.remove("hide");
 tabs();document.getElementById("v").innerHTML={sum:sumView,m:memberView,d:depView,e:expView,map:mapView}[tab]()
}

function initAuth(){
 const form=document.getElementById("loginForm");
 form.addEventListener("submit",event=>{event.preventDefault();processLogin()});
 document.getElementById("loginButton").addEventListener("click",event=>{event.preventDefault();processLogin()});
 document.getElementById("logoutButton").addEventListener("click",()=>{
  sessionStorage.removeItem("dj_session");render();
 });
}

initAuth();
render();
(async()=>{try{DB=await claude.use("db")}catch(x){}
 if(!DB){ST="🟢 Permanent save: data is safe in this device.";render();return}
 ST="🟢 Live: jo bhi update hoga sabko turant dikhega";render();
 const sub=(k,c)=>DB.collection(c).onSnapshot(sn=>{S[k]=sn.docs.map(d=>esc(Object.assign({},d.data()))).filter(x=>x.id||x.ts);if(k=="l")S.l.sort((a,b)=>b.ts-a.ts);persist();rr()},e=>{ST="⚠️ Sync error: "+e.code;render()});
 sub("m","members");sub("d","deposits");sub("e","expenses");sub("l","log");
 DB.doc("meta/cfg").onSnapshot(sn=>{const v=sn.data();if(v&&v.days){S.days=+v.days;persist();rr()}})
})();

window.addEventListener("online",()=>{if(tab=== "map")render()});
window.addEventListener("offline",()=>{if(tab=== "map")render()});

if("serviceWorker" in navigator){
 window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
}
