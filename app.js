const VER=35;
(async()=>{try{const j=await (await fetch('version.json?t='+Date.now(),{cache:'no-store'})).json();
 if(j.v!==VER&&sessionStorage.zv!==String(j.v)){sessionStorage.zv=String(j.v);
  const rs=await navigator.serviceWorker?.getRegistrations?.()||[];await Promise.all(rs.map(r=>r.unregister()));
  for(const k of await caches.keys())if(k!=='zizo-cdn')await caches.delete(k);location.reload();}}catch(e){}})();
'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
if('serviceWorker' in navigator&&location.protocol.startsWith('http')){navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(r=>r.update());let rl=0;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!rl&&sessionStorage.zr!=='1'){rl=1;sessionStorage.zr='1';location.reload();}});}
const P={
 sheet:'<path d="M7 3h8l4 4v14H7z"/><path d="M15 3v4h4M10 12h6M10 16h6"/>',
 sum:'<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M8 7h7M8 11h7"/>',
 exp:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11.5V16c3 2.5 9 2.5 12 0v-4.5"/>',
 cards:'<rect x="3" y="6" width="14" height="12" rx="2"/><path d="M7 6V4h14v12h-2"/>',
 quiz:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 1-1 1.7M12 17v.5"/>',
 calc:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 12h2M12 12h2M16 12h0M8 16h2M12 16h2M16 16h0"/>',
 abbr:'<path d="M4 6h16M4 12h10M4 18h16"/>',
 hist:'<path d="M3 12a9 9 0 1 0 3-6.7M3 4v5h5M12 7v5l3 2"/>',
 up:'<path d="M12 16V4M7 9l5-5 5 5M4 20h16"/>',
 gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
 shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M12 8v5M12 16v.5"/>',
 back:'<path d="M9 5l7 7-7 7"/>',moon:'<path d="M20 14A8 8 0 1 1 10 4a6.5 6.5 0 0 0 10 10z"/>',
 heart:'<path d="M12 21s-7-4.4-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 11c0 5.6-7 10-7 10z"/><path d="M12 8v6M9 11h6"/>',
 speak:'<path d="M4 9v6h4l5 4V5L8 9zM16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/>',
 fire:'<path d="M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-4-1-6 1-9z"/>',
 star:'<path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.2 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/>'};
const ic=(n,c='')=>`<svg class="${c}" viewBox="0 0 24 24">${P[n]}</svg>`;
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
// ---------- storage / stats
const ls={get:(k,d)=>{try{return JSON.parse(localStorage[k])}catch(e){return d}},set:(k,v)=>localStorage[k]=JSON.stringify(v)};
function stats(){return ls.get('zs',{xp:0,streak:0,last:'',n:0,quiz:0,best:0});}
function addXP(x,kind){const s=stats(),t=new Date().toDateString();
  if(s.last!==t){const y=new Date(Date.now()-864e5).toDateString();s.streak=s.last===y?s.streak+1:1;s.last=t;}
  s.xp+=x;if(kind==='gen')s.n++;ls.set('zs',s);return s;}
const level=xp=>Math.floor(xp/100)+1;
const CLN=m=>String(m==null?'':m).replace(/gemini|google( ai)?( studio)?|generativelanguage/gi,'الخدمة');
function toast(m){m=CLN(m);const t=$('#toast');t.textContent=m;t.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(()=>t.hidden=true,2200);}
// ---------- theme / chrome
function theme(d){document.documentElement.dataset.theme=d?'dark':'';localStorage.zt=d?'1':'';$('meta[name=theme-color]').content=d?'#050d1c':'#0a1a33';}
theme(!!localStorage.zt);
Object.assign(P,{
 sim:'<path d="M3 12h4l2-5 4 10 2-5h6"/><rect x="2" y="4" width="20" height="16" rx="3"/>',
 memo:'<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h5M9 9h3"/>',
 mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3M9 21h6"/>'});
$('#btnTheme').innerHTML=ic('moon');$('#btnSet').innerHTML=ic('gear');$('#logo').innerHTML=ic('heart');$('#wi').innerHTML=ic('shield');$('#back').innerHTML=ic('back');
$('#btnTheme').onclick=()=>theme(!localStorage.zt);
document.querySelector('.sp-logo').innerHTML=ic('heart');
setTimeout(()=>{$('#splash').classList.add('hide');setTimeout(()=>$('#splash').remove(),500)},900);
const MODELS=['gemini-3.8-flash','gemini-3.6-flash','gemini-3.5-flash-lite'];
const API='https://zizo-api.zizo-ai.workers.dev';
const dtok=()=>localStorage.zdt||'';
const via=()=>cfg().key?'key':(API?'api':'');
let _tp=null;
function ensureTok(force){if(!force&&dtok())return Promise.resolve(dtok());if(_tp)return _tp;
  _tp=fetch(API+'/anon',{method:'POST'}).then(async r=>{const j=await r.json().catch(()=>({}));if(!r.ok)throw new Error((j.error&&j.error.message)||'مفيش اتصال بالسيرفر.');localStorage.zdt=j.token;ls.set('zq',{u:j.used,l:j.limit});return j.token;}).finally(()=>{_tp=null;});return _tp;}
const gUrl=(m,stream)=>`https://generativelanguage.googleapis.com/v1beta/models/${m}:${stream?'streamGenerateContent?alt=sse':'generateContent'}`;
async function gFetch(m,stream,body,signal){const c=cfg();
  if(via()==='api'){const go=async()=>{const t=await ensureTok();return fetch(API+'/ai?model='+m+(stream?'&stream=1':''),{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+t},body,signal});};
    let r=await go();if(r.status===401){localStorage.removeItem('zdt');await ensureTok(true);r=await go();}
    const u=r.headers.get('x-zizo-used'),l=r.headers.get('x-zizo-limit');if(u!=null)ls.set('zq',{u:+u,l:+l});return r;}
  return fetch(gUrl(m,stream),{method:'POST',headers:{'Content-Type':'application/json','x-goog-api-key':c.key},body,signal});}
const cfg=()=>{let m=(localStorage.zm||'').trim();if(!/^gemini-(3\.[5-9]|[4-9])/.test(m))m=MODELS[0];return{key:localStorage.zk||'',model:m};};
$('#btnSet').onclick=()=>{const c=cfg();$('#key').value=c.key;$('#model').value=c.model;$('#dlg').showModal();};
$('#saveSet').onclick=()=>{localStorage.zk=$('#key').value.trim();localStorage.zm=$('#model').value.trim()||MODELS[0];toast('تم الحفظ');};
let dip;addEventListener('beforeinstallprompt',e=>{e.preventDefault();dip=e;$('#btnInstall').hidden=false;});
$('#btnInstall').onclick=()=>{if(dip){dip.prompt();dip=null;$('#btnInstall').hidden=true;}};
let bt,bp=0,bch=0,bht;const STEPS=['تجهيز الملفات','قراءة وتحليل المحتوى','كتابة الإجابة','تجهيز النتيجة'];
const setPct=p=>{p=Math.max(bp,Math.min(100,Math.round(p)));bp=p;const f=$('#busyBar'),n=$('#busyPct');if(f)f.style.width=p+'%';if(n)n.textContent=p+'%';const k=p>=100?4:p>=93?3:p>=55?2:p>=20?1:0;const L=$('#busySteps');if(L)L.innerHTML=STEPS.map((t,i)=>'<div class="'+(i<k?'d':i===k?'r':'')+'"><em></em>'+t+'</div>').join('');};
const chunkPct=(len,exp)=>{bch=1;setPct(20+72*(1-Math.exp(-len/(exp||5000))));};
const busy=(on,t)=>{const was=!$('#busy').hidden;clearInterval(bt);clearTimeout(bht);if(t)$('#busyTxt').textContent=t;if(on){if(!was){bp=0;bch=0;setPct(0);}$('#busy').hidden=false;bt=setInterval(()=>{if(!bch)setPct(bp+(18-bp)*0.06+.2);},300);}else{if(was){setPct(100);bht=setTimeout(()=>{$('#busy').hidden=true;},220);}else $('#busy').hidden=true;}};
// ---------- files
const files={};
function b64(b){return new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result.split(',')[1]);r.onerror=no;r.readAsDataURL(b);});}
async function prep(f){
  if(f.type.startsWith('image/')){try{const bmp=await createImageBitmap(f),k=Math.min(1,1400/Math.max(bmp.width,bmp.height));
    const c=document.createElement('canvas');c.width=Math.round(bmp.width*k);c.height=Math.round(bmp.height*k);c.getContext('2d').drawImage(bmp,0,0,c.width,c.height);
    const bl=await new Promise(r=>c.toBlob(r,'image/jpeg',.72));return{mime:'image/jpeg',data:await b64(bl)};}catch(e){}}
  if(f.type==='text/plain'||/\.txt$/i.test(f.name))return{text:await f.text()};
  return{mime:f.type||'application/pdf',data:await b64(f)};}
let curUp='';
function uploader(id,label){files[id]=files[id]||[];const n=files[id].length;
  return `<input class="pg" dir="ltr" inputmode="numeric" placeholder="الصفحات المطلوبة (اختياري) مثال 10-25 : أسرع بكتير"><button class="up ${n?'has':''}" data-for="${id}">${ic('up')}<b>${label}</b><span>${n?n+' ملف ✓':''}</span></button>`;}
const SH={cam:['الكاميرا','<path d="M4 8h3l2-2h6l2 2h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>','linear-gradient(135deg,#ff7a59,#f2457a)','image/*','environment',0],
 gal:['المعرض','<rect x="3" y="4" width="18" height="16" rx="2.5"/><circle cx="9" cy="10" r="1.7"/><path d="M21 16l-5-5-9 9"/>','linear-gradient(135deg,#8b5cf6,#5b6cf0)','image/*','',1],
 doc:['مستند','<path d="M7 3h8l4 4v14H7z"/><path d="M15 3v4h4M10 12h6M10 16h6"/>','linear-gradient(135deg,#3b82f6,#1d4ed8)','application/pdf,.pdf,.txt,text/plain','',1],
 fil:['ملفات','<path d="M3 6a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>','linear-gradient(135deg,#14d1bd,#0a9d8e)','image/*,application/pdf,.pdf,.txt',' ',1]};
function ensureSheet(){if($('#upSheet'))return;const d=document.createElement('div');d.id='upSheet';d.hidden=true;
  d.innerHTML='<div class="ush-bg"></div><div class="ush" role="dialog" aria-label="رفع ملفات"><i class="ush-grab"></i><h4>ارفع ملفاتك</h4><div class="ush-grid">'+Object.keys(SH).map(k=>`<button type="button" class="ush-b" data-k="${k}"><span class="ush-i" style="background:${SH[k][2]}"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${SH[k][1]}</svg></span><em>${SH[k][0]}</em></button>`).join('')+'</div><div class="ush-ft"><span id="ushN"></span><button type="button" id="ushClr">مسح الملفات</button><button type="button" id="ushOk">تم</button></div></div>';
  document.body.appendChild(d);
  Object.keys(SH).forEach(k=>{const i=document.createElement('input');i.type='file';i.hidden=true;i.id='fi_'+k;i.accept=SH[k][3];if(SH[k][5])i.multiple=true;if(SH[k][4].trim())i.setAttribute('capture',SH[k][4]);
    i.onchange=async()=>{const l=[];for(const f of i.files)l.push(await prep(f));i.value='';if(!l.length)return;files[curUp]=[...(files[curUp]||[]),...l];sync();toast(l.length+' ملف اتضاف');};d.appendChild(i);});
  d.querySelectorAll('.ush-b').forEach(b=>b.onclick=()=>$('#fi_'+b.dataset.k).click());
  const close=()=>{d.classList.remove('on');setTimeout(()=>{d.hidden=true;},220);};
  d.querySelector('.ush-bg').onclick=close;$('#ushOk').onclick=close;
  $('#ushClr').onclick=()=>{files[curUp]=[];sync();};
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!d.hidden)close();});}
function sync(){const n=(files[curUp]||[]).length;const b=$('.up[data-for='+curUp+']');if(b){b.classList.toggle('has',n>0);b.querySelector('span').textContent=n?n+' ملف ✓':'';}
  const x=$('#ushN');if(x)x.textContent=n?n+' ملف جاهز':'لسه مفيش ملفات';}
function bindUp(){ensureSheet();$$('.up').forEach(b=>b.onclick=()=>{curUp=b.dataset.for;sync();const d=$('#upSheet');d.hidden=false;requestAnimationFrame(()=>d.classList.add('on'));});}
function boxify(){$$('.sb').forEach(sb=>{const ta=sb.querySelector('textarea');if(!ta||ta.parentNode.classList.contains('box'))return;const up=sb.querySelector('.up'),pg=sb.querySelector('.pg');const box=document.createElement('div');box.className='box';const bar=document.createElement('div');bar.className='bar';ta.before(box);box.appendChild(ta);box.appendChild(bar);if(up)bar.appendChild(up);const pw=document.createElement('div');pw.className='pgw';pw.innerHTML='<i>الصفحات (اختياري)</i>';if(pg){pg.placeholder='10-25';pw.appendChild(pg);}bar.appendChild(pw);});}
// ---------- device cache (private, on this phone only)
function fpr(x){x=String(x||'');let h=2166136261>>>0;const st=Math.max(1,Math.floor(x.length/4000));for(let i=0;i<x.length;i+=st){h^=x.charCodeAt(i);h=Math.imul(h,16777619)>>>0;}return h.toString(36)+'-'+x.length;}
function ckey(tag,prompt,fl){return tag+':'+fpr(prompt)+':'+(fl||[]).map(f=>fpr(f.text!==undefined?f.text:f.data)).join('.');}
function cget(k,js){try{const o=JSON.parse(localStorage.zc||'{}');const e=o[k];if(!e)return null;e.t=Date.now();localStorage.zc=JSON.stringify(o);return js?JSON.parse(e.v):e.v;}catch(e){return null;}}
function cset(k,v,js){try{const s_=js?JSON.stringify(v):v;if(!s_||s_.length>200000)return;const o=JSON.parse(localStorage.zc||'{}');o[k]={v:s_,t:Date.now()};const ks=Object.keys(o).sort((a,b)=>o[b].t-o[a].t);ks.slice(14).forEach(x=>delete o[x]);localStorage.zc=JSON.stringify(o);}catch(e){}}
// ---------- AI
function parts(prompt,fl){const p=[];fl.forEach(f=>p.push(f.text!==undefined?{text:'[محتوى ملف]\n'+f.text}:{inline_data:{mime_type:f.mime,data:f.data}}));p.push({text:prompt});return p;}
const setStage=t=>{t=CLN(t);const e=$('#busyTxt');if(e&&!$('#busy').hidden)e.textContent=t;};
let pdfLib;
async function trimPdf(ps){
  const inp=[...document.querySelectorAll('.pg')].map(x=>x.value.trim()).find(Boolean);if(!inp)return ps;
  const want=[];inp.split(/[,،]/).forEach(x=>{const m=x.trim().match(/^(\d+)(?:\s*[-–]\s*(\d+))?$/);if(m){const a=+m[1],b=+(m[2]||m[1]);for(let i=a;i<=Math.min(b,a+400);i++)want.push(i-1);}});
  if(!want.length)return ps;
  const out=[];for(const p of ps){
    if(p.inline_data&&/pdf/i.test(p.inline_data.mime_type)){
      try{if(!pdfLib){await new Promise((ok,no)=>{const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/dist/pdf-lib.min.js';s.onload=ok;s.onerror=no;document.head.appendChild(s);});pdfLib=window.PDFLib;}
        const bin=Uint8Array.from(atob(p.inline_data.data),ch=>ch.charCodeAt(0));const src=await pdfLib.PDFDocument.load(bin,{ignoreEncryption:true});
        const idx=want.filter(i=>i<src.getPageCount());if(!idx.length)throw new Error('رقم الصفحة برة الكتاب. الكتاب فيه '+src.getPageCount()+' صفحة.');
        const dst=await pdfLib.PDFDocument.create();(await dst.copyPages(src,idx)).forEach(pg=>dst.addPage(pg));
        const bytes=await dst.save();let bs='';for(let i=0;i<bytes.length;i+=8192)bs+=String.fromCharCode.apply(null,bytes.subarray(i,i+8192));
        out.push({inline_data:{mime_type:'application/pdf',data:btoa(bs)}});continue;}
      catch(e){if(/برة الكتاب/.test(e.message))throw e;}
    }
    out.push(p);}
  return out;}
async function ask(system,ps,json,onChunk){
  const c=cfg();const lite=!!window.ZLITE;
  if(API&&localStorage.zp!=='1'){profPrompt();throw new Error('سجّل بياناتك الأول (الاسم والفرقة والإيميل) وبعدين كمل.');}
  if(!via()){$('#key').value='';$('#model').value=c.model;$('#dlg').showModal();throw new Error('ضيف مفتاح الخدمة الأول: الصقه في الخانة اللي فتحتلك واضغط حفظ، وبعدين جرب تاني.');}
  setStage('بجهز الملفات...');ps=await trimPdf(ps);
  const tot=ps.reduce((n,x)=>n+(x.inline_data?x.inline_data.data.length:0),0);
  if(tot>14e6)throw new Error('الملفات كبيرة قوي ('+Math.round(tot*.75/1e6)+' ميجا). اكتب أرقام الصفحات المطلوبة أو ارفع ملفات أصغر.');
  let ctl,tm,idle=false;const arm=ms=>{clearTimeout(tm);tm=setTimeout(()=>{idle=true;ctl.abort();},ms);};
  setStage('جاري التجهيز...');
  const stream=!!onChunk;let r,j={};
  const list=lite?[MODELS[2],MODELS[0],MODELS[1]]:[c.model,...MODELS.filter(x=>x!==c.model)];
  try{
    outer:for(const m of list){
      for(const think of [true,false]){
        const gc={temperature:.3,maxOutputTokens:json?6000:8000};if(json)gc.responseMimeType='application/json';
        if(think)gc.thinkingConfig={thinkingLevel:m==='gemini-3.8-flash'?'low':'minimal'};
        const payload={system_instruction:{parts:[{text:system}]},contents:[{role:'user',parts:ps}],generationConfig:gc};
        ctl=new AbortController();arm(window.ZT1||40000);
        try{r=await gFetch(m,stream,JSON.stringify(payload),ctl.signal);}catch(e){if(idle&&m!==list[list.length-1]){idle=false;continue outer;}throw e;}
        if(r.ok)break outer;
        if(r.status===429&&m!==list[list.length-1]){j=await r.clone().json().catch(()=>({}));continue outer;}
        j=await r.clone().json().catch(()=>({}));if(Array.isArray(j))j=j[0]||{};const msg=((j.error||{}).message||'');
        if(think&&r.status===400&&/think/i.test(msg))continue;
        if(r.status===404||r.status===503||/no longer available|not found|deprecated|not supported/i.test(msg))break;
        break outer;
      }
    }
  }catch(e){clearTimeout(tm);throw new Error(idle?'الرد اتأخر أكتر من دقيقتين فوقفته. غالبا الملفات كبيرة أو الشبكة ضعيفة. صغّر الملفات أو حدد الصفحات واضغط إعادة المحاولة.':'مفيش اتصال بالإنترنت أو الخدمة مش متاحة. جرب تاني.');}
  if(!r.ok){clearTimeout(tm);}
  if(!r.ok){const msg=((j.error||{}).message||'');
    if((r.status===400||r.status===403)&&/API key|api_key|permission/i.test(msg))throw new Error('المفتاح مش مقبول. تأكد إنك نسخته كامل وبدون مسافات، وحطه تاني من زر المفتاح.');
    if(via()==='api'&&r.status===403){localStorage.removeItem('zp');profPrompt();throw new Error(msg||'سجّل بياناتك الأول.');}
    if(r.status===429)throw new Error('الخدمة عليها ضغط دلوقتي أو خلصت حصة النهاردة المجانية. جرب بعد شوية، أو بكرة لو الحصة خلصت.');
    if(via()==='api'&&msg&&r.status===413)throw new Error(msg);
    if(r.status===429)throw new Error('وصلت للحد اليومي أو السريع للمفتاح. استنى دقيقة وجرب تاني.');
    throw new Error(msg||'حصل خطأ من خدمة الذكاء الاصطناعي ('+r.status+'). لو الحد اليومي خلص جرب بعد شوية.');}
  if(stream){const rd=r.body.getReader(),dec=new TextDecoder();let buf='',full='';setStage('الرد بيتكتب...');arm(window.ZT2||60000);
    try{for(;;){const {done,value}=await rd.read();arm(window.ZT2||60000);if(done)break;buf+=dec.decode(value,{stream:true});const ls_=buf.split('\n');buf=ls_.pop();
      for(const l of ls_){if(!l.startsWith('data:'))continue;try{const o=JSON.parse(l.slice(5));const pp=(((o.candidates||[])[0]||{}).content||{}).parts||[];const t=pp.map(x=>x.text||'').join('');if(t){full+=t;onChunk(full);}}catch(e){}}}}catch(e){clearTimeout(tm);if(idle&&!full)throw new Error('الرد وقف ومجاش حاجة. اضغط إعادة المحاولة.');if(!idle)throw e;}
    clearTimeout(tm);if(idle&&full)toast('الرد وقف في النص، ده اللي وصل.');
    if(!full)throw new Error('الرد رجع فاضي. جرب تاني أو بملف أوضح.');return full;}
  try{j=await r.json();}catch(e){clearTimeout(tm);throw new Error(idle?'الرد اتأخر أكتر من دقيقتين فوقفته. صغّر الملفات أو حدد الصفحات واضغط إعادة المحاولة.':'حصل خطأ في استلام الرد. جرب تاني.');}clearTimeout(tm);
  const t=(((j.candidates||[])[0]||{}).content||{}).parts;if(!t)throw new Error('الرد رجع فاضي. جرب تاني أو بملف أوضح.');
  return t.map(x=>x.text||'').join('');}
const BASE='أنت مساعد تعليمي لطلاب معهد التمريض. المحتوى للتدريب فقط. لو لقيت بيانات مريض حقيقية (اسم/رقم قومي/تليفون) متكررهاش ونبه الطالب. ممنوع تقدم نفسك كبديل للدكتور أو للإرشادات الإكلينيكية الرسمية.';
// ---------- markdown
function inl(s){return esc(s).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/\*(.+?)\*/g,'<em>$1</em>').replace(/`(.+?)`/g,'<code>$1</code>');}
function md(src){const L=src.replace(/\r/g,'').split('\n');let h='',i=0,list=null;const close=()=>{if(list){h+=`</${list}>`;list=null;}};
  while(i<L.length){const l=L[i];
    if(/^\s*\|.*\|\s*$/.test(l)&&i+1<L.length&&/^\s*\|?[\s:\-|]+\|?\s*$/.test(L[i+1])){close();const row=x=>x.trim().replace(/^\||\|$/g,'').split('|').map(c=>c.trim());
      h+='<table><thead><tr>'+row(l).map(c=>`<th dir="auto">${inl(c)}</th>`).join('')+'</tr></thead><tbody>';i+=2;
      while(i<L.length&&/^\s*\|.*\|\s*$/.test(L[i])){h+='<tr>'+row(L[i]).map(c=>`<td dir="auto">${inl(c)}</td>`).join('')+'</tr>';i++;}h+='</tbody></table>';continue;}
    let m;
    if(m=l.match(/^(#{1,4})\s+(.*)/)){close();const n=Math.min(m[1].length,3);h+=`<h${n} dir="auto">${inl(m[2])}</h${n}>`;}
    else if(m=l.match(/^\s*[-*•]\s+(.*)/)){if(list!=='ul'){close();h+='<ul>';list='ul';}h+=`<li dir="auto">${inl(m[1])}</li>`;}
    else if(m=l.match(/^\s*\d+[.)]\s+(.*)/)){if(list!=='ol'){close();h+='<ol>';list='ol';}h+=`<li dir="auto">${inl(m[1])}</li>`;}
    else if(/^\s*---+\s*$/.test(l)){close();h+='<hr>';}else if(l.trim()===''){close();}else{close();h+=`<p dir="auto">${inl(l)}</p>`;}
    i++;}close();return h;}
// ---------- router
const app=$('#app');let view='home';
// ---------- account (shared server) ----------
function keyLabel(){if(!API)return '🔑 حط المفتاح هنا (مرة واحدة)';
  if(cfg().key)return '🔑 بتستخدم مفتاحك الخاص · اضغط هنا للتحويل لوضع من غير مفتاح';
  const q=ls.get('zq',null);return '⚡ شغال من غير مفتاح'+(q?' · باقي '+Math.max(0,q.l-q.u)+' طلب النهاردة':'')+' · مفتاحك الخاص اختياري';}
function go(v,arg){try{Aud.stop();}catch(e){speechSynthesis&&speechSynthesis.cancel();}view=v;if(!['home','hist'].includes(v)&&V[v])localStorage.zlast=v;$('#back').hidden=v==='home';(V[v]||V.home)(arg);scrollTo(0,0);navMark();}
$('#back').onclick=()=>go('home');
function navMark(){const n=$('#bnav');if(!n)return;n.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.go===view));}
(function(){if($('#bnav'))return;const n=document.createElement('nav');n.id='bnav';
 const it=[['home','الرئيسية','<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>'],['sheet','الشيتات','<path d="M7 3h8l4 4v14H7z"/><path d="M15 3v4h4M10 12h6M10 16h6"/>'],['quiz','اختبرني','<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 1-1 1.7M12 17v.5"/>'],['hist','سجلي','<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 7v5l3 2"/>']];
 n.innerHTML=it.map(x=>`<button type="button" data-go="${x[0]}"><svg viewBox="0 0 24 24">${x[2]}</svg><span>${x[1]}</span></button>`).join('');
 document.body.appendChild(n);n.querySelectorAll('button').forEach(b=>b.onclick=()=>go(b.dataset.go));})();
const hint=(t,b)=>`<div class="ph"><h2>${t}</h2><p class="hint">${b}</p></div>`;
const V={};
V.home=()=>{const s=stats();
  const tiles=[['sim','محاكي الحالات','قرر وشوف المريض بيتحسن ولا لأ','sim'],['memo','مذكرة من كتاب','PDF منظم بالإنجليزي والمصري','memo'],['lec','محاضرة لمذكرة','صوت المحاضرة يتحول PDF','mic'],['sheet','حل الشيتات','املا الشيت على الحالة','sheet'],['sum','تلخيص كتاب','مذكرة من الكتاب بس','sum'],['exp','شرح محاضرة','زي الدكتور عربي وEnglish','exp'],
   ['cards','فلاش كاردز','بطاقات مراجعة من كتابك','cards'],['quiz','اختبرني','أسئلة MCQ من الكتاب','quiz'],['calc','حاسبات','جرعات، محاليل، نقط','calc'],
   ['abbr','اختصارات طبية','ابحث وراجع','abbr'],['hist','سجلي','كل اللي عملته','hist']];
  const nm=(localStorage.zname||'').trim().split(/\s+/)[0],pct=s.xp%100,last=localStorage.zlast,LN={sim:'محاكي الحالات',memo:'مذكرة من كتاب',lec:'محاضرة لمذكرة',sheet:'حل الشيتات',sum:'تلخيص كتاب',exp:'شرح محاضرة',cards:'فلاش كاردز',quiz:'اختبرني',calc:'حاسبات',abbr:'اختصارات طبية'};
  app.innerHTML=`<button class="keybtn" id="keyGo">${keyLabel()}</button><section class="hero2"><i class="orb o1"></i><i class="orb o2"></i>
   <div class="hr"><div class="hl"><p class="hi">أهلا ${nm?'يا '+esc(nm):'يا دكتور'} 👋</p><h1>ذاكر أسرع <em>بذكاء</em></h1><p class="sub">كل أدواتك في مكان واحد، من كتابك أنت.</p></div>
   <div class="ring"><svg viewBox="0 0 36 36"><circle class="rb" cx="18" cy="18" r="15.5"/><circle class="rf" cx="18" cy="18" r="15.5" pathLength="100" stroke-dasharray="${pct} 100"/></svg><b>${level(s.xp)}</b><small>المستوى</small></div></div>
   <div class="chips2"><span>${ic('fire')} ${s.streak} يوم متتالي</span><span>${ic('star')} ${s.xp} XP</span><span>${100-pct} XP للمستوى الجاي</span></div>
   ${last&&LN[last]?`<button class="resume" data-go="${last}"><span>كمّل من حيث وقفت</span><b>${LN[last]}</b></button>`:''}</section>
   <h3 class="sec">أدواتك</h3>
   <div class="grid">${tiles.map((t,i)=>`<button class="tile t${i%4}" style="--d:${i*45}ms" data-go="${t[0]}"><span class="ti">${ic(t[3])}</span><b>${t[1]}</b><small>${t[2]}</small></button>`).join('')}</div>
   <p class="foot">كل الأدوات بتعتمد على ملفاتك أنت. مفيش ملفاتك بتتحفظ على سيرفر.</p>`;
  $$('[data-go]').forEach(b=>b.onclick=()=>go(b.dataset.go));$('#keyGo').onclick=()=>{if(API&&cfg().key){if(confirm('تحويل لوضع من غير مفتاح؟ هيتمسح المفتاح المحفوظ على الجهاز ده (مش هيتأثر أي حاجة تانية).')){localStorage.removeItem('zk');ensureTok().catch(()=>{});toast('اتحوّلت لوضع من غير مفتاح');go('home');}}else $('#btnSet').click();};};
// generic output
let last={md:'',title:''};
// ---------- listen (Gemini TTS, fallback browser voice)
const Aud=(()=>{let tok=0,idx=0,chunks=[],cache={},abort=null,cur=null,mode='',paused=false;
  const au=new Audio();au.preload='auto';
  const SIL='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';
  const $s=t=>{const e=$('#pSt');if(e)e.textContent=t||'';};
  const ui=on=>{const c=$('#pCtl');if(c)c.hidden=!on;const b=$('#pPlay');if(b)b.hidden=on;const p=$('#pPause');if(p)p.textContent='⏸ إيقاف مؤقت';};
  const clean=t=>t.replace(/```[\s\S]*?```/g,' ').replace(/[#*`>|_~]/g,' ').replace(/^\s*[-•]\s+/gm,'').replace(/\n{2,}/g,'. ').replace(/\s+/g,' ').trim();
  const split=t=>{const out=[];let c='';for(const sn of t.split(/(?<=[.!؟?!۔\n])\s+/)){if((c+' '+sn).length>700&&c){out.push(c);c=sn;}else c=c?c+' '+sn:sn;}if(c)out.push(c);return out.flatMap(x=>{const r=[];while(x.length>900){r.push(x.slice(0,900));x=x.slice(900);}r.push(x);return r;});};
  function wav(b64,mime){const bin=atob(b64),n=bin.length,u=new Uint8Array(n);for(let i=0;i<n;i++)u[i]=bin.charCodeAt(i);
    if(/wav/i.test(mime||'')||(u[0]===82&&u[1]===73&&u[2]===70))return new Blob([u],{type:'audio/wav'});
    const rate=+((/rate=(\d+)/.exec(mime||''))||[0,24000])[1],h=new DataView(new ArrayBuffer(44));const w=(o,t)=>[...t].forEach((c,i)=>h.setUint8(o+i,c.charCodeAt(0)));
    w(0,'RIFF');h.setUint32(4,36+n,true);w(8,'WAVE');w(12,'fmt ');h.setUint32(16,16,true);h.setUint16(20,1,true);h.setUint16(22,1,true);h.setUint32(24,rate,true);h.setUint32(28,rate*2,true);h.setUint16(32,2,true);h.setUint16(34,16,true);w(36,'data');h.setUint32(40,n,true);
    return new Blob([h,u],{type:'audio/wav'});}
  async function gem(text,key,signal){
    const gb=o=>JSON.stringify(o);
    const H={'Content-Type':'application/json','x-goog-api-key':key};
    for(const m of ['gemini-3.8-flash-tts','gemini-3.8-flash-lite-tts']){
      try{let r=await gFetch(m,false,gb({contents:[{parts:[{text}]}],generationConfig:{responseModalities:['AUDIO'],speechConfig:{voiceConfig:{prebuiltVoiceConfig:{voiceName:'Kore'}}}}}),signal);
        if(r.ok){const j=await r.json();const pt=((((j.candidates||[])[0]||{}).content||{}).parts||[]).find(x=>x.inlineData||x.inline_data);const d=pt&&(pt.inlineData||pt.inline_data);if(d&&d.data)return wav(d.data,d.mimeType||d.mime_type);}
        if(via()==='api')continue;
        r=await fetch('https://generativelanguage.googleapis.com/v1beta/interactions',{method:'POST',headers:H,signal,body:JSON.stringify({model:m,input:[{type:'user_input',content:[{type:'text',text}]}],response_format:{type:'audio'},generation_config:{speech_config:[{voice:'Kore'}]}})});
        if(r.ok){const j=await r.json();let d=null;(function f(o){if(d||!o||typeof o!=='object')return;if(typeof o.data==='string'&&o.data.length>200&&(o.type==='audio'||/audio/.test(o.mime_type||'')))d=o;else Object.values(o).forEach(f);})(j);if(d)return wav(d.data,d.mime_type);}
      }catch(e){if(signal&&signal.aborted)return null;}}
    return null;}
  const lang=t=>/[\u0600-\u06FF]/.test(t)?'ar-EG':'en-US';
  const hush=()=>{try{speechSynthesis.cancel();}catch(e){}};
  const killAudio=()=>{try{au.onended=null;au.onerror=null;au.pause();au.removeAttribute('src');au.load();}catch(e){}};
  const wait=f=>new Promise(ok=>{cur=ok;f(ok);});
  async function run(from){const my=++tok;let useGem=!!via();abort=new AbortController();const sg=abort.signal;
    const get=i=>cache[i]||(cache[i]=gem(chunks[i],cfg().key,sg));
    for(let i=from;i<chunks.length;i++){if(my!==tok)return;idx=i;
      $s('جاري التشغيل '+(i+1)+' من '+chunks.length+(useGem?' (صوت ZIZO)':' (صوت الجهاز)'));
      if(useGem){const blob=await get(i);if(my!==tok)return;
        if(i+1<chunks.length)get(i+1);
        if(blob){mode='gem';const url=URL.createObjectURL(blob);au.src=url;
          await wait(ok=>{au.onended=ok;au.onerror=ok;au.play().catch(ok);});URL.revokeObjectURL(url);continue;}
        useGem=false;toast('الصوت الذكي مش متاح دلوقتي، هقرأ بصوت الجهاز.');$s('جاري التشغيل (صوت الجهاز)');}
      mode='sys';await wait(ok=>{const u=new SpeechSynthesisUtterance(chunks[i]);u.lang=lang(chunks[i]);u.rate=.95;u.onend=ok;u.onerror=ok;speechSynthesis.speak(u);});}
    if(my===tok){ui(false);$s('خلص');}}
  function stop(){tok++;paused=false;if(abort){try{abort.abort();}catch(e){}abort=null;}cache={};killAudio();hush();setTimeout(hush,60);const c=cur;cur=null;if(c)c();ui(false);$s('');}
  return{stop,
    start(){const t=clean((last&&last.md)||'');if(!t)return;stop();chunks=split(t);
      try{au.src=SIL;au.play().catch(()=>{});}catch(e){}
      ui(true);run(0);},
    pause(){const b=$('#pPause');
      if(paused){paused=false;if(b)b.textContent='⏸ إيقاف مؤقت';if(mode==='gem'&&au.src){au.play().catch(()=>{});}else run(idx);return;}
      paused=true;if(b)b.textContent='▶ كمّل';
      if(mode==='gem'){au.pause();}else{tok++;const c=cur;cur=null;hush();setTimeout(hush,60);if(c)c();}}};})();
addEventListener('pagehide',()=>Aud.stop());document.addEventListener('visibilitychange',()=>{if(document.hidden)Aud.stop();});
// ---------- direct PDF download (html2canvas + jsPDF)
const LIBS=['https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js','https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js'];
const loadJs=u=>new Promise((ok,no)=>{const e=document.createElement('script');e.src=u;e.onload=ok;e.onerror=()=>no(new Error('lib'));document.head.appendChild(e);});
async function buildPDF(){
  if(!window.html2canvas)await loadJs(LIBS[0]);if(!window.jspdf)await loadJs(LIBS[1]);
  const src=document.querySelector('.sheetdoc')||$('#outBody');const W=794;
  const wrap=document.createElement('div');wrap.className='out';wrap.style.cssText='position:fixed;left:-10000px;top:0;width:'+W+'px;background:#fff;padding:0;box-shadow:none;border-radius:0;color:#1a2540';
  const cl=src.cloneNode(true);cl.style.cssText='box-shadow:none;border-radius:0;padding:26px 28px;width:'+W+'px;box-sizing:border-box;background:#fff;letter-spacing:0;color:#1a2540';
  cl.querySelectorAll('*').forEach(x=>x.style.letterSpacing='0');wrap.appendChild(cl);document.body.appendChild(wrap);
  try{
    await new Promise(r=>setTimeout(r,150));
    const cv=await html2canvas(cl,{scale:1.5,backgroundColor:'#ffffff',windowWidth:W,logging:false});
    const base=cl.getBoundingClientRect().top,total=cl.offsetHeight;
    const marks=[...cl.querySelectorAll('tr,.fi,.bx,h3,h1,h2')].map(e=>{const r=e.getBoundingClientRect();return{t:r.top-base,b:r.bottom-base,h:e.tagName==='H3'};});
    const Hc=Math.floor(275*W/210);const sl=[];let y=0;
    while(y<total-1){let end=Math.min(y+Hc,total);
      if(end<total){const st=marks.filter(m=>m.t<end&&m.b>end&&m.t>y+Hc*.3).map(m=>m.t);if(st.length)end=Math.min(...st);
        const hh=marks.find(m=>m.h&&m.b>end-70&&m.b<=end&&m.t>y+Hc*.3);if(hh)end=hh.t;}
      sl.push([y,end]);y=end;}
    const {jsPDF}=window.jspdf;const pdf=new jsPDF({unit:'mm',format:'a4',orientation:'p'});const k=210/W;
    sl.forEach((r,i)=>{if(i)pdf.addPage();const h=Math.max(1,Math.round((r[1]-r[0])*1.5));const c=document.createElement('canvas');c.width=cv.width;c.height=h;
      const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,h);g.drawImage(cv,0,Math.round(r[0]*1.5),cv.width,h,0,0,cv.width,h);
      pdf.addImage(c.toDataURL('image/jpeg',.7),'JPEG',0,8,210,(r[1]-r[0])*k);
      pdf.setFontSize(9);pdf.setTextColor(122,136,163);pdf.text('ZIZO AI  -  Page '+(i+1)+' / '+sl.length,105,291,{align:'center'});});
    return {blob:pdf.output('blob'),pages:sl.length};
  }finally{wrap.remove();}}
async function savePDF(){
  busy(true,'بجهز ملف الـ PDF...');
  try{const {blob}=await buildPDF();const name='ZIZO-'+new Date().toISOString().slice(0,10)+'-'+Math.floor(Math.random()*900+100)+'.pdf';
    window.__pdf=new File([blob],name,{type:'application/pdf'});
    const u=URL.createObjectURL(blob);const a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000);
    toast('الـ PDF جاهز ('+(blob.size/1048576).toFixed(2)+' ميجا)، شوفه في التحميلات');
    const sh=$('#bShare');if(sh&&navigator.canShare&&navigator.canShare({files:[window.__pdf]}))sh.hidden=false;
  }catch(e){showErr('معرفتش أجهز الـ PDF (محتاج إنترنت أول مرة). جرب تاني، أو اضغط زر المشاركة/الطباعة.',savePDF);const pr=$('#bPrint');if(pr)pr.hidden=false;}
  finally{busy(false);}}
function outBlock(){return `<section class="out" id="out" hidden><div class="outbar"><b id="outTitle"></b><span><button class="chip" id="bSpeak">${ic('speak')} اسمع</button><button class="chip" id="bCopy">نسخ الحل</button><button class="chip" id="bPdf">تحميل PDF</button><button class="chip" id="bShare" hidden>مشاركة</button><button class="chip" id="bPrint" hidden>طباعة</button></span></div><div id="outBody" class="md"></div><div class="player"><button class="go" id="pPlay">🔊 استمع للشرح</button><div class="pctl" id="pCtl" hidden><button class="chip" id="pPause">⏸ إيقاف مؤقت</button><button class="chip" id="pStop">⏹ إنهاء</button></div><small id="pSt"></small></div></section><div id="err" class="err" hidden></div>`;}
function bindOut(){$('#bCopy').onclick=async()=>{try{await navigator.clipboard.writeText(last.md);toast('تم نسخ الحل');}catch(e){try{const ta=document.createElement('textarea');ta.value=last.md;ta.style.cssText='position:fixed;opacity:0';document.body.appendChild(ta);ta.select();document.execCommand('copy');ta.remove();toast('تم نسخ الحل');}catch(e2){toast('معرفتش أنسخ، جرب PDF');}}};
  $('#bPdf').onclick=()=>savePDF();$('#bShare').onclick=()=>{if(window.__pdf)navigator.share({files:[window.__pdf],title:'ZIZO AI'}).catch(()=>{});};$('#bPrint').onclick=()=>print();
  $('#bSpeak').onclick=()=>Aud.start();$('#pPlay').onclick=()=>Aud.start();$('#pPause').onclick=()=>Aud.pause();$('#pStop').onclick=()=>Aud.stop();}
function showOut(title,text,save=true){last={md:text,title};$('#outTitle').textContent=title;$('#outBody').innerHTML=md(text);$('#out').hidden=false;$('#out').scrollIntoView({behavior:'smooth'});
  if(save){const h=ls.get('zh',[]);h.unshift({t:title,m:text,d:Date.now()});ls.set('zh',h.slice(0,30));}}
const showErr=(m,retry)=>{m=CLN(m);if(m){clearTimeout(bht);$('#busy').hidden=true;}const e=$('#err');e.textContent=m;e.hidden=!m;if(m&&retry){const b=document.createElement('button');b.className='go';b.textContent='إعادة المحاولة';b.style.marginTop='10px';b.onclick=retry;e.appendChild(b);}};
async function run(title,system,prompt,fl,wait){showErr('');window.ZLITE=1;if(!fl.length&&!prompt.trim())return showErr('ضيف ملف أو اكتب نص الأول.');
  busy(true,wait);try{let first=1;const t=await ask(system,parts(prompt,fl),false,x=>{if(first){first=0;busy(false);$('#outTitle').textContent=title;$('#out').hidden=false;$('#out').scrollIntoView({behavior:'smooth'});}$('#outBody').innerHTML=md(x);});showOut(title,t);addXP(10,'gen');}catch(e){showErr(e.message,()=>run(title,system,prompt,fl,wait));}finally{busy(false);window.ZLITE=0;}}
// 1 sheet
const cellH=v=>esc(v==null?'':v).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\n/g,'<br>');
function sheetHTML(j){
  return `<div class="sheetdoc" dir="auto"><h1 dir="auto">${esc(j.title||'الشيت المحلول')}</h1>${j.subtitle?`<h2 dir="auto">${esc(j.subtitle)}</h2>`:''}`+(j.sections||[]).map(sc=>{
    let h=sc.heading?`<h3 dir="auto">${esc(sc.heading)}</h3>`:'';
    if(sc.type==='table'&&sc.columns&&sc.rows)h+=`<div class="tw"><table><thead><tr>${sc.columns.map(c=>`<th dir="auto">${cellH(c)}</th>`).join('')}</tr></thead><tbody>${sc.rows.map(r=>`<tr>${(Array.isArray(r)?r:Object.values(r)).map((c,i)=>`<td dir="auto"${i===0&&!String(c||'').trim()?' class="e"':''}>${cellH(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    else if(sc.fields)h+=`<div class="ff${sc.blank?' bl':''}">${sc.fields.map(f=>`<div class="fi" dir="auto"><span class="fl2">${cellH(f.label)}</span> <span class="fv">${cellH(f.value)}</span></div>`).join('')}</div>`;
    else h+=`<div class="bx" dir="auto">${cellH(sc.text||'')}</div>`;return h;}).join('')+`</div>`;}
function sheetMD(j){const q=v=>String(v==null?'':v).replace(/\|/g,'/').replace(/\n/g,' ');
  return '# '+(j.title||'الشيت المحلول')+(j.subtitle?'\n\n'+j.subtitle:'')+'\n\n'+(j.sections||[]).map(sc=>{let h=sc.heading?'## '+sc.heading+'\n':'';
  if(sc.type==='table'&&sc.columns&&sc.rows)h+='| '+sc.columns.map(q).join(' | ')+' |\n|'+sc.columns.map(()=>'---').join('|')+'|\n'+sc.rows.map(r=>'| '+(Array.isArray(r)?r:Object.values(r)).map(q).join(' | ')+' |').join('\n');
  else if(sc.fields)h+=sc.fields.map(f=>'- '+f.label+' '+f.value).join('\n');else h+=(sc.text||'');return h;}).join('\n\n');}

const ADP='\n\nترتيب الحل (مهم): رتّب أقسام الشيت اللي بتخص عملية التمريض بالترتيب الثابت ده: 1) التقييم Assessment، 2) التشخيص التمريضي Nursing Diagnosis، 3) التخطيط Planning (الأهداف)، 4) التنفيذ Implementation (التدخلات وسببها)، 5) التقويم Evaluation. اكتب في عنوان كل قسم رقم الخطوة واسمها بالعربي والإنجليزي، مثال: "٢. التشخيص التمريضي (Nursing Diagnosis)". بيانات المريض والفورم الأساسي تفضل في أول الشيت زي ما هي. لو الشيت ناقصه خطوة من الخمسة أضفها كقسم في مكانها الصحيح. متغيرش أعمدة الجداول ولا أسماء الخانات الموجودة.';
function recentBlock(){const h=ls.get('zh',[]).filter(x=>x.j).slice(0,5);if(!h.length)return '';
  return '<div class="card"><h3>آخر الحالات اللي حليتها</h3><p class="hint">محفوظة على جهازك بس. اضغط على حالة تفتحها من غير ما تحلها تاني.</p>'+h.map((x,i)=>`<button type="button" class="hrow rc" data-r="${i}"><b>${esc(x.t)}</b><small>${new Date(x.d).toLocaleString('ar-EG')}</small></button>`).join('')+'</div>';}
function bindRecent(){const h=ls.get('zh',[]).filter(x=>x.j).slice(0,5);$$('.rc').forEach(b=>b.onclick=()=>openSaved(h[+b.dataset.r]));}
function bindCam(){$$('.camb').forEach(b=>b.onclick=()=>{curUp=b.dataset.cam;ensureSheet();sync();$('#fi_cam').click();});}
function openSaved(x){const o=$('#out');if(!o){return showOut(x.t,x.m,false);}last={md:x.m,title:x.t,j:x.j};$('#outTitle').textContent=x.t;$('#outBody').innerHTML=sheetHTML(x.j);o.hidden=false;caseTools();o.scrollIntoView({behavior:'smooth'});}
function caseTools(){const o=$('#out');if(!o||!last||!last.md)return;let t=$('#caseTools');if(t)t.remove();
  t=document.createElement('div');t.id='caseTools';t.className='card';t.innerHTML='<h3>بعد الحل</h3><button class="go" id="cq">اختبرني على الحالة دي (سؤال سؤال)</button><div id="qz"></div>';o.after(t);
  $('#cq').onclick=async()=>{showErr('');try{const j=await askJSON(BASE+' بتعمل أسئلة من الحالة المرفقة فقط.','اعمل 5 أسئلة اختيار من متعدد (4 اختيارات) عن الحالة التمريضية دي (التقييم، التشخيص، الأهداف، التدخلات، التقويم)، من الحالة المحلولة اللي تحت فقط. اللغة عربي مع المصطلحات بالإنجليزي. رجّع JSON فقط بالشكل: [{"q":"...","o":["...","...","...","..."],"c":0,"e":"شرح قصير"}] حيث c رقم الإجابة الصح (من 0 لـ 3).\n\nالحالة المحلولة:\n'+last.md.slice(0,12000),[],'بجهز أسئلة الحالة...');
    quiz((Array.isArray(j)?j:j.questions||[]).filter(x=>x&&x.o&&x.o.length>1));}catch(e){showErr(e.name==='SyntaxError'?'الرد مجاش بالشكل المطلوب. جرب تاني.':e.message);}};}
V.sheet=()=>{app.innerHTML=hint('حل الشيتات','٣ خطوات: الحالة، الشيت الفاضي، وأنا أرجعلك نفس الشيت متملي وجاهز PDF.')+`
<div class="steps"><div class="step"><div class="sn1">1</div><div class="sb"><h3>الحالة</h3><p>اكتب الحالة أو ارفع صورة/PDF ليها</p>
 <textarea id="c" rows="4" placeholder="اكتب الحالة هنا..."></textarea>${uploader('f1','ارفع ملف الحالة')}<button type="button" class="chip camb" data-cam="f1">📷 صوّر الحالة بالكاميرا</button></div></div>
<div class="step"><div class="sn1">2</div><div class="sb"><h3>الشيت الفاضي</h3><p>ارفع الشيت زي ما هو، هرجعه بنفس الأقسام والجداول وإجاباتك جواه</p>
 <textarea id="s" rows="3" placeholder="أو اكتب أسئلة الشيت هنا..."></textarea>${uploader('f2','ارفع الشيت')}<button type="button" class="chip camb" data-cam="f2">📷 صوّر الشيت بالكاميرا</button></div></div>
<div class="step"><div class="sn1">3</div><div class="sb"><h3>حل</h3><label>ترتيب الحل</label><select id="mode"><option value="adpie" selected>خطوات التمريض (تقييم، تشخيص، تخطيط، تنفيذ، تقويم)</option><option value="same">نفس ترتيب الشيت بالظبط</option></select><button class="go" id="go">حل الشيت وطلّعه PDF</button><p class="sm">لو الملفات كبيرة اكتب أرقام الصفحات في الخانة فوق الزرار. الرد غالبا بياخد من 30 ثانية لدقيقتين، ولو عدّى دقيقتين هوقفه وأخليك تعيد.</p></div></div></div>`+recentBlock()+outBlock();bindUp();bindOut();boxify();bindCam();bindRecent();
 $('#go').onclick=async()=>{const cs=$('#c').value,sh=$('#s').value;showErr('');
  if(!files.f1.length&&!cs.trim())return showErr('ضيف الحالة (نص أو ملف).');if(!files.f2.length&&!sh.trim())return showErr('ضيف الشيت (نص أو ملف).');
  const p0=`المطلوب: حل الشيت التمريضي بناء على حالة المريض.\n\nالحالة (نص): ${cs||'(في الملفات المرفقة، أول الملفات هي الحالة)'}\n\nالشيت (نص): ${sh||'(في الملفات المرفقة، آخر الملفات هي الشيت)'}\n\nالتعليمات: أعد إنتاج الشيت بنفس هيكله وترتيب أقسامه وعناوينه وأعمدة جداوله وبنفس لغته (لو الشيت إنجليزي اكتب الإجابات بالإنجليزي، ولو عربي اكتب بالعربي) واملا كل قسم وكل خانة في الشيت من غير ما تسيب حاجة فاضية، بأسلوب تعليمي وتفكير إكلينيكي مبني على الحالة ونوع المرض (أسباب، علامات، تحاليل، أدوية ودواعيها، رعاية تمريضية وسببها). المعلومات اللي في الحالة اكتبها زي ما هي، واللي مش مذكورة وبتتوقع من المرض اكتبها بعبارة قصيرة وحط جنبها "(متوقع حسب المرض)". متخترعش أرقام أو قيم تحاليل مش في الحالة، واكتب "-" بس لو الخانة مش منطقية للحالة. خانات اسم الطالب والمشرف والسكشن والجروب سيبها فاضية. اكتب القيم اللي ملاتها بين ** ** عشان تطلع بولد، وخلي كل خانة مختصرة ومباشرة. لو خانة فيها عناصر فرعية اكتبها سطر لكل عنصر بالشكل "- Temp: **36.9**". رجّع JSON فقط بالشكل: {"title":"عنوان الشيت","subtitle":"عنوان فرعي","sections":[{"type":"fields","blank":true,"fields":[{"label":"Student Name:","value":""}]},{"heading":"عنوان القسم","type":"fields","fields":[{"label":"Patient Name:","value":"**القيمة**"}]},{"type":"box","text":"Diagnosis: **...**"},{"heading":"عنوان القسم","type":"table","columns":["عمود1","عمود2"],"rows":[["","خلية"]]},{"heading":"عنوان القسم","type":"box","text":"**عنوان فرعي**\n- بند: -"}]}`;
  const p=p0+($('#mode').value==='adpie'?ADP:'');
  const go=async()=>{showErr('');busy(true,'بجهز الشيت...');let n=0;
   try{const ck=ckey('sh',p,[...files.f1,...files.f2]);let t=cget(ck);if(t)toast('الشيت ده اتحل قبل كده، ده من الذاكرة (من غير طلب جديد).');else{t=await ask(BASE+' بتحل شيتات التمريض (تقييم، تشخيصات تمريضية NANDA، أهداف، تدخلات، تقييم) بدقة، وبترجع JSON فقط.',parts(p,[...files.f1,...files.f2]),true,x=>{n=x.length;chunkPct(n,5000);});cset(ck,t);}
    let j;try{j=JSON.parse(t.replace(/^\s*```(?:json)?|```\s*$/g,'').trim());}catch(e){j=null;}
    if(!j||!Array.isArray(j.sections)){showOut('حل الشيت',t);addXP(10,'gen');return;}
    const md=sheetMD(j);last={md,title:j.title||'حل الشيت'};$('#pgst').textContent='@page{size:A4;margin:16mm 14mm 18mm;@bottom-left{content:"'+String((j.title||'')+(j.subtitle?' — '+j.subtitle:'')).replace(/["\\\n]/g,' ')+'";font:10px sans-serif;color:#7a88a3}@bottom-right{content:"Page "counter(page)" / "counter(pages);font:10px sans-serif;color:#7a88a3}}';$('#outTitle').textContent=last.title;$('#outBody').innerHTML=sheetHTML(j);$('#out').hidden=false;$('#out').scrollIntoView({behavior:'smooth'});
    const h=ls.get('zh',[]);h.unshift({t:last.title,m:md,d:Date.now(),j:j});h.forEach((x,k)=>{if(k>=12)delete x.j;});ls.set('zh',h.slice(0,30));addXP(10,'gen');caseTools();toast('الشيت جاهز. اضغط PDF للتحميل');
   }catch(e){showErr(e.message,go);}finally{busy(false);}};
  go();};};
// 2 summary
V.sum=()=>{app.innerHTML=hint('تلخيص كتاب لمذكرة','المذكرة بتتعمل من الكتاب اللي ترفعه بس. أي معلومة مش فيه مش هتتكتب.')+`<div class="card">${uploader('f3','ارفع الكتاب / الفصل')}
 <label>الجزء المطلوب (اختياري)</label><input type="text" id="part" placeholder="مثال: الفصل 3 / صفحة 20 إلى 45">
 <label>حجم المذكرة</label><select id="len"><option value="short">مختصرة جدا</option><option value="mid" selected>متوسطة</option><option value="long">مفصلة</option></select>
 <label>لغة المذكرة</label><select id="lang"><option value="ar-en">عربي مع المصطلحات بالإنجليزي</option><option value="en">English</option><option value="ar">عربي</option></select>
 <button class="go" id="go">اعمل المذكرة</button></div>`+outBlock();bindUp();bindOut();
 $('#go').onclick=()=>{if(!files.f3.length)return showErr('ارفع الكتاب أو الفصل الأول.');
  const len={short:'مختصرة جدا (صفحة إلى صفحتين)',mid:'متوسطة',long:'مفصلة'}[$('#len').value],lang={'ar-en':'عربي مع إبقاء المصطلحات العلمية بالإنجليزي',en:'English only',ar:'عربي'}[$('#lang').value],part=$('#part').value.trim();
  const p=`لخص الكتاب المرفق في مذكرة مذاكرة ${len}. اللغة: ${lang}.${part?`\nالجزء المطلوب فقط: ${part}.`:''}\n\nقواعد صارمة:\n1) كل معلومة في المذكرة لازم تكون من الكتاب المرفق فقط. ممنوع تضيف أي معلومة من خارجه ولا أمثلة من عندك.\n2) لو حاجة مش موجودة في الكتاب متكتبهاش.\n3) التنسيق Markdown: عنوان رئيسي، عناوين فرعية، نقاط قصيرة، جداول مقارنة لما يناسب، وأهم المصطلحات بخط عريض. من غير حشو.\n4) في الآخر قسم "نقاط الامتحان السريعة" من نفس الكتاب.`;
  run('المذكرة',BASE+' بتلخص من المصدر المرفق فقط وبتلتزم بحرفية المحتوى.',p,files.f3,'بعمل المذكرة...');};};
// 3 explain
V.exp=()=>{app.innerHTML=hint('شرح محاضرة زي الدكتور','ارفع الكتاب واكتب اسم المحاضرة، والشرح هيكون من الكتاب.')+`<div class="card">${uploader('f4','ارفع الكتاب / المحاضرة')}
 <label>اسم المحاضرة أو الموضوع</label><input type="text" id="t" placeholder="مثال: Gram positive bacteria">
 <label>لغة الشرح</label><select id="lang"><option value="both" selected>عربي + English</option><option value="ar">عربي</option><option value="en">English</option></select>
 <button class="go" id="go">اشرحلي</button></div>`+outBlock();bindUp();bindOut();
 $('#go').onclick=()=>{if(!files.f4.length)return showErr('ارفع الكتاب أو المحاضرة الأول.');const t=$('#t').value.trim();if(!t)return showErr('اكتب اسم المحاضرة أو الموضوع.');
  const lang={both:'اشرح كل قسم بالعربي (مصري مبسط مع المصطلحات بالإنجليزي) وبعده نسخة English مختصرة تحت عنوان "In English"',ar:'اشرح بالعربي المبسط مع المصطلحات بالإنجليزي',en:'Explain in English only'}[$('#lang').value];
  const p=`اشرح المحاضرة/الموضوع: "${t}" من الكتاب المرفق زي دكتور بيشرح لطلابه: ابدأ بفكرة عامة، بعدين اشرح بالترتيب خطوة خطوة، اربط الأسباب بالنتائج، وبسط المصطلحات الصعبة، واختم بملخص من 5 نقاط وأسئلة مراجعة قصيرة. ${lang}.\nالتزم بمحتوى الكتاب المرفق فقط ومتضيفش معلومات من خارجه. لو الموضوع مش موجود في الكتاب قول كده بوضوح. اكتب بتنسيق Markdown.`;
  run('شرح: '+t,BASE+' بتشرح زي دكتور جامعي بأسلوب واضح ومتسلسل، من المصدر المرفق فقط.',p,files.f4,'بجهز الشرح...');};};
// JSON helper
async function askJSON(system,prompt,fl,wait){busy(true,wait);window.ZLITE=1;try{let t=await ask(system,parts(prompt,fl),true);t=t.replace(/^```json|```$/g,'').trim();const j=JSON.parse(t);return j;}finally{window.ZLITE=0;busy(false);}}
// 4 flashcards
V.cards=()=>{app.innerHTML=hint('فلاش كاردز','بطاقات مراجعة سريعة من كتابك. اضغط على البطاقة عشان تقلبها.')+`<div class="card">${uploader('f5','ارفع الكتاب / الفصل')}
 <label>الموضوع (اختياري)</label><input type="text" id="t" placeholder="مثال: الجهاز التنفسي">
 <label>عدد البطاقات</label><select id="n"><option>10</option><option selected>15</option><option>25</option></select>
 <button class="go" id="go">اعمل البطاقات</button></div><div id="deck"></div><div id="err" class="err" hidden></div>`;bindUp();
 $('#go').onclick=async()=>{showErr('');if(!files.f5.length)return showErr('ارفع الكتاب الأول.');
  try{const j=await askJSON(BASE+' بتعمل بطاقات مراجعة من المصدر المرفق فقط.',`اعمل ${$('#n').value} بطاقة مراجعة (flashcards) ${$('#t').value?'عن: '+$('#t').value:'من أهم نقاط الكتاب'}، من الكتاب المرفق فقط بدون أي معلومة خارجه. كل بطاقة: سؤال/مصطلح قصير وإجابة قصيرة. اللغة عربي مع المصطلحات بالإنجليزي. رجّع JSON فقط بالشكل: [{"q":"...","a":"..."}]`,files.f5,'بعمل البطاقات...');
   deck(Array.isArray(j)?j:j.cards||[]);addXP(10,'gen');}catch(e){showErr(e.message.startsWith('Un')||e.name==='SyntaxError'?'الرد مجاش بالشكل المطلوب. جرب تاني.':e.message);}};};
function deck(cards){let i=0,known=0,flip=false;const el=$('#deck');if(!cards.length)return showErr('مفيش بطاقات رجعت. جرب بملف أوضح.');
  const draw=()=>{if(i>=cards.length){el.innerHTML=`<div class="card fin"><h2>خلصت الدك</h2><p>عرفت ${known} من ${cards.length}</p><button class="go" id="again">إعادة</button></div>`;addXP(known*2);$('#again').onclick=()=>{i=0;known=0;draw();};return;}
   el.innerHTML=`<div class="prog"><i style="width:${i/cards.length*100}%"></i></div><p class="cnt">${i+1} / ${cards.length}</p><button class="fc ${flip?'flip':''}" id="fc"><span class="fr">${esc(cards[i].q)}</span><span class="bk">${esc(cards[i].a)}</span></button>
   <div class="two"><button class="go warnb" id="no">محتاج مراجعة</button><button class="go" id="yes">عارفها</button></div>`;
   $('#fc').onclick=()=>$('#fc').classList.toggle('flip');$('#yes').onclick=()=>{known++;i++;flip=false;draw();};$('#no').onclick=()=>{i++;flip=false;draw();};};draw();el.scrollIntoView({behavior:'smooth'});}
// 5 quiz
V.quiz=()=>{app.innerHTML=hint('اختبرني','أسئلة اختيار من متعدد من كتابك. تضغط الإجابة وأقولك صح ولا لا.')+`<div class="card">${uploader('f6','ارفع الكتاب / الفصل')}
 <label>الموضوع (اختياري)</label><input type="text" id="t" placeholder="مثال: Gram stain">
 <label>عدد الأسئلة</label><select id="n"><option>5</option><option selected>10</option><option>15</option></select>
 <button class="go" id="go">ابدأ الاختبار</button></div><div id="qz"></div><div id="err" class="err" hidden></div>`;bindUp();
 $('#go').onclick=async()=>{showErr('');if(!files.f6.length)return showErr('ارفع الكتاب الأول.');
  try{const j=await askJSON(BASE+' بتعمل أسئلة من المصدر المرفق فقط.',`اعمل ${$('#n').value} أسئلة اختيار من متعدد (4 اختيارات) ${$('#t').value?'عن: '+$('#t').value:'من أهم نقاط الكتاب'}، من الكتاب المرفق فقط. اللغة عربي مع المصطلحات بالإنجليزي. رجّع JSON فقط بالشكل: [{"q":"...","o":["...","...","...","..."],"c":0,"e":"شرح قصير من الكتاب"}] حيث c رقم الإجابة الصح (من 0 لـ 3).`,files.f6,'بجهز الأسئلة...');
   quiz((Array.isArray(j)?j:j.questions||[]).filter(x=>x&&x.o&&x.o.length>1));}catch(e){showErr(e.name==='SyntaxError'?'الرد مجاش بالشكل المطلوب. جرب تاني.':e.message);}};};
function quiz(qs){let i=0,sc=0;const el=$('#qz');if(!qs.length)return showErr('مفيش أسئلة رجعت. جرب بملف أوضح.');
  const draw=()=>{if(i>=qs.length){const s=stats();s.quiz++;s.best=Math.max(s.best,Math.round(sc/qs.length*100));ls.set('zs',s);addXP(sc*5);
    el.innerHTML=`<div class="card fin"><div class="big">${sc}/${qs.length}</div><p>${sc/qs.length>=.8?'ممتاز يا دكتور':sc/qs.length>=.5?'كويس، راجع الغلط':'محتاج مراجعة تاني'}</p><button class="go" id="again">اختبار جديد</button></div>`;$('#again').onclick=()=>{if($('#cq'))$('#cq').click();else go('quiz');};return;}
   const q=qs[i];el.innerHTML=`<div class="prog"><i style="width:${i/qs.length*100}%"></i></div><div class="card"><p class="cnt">سؤال ${i+1} من ${qs.length}</p><h3 dir="auto">${esc(q.q)}</h3>${q.o.map((o,k)=>`<button class="opt" data-k="${k}" dir="auto">${esc(o)}</button>`).join('')}<div id="ex"></div></div>`;
   $$('.opt').forEach(b=>b.onclick=()=>{const k=+b.dataset.k,ok=k===+q.c;$$('.opt').forEach(x=>{x.disabled=true;if(+x.dataset.k===+q.c)x.classList.add('ok');});if(!ok)b.classList.add('no');else sc++;
     $('#ex').innerHTML=`<div class="fb ${ok?'g':'r'}">${ok?'صح ✓':'غلط ✗'}${q.e?'<br><small>'+esc(q.e)+'</small>':''}</div><button class="go" id="nx">${i+1<qs.length?'التالي':'النتيجة'}</button>`;$('#nx').onclick=()=>{i++;draw();};});};draw();el.scrollIntoView({behavior:'smooth'});}
// 6 calculators
const num=id=>parseFloat($('#'+id).value);const fx=(x,d=1)=>isFinite(x)?(+x.toFixed(d)).toString():'-';
V.calc=()=>{app.innerHTML=hint('حاسبات','حسابات سريعة بتشتغل من غير نت. للتدريب، راجع أي جرعة مع البروتوكول والدكتور.')+`
 <div class="card cc"><h3>جرعة حسب الوزن</h3><div class="row"><div><label>الوزن (كجم)</label><input id="a1" type="number" inputmode="decimal"></div><div><label>الجرعة (مجم/كجم/جرعة)</label><input id="a2" type="number" inputmode="decimal"></div></div>
 <div class="row"><div><label>عدد الجرعات يوميا</label><input id="a3" type="number" inputmode="decimal" value="3"></div><div><label>التركيز (مجم/مل) اختياري</label><input id="a4" type="number" inputmode="decimal"></div></div><div class="res" id="r1"></div></div>
 <div class="card cc"><h3>محاليل الصيانة (Holliday-Segar)</h3><label>الوزن (كجم)</label><input id="b1" type="number" inputmode="decimal"><div class="res" id="r2"></div></div>
 <div class="card cc"><h3>سرعة التنقيط IV</h3><div class="row"><div><label>الحجم (مل)</label><input id="d1" type="number" inputmode="decimal"></div><div><label>الوقت (ساعة)</label><input id="d2" type="number" inputmode="decimal"></div></div>
 <label>معامل القطرة (gtt/mL)</label><select id="d3"><option>10</option><option selected>15</option><option>20</option><option>60</option></select><div class="res" id="r3"></div></div>
 <div class="card cc"><h3>BMI و BSA</h3><div class="row"><div><label>الوزن (كجم)</label><input id="e1" type="number" inputmode="decimal"></div><div><label>الطول (سم)</label><input id="e2" type="number" inputmode="decimal"></div></div><div class="res" id="r4"></div></div>`;
 const c1=()=>{const w=num('a1'),d=num('a2'),n=num('a3'),c=num('a4');if(!(w>0&&d>0)){$('#r1').textContent='';return;}const per=w*d;let t=`الجرعة الواحدة: <b>${fx(per,2)} مجم</b><br>الجرعة اليومية: <b>${fx(per*(n||1),2)} مجم</b>`;if(c>0)t+=`<br>الحجم للجرعة: <b>${fx(per/c,2)} مل</b>`;$('#r1').innerHTML=t;};
 const c2=()=>{const w=num('b1');if(!(w>0)){$('#r2').textContent='';return;}const d=w<=10?w*100:w<=20?1000+(w-10)*50:1500+(w-20)*20;$('#r2').innerHTML=`<b>${fx(d,0)} مل/يوم</b><br>سرعة: <b>${fx(d/24,1)} مل/ساعة</b>`;};
 const c3=()=>{const v=num('d1'),t=num('d2'),f=num('d3');if(!(v>0&&t>0)){$('#r3').textContent='';return;}$('#r3').innerHTML=`<b>${fx(v/t,1)} مل/ساعة</b><br><b>${fx(v*f/(t*60),0)} نقطة/دقيقة</b>`;};
 const c4=()=>{const w=num('e1'),h=num('e2');if(!(w>0&&h>0)){$('#r4').textContent='';return;}$('#r4').innerHTML=`BMI: <b>${fx(w/((h/100)**2),1)}</b><br>BSA (Mosteller): <b>${fx(Math.sqrt(h*w/3600),2)} م²</b>`;};
 [['a1','a2','a3','a4',c1],['b1',c2],['d1','d2','d3',c3],['e1','e2',c4]].forEach(a=>{const f=a.pop();a.forEach(i=>$('#'+i).oninput=f);});};
// 7 abbreviations
const AB=`BID|مرتين يوميا (twice a day)
TID|تلات مرات يوميا
QID|أربع مرات يوميا
PRN|عند اللزوم (as needed)
STAT|فورا
NPO|صيام تام (nothing by mouth)
PO|عن طريق الفم
IV|وريدي (intravenous)
IM|عضلي (intramuscular)
SC / SQ|تحت الجلد
SL|تحت اللسان
PR|عن طريق الشرج
q4h|كل 4 ساعات
HS|وقت النوم
AC|قبل الأكل
PC|بعد الأكل
BP|ضغط الدم
HR|معدل ضربات القلب
RR|معدل التنفس
T|درجة الحرارة
SpO2|تشبع الأكسجين في الدم
ABG|غازات الدم الشرياني
CBC|صورة دم كاملة
BUN|نيتروجين يوريا الدم
Cr|الكرياتينين
ECG / EKG|رسم القلب
CXR|أشعة صدر
CT|أشعة مقطعية
MRI|رنين مغناطيسي
CVP|الضغط الوريدي المركزي
ICU|العناية المركزة
ER|الطوارئ
OR|غرفة العمليات
I&O|الداخل والخارج من السوائل (intake & output)
ADL|أنشطة الحياة اليومية
ROM|مدى حركة المفصل
DVT|جلطة الأوردة العميقة
MI|احتشاء عضلة القلب
CHF|فشل القلب الاحتقاني
COPD|الانسداد الرئوي المزمن
CVA|سكتة دماغية
DM|السكري
HTN|ارتفاع ضغط الدم
UTI|التهاب المسالك البولية
URI|التهاب الجهاز التنفسي العلوي
GERD|الارتجاع المعدي المريئي
NGT|أنبوب أنفي معدي
TPN|تغذية وريدية كاملة
PICC|قسطرة وريدية مركزية طرفية
CPR|إنعاش قلبي رئوي
BLS|دعم الحياة الأساسي
ACLS|دعم الحياة القلبي المتقدم
GCS|مقياس غيبوبة جلاسكو
LOC|مستوى الوعي
SOB|ضيق نفس
N/V|غثيان وقيء
c/o|يشتكي من
Hx|التاريخ المرضي
Dx|التشخيص
Rx|العلاج / الوصفة
Tx|العلاج
Sx|الأعراض
NKDA|مفيش حساسية دوائية معروفة
WNL|ضمن الطبيعي
DNR|عدم الإنعاش
BMI|مؤشر كتلة الجسم
BSA|مساحة سطح الجسم
IVF|سوائل وريدية
NS|محلول ملح 0.9%
D5W|دكستروز 5% في ماء
LR|رينجر لاكتات
OD|مرة يوميا (once daily)
cc|سنتيمتر مكعب (mL)
mEq|ملي مكافئ
gtt|نقطة (drop)
NICU|عناية الأطفال حديثي الولادة
PEWS|مقياس الإنذار المبكر للأطفال`.split('\n').map(l=>l.split('|'));
V.abbr=()=>{app.innerHTML=hint('اختصارات طبية',AB.length+' اختصار. اكتب للبحث.')+`<div class="card"><input type="text" id="q" placeholder="ابحث: BID أو قلب أو IV" dir="auto"><div id="al"></div></div>`;
 const draw=()=>{const q=$('#q').value.trim().toLowerCase();$('#al').innerHTML=AB.filter(a=>!q||a[0].toLowerCase().includes(q)||a[1].toLowerCase().includes(q)).map(a=>`<div class="ab"><b dir="ltr">${esc(a[0])}</b><span>${esc(a[1])}</span></div>`).join('')||'<p class="hint">مفيش نتيجة</p>';};$('#q').oninput=draw;draw();};
// 8 history
V.hist=()=>{const h=ls.get('zh',[]),s=stats();
 app.innerHTML=hint('سجلي','آخر اللي عملته (محفوظ على جهازك بس).')+`<div class="card stat2"><div><b>${s.n}</b><small>مرات استخدام AI</small></div><div><b>${s.quiz}</b><small>اختبارات</small></div><div><b>${s.best}%</b><small>أفضل نتيجة</small></div></div>`+
 (h.length?h.map((x,i)=>`<button class="hrow" data-i="${i}"><b>${esc(x.t)}</b><small>${new Date(x.d).toLocaleString('ar-EG')}</small></button>`).join('')+'<button class="chip del" id="clr">مسح السجل</button>':'<div class="card"><p class="hint">لسه مفيش حاجة هنا.</p></div>')+outBlock();bindOut();
 $$('.hrow').forEach(b=>b.onclick=()=>{const x=h[+b.dataset.i];if(x.j)openSaved(x);else showOut(x.t,x.m,false);});const c=$('#clr');if(c)c.onclick=()=>{ls.set('zh',[]);V.hist();};};
go('home');

['ze'].forEach(k=>localStorage.removeItem(k));if((localStorage.zt||'').length>1)localStorage.zt='';
if(API&&!cfg().key&&!dtok())ensureTok().catch(()=>{});

// ===================== v28: simulator, memo maker, lecture memo =====================

const pj=t=>JSON.parse(String(t).replace(/^\s*```(?:json)?|```\s*$/g,'').trim());
const stopErr=m=>/حصة|الحد اليومي|سجّل|مفتاح|وصلت|استهلكت|انتهت|الشبكة دي/.test(m||'');
async function askJ(sys,fl,prompt,onp){let last;window.ZT1=40000;for(let a=0;a<2;a++){try{return pj(await ask(sys,parts(prompt,fl),true,x=>{if(onp)onp(x.length);else chunkPct(x.length,4500);}));}catch(e){if(stopErr(e.message))throw e;last=e;}}throw last;}
function upBtn(id,label){files[id]=files[id]||[];const n=files[id].length;return `<button class="up ${n?'has':''}" data-for="${id}">${ic('up')}<b>${label}</b><span>${n?n+' ملف ✓':''}</span></button>`;}
// ---------- memo PDF engine loader
let ZM_F=null;
async function memoPDF(data){
  if(!window.PDFLib)await loadJs('https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/dist/pdf-lib.min.js');
  if(!window.fontkit)await loadJs('https://cdn.jsdelivr.net/npm/@pdf-lib/fontkit@1.1.1/dist/fontkit.umd.min.js');
  if(!window.ZMemo)await loadJs('pdfmemo.js?v='+VER);
  if(!ZM_F){const g=async f=>{const r=await fetch(f+'?v='+VER);if(!r.ok)throw new Error('font');return r.arrayBuffer();};const r=await Promise.all(['zf-ar-r.ttf','zf-ar-b.ttf','zf-en-r.ttf','zf-en-b.ttf'].map(g));ZM_F={arR:r[0],arB:r[1],enR:r[2],enB:r[3]};}
  pdfLib=window.PDFLib;
  return await ZMemo.build(window.PDFLib,window.fontkit,ZM_F,data);}
const UNIT_SCHEMA='{"skip":false,"en":"عنوان الوحدة بالإنجليزي","ar":"عنوان الوحدة بالمصري","sections":[{"h":"عنوان القسم بالإنجليزي","en":["نقطة قصيرة بالإنجليزي"],"ar":["شرح بالمصري لنفس النقطة"]}],"key":["معلومة مهمة بالظبط (رقم/جرعة/علامة)"],"terms":[{"en":"term","ar":"معناه بالمصري"}],"recap":["خلاصة"],"quiz":[{"q":"سؤال","o":["أ","ب","ج","د"],"c":0,"why":"سبب الإجابة بالمصري"}]}';
const UNIT_RULES='قواعد صارمة:\n1) كل المعلومات من المصدر المرفق فقط. ممنوع تضيف أي معلومة أو رقم أو جرعة من برا.\n2) من 2 إلى 5 أقسام، وكل قسم من 2 إلى 5 نقاط قصيرة (جملة واحدة لكل نقطة). حقل ar جواه شرح بالمصري المبسط بنفس عدد نقاط en، مع إبقاء المصطلحات الطبية بالإنجليزي.\n3) key من 2 إلى 4، terms من 4 إلى 8، recap من 3 إلى 5، quiz بالظبط 3 أسئلة اختيار من متعدد (4 اختيارات، c هو رقم الإجابة الصح من 0 إلى 3) من نفس الجزء.\n4) لو المصدر مكتوب بالعربي بس: اكتب en فاضي [] واكتب الشرح في ar.\n5) لو الجزء مفيهوش محتوى تعليمي (غلاف، صفحة فاضية، فهرس بس، أو صوت من غير كلام) رجّع {"skip":true} بس.\n6) كن مختصر: الرد كله JSON فقط من غير أي نص برا الـ JSON.';
const SYS_MEMO=BASE+' بتحول الكتب والمحاضرات لمذكرات مذاكرة منظمة، من المصدر المرفق فقط وبدقة. بترجع JSON فقط.';
function okUnit(j){return j&&!j.skip&&(Array.isArray(j.sections)&&j.sections.length);}
function pickUnit(j){return{en:String(j.en||'').trim(),ar:String(j.ar||'').trim(),sections:(j.sections||[]).map(s=>({h:s.h||'',en:[].concat(s.en||[]).filter(Boolean),ar:[].concat(s.ar||[]).filter(Boolean)})),key:[].concat(j.key||[]).filter(Boolean),terms:(j.terms||[]).filter(t=>t&&t.en),recap:[].concat(j.recap||[]).filter(Boolean),quiz:(j.quiz||[]).filter(q=>q&&q.q&&Array.isArray(q.o)&&q.o.length>1)};}
// ---------- generic pipeline UI
function pipeUI(){return `<div id="mProg" class="mprog" hidden><div class="mtop"><b>تقدّم الشغل</b><span id="mPc">0%</span></div><div class="mbar"><i id="mBar"></i></div><p id="mSt" class="msg"></p><div id="mRows"></div>
 <div class="two"><button class="go" id="mDl" disabled>تحميل PDF</button><button class="go warnb" id="mStop">إيقاف</button></div><div id="mShare"></div><p class="sm" id="mInfo"></p></div><div id="err" class="err" hidden></div>`;}
async function runPipe(opt){ // opt:{title,subtitle,kind,jobs:[{label,pages,get:async()=>fl,prompt}],pool}
  const jobs=opt.jobs,res=new Array(jobs.length),state=jobs.map(()=>0);let stop=false,doneN=0,pdfBytes=0;
  $('#mProg').hidden=false;$('#mRows').innerHTML=jobs.map((j,i)=>`<div class="mrow" id="mr${i}"><span class="dot"></span><b>${esc(j.label)}</b><small>في الانتظار</small></div>`).join('');
  let fin=false,cache=null,cacheN=-1;const fr=jobs.map(()=>0);const bar=()=>{const part=state.reduce((a,x,i)=>a+(x===1?fr[i]:0),0);const pc=Math.min(fin?100:96,Math.round((doneN+part)/jobs.length*100));$('#mBar').style.width=pc+'%';$('#mProg').style.setProperty('--n',jobs.length);$('#mPc').textContent=pc+'%';$('#mSt').textContent='خلصت '+doneN+' من '+jobs.length+' وحدة';};bar();
  const setR=(i,cls,t)=>{const r=$('#mr'+i);if(r){r.className='mrow '+cls;r.querySelector('small').textContent=t;}};
  $('#mStop').onclick=()=>{stop=true;$('#mStop').disabled=true;$('#mSt').textContent='بوقف بعد الوحدات الشغالة دلوقتي...';};
  const dl=$('#mDl');dl.disabled=true;
  const build0=async()=>{const us=res.filter(Boolean).map((u,i)=>u);return await memoPDF({title:opt.title,subtitle:opt.subtitle,kind:opt.kind,author:localStorage.zname||'',date:new Date().toISOString().slice(0,10),units:us});};
  const build=async()=>{const n=res.filter(Boolean).length;if(cache&&cacheN===n)return cache;cache=await build0();cacheN=n;return cache;};
  dl.onclick=async()=>{dl.disabled=true;const old=dl.textContent;dl.textContent='بجهز الملف...';
    try{const b=await build();const blob=new Blob([b],{type:'application/pdf'});const name='ZIZO-'+(opt.kind==='lecture'?'lecture':'memo')+'-'+new Date().toISOString().slice(0,10)+'.pdf';
      const f=new File([blob],name,{type:'application/pdf'});const u=URL.createObjectURL(blob);const a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000);
      $('#mInfo').textContent='حجم الملف: '+(b.length/1048576).toFixed(2)+' ميجا · '+res.filter(Boolean).length+' وحدة';window.__mfile=b.length;
      if(navigator.canShare&&navigator.canShare({files:[f]})){$('#mShare').innerHTML='<button class="go warnb" id="mSh">مشاركة الملف</button>';$('#mSh').onclick=()=>navigator.share({files:[f],title:'ZIZO'}).catch(()=>{});}
      const h=ls.get('zh',[]);h.unshift({t:opt.title,m:res.filter(Boolean).map(u=>'## '+(u.en||u.ar)+'\n'+u.sections.map(s=>'- '+(s.en||[]).concat(s.ar||[]).join(' / ')).join('\n')).join('\n\n'),d:Date.now()});ls.set('zh',h.slice(0,30));
    }catch(e){showErr('معرفتش أجهز الملف: '+(e.message||'')+' (محتاج إنترنت أول مرة).',()=>dl.click());}
    dl.textContent=old;dl.disabled=false;};
  let fatal='';
  const pass=async list=>{let next=0;fin=false;state.forEach((x,i)=>{if(list.includes(i)&&x===3){state[i]=0;doneN--;}});bar();
    const worker=async()=>{for(;;){if(stop||fatal)return;const q=next++;if(q>=list.length)return;const i=list[q];state[i]=1;setR(i,'run','شغال...');
      try{const fl=await jobs[i].get();fr[i]=0;const ck=jobs[i].key?jobs[i].key+':'+fpr(jobs[i].prompt):ckey('mu',jobs[i].prompt,fl);let j=cget(ck,1);if(j)setR(i,'run','من الذاكرة...');else{j=await askJ(SYS_MEMO,fl,jobs[i].prompt,n=>{fr[i]=Math.min(.95,1-Math.exp(-n/3500));bar();});if(okUnit(j))cset(ck,j,1);}
        if(okUnit(j)){res[i]=pickUnit(j);setR(i,'ok',(res[i].en||res[i].ar||'تم'));}else setR(i,'skip','متخطي (مفيهوش محتوى)');
        state[i]=2;doneN++;bar();dl.disabled=!res.some(Boolean);}
      catch(e){state[i]=3;setR(i,'bad','فشل: '+(e.message||'').slice(0,60));doneN++;bar();if(stopErr(e.message)){fatal=e.message;}}}};
    await Promise.all(Array.from({length:opt.pool||2},worker));
    const bad=state.map((s,i)=>s===3?i:-1).filter(i=>i>=0),unrun=state.filter(s=>s===0).length;
    $('#mStop').hidden=true;
    $('#mSt').textContent=(fatal?fatal+' ':'')+(stop?'اتوقفت. ':'')+'خلصت '+res.filter(Boolean).length+' وحدة جاهزة'+(bad.length?'، و '+bad.length+' فشلت':'')+(unrun?'، و '+unrun+' ما اتعملوش':'')+'.';
    if(res.some(Boolean)&&!fatal&&!stop){try{$('#mSt').textContent='بجهز الملف...';await build();}catch(e){}}
    fin=true;bar();if(!bad.length||res.some(Boolean))$('#mSt').textContent=$('#mSt').textContent.replace('بجهز الملف...','');
    $('#mSt').textContent=(fatal?fatal+' ':'')+(stop?'اتوقفت. ':'')+'خلصت '+res.filter(Boolean).length+' وحدة جاهزة'+(bad.length?'، و '+bad.length+' فشلت':'')+(unrun?'، و '+unrun+' ما اتعملوش':'')+'.';
    if(res.some(Boolean)){dl.disabled=false;if(!pass.t){pass.t=1;addXP(20,'gen');toast('المذكرة جاهزة للتحميل');}}
    const old=$('#mRetry');if(old)old.remove();
    if(bad.length&&!fatal&&!stop){const rb=document.createElement('button');rb.id='mRetry';rb.className='go warnb';rb.textContent='أعد المحاولة للوحدات اللي فشلت';rb.onclick=()=>{rb.remove();pass(bad);};$('#mShare').after(rb);}};
  await pass(jobs.map((j,i)=>i));
}
// ---------- memo maker from a book
async function bookAtoms(fl,start,end){const atoms=[];let g=0;
  if(!window.PDFLib)await loadJs('https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/dist/pdf-lib.min.js');pdfLib=window.PDFLib;
  for(const f of fl){
    if(f.text!==undefined){const t=f.text;for(let i=0;i<t.length;i+=7000)atoms.push({t:'txt',text:t.slice(i,i+7000)});}
    else if(f.mime&&/pdf/i.test(f.mime)){const bin=Uint8Array.from(atob(f.data),c=>c.charCodeAt(0));const doc=await pdfLib.PDFDocument.load(bin,{ignoreEncryption:true});const n=doc.getPageCount();for(let i=0;i<n;i++)atoms.push({t:'pdf',doc,i});}
    else atoms.push({t:'img',f});}
  return atoms.map((a,k)=>({...a,n:k+1})).filter(a=>a.n>=start&&a.n<=end);}
async function atomParts(chunk){const out=[];let k=0;
  while(k<chunk.length){const a=chunk[k];
    if(a.t==='pdf'){const idx=[];let j=k;while(j<chunk.length&&chunk[j].t==='pdf'&&chunk[j].doc===a.doc){idx.push(chunk[j].i);j++;}
      const dst=await pdfLib.PDFDocument.create();(await dst.copyPages(a.doc,idx)).forEach(p=>dst.addPage(p));const bytes=await dst.save();let bs='';for(let i=0;i<bytes.length;i+=8192)bs+=String.fromCharCode.apply(null,bytes.subarray(i,i+8192));
      out.push({mime:'application/pdf',data:btoa(bs)});k=j;}
    else if(a.t==='img'){out.push(a.f);k++;}else{out.push({text:a.text});k++;}}
  return out;}
V.memo=()=>{app.innerHTML=hint('مذكرة من كتاب','ارفع الكتاب (PDF أو صور) وهطلعلك مذكرة PDF منظمة: كل وحدة فيها شرح إنجليزي + شرح بالمصري، مربعات النقاط المهمة، مصطلحات، خلاصة وأسئلة. الملف صغير.')+`<div class="card">${upBtn('f8','ارفع الكتاب (PDF أو صور)')}
 <div class="row"><div><label>من صفحة/صورة</label><input id="mFrom" type="number" inputmode="numeric" value="1" min="1"></div><div><label>إلى</label><input id="mTo" type="number" inputmode="numeric" placeholder="الآخر"></div></div>
 <label>تفصيل المذكرة</label><select id="mDet"><option value="12">مختصرة (وحدة لكل 12 صفحة)</option><option value="8" selected>متوسطة (وحدة لكل 8 صفحات)</option><option value="5">مفصلة (وحدة لكل 5 صفحات)</option></select>
 <label>عنوان المذكرة (اختياري)</label><input id="mTitle" type="text" placeholder="مثال: Clinical Obstetric Nursing">
 <button class="go" id="mGo">ابدأ المذكرة</button>
 <p class="sm">كل وحدة بتاخد طلب من حصتك اليومية (40 طلب)، ومعاك حد أقصى 12 وحدة في المرة. لو الكتاب أطول، كمل بعدها من آخر صفحة وقفت عندها. بتقدر تحمل الجزء الجاهز في أي وقت.</p></div>`+pipeUI();bindUp();
 $('#mGo').onclick=async()=>{showErr('');const fl=files.f8||[];if(!fl.length)return showErr('ارفع الكتاب الأول.');
  try{busy(true,'بقرأ الكتاب وبقسمه...');const from=Math.max(1,+$('#mFrom').value||1),to=+$('#mTo').value||99999,per=+$('#mDet').value;
   const all=await bookAtoms(fl,from,to);busy(false);if(!all.length)return showErr('الصفحات اللي كتبتها مش في الكتاب.');
   const chunks=[];for(let i=0;i<all.length;i+=per)chunks.push(all.slice(i,i+per));
   const MAXU=12;const run=chunks.slice(0,MAXU);const lastN=run[run.length-1].slice(-1)[0].n;
   $('#mGo').disabled=true;$('#mGo').textContent='شغال...';
   const title=$('#mTitle').value.trim()||(fl[0]&&fl[0].name)||'Study Memo';
   const jobs=run.map((c,k)=>({label:'الوحدة '+(k+1)+' · صفحات '+c[0].n+'-'+c[c.length-1].n,get:()=>atomParts(c),key:'mu:'+fl.map(f=>fpr(f.text!==undefined?f.text:f.data)).join('.')+':'+c[0].n+'-'+c[c.length-1].n+':'+per,
    prompt:'حوّل الجزء المرفق (صفحات '+c[0].n+' إلى '+c[c.length-1].n+') لوحدة في مذكرة مذاكرة. ارجع JSON بالشكل ده بالظبط:\n'+UNIT_SCHEMA+'\n\n'+UNIT_RULES}));
   $('#mInfo').textContent=chunks.length>MAXU?'الكتاب فيه '+chunks.length+' وحدة. هنعمل أول '+MAXU+' (لحد صفحة '+lastN+'). كمل بعدها من صفحة '+(lastN+1)+'.':'';
   await runPipe({title,subtitle:['Study Memo','\u0645\u0630\u0643\u0631\u0629 \u0645\u0630\u0627\u0643\u0631\u0629'],kind:'memo',jobs,pool:2});
  }catch(e){busy(false);showErr(e.message||'حصل خطأ. جرب تاني.');}finally{const b=$('#mGo');if(b){b.disabled=false;b.textContent='ابدأ مذكرة جديدة';}}};};
// ---------- lecture audio to memo
const aBuf=f=>f.arrayBuffer();
function wavB64(ch,sr){const n=ch.length,b=new ArrayBuffer(44+n*2),v=new DataView(b);const w=(o,s)=>{for(let i=0;i<s.length;i++)v.setUint8(o+i,s.charCodeAt(i));};
  w(0,'RIFF');v.setUint32(4,36+n*2,true);w(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,sr,true);v.setUint32(28,sr*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);w(36,'data');v.setUint32(40,n*2,true);
  for(let i=0;i<n;i++){const s=Math.max(-1,Math.min(1,ch[i]));v.setInt16(44+i*2,s<0?s*32768:s*32767,true);}
  const u=new Uint8Array(b);let bs='';for(let i=0;i<u.length;i+=8192)bs+=String.fromCharCode.apply(null,u.subarray(i,i+8192));return btoa(bs);}
async function audioSegments(file,segSec){
  const t=(file.type||'').toLowerCase(),nm=(file.name||'').toLowerCase();
  const native=/mpeg|mp3|wav|ogg|flac/.test(t)||/\.(mp3|wav|ogg|opus|flac)$/.test(nm);
  if(native&&file.size<=8e6){const mime=/wav/.test(t+nm)?'audio/wav':/flac/.test(t+nm)?'audio/flac':/ogg|opus/.test(t+nm)?'audio/ogg':'audio/mp3';return[{label:'التسجيل كله',min:'',get:async()=>[{mime,data:await b64(file)}]}];}
  if(file.size>70e6)throw new Error('الملف كبير قوي ('+Math.round(file.size/1e6)+' ميجا). قصّه لمحاضرة أقصر من ساعة.');
  const AC=window.AudioContext||window.webkitAudioContext;if(!AC)throw new Error('المتصفح مش بيدعم فك الصوت. جرب Chrome.');
  const ctx=new AC({sampleRate:16000});let buf;
  try{buf=await ctx.decodeAudioData(await aBuf(file));}catch(e){throw new Error('معرفتش أفك الملف ده. جرب mp3 أو m4a أو تسجيل واتساب.');}
  if(buf.duration>3900)throw new Error('التسجيل أطول من ساعة. قصّه على أجزاء أقصر.');
  const sr=buf.sampleRate,n=buf.length,mono=new Float32Array(n);for(let c=0;c<buf.numberOfChannels;c++){const d=buf.getChannelData(c);for(let i=0;i<n;i++)mono[i]+=d[i]/buf.numberOfChannels;}
  try{ctx.close();}catch(e){}
  const seg=Math.round(segSec*sr),out=[];for(let s=0,k=0;s<n;s+=seg,k++){const e=Math.min(n,s+seg);if(e-s<sr*5&&out.length)break;
    out.push({label:'الدقيقة '+Math.floor(s/sr/60)+' إلى '+Math.ceil(e/sr/60),min:Math.floor(s/sr/60),get:async()=>[{mime:'audio/wav',data:wavB64(mono.subarray(s,e),sr)}]});}
  return out;}
V.lec=()=>{app.innerHTML=hint('محاضرة لمذكرة','ارفع تسجيل المحاضرة (ملف صوت أو voice note) أو سجّل بالمايك، وهطلعلك مذكرة PDF منظمة بنفس شكل المذكرات، من اللي اتقال في التسجيل بس.')+`<div class="card">
 <button class="up ${(files.f9||[]).length?'has':''}" id="aPick">${ic('up')}<b>ارفع ملف صوت</b><span id="aN">${(files.f9||[]).length?'جاهز ✓':''}</span></button><input type="file" id="aIn" accept="audio/*,.m4a,.mp3,.ogg,.opus,.wav,.aac,.amr,.webm" hidden>
 <button class="up" id="aRec">${ic('mic')}<b>سجّل بالمايك</b><span id="aT"></span></button>
 <label>عنوان المذكرة (اختياري)</label><input id="lTitle" type="text" placeholder="مثال: محاضرة الجهاز الدوري">
 <button class="go" id="lGo">اعمل المذكرة</button>
 <p class="sm">التسجيل بيتقسم أجزاء كل 5 دقايق، وكل جزء بياخد طلب من حصتك اليومية. أفضل أقصى حد 45 دقيقة. صوت واضح بيدي مذكرة أحسن.</p></div>`+pipeUI();files.f9=files.f9||[];
 $('#aPick').onclick=()=>$('#aIn').click();$('#aIn').onchange=()=>{const f=$('#aIn').files[0];if(f){files.f9=[f];$('#aN').textContent=f.name.slice(0,22)+' ✓';$('#aPick').classList.add('has');}};
 let mr=null,chunks=[],tm=null,t0=0;
 $('#aRec').onclick=async()=>{if(mr){mr.stop();return;}
  try{const st=await navigator.mediaDevices.getUserMedia({audio:true});chunks=[];mr=new MediaRecorder(st);mr.ondataavailable=e=>chunks.push(e.data);
   mr.onstop=()=>{st.getTracks().forEach(t=>t.stop());clearInterval(tm);const bl=new Blob(chunks,{type:mr.mimeType||'audio/webm'});files.f9=[new File([bl],'recording',{type:bl.type})];mr=null;$('#aT').textContent='';$('#aRec').classList.remove('rec');$('#aRec b').textContent='سجّل بالمايك';$('#aN').textContent='تسجيلك جاهز ✓';$('#aPick').classList.add('has');};
   mr.start();t0=Date.now();$('#aRec').classList.add('rec');$('#aRec b').textContent='اضغط للإيقاف';tm=setInterval(()=>{const s=Math.round((Date.now()-t0)/1000);$('#aT').textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0');},500);
  }catch(e){showErr('محتاج تسمح للمتصفح بالمايك.');}};
 $('#lGo').onclick=async()=>{showErr('');const f=(files.f9||[])[0];if(!f)return showErr('ارفع ملف صوت أو سجّل الأول.');
  try{$('#lGo').disabled=true;busy(true,'بجهز الصوت...');const segs=await audioSegments(f,300);busy(false);
   const MAXU=12;const run=segs.slice(0,MAXU);const title=$('#lTitle').value.trim()||'Lecture Memo';
   const jobs=run.map((s,k)=>({label:'الجزء '+(k+1)+' · '+s.label,get:s.get,key:'lu:'+f.size+':'+(f.name||'rec')+':'+(f.lastModified||0)+':'+s.label,
    prompt:'ده جزء '+(k+1)+' من '+segs.length+' من تسجيل محاضرة ('+s.label+'). حوّل اللي اتقال في التسجيل لوحدة في مذكرة مذاكرة. اعتمد على الكلام اللي في التسجيل بس. ارجع JSON بالشكل ده بالظبط:\n'+UNIT_SCHEMA+'\n\n'+UNIT_RULES.replace('من المصدر المرفق فقط','من التسجيل المرفق فقط')}));
   $('#mInfo').textContent=segs.length>MAXU?'التسجيل فيه '+segs.length+' جزء. هنعمل أول '+MAXU+' بس (حوالي '+MAXU*5+' دقيقة). قصّ الباقي وارفعه تاني.':'';
   await runPipe({title,subtitle:['Lecture Memo','\u0645\u0630\u0643\u0631\u0629 \u0645\u062D\u0627\u0636\u0631\u0629'],kind:'lecture',jobs,pool:2});
  }catch(e){busy(false);showErr(e.message||'حصل خطأ. جرب تاني.');}finally{$('#lGo').disabled=false;}};};

// ---------- patient case simulator
const SIM_SYS=BASE+' بتبني محاكي حالات مرضى تعليمي لطلاب التمريض: حالة واقعية، قرارات متتابعة، المريض بيتحسن أو بيسوء حسب القرار. التصرفات حسب الممارسة التمريضية القياسية المعروفة. بترجع JSON فقط.';
const SIM_SCHEMA='{"title":"عنوان قصير للحالة","patient":"وصف المريض (سن، جنس، شكوى)","setting":"مكان الحالة","vitals":{"hr":110,"bp":"90/60","rr":24,"spo2":92,"temp":38.5},"story":"مقدمة الحالة في 2 إلى 4 جمل","steps":[{"situation":"وضع المريض دلوقتي (الخطوة الأولى = المقدمة)","situation_bad":"لو القرار اللي قبله كان ضعيف: المريض بقى أسوأ كده (الخطوة الأولى سيبه فاضي)","q":"تعمل إيه الأول؟","options":[{"t":"التصرف","quality":2,"result":"اللي حصل للمريض بعد التصرف ده في جملتين","vitals":{"hr":100,"bp":"100/65","rr":22,"spo2":95,"temp":38.2},"why":"ليه التصرف ده صح أو غلط"}]}],"ideal":["الترتيب الصح للتصرفات بالتفصيل"],"lesson":["أهم 3 دروس"]}';
const VS=[['hr','النبض','/د'],['bp','الضغط',''],['rr','التنفس','/د'],['spo2','الأكسجين','%'],['temp','الحرارة','°']];
function vWarn(k,v){const n=parseFloat(v);if(k==='hr')return n>100||n<60;if(k==='rr')return n>20||n<12;if(k==='spo2')return n<94;if(k==='temp')return n>=38||n<36;if(k==='bp'){const s=parseInt(String(v).split('/')[0]);return s<100||s>=160;}return false;}
const vitHTML=v=>`<div class="vits">${VS.map(a=>`<div class="vt ${vWarn(a[0],(v||{})[a[0]])?'w':''}"><small>${a[1]}</small><b dir="ltr">${esc((v||{})[a[0]]??'-')}</b><i>${a[2]}</i></div>`).join('')}</div>`;
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
V.sim=()=>{app.innerHTML=hint('محاكي الحالات','مريض افتراضي: بتاخد قرار في كل خطوة، وحالته بتتغير حسب قرارك. في الآخر تقييم وتصحيح مفصل. للتدريب بس.')+`<div class="card">
 <label>التخصص</label><select id="sSp"><option>باطنة وجراحة</option><option>طوارئ وعناية مركزة</option><option>نساء وتوليد</option><option>أطفال</option><option>صحة نفسية</option><option>تمريض مجتمع</option></select>
 <label>موضوع الحالة (اختياري)</label><input id="sTp" type="text" placeholder="مثال: DKA، تسمم الحمل، جلطة، ربو">
 <label>المستوى</label><select id="sLv"><option>سهل</option><option selected>متوسط</option><option>صعب</option></select>
 ${upBtn('f7','ارفع كتابك عشان الحالة تطلع منه (اختياري)')}
 <button class="go" id="sGo">ابدأ حالة جديدة</button></div><div id="sim"></div><div id="err" class="err" hidden></div>`;bindUp();
 $('#sGo').onclick=async()=>{showErr('');const p=`اعمل حالة مريض تعليمية للمحاكاة. التخصص: ${$('#sSp').value}. ${$('#sTp').value.trim()?'الموضوع: '+$('#sTp').value.trim()+'. ':''}المستوى: ${$('#sLv').value}.${(files.f7||[]).length?' استخدم المرفق كمصدر للحالة والتصرفات (ماتخرجش عنه).':''}\nارجع JSON بالشكل ده:\n${SIM_SCHEMA}\n\nقواعد:\n1) 5 خطوات بالظبط، وكل خطوة 4 اختيارات: واحد quality=2 (الأفضل)، واحد quality=1 (مقبول لكن مش الأولوية)، واتنين quality=0 (غلط أو خطر). عشوائي ترتيبهم.\n2) result بيوصف حالة المريض بعد القرار (يتحسن لو 2، ثابت لو 1، يسوء لو 0)، و vitals بتتغير بشكل واقعي وبنفس الشكل.\n3) situation من الخطوة التانية فما فوق بتوصف المريض بعد القرار الجيد، و situation_bad بتوصفه بعد القرار الضعيف.\n4) التصرفات حسب أولويات التمريض القياسية (ABC، السلامة، التقييم قبل التدخل...). ماتحطش جرعات محددة إلا لو معروفة ومتفق عليها.\n5) اللغة: مصري مبسط مع المصطلحات الطبية بالإنجليزي. الرد JSON فقط.`;
  const go=async()=>{showErr('');$('#sGo').disabled=true;busy(true,'بجهز المريض...');
   try{const j=await askJ(SIM_SYS,files.f7||[],p);if(!j||!Array.isArray(j.steps)||j.steps.length<2||!j.steps.every(s=>Array.isArray(s.options)&&s.options.length>1))throw new Error('الحالة مجتش كاملة. جرب تاني.');busy(false);simPlay(j);addXP(5);}
   catch(e){busy(false);showErr(e.name==='SyntaxError'?'الحالة مجتش بالشكل المطلوب. جرب تاني.':e.message,go);}finally{$('#sGo').disabled=false;}};go();};};
function simPlay(c){const el=$('#sim');let i=0,cond=50,prevQ=2,vit=c.vitals||{},picks=[];const total=c.steps.length;
  const gauge=()=>`<div class="cond"><span>حالة المريض</span><div class="cbar"><i style="width:${cond}%;background:${cond>=65?'#14b87a':cond>=35?'#f2b134':'#e5484d'}"></i></div><b>${cond>=65?'مستقرة':cond>=35?'محتاجة انتباه':'متدهورة'}</b></div>`;
  const draw=()=>{if(i>=total)return fin();const s=c.steps[i];const sit=i===0?(c.story||s.situation):(prevQ>=1?s.situation:(s.situation_bad||s.situation));const opts=shuf(s.options.map((o,k)=>({...o,k})));
   el.innerHTML=`<div class="card sim"><div class="shd"><b dir="auto">${esc(c.title||'حالة')}</b><small>${esc(c.setting||'')}</small></div><p class="pat" dir="auto">${esc(c.patient||'')}</p>${gauge()}${vitHTML(vit)}
    <div class="prog"><i style="width:${i/total*100}%"></i></div><p class="cnt">قرار ${i+1} من ${total}</p><p class="sit" dir="auto">${esc(sit||'')}</p><h3 dir="auto">${esc(s.q||'تعمل إيه الأول؟')}</h3>
    ${opts.map((o,n)=>`<button class="opt" data-n="${n}" dir="auto">${esc(o.t)}</button>`).join('')}<div id="sfb"></div></div>`;
   $$('#sim .opt').forEach(b=>b.onclick=()=>{const o=opts[+b.dataset.n];$$('#sim .opt').forEach(x=>{x.disabled=true;const oo=opts[+x.dataset.n];if(oo.quality===2)x.classList.add('ok');});
    const q=Math.max(0,Math.min(2,+o.quality||0));if(q<2)b.classList.add(q===1?'mid':'no');else b.classList.add('pick');
    picks.push({step:s,opt:o,q,best:s.options.find(x=>+x.quality===2)||o});cond=Math.max(0,Math.min(100,cond+(q===2?18:q===1?0:-22)));prevQ=q;vit=o.vitals||vit;
    $('#sfb').innerHTML=`<div class="fb ${q===2?'g':q===1?'m':'r'}"><b>${q===2?'قرار ممتاز':q===1?'مقبول بس مش الأولوية':'قرار غلط أو خطر'}</b><p dir="auto">${esc(o.result||'')}</p><small dir="auto">${esc(o.why||'')}</small></div>${vitHTML(vit)}<button class="go" id="snx">${i+1<total?'الخطوة الجاية':'التقييم النهائي'}</button>`;
    $('#snx').onclick=()=>{i++;draw();};$('#snx').scrollIntoView({behavior:'smooth',block:'center'});});
   el.scrollIntoView({behavior:'smooth'});};
  const fin=()=>{const sc=picks.reduce((n,p)=>n+p.q,0),pc=Math.round(sc/(2*total)*100);addXP(Math.round(pc/4));
   el.innerHTML=`<div class="card sim fin"><div class="big">${pc}%</div><p>${pc>=85?'أداء ممتاز يا دكتور':pc>=60?'كويس، راجع الأخطاء':'محتاج مراجعة، شوف التصحيح'}</p>${gauge()}</div>
    <div class="card sim"><h3>تصحيح القرارات</h3>${picks.map((p,n)=>`<div class="rv ${p.q===2?'g':p.q===1?'m':'r'}"><b>${n+1}. ${esc(p.step.q||'')}</b><p dir="auto">اخترت: ${esc(p.opt.t)}</p>${p.q<2?`<p dir="auto" class="bst">الأفضل: ${esc(p.best.t)}</p>`:''}<small dir="auto">${esc(p.q<2?(p.best.why||p.opt.why||''):(p.opt.why||''))}</small></div>`).join('')}</div>
    ${(c.ideal||[]).length?`<div class="card sim"><h3>الترتيب الصح للتصرفات</h3><ol>${c.ideal.map(x=>`<li dir="auto">${esc(x)}</li>`).join('')}</ol></div>`:''}
    ${(c.lesson||[]).length?`<div class="card sim"><h3>الدروس المستفادة</h3><ul>${c.lesson.map(x=>`<li dir="auto">${esc(x)}</li>`).join('')}</ul></div>`:''}
    <button class="go" id="sagain">حالة جديدة</button>`;
   const h=ls.get('zh',[]);h.unshift({t:'محاكي: '+(c.title||'حالة')+' ('+pc+'%)',m:'# '+(c.title||'')+'\n\n'+(c.patient||'')+'\n\nالنتيجة: '+pc+'%\n\n'+picks.map((p,n)=>(n+1)+'. '+(p.step.q||'')+'\n- اخترت: '+p.opt.t+'\n- الأفضل: '+p.best.t).join('\n\n'),d:Date.now()});ls.set('zh',h.slice(0,30));
   $('#sagain').onclick=()=>{go('sim');};el.scrollIntoView({behavior:'smooth'});};
  draw();}

// ---------- optional signup (name, year, email) ----------
function profPrompt(){if(!API||localStorage.zp==='1')return;const d=document.getElementById('dlgP');if(!d||d.open)return;document.querySelectorAll('dialog[open]').forEach(x=>{if(x!==d)x.close();});d.showModal();}
(()=>{const g=id=>document.getElementById(id);if(!g('dlgP'))return;
 g('dlgP').addEventListener('cancel',e=>e.preventDefault());
 g('pSave').onclick=async()=>{const n=g('pName').value.trim(),y=g('pYear').value,e=g('pEm').value.trim();g('pErr').textContent='';
  if(n.length<2||!y||!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e)){g('pErr').textContent='اكتب الاسم واختار الفرقة واكتب إيميل مظبوط.';return;}
  g('pSave').disabled=true;try{const t=await ensureTok();let r=await fetch(API+'/profile',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+t},body:JSON.stringify({name:n,year:y,email:e})});
   if(r.status===401){localStorage.removeItem('zdt');const t2=await ensureTok(true);r=await fetch(API+'/profile',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+t2},body:JSON.stringify({name:n,year:y,email:e})});}
   const j=await r.json().catch(()=>({}));if(!r.ok){g('pErr').textContent=(j.error&&j.error.message)||'حصل خطأ. جرب تاني.';return;}
   localStorage.zp='1';localStorage.zname=n;g('dlgP').close();if(typeof view!=='undefined'&&view==='home')go('home');toast('تم الحفظ، شكراً');}catch(x){g('pErr').textContent='مفيش اتصال. جرب تاني.';}finally{g('pSave').disabled=false;}};
 profPrompt();})();
