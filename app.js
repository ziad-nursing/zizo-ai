const VER=27;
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
function toast(m){const t=$('#toast');t.textContent=m;t.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(()=>t.hidden=true,2200);}
// ---------- theme / chrome
function theme(d){document.documentElement.dataset.theme=d?'dark':'';localStorage.zt=d?'1':'';$('meta[name=theme-color]').content=d?'#050d1c':'#0a1a33';}
theme(!!localStorage.zt);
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
let bt;const busy=(on,t)=>{$('#busy').hidden=!on;clearInterval(bt);if(t)$('#busyTxt').textContent=t;if(on){const st=Date.now(),sm=$('#busy small');const u=()=>sm.textContent='عدّى '+Math.round((Date.now()-st)/1000)+' ثانية. غالبا من 20 ثانية لدقيقتين، والكتب الكبيرة أطول. حدد الصفحات عشان أسرع.';u();bt=setInterval(u,1000);}};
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
// ---------- AI
function parts(prompt,fl){const p=[];fl.forEach(f=>p.push(f.text!==undefined?{text:'[محتوى ملف]\n'+f.text}:{inline_data:{mime_type:f.mime,data:f.data}}));p.push({text:prompt});return p;}
const setStage=t=>{const e=$('#busyTxt');if(e&&!$('#busy').hidden)e.textContent=t;};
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
  const c=cfg();
  if(API&&localStorage.zp!=='1'){profPrompt();throw new Error('سجّل بياناتك الأول (الاسم والفرقة والإيميل) وبعدين كمل.');}
  if(!via()){$('#key').value='';$('#model').value=c.model;$('#dlg').showModal();throw new Error('ضيف مفتاح Gemini الأول: الصقه في الخانة اللي فتحتلك واضغط حفظ، وبعدين جرب تاني.');}
  setStage('بجهز الملفات...');ps=await trimPdf(ps);
  const tot=ps.reduce((n,x)=>n+(x.inline_data?x.inline_data.data.length:0),0);
  if(tot>14e6)throw new Error('الملفات كبيرة قوي ('+Math.round(tot*.75/1e6)+' ميجا). اكتب أرقام الصفحات المطلوبة أو ارفع ملفات أصغر.');
  let ctl,tm,idle=false;const arm=ms=>{clearTimeout(tm);tm=setTimeout(()=>{idle=true;ctl.abort();},ms);};
  setStage('بكلم Gemini...');
  const stream=!!onChunk;let r,j={};
  const list=[c.model,...MODELS.filter(x=>x!==c.model)];
  try{
    outer:for(const m of list){
      for(const think of [true,false]){
        const gc={temperature:.3,maxOutputTokens:json?6000:8000};if(json)gc.responseMimeType='application/json';
        if(think)gc.thinkingConfig={thinkingLevel:m==='gemini-3.8-flash'?'low':'minimal'};
        const payload={system_instruction:{parts:[{text:system}]},contents:[{role:'user',parts:ps}],generationConfig:gc};
        ctl=new AbortController();arm(window.ZT1||120000);
        r=await gFetch(m,stream,JSON.stringify(payload),ctl.signal);
        if(r.ok)break outer;
        j=await r.clone().json().catch(()=>({}));if(Array.isArray(j))j=j[0]||{};const msg=((j.error||{}).message||'');
        if(think&&r.status===400&&/think/i.test(msg))continue;
        if(r.status===404||r.status===503||/no longer available|not found|deprecated|not supported/i.test(msg))break;
        break outer;
      }
    }
  }catch(e){clearTimeout(tm);throw new Error(idle?'الرد اتأخر أكتر من دقيقتين فوقفته. غالبا الملفات كبيرة أو الشبكة ضعيفة. صغّر الملفات أو حدد الصفحات واضغط إعادة المحاولة.':'مفيش اتصال بالإنترنت أو الخدمة مش متاحة. جرب تاني.');}
  if(!r.ok){clearTimeout(tm);}
  if(!r.ok){const msg=((j.error||{}).message||'');
    if((r.status===400||r.status===403)&&/API key|api_key|permission/i.test(msg))throw new Error('المفتاح مش مقبول. تأكد إنك نسخته كامل وبدون مسافات، وحطه تاني من زر مفتاح Gemini.');
    if(via()==='api'&&r.status===403){localStorage.removeItem('zp');profPrompt();throw new Error(msg||'سجّل بياناتك الأول.');}
    if(via()==='api'&&msg&&(r.status===429||r.status===413))throw new Error(msg);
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
function keyLabel(){if(!API)return '🔑 حط مفتاح Gemini هنا (مرة واحدة)';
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
  const tiles=[['sheet','حل الشيتات','املا الشيت على الحالة','sheet'],['sum','تلخيص كتاب','مذكرة من الكتاب بس','sum'],['exp','شرح محاضرة','زي الدكتور عربي وEnglish','exp'],
   ['cards','فلاش كاردز','بطاقات مراجعة من كتابك','cards'],['quiz','اختبرني','أسئلة MCQ من الكتاب','quiz'],['calc','حاسبات','جرعات، محاليل، نقط','calc'],
   ['abbr','اختصارات طبية','ابحث وراجع','abbr'],['hist','سجلي','كل اللي عملته','hist']];
  const nm=(localStorage.zname||'').trim().split(/\s+/)[0],pct=s.xp%100,last=localStorage.zlast,LN={sheet:'حل الشيتات',sum:'تلخيص كتاب',exp:'شرح محاضرة',cards:'فلاش كاردز',quiz:'اختبرني',calc:'حاسبات',abbr:'اختصارات طبية'};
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
      $s('جاري التشغيل '+(i+1)+' من '+chunks.length+(useGem?' (صوت Gemini)':' (صوت الجهاز)'));
      if(useGem){const blob=await get(i);if(my!==tok)return;
        if(i+1<chunks.length)get(i+1);
        if(blob){mode='gem';const url=URL.createObjectURL(blob);au.src=url;
          await wait(ok=>{au.onended=ok;au.onerror=ok;au.play().catch(ok);});URL.revokeObjectURL(url);continue;}
        useGem=false;toast('صوت Gemini مش متاح دلوقتي، هقرأ بصوت الجهاز.');$s('جاري التشغيل (صوت الجهاز)');}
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
    const cv=await html2canvas(cl,{scale:2,backgroundColor:'#ffffff',windowWidth:W,logging:false});
    const base=cl.getBoundingClientRect().top,total=cl.offsetHeight;
    const marks=[...cl.querySelectorAll('tr,.fi,.bx,h3,h1,h2')].map(e=>{const r=e.getBoundingClientRect();return{t:r.top-base,b:r.bottom-base,h:e.tagName==='H3'};});
    const Hc=Math.floor(275*W/210);const sl=[];let y=0;
    while(y<total-1){let end=Math.min(y+Hc,total);
      if(end<total){const st=marks.filter(m=>m.t<end&&m.b>end&&m.t>y+Hc*.3).map(m=>m.t);if(st.length)end=Math.min(...st);
        const hh=marks.find(m=>m.h&&m.b>end-70&&m.b<=end&&m.t>y+Hc*.3);if(hh)end=hh.t;}
      sl.push([y,end]);y=end;}
    const {jsPDF}=window.jspdf;const pdf=new jsPDF({unit:'mm',format:'a4',orientation:'p'});const k=210/W;
    sl.forEach((r,i)=>{if(i)pdf.addPage();const h=Math.max(1,Math.round((r[1]-r[0])*2));const c=document.createElement('canvas');c.width=cv.width;c.height=h;
      const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,h);g.drawImage(cv,0,Math.round(r[0]*2),cv.width,h,0,0,cv.width,h);
      pdf.addImage(c.toDataURL('image/jpeg',.92),'JPEG',0,8,210,(r[1]-r[0])*k);
      pdf.setFontSize(9);pdf.setTextColor(122,136,163);pdf.text('ZIZO AI  -  Page '+(i+1)+' / '+sl.length,105,291,{align:'center'});});
    return {blob:pdf.output('blob'),pages:sl.length};
  }finally{wrap.remove();}}
async function savePDF(){
  busy(true,'بجهز ملف الـ PDF...');
  try{const {blob}=await buildPDF();const name='ZIZO-'+new Date().toISOString().slice(0,10)+'-'+Math.floor(Math.random()*900+100)+'.pdf';
    window.__pdf=new File([blob],name,{type:'application/pdf'});
    const u=URL.createObjectURL(blob);const a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000);
    toast('تم تجهيز الـ PDF، شوفه في التحميلات');
    const sh=$('#bShare');if(sh&&navigator.canShare&&navigator.canShare({files:[window.__pdf]}))sh.hidden=false;
  }catch(e){showErr('معرفتش أجهز الـ PDF (محتاج إنترنت أول مرة). جرب تاني، أو اضغط زر المشاركة/الطباعة.',savePDF);const pr=$('#bPrint');if(pr)pr.hidden=false;}
  finally{busy(false);}}
function outBlock(){return `<section class="out" id="out" hidden><div class="outbar"><b id="outTitle"></b><span><button class="chip" id="bSpeak">${ic('speak')} اسمع</button><button class="chip" id="bCopy">نسخ</button><button class="chip" id="bPdf">تحميل PDF</button><button class="chip" id="bShare" hidden>مشاركة</button><button class="chip" id="bPrint" hidden>طباعة</button></span></div><div id="outBody" class="md"></div><div class="player"><button class="go" id="pPlay">🔊 استمع للشرح</button><div class="pctl" id="pCtl" hidden><button class="chip" id="pPause">⏸ إيقاف مؤقت</button><button class="chip" id="pStop">⏹ إنهاء</button></div><small id="pSt"></small></div></section><div id="err" class="err" hidden></div>`;}
function bindOut(){$('#bCopy').onclick=async()=>{try{await navigator.clipboard.writeText(last.md);toast('تم النسخ');}catch(e){}};
  $('#bPdf').onclick=()=>savePDF();$('#bShare').onclick=()=>{if(window.__pdf)navigator.share({files:[window.__pdf],title:'ZIZO AI'}).catch(()=>{});};$('#bPrint').onclick=()=>print();
  $('#bSpeak').onclick=()=>Aud.start();$('#pPlay').onclick=()=>Aud.start();$('#pPause').onclick=()=>Aud.pause();$('#pStop').onclick=()=>Aud.stop();}
function showOut(title,text,save=true){last={md:text,title};$('#outTitle').textContent=title;$('#outBody').innerHTML=md(text);$('#out').hidden=false;$('#out').scrollIntoView({behavior:'smooth'});
  if(save){const h=ls.get('zh',[]);h.unshift({t:title,m:text,d:Date.now()});ls.set('zh',h.slice(0,30));}}
const showErr=(m,retry)=>{const e=$('#err');e.textContent=m;e.hidden=!m;if(m&&retry){const b=document.createElement('button');b.className='go';b.textContent='إعادة المحاولة';b.style.marginTop='10px';b.onclick=retry;e.appendChild(b);}};
async function run(title,system,prompt,fl,wait){showErr('');if(!fl.length&&!prompt.trim())return showErr('ضيف ملف أو اكتب نص الأول.');
  busy(true,wait);try{let first=1;const t=await ask(system,parts(prompt,fl),false,x=>{if(first){first=0;busy(false);$('#outTitle').textContent=title;$('#out').hidden=false;$('#out').scrollIntoView({behavior:'smooth'});}$('#outBody').innerHTML=md(x);});showOut(title,t);addXP(10,'gen');}catch(e){showErr(e.message,()=>run(title,system,prompt,fl,wait));}finally{busy(false);}}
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
V.sheet=()=>{app.innerHTML=hint('حل الشيتات','٣ خطوات: الحالة، الشيت الفاضي، وأنا أرجعلك نفس الشيت متملي وجاهز PDF.')+`
<div class="steps"><div class="step"><div class="sn1">1</div><div class="sb"><h3>الحالة</h3><p>اكتب الحالة أو ارفع صورة/PDF ليها</p>
 <textarea id="c" rows="4" placeholder="اكتب الحالة هنا..."></textarea>${uploader('f1','ارفع ملف الحالة')}</div></div>
<div class="step"><div class="sn1">2</div><div class="sb"><h3>الشيت الفاضي</h3><p>ارفع الشيت زي ما هو، هرجعه بنفس الأقسام والجداول وإجاباتك جواه</p>
 <textarea id="s" rows="3" placeholder="أو اكتب أسئلة الشيت هنا..."></textarea>${uploader('f2','ارفع الشيت')}</div></div>
<div class="step"><div class="sn1">3</div><div class="sb"><h3>حل</h3><button class="go" id="go">حل الشيت وطلّعه PDF</button><p class="sm">لو الملفات كبيرة اكتب أرقام الصفحات في الخانة فوق الزرار. الرد غالبا بياخد من 30 ثانية لدقيقتين، ولو عدّى دقيقتين هوقفه وأخليك تعيد.</p></div></div></div>`+outBlock();bindUp();bindOut();
 $('#go').onclick=async()=>{const cs=$('#c').value,sh=$('#s').value;showErr('');
  if(!files.f1.length&&!cs.trim())return showErr('ضيف الحالة (نص أو ملف).');if(!files.f2.length&&!sh.trim())return showErr('ضيف الشيت (نص أو ملف).');
  const p=`المطلوب: حل الشيت التمريضي بناء على حالة المريض.\n\nالحالة (نص): ${cs||'(في الملفات المرفقة، أول الملفات هي الحالة)'}\n\nالشيت (نص): ${sh||'(في الملفات المرفقة، آخر الملفات هي الشيت)'}\n\nالتعليمات: أعد إنتاج الشيت بنفس هيكله وترتيب أقسامه وعناوينه وأعمدة جداوله وبنفس لغته (لو الشيت إنجليزي اكتب الإجابات بالإنجليزي، ولو عربي اكتب بالعربي) واملا كل قسم وكل خانة في الشيت من غير ما تسيب حاجة فاضية، بأسلوب تعليمي وتفكير إكلينيكي مبني على الحالة ونوع المرض (أسباب، علامات، تحاليل، أدوية ودواعيها، رعاية تمريضية وسببها). المعلومات اللي في الحالة اكتبها زي ما هي، واللي مش مذكورة وبتتوقع من المرض اكتبها بعبارة قصيرة وحط جنبها "(متوقع حسب المرض)". متخترعش أرقام أو قيم تحاليل مش في الحالة، واكتب "-" بس لو الخانة مش منطقية للحالة. خانات اسم الطالب والمشرف والسكشن والجروب سيبها فاضية. اكتب القيم اللي ملاتها بين ** ** عشان تطلع بولد، وخلي كل خانة مختصرة ومباشرة. لو خانة فيها عناصر فرعية اكتبها سطر لكل عنصر بالشكل "- Temp: **36.9**". رجّع JSON فقط بالشكل: {"title":"عنوان الشيت","subtitle":"عنوان فرعي","sections":[{"type":"fields","blank":true,"fields":[{"label":"Student Name:","value":""}]},{"heading":"عنوان القسم","type":"fields","fields":[{"label":"Patient Name:","value":"**القيمة**"}]},{"type":"box","text":"Diagnosis: **...**"},{"heading":"عنوان القسم","type":"table","columns":["عمود1","عمود2"],"rows":[["","خلية"]]},{"heading":"عنوان القسم","type":"box","text":"**عنوان فرعي**\n- بند: -"}]}`;
  const go=async()=>{showErr('');busy(true,'بجهز الشيت...');let n=0;
   try{const t=await ask(BASE+' بتحل شيتات التمريض (تقييم، تشخيصات تمريضية NANDA، أهداف، تدخلات، تقييم) بدقة، وبترجع JSON فقط.',parts(p,[...files.f1,...files.f2]),true,x=>{n=x.length;setStage('الرد بيتكتب... '+n+' حرف');});
    let j;try{j=JSON.parse(t.replace(/^\s*```(?:json)?|```\s*$/g,'').trim());}catch(e){j=null;}
    if(!j||!Array.isArray(j.sections)){showOut('حل الشيت',t);addXP(10,'gen');return;}
    const md=sheetMD(j);last={md,title:j.title||'حل الشيت'};$('#pgst').textContent='@page{size:A4;margin:16mm 14mm 18mm;@bottom-left{content:"'+String((j.title||'')+(j.subtitle?' — '+j.subtitle:'')).replace(/["\\\n]/g,' ')+'";font:10px sans-serif;color:#7a88a3}@bottom-right{content:"Page "counter(page)" / "counter(pages);font:10px sans-serif;color:#7a88a3}}';$('#outTitle').textContent=last.title;$('#outBody').innerHTML=sheetHTML(j);$('#out').hidden=false;$('#out').scrollIntoView({behavior:'smooth'});
    const h=ls.get('zh',[]);h.unshift({t:last.title,m:md,d:Date.now()});ls.set('zh',h.slice(0,30));addXP(10,'gen');toast('الشيت جاهز. اضغط PDF للتحميل');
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
async function askJSON(system,prompt,fl,wait){busy(true,wait);try{let t=await ask(system,parts(prompt,fl),true);t=t.replace(/^```json|```$/g,'').trim();const j=JSON.parse(t);return j;}finally{busy(false);}}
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
    el.innerHTML=`<div class="card fin"><div class="big">${sc}/${qs.length}</div><p>${sc/qs.length>=.8?'ممتاز يا دكتور':sc/qs.length>=.5?'كويس، راجع الغلط':'محتاج مراجعة تاني'}</p><button class="go" id="again">اختبار جديد</button></div>`;$('#again').onclick=()=>go('quiz');return;}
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
 $$('.hrow').forEach(b=>b.onclick=()=>{const x=h[+b.dataset.i];showOut(x.t,x.m,false);});const c=$('#clr');if(c)c.onclick=()=>{ls.set('zh',[]);V.hist();};};
go('home');

['ze'].forEach(k=>localStorage.removeItem(k));if((localStorage.zt||'').length>1)localStorage.zt='';
if(API&&!cfg().key&&!dtok())ensureTok().catch(()=>{});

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
