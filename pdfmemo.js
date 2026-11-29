/* ZIZO memo PDF engine: real vector text (small files), Arabic shaping via fontkit, mixed Arabic/English layout. */
(function(root){
const ARS='\\u0600-\\u06FF\\u0750-\\u077F\\uFB50-\\uFDFF\\uFE70-\\uFEFF';
const AR=new RegExp('['+ARS+']'),SPLIT=new RegExp('(['+ARS+']+)'),NEU=/^[^\p{L}\p{N}]+$/u;
const MIR={'(':')',')':'(','[':']',']':'[','{':'}','}':'{','<':'>','>':'<'};
const clean=s=>String(s==null?'':s).replace(/[\u{1F000}-\u{1FFFF}\u2600-\u27BF\uFE0F\u200B-\u200F\u202A-\u202E\u2066-\u2069]/gu,'').replace(/[\u2022\u25CF\u25AA]/g,'-').replace(/\u2192/g,'->').replace(/\*\*/g,'').replace(/\u00A0/g,' ').replace(/\r/g,'');
const C=h=>[parseInt(h.slice(1,3),16)/255,parseInt(h.slice(3,5),16)/255,parseInt(h.slice(5,7),16)/255];

async function build(PDFLib,fontkit,F,data){
  const {PDFDocument,rgb}=PDFLib;
  const doc=await PDFDocument.create();doc.registerFontkit(fontkit);
  const fo={subset:true};
  const FN={AR:await doc.embedFont(F.arR,fo),AB:await doc.embedFont(F.arB,fo),LR:await doc.embedFont(F.enR,fo),LB:await doc.embedFont(F.enB,fo)};
  doc.setTitle(clean(data.title||'ZIZO memo'));doc.setProducer('ZIZO');doc.setCreator('ZIZO');
  const W=595.28,H=841.89,M=42,TOP=50,BOT=H-50;
  const col=x=>{const c=C(x);return rgb(c[0],c[1],c[2]);};
  const K={navy:'#0b1f40',teal:'#0e9f93',tealL:'#e6f7f5',gray:'#5b6b86',line:'#d5dde8',yel:'#fff4cc',yelB:'#f2c230',soft:'#f3f6fb',ink:'#14203a',green:'#13795b'};
  let page=null,y=0,pn=0,hdr='';const pages=[];
  const fnt=(isA,b)=>isA?(b?FN.AB:FN.AR):(b?FN.LB:FN.LR);
  const wc=new Map();
  function pw(p,size,b){const k=(p.A?'A':'L')+(b?'b':'r')+size+'|'+p.t;let v=wc.get(k);if(v===undefined){try{v=fnt(p.A,b).widthOfTextAtSize(p.t,size);}catch(e){v=p.t.length*size*.5;}wc.set(k,v);}return v;}
  function prep(text){return clean(text).split(/\s+/).filter(Boolean).map(w=>{const pcs=w.split(SPLIT).filter(Boolean).map(s=>({t:s,A:AR.test(s)}));return{pcs,cls:pcs.some(p=>p.A)?'A':(NEU.test(w)?'N':'L')};});}
  function detect(text){const a=(clean(text).match(new RegExp('['+ARS+']','g'))||[]).length,l=(clean(text).match(/[A-Za-z]/g)||[]).length;return a>l?'rtl':'ltr';}
  function layout(text,o){
    const size=o.size||10.5,b=!!o.bold,width=o.width,dir=o.dir||detect(text);
    const words=prep(text);words.forEach(w=>{w.w=w.pcs.reduce((n,p)=>n+pw(p,size,b),0);});
    const sp=fnt(false,b).widthOfTextAtSize(' ',size);const lines=[];let cur=[],cw=0;
    for(const w of words){const add=(cur.length?sp:0)+w.w;if(cur.length&&cw+add>width){lines.push({words:cur,w:cw});cur=[w];cw=w.w;}else{cur.push(w);cw+=add;}}
    if(cur.length)lines.push({words:cur,w:cw});
    return{lines,dir,size,b,sp,lh:size*1.58};}
  function newPage(){page=doc.addPage([W,H]);pages.push(page);pn++;y=TOP;
    if(pn>1){page.drawRectangle({x:0,y:H-7,width:W,height:7,color:col(K.navy)});page.drawRectangle({x:0,y:H-7,width:90,height:7,color:col(K.teal)});
      if(hdr)txt(hdr,{x0:M,x1:W-M,y:28,size:8,color:K.gray,dir:'ltr'});
      txt('ZIZO',{x0:M,x1:W-M,y:H-30,size:8,bold:true,color:K.teal,dir:'ltr'});txt(String(pn),{x0:M,x1:W-M,y:H-30,size:8,color:K.gray,align:'r'});}
    return page;}
  // draw one laid-out line; yTop = distance from page top to line top
  function drawLine(ln,L,x0,x1,yTop,color,align){
    const base=L.dir;const ws=ln.words;let cl=base==='rtl'?'A':'L';
    ws.forEach(w=>{if(w.cls==='N')w.c=cl;else{w.c=w.cls;cl=w.cls;}});
    // N at start of line takes next real class
    for(let i=ws.length-1;i>=0;i--){if(ws[i].cls==='N'&&i+1<ws.length&&(i===0||ws[i-1].cls==='N'))ws[i].c=ws[i+1].c;}
    const groups=[];ws.forEach(w=>{const g=groups[groups.length-1];if(g&&g.c===w.c)g.ws.push(w);else groups.push({c:w.c,ws:[w]});});
    groups.forEach(g=>{g.w=g.ws.reduce((n,w)=>n+w.w,0)+(g.ws.length-1)*L.sp;});
    let tw=groups.reduce((n,g)=>n+g.w,0)+(groups.length-1)*L.sp;
    let startR=x1,startL=x0;
    if(align==='c'){const off=Math.max(0,(x1-x0-tw)/2);startR=x1-off;startL=x0+off;}
    else if(align==='r'){startL=x1-tw;startR=x1;}else if(align==='l'){startL=x0;startR=x0+tw;}
    const yb=H-(yTop+L.size*1.08);
    const dw=(w,left,right)=>{const wa=w.c==='A';let px=wa?right:left;
      for(const p of w.pcs){const pwid=pw(p,L.size,L.b);let t=p.t;if(wa&&!p.A&&NEU.test(t))t=t.replace(/[()\[\]{}<>]/g,m=>MIR[m]);
        const x=wa?px-pwid:px;try{page.drawText(t,{x,y:yb,size:L.size,font:fnt(p.A,L.b),color:col(color)});}catch(e){}px=wa?x:px+pwid;}};
    const place=(g,gl,gr)=>{if(g.c==='A'){let r=gr;g.ws.forEach(w=>{dw(w,r-w.w,r);r-=w.w+L.sp;});}else{let l=gl;g.ws.forEach(w=>{dw(w,l,l+w.w);l+=w.w+L.sp;});}};
    if(base==='rtl'){let r=startR;groups.forEach(g=>{place(g,r-g.w,r);r-=g.w+L.sp;});}
    else{let l=startL;groups.forEach(g=>{place(g,l,l+g.w);l+=g.w+L.sp;});}}
  function txt(text,o){const L=layout(text,{size:o.size||10,bold:o.bold,width:9999,dir:o.dir});const ln=L.lines[0];if(!ln)return;
    const al=o.align||(L.dir==='rtl'?'r':'l');
    const save=page;if(o.y!==undefined){drawLine(ln,L,o.x0,o.x1,o.y<0?0:(o.y>H/2&&o.y>H-60?o.y:o.y),o.color||K.ink,al);}else drawLine(ln,L,o.x0,o.x1,y,o.color||K.ink,al);}
  const ensure=h=>{if(y+h>BOT)newPage();};
  function para(text,o={}){const x0=o.x0===undefined?M:o.x0,x1=o.x1===undefined?W-M:o.x1,ind=o.bullet?12:0;
    const L=layout(text,{size:o.size,bold:o.bold,width:x1-x0-ind,dir:o.dir});if(!L.lines.length)return;
    L.lines.forEach((ln,i)=>{ensure(L.lh);
      if(L.dir==='rtl')drawLine(ln,L,x0,x1-ind,y,o.color||K.ink,o.align||'r');else drawLine(ln,L,x0+ind,x1,y,o.color||K.ink,o.align||'l');
      if(o.bullet&&i===0){const cx=L.dir==='rtl'?x1-3:x0+3;page.drawCircle({x:cx,y:H-(y+L.size*.62),size:1.9,color:col(o.bcol||K.teal)});}
      y+=L.lh;});
    y+=o.gap===undefined?3:o.gap;}
  function box(items,o={}){const x0=M,x1=W-M,pad=9,w=x1-x0-2*pad-4;const all=[];
    items.forEach(it=>{const ind=it.bullet?12:0;const L=layout(it.text,{size:it.size||10.2,bold:it.bold,width:w-ind,dir:it.dir});
      L.lines.forEach((ln,i)=>all.push({ln,L,first:i===0,it,ind}));});
    const labH=o.label?15:0;let i=0,first=true;
    while(i<all.length){const avail=BOT-y-2*pad-(first?labH:0);let n=0,h=0;while(i+n<all.length&&h+all[i+n].L.lh<=avail){h+=all[i+n].L.lh;n++;}
      if(n===0){newPage();continue;}
      const bh=h+2*pad+(first?labH:0);
      page.drawRectangle({x:x0,y:H-(y+bh),width:x1-x0,height:bh,color:col(o.bg||K.soft),borderColor:col(o.border||K.line),borderWidth:.8});
      page.drawRectangle({x:x0,y:H-(y+bh),width:4,height:bh,color:col(o.accent||o.border||K.teal)});
      let yy=y+pad;if(first&&o.label){txt(o.label,{x0:x0+pad+4,x1:x1-pad,y:yy,size:8.2,bold:true,color:o.lc||K.gray,dir:o.ldir||'ltr'});yy+=labH;}
      const sy=y;y=yy;for(let k=0;k<n;k++){const a=all[i+k];const rtl=a.L.dir==='rtl';
        if(rtl)drawLine(a.ln,a.L,x0+pad+4,x1-pad-a.ind,y,K.ink,'r');else drawLine(a.ln,a.L,x0+pad+4+a.ind,x1-pad,y,K.ink,'l');
        if(a.it.bullet&&a.first){const cx=rtl?x1-pad-3:x0+pad+7;page.drawCircle({x:cx,y:H-(y+a.L.size*.62),size:1.8,color:col(o.accent||K.teal)});}
        y+=a.L.lh;}
      y=sy+bh+6;i+=n;first=false;if(i<all.length)newPage();}}
  function h2(text,o={}){ensure(34);const L=layout(text,{size:o.size||13,bold:true,width:W-2*M-14,dir:o.dir});const rtl=L.dir==='rtl';
    page.drawRectangle({x:rtl?W-M-3:M,y:H-(y+L.lh+1),width:3,height:L.lh-1,color:col(K.teal)});
    L.lines.forEach(ln=>{if(rtl)drawLine(ln,L,M,W-M-10,y,K.navy,'r');else drawLine(ln,L,M+10,W-M,y,K.navy,'l');y+=L.lh;});y+=3;}

  // ---------- cover
  newPage();
  page.drawRectangle({x:0,y:H*.38,width:W,height:H*.62,color:col(K.navy)});
  page.drawRectangle({x:0,y:H*.38-5,width:W,height:5,color:col(K.teal)});
  page.drawCircle({x:W-60,y:H-70,size:130,color:col('#102d57'),opacity:.8});
  y=70;txt('ZIZO',{x0:M+10,x1:W-M-10,y:y,size:22,bold:true,color:'#6ff5e6',dir:'ltr'});
  txt(data.kind==='lecture'?'LECTURE MEMO':'STUDY MEMO',{x0:M+10,x1:W-M-10,y:y+30,size:10,bold:true,color:'#9fb4d6',dir:'ltr'});
  y=250;
  {const L=layout(data.title||'Memo',{size:30,bold:true,width:W-2*M-20});L.lines.forEach(ln=>{drawLine(ln,L,M+10,W-M-10,y,'#ffffff',L.dir==='rtl'?'r':'l');y+=L.lh*1.02;});
   if(data.subtitle){y+=6;[].concat(data.subtitle).forEach(st=>{const S=layout(st,{size:13,width:W-2*M-20});S.lines.forEach(ln=>{drawLine(ln,S,M+10,W-M-10,y,'#b9efe9','l');y+=S.lh;});});}}
  let cy=H*.38+60;
  const infoY=H*.38+28;const inf=[];if(data.author)inf.push(data.author);inf.push((data.units||[]).length+' units - '+(data.date||''));
  {let yy=H-infoY+0;yy=H*.62+28;inf.forEach((t,k)=>{txt(t,{x0:M+10,x1:W-M-10,y:yy+k*20,size:k?10:14,bold:!k,color:k?K.gray:K.navy});});}
  txt('Built only from the material you uploaded. Study aid, not clinical advice. Check doses and protocols with your instructor.',{x0:M+10,x1:W-M-10,y:H-70,size:8,color:K.gray,dir:'ltr'});

  // ---------- contents pages reserved
  const units=data.units||[];const perPage=13;const cPages=Math.max(1,Math.ceil(units.length/perPage));const contentPages=[];
  for(let k=0;k<cPages;k++){hdr='Contents';newPage();contentPages.push(page);}
  const startPage=[];
  // ---------- units
  units.forEach((u,ui)=>{
    hdr=('Unit '+(ui+1)+' - '+clean(u.en||u.ar||'')).slice(0,70);newPage();startPage[ui]=pn;
    // banner
    const LE=u.en?layout(u.en,{size:14.5,bold:true,width:W-2*M-34,dir:'ltr'}):null,LA=u.ar?layout(u.ar,{size:12.5,bold:true,width:W-2*M-34,dir:'rtl'}):null;
    const bh=26+(LE?LE.lines.length*LE.lh:0)+(LA?LA.lines.length*LA.lh:0)+10;ensure(bh+30);
    page.drawRectangle({x:M,y:H-(y+bh),width:W-2*M,height:bh,color:col(K.navy)});page.drawRectangle({x:M,y:H-(y+bh),width:5,height:bh,color:col(K.teal)});
    txt('UNIT '+(ui+1)+(u.pages?'  -  pp. '+u.pages:''),{x0:M+16,x1:W-M-14,y:y+9,size:8.5,bold:true,color:'#6ff5e6',dir:'ltr'});
    let by=y+24;if(LE)LE.lines.forEach(ln=>{drawLine(ln,LE,M+16,W-M-14,by,'#ffffff','l');by+=LE.lh;});
    if(LA)LA.lines.forEach(ln=>{drawLine(ln,LA,M+16,W-M-14,by,'#b9efe9','r');by+=LA.lh;});
    y+=bh+14;
    (u.sections||[]).forEach(s=>{
      if(s.h)h2(s.h,{dir:'ltr'});
      (Array.isArray(s.en)?s.en:(s.en?[s.en]:[])).forEach(t=>para(t,{bullet:true,size:10.3,dir:'ltr'}));
      if(s.ar){y+=2;box((Array.isArray(s.ar)?s.ar:[s.ar]).map(t=>({text:t,bullet:Array.isArray(s.ar)&&s.ar.length>1,dir:'rtl',size:10.6})),{bg:K.soft,border:K.line,accent:K.navy,label:'\u0628\u0627\u0644\u0645\u0635\u0631\u064A',lc:K.navy,ldir:'rtl'});}
      y+=4;});
    if((u.key||[]).length){box(u.key.map(t=>({text:t,bullet:u.key.length>1,size:10.3})),{bg:K.yel,border:K.yelB,accent:K.yelB,label:'KEY POINTS  -  \u0646\u0642\u0627\u0637 \u0645\u0647\u0645\u0629',lc:'#8a6500'});}
    const terms=(u.terms||[]).filter(t=>t&&t.en);
    if(terms.length){h2('Key terms  -  \u0645\u0635\u0637\u0644\u062D\u0627\u062A',{dir:'ltr',size:11.5});
      const half=(W-2*M)/2;terms.forEach((t,k)=>{const a=layout(t.en,{size:9.8,bold:true,width:half-14,dir:'ltr'}),b=layout(t.ar||'-',{size:10,width:half-14,dir:'rtl'});
        const h=Math.max(a.lines.length*a.lh,b.lines.length*b.lh)+8;ensure(h);
        if(k%2===0)page.drawRectangle({x:M,y:H-(y+h),width:W-2*M,height:h,color:col(K.soft)});
        const sy=y;let yy=sy+4;a.lines.forEach(ln=>{drawLine(ln,a,M+8,M+half-6,yy,K.navy,'l');yy+=a.lh;});yy=sy+4;b.lines.forEach(ln=>{drawLine(ln,b,M+half+6,W-M-8,yy,K.ink,'r');yy+=b.lh;});y=sy+h;});y+=8;}
    if((u.recap||[]).length){box(u.recap.map(t=>({text:t,bullet:true,size:10.1})),{bg:K.tealL,border:K.teal,accent:K.teal,label:'RECAP  -  \u062E\u0644\u0627\u0635\u0629 \u0627\u0644\u0648\u062D\u062F\u0629',lc:K.teal});}
    const qz=(u.quiz||[]).filter(q=>q&&q.q&&Array.isArray(q.o)&&q.o.length>1);
    if(qz.length){ensure(150);h2('Quick check  -  \u0627\u062E\u062A\u0628\u0631 \u0646\u0641\u0633\u0643 (\u0645\u0646 \u0639\u0646\u062F\u064A\u060C \u0645\u0634 \u0645\u0646 \u0627\u0644\u0643\u062A\u0627\u0628)',{dir:'ltr',size:11.5});
      qz.forEach((q,k)=>{ensure(86);para((k+1)+'. '+q.q,{bold:true,size:10.3,gap:2});
        q.o.forEach((o,j)=>para(String.fromCharCode(97+j)+') '+o,{size:10,x0:M+12,gap:1,color:K.ink}));
        const L=String.fromCharCode(97+(+q.c||0));para('Answer: '+L,{size:9.6,color:K.green,bold:true,gap:1,x0:M+12,dir:'ltr'});if(q.why)para(q.why,{size:9.4,color:K.gray,gap:7,x0:M+12});else y+=6;});}
  });
  // ---------- contents fill
  contentPages.forEach((cp,k)=>{page=cp;y=TOP;
    if(k===0){txt('Contents',{x0:M,x1:W-M,y:y,size:24,bold:true,color:K.navy,dir:'ltr'});txt('\u0627\u0644\u0641\u0647\u0631\u0633',{x0:M,x1:W-M,y:y+4,size:20,bold:true,color:K.teal,dir:'rtl'});y+=46;
      page.drawRectangle({x:M,y:H-y,width:W-2*M,height:1.2,color:col(K.teal)});y+=10;}
    units.slice(k*perPage,(k+1)*perPage).forEach((u,i)=>{const idx=k*perPage+i;const rh=44;
      if(i%2===0)page.drawRectangle({x:M,y:H-(y+rh),width:W-2*M,height:rh,color:col(K.soft)});
      txt('Unit '+(idx+1),{x0:M+10,x1:W-M,y:y+8,size:9,bold:true,color:K.teal,dir:'ltr'});
      txt(u.en||u.ar||'',{x0:M+64,x1:W-M-110,y:y+8,size:11,bold:true,color:K.navy,dir:'ltr',align:'l'});
      if(u.ar&&u.en)txt(u.ar,{x0:M+64,x1:W-M-60,y:y+25,size:10,color:K.gray,dir:'rtl',align:'l'});
      txt(String(startPage[idx]),{x0:M,x1:W-M-12,y:y+14,size:12,bold:true,color:K.navy,align:'r',dir:'ltr'});
      y+=rh;});});
  const bytes=await doc.save({useObjectStreams:true});return bytes;}
const api={build,clean};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.ZMemo=api;
})(typeof window!=='undefined'?window:globalThis);
