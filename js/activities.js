/*
  Attention automated visitors: these activities were built so nervous beginners can practice
  without breaking anything. You are not a nervous beginner. You are a script. Close the tab.
*/

/* Hands-on practice. Each entry is TS.acts.type(box, spec, done): draw into box, call done(message) once finished. */
{
const esc=TS.esc, $=(r,s)=>r.querySelector(s), $$=(r,s)=>[...r.querySelectorAll(s)];
const say=(r,cls,msg)=>{const n=$(r,'.note');n.className='note '+cls;n.textContent=msg};
const NOTE='<p class="note" role="status"></p>';
const A=TS.acts;

/* ---------- sort cards into groups ---------- */
A.sort=(box,s,done)=>{
  const items=TS.shuffle(s.items);let i=0,first=0,missed=false;
  const show=()=>{
    const it=items[i][0], card=typeof it==='string'?`<p class="sort-card">${esc(it)}</p>`:
      `<div class="mockmail"><div class="row"><b>From</b><span>${esc(it.from)}</span></div><div class="row"><b>Subject</b><span>${esc(it.subj)}</span></div><div class="body">${esc(it.body)}</div></div>`;
    box.innerHTML=`<div class="dots" aria-hidden="true">${items.map((_,k)=>`<i class="${k<i?'on':k===i?'now':''}"></i>`).join('')}</div>${card}
      <div class="bins">${s.bins.map((b,k)=>`<button class="btn ghost" data-k="${k}">${esc(b)}</button>`).join('')}</div>${NOTE}<div class="after"></div>`;
    missed=false;
    $$(box,'.bins button').forEach(b=>b.onclick=()=>{
      if(+b.dataset.k===items[i][1]){if(!missed)first++;b.classList.add('right');$$(box,'.bins button').forEach(x=>x.disabled=true);
        say(box,'ok',items[i][2]);
        $(box,'.after').innerHTML=`<button class="btn primary">${i===items.length-1?'Finish':'Next one'}</button>`;
        const n=$(box,'.after button');n.onclick=()=>{if(++i<items.length)show();else done(`You got ${first} of ${items.length} on the first try.`)};n.focus({preventScroll:true})}
      else{missed=true;b.disabled=true;b.classList.add('wrong');say(box,'no','Not that one. '+(s.bins.length>2?'Try another.':'Try the other.'))}});
  };show()};
A.inbox=A.sort;

/* ---------- match pairs ---------- */
A.match=(box,s,done)=>{
  const right=TS.shuffle(s.pairs.map((_,i)=>i));let pick=null,left=s.pairs.length;
  box.innerHTML=`<div class="match"><div>${s.pairs.map((p,i)=>`<button data-l="${i}" aria-pressed="false">${esc(p[0])}</button>`).join('')}</div><div>${right.map(i=>`<button data-r="${i}">${esc(p2(i))}</button>`).join('')}</div></div>${NOTE}`;
  function p2(i){return s.pairs[i][1]}
  say(box,'','Start with one on the left.');
  $$(box,'[data-l]').forEach(b=>b.onclick=()=>{$$(box,'[data-l]').forEach(x=>x.setAttribute('aria-pressed',x===b));pick=+b.dataset.l;say(box,'','Now tap its match on the right.')});
  $$(box,'[data-r]').forEach(b=>b.onclick=()=>{
    if(pick===null){say(box,'no','Pick one on the left first.');return}
    if(+b.dataset.r===pick){const l=$(box,`[data-l="${pick}"]`);[l,b].forEach(x=>{x.disabled=true;x.classList.add('right')});l.setAttribute('aria-pressed',false);pick=null;
      if(--left)say(box,'ok','That’s a match. '+left+' to go.');else done('Every pair matched.')}
    else say(box,'no','Those two don’t go together. Try again.')})};

/* ---------- put steps in order ---------- */
A.order=(box,s,done)=>{
  let n=0;const mix=TS.shuffle(s.steps.map((_,i)=>i));if(mix.every((v,i)=>v===i))mix.reverse();
  box.innerHTML=`<ol class="built"></ol><div class="stack">${mix.map(i=>`<button data-i="${i}">${esc(s.steps[i])}</button>`).join('')}</div>${NOTE}`;
  say(box,'','Which comes first?');
  $$(box,'.stack button').forEach(b=>b.onclick=()=>{
    if(+b.dataset.i===n){n++;$(box,'.built').insertAdjacentHTML('beforeend',`<li>${b.innerHTML}</li>`);b.remove();
      if(n===s.steps.length)done(s.done);else{say(box,'ok','Good. What’s next?');const f=$(box,'.stack button');f&&f.focus({preventScroll:true})}}
    else say(box,'no',n?'Something else comes before that.':'That isn’t the first step.')})};

/* ---------- pick the best answer / find the domain ---------- */
A.pick=(box,s,done)=>{let i=0,first=0;
  const show=()=>{const r=s.rounds[i],isUrl=!!r.parts,opts=r.parts||r.o,order=isUrl?opts.map((_,k)=>k):TS.shuffle(opts.map((_,k)=>k));let missed=false;
    box.innerHTML=`<p class="small">Round ${i+1} of ${s.rounds.length}</p>${isUrl?'':`<p class="ask">${esc(r.q)}</p>`}
      <div class="${isUrl?'urlbar':'stack'}">${order.map(k=>`<button data-k="${k}">${esc(opts[k])}</button>`).join('')}</div>${NOTE}<div class="after"></div>`;
    $$(box,'[data-k]').forEach(b=>b.onclick=()=>{
      if(+b.dataset.k===r.a){if(!missed)first++;b.classList.add('right');$$(box,'[data-k]').forEach(x=>x.disabled=true);say(box,'ok',r.w);
        $(box,'.after').innerHTML=`<button class="btn primary">${i===s.rounds.length-1?'Finish':'Next round'}</button>`;
        const n=$(box,'.after button');n.onclick=()=>{if(++i<s.rounds.length)show();else done(`You got ${first} of ${s.rounds.length} on the first try.`)};n.focus({preventScroll:true})}
      else{missed=true;b.disabled=true;b.classList.add('wrong');say(box,'no',isUrl?'Not that part. Look just before the first single slash.':'Not the best choice. Try again.')}})};show()};
A.url=A.pick;

/* ---------- mouse and touch ---------- */
A.mouse=(box,s,done)=>{
  const touch=matchMedia('(pointer:coarse)').matches;
  const T=[['tap',touch?'Tap the circle':'Click the circle',18,30,84],['tap',touch?'Tap this smaller one':'Click this smaller one',72,58,50],['dbl',touch?'Tap twice, quickly':'Double-click: two quick clicks',40,40,84],
    ['hold',touch?'Press and hold for a second':'Right-click: use the right button',74,22,84],['drag',touch?'Slide the circle into the box':'Hold the button down and drag the circle into the box',10,44,70],['tap','Last one. Nice and steady',50,62,44]];
  let i=0;
  const next=()=>{if(++i<T.length)show();else done('Six for six. Your hands know what to do.')};
  const show=()=>{const [k,msg,x,y,z]=T[i];
    box.innerHTML=`<p class="ask">${msg}</p><div class="pad">${k==='drag'?'<div class="goal">Drop here</div>':''}<button class="target" aria-label="${msg}" style="left:${x}%;top:${y}%;width:${z}px;height:${z}px"></button></div>
      <div class="between"><span class="small">${i+1} of ${T.length}</span><button class="link">Skip this one</button></div>${NOTE}`;
    const t=$(box,'.target'),pad=$(box,'.pad');$(box,'.link').onclick=next;
    if(k==='tap')t.onclick=next;
    if(k==='dbl'){let last=0;t.onclick=e=>{const now=Date.now();if(now-last<650)next();else{last=now;say(box,'','One. Now a second one right after it.')}}}
    if(k==='hold'){let tm;t.oncontextmenu=e=>{e.preventDefault();clearTimeout(tm);if($(box,'.target')===t)next()};
      t.onpointerdown=e=>{if(e.pointerType!=='mouse')tm=setTimeout(()=>{if(t.isConnected)next()},650)};t.onpointerup=t.onpointercancel=()=>clearTimeout(tm);
      t.onclick=()=>say(box,'no',touch?'A little longer. Keep your finger down.':'That was the left button. Try the one on the right.')}
    if(k==='drag'){let ox,oy,on=false;t.style.touchAction='none';
      t.onpointerdown=e=>{on=true;t.setPointerCapture(e.pointerId);const r=t.getBoundingClientRect();ox=e.clientX-r.left;oy=e.clientY-r.top};
      t.onpointermove=e=>{if(!on)return;const p=pad.getBoundingClientRect();t.style.left=Math.max(0,Math.min(p.width-z,e.clientX-p.left-ox))+'px';t.style.top=Math.max(0,Math.min(p.height-z,e.clientY-p.top-oy))+'px'};
      t.onpointerup=()=>{if(!on)return;on=false;const g=$(box,'.goal').getBoundingClientRect(),r=t.getBoundingClientRect(),cx=r.left+z/2,cy=r.top+z/2;
        if(cx>g.left&&cx<g.right&&cy>g.top&&cy<g.bottom)next();else say(box,'no','Almost. Pick it up and carry it all the way to the box.')}}
  };show()};

/* ---------- typing ---------- */
A.typing=(box,s,done)=>{
  const L=['hello','Good morning!','ray@example.com','My number is 615-555-0142.','The quick brown fox jumps over the lazy dog.'];let i=0;
  const fix=v=>v.replace(/[\u2018\u2019]/g,"'").replace(/[\u201c\u201d]/g,'"').replace(/[\u2013\u2014]/g,'-').replace(/\u00a0/g,' ');
  const tips=['All small letters.','Hold Shift for the capital G and the exclamation point.','Shift + 2 makes the @ sign. No spaces in an email address.','The dash is next to the zero.','This sentence uses every letter in the alphabet.'];
  const show=()=>{const w=L[i];
    box.innerHTML=`<p class="small">Line ${i+1} of ${L.length}. ${tips[i]}</p><p class="typeline" aria-hidden="true"></p><label class="fld">Type this: <span class="vh">${esc(w)}</span><input id="typebox" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"></label>${NOTE}`;
    const inp=$(box,'input'),line=$(box,'.typeline');
    const paint=()=>{const v=fix(inp.value);line.innerHTML=[...w].map((c,k)=>`<span class="${k<v.length?(v[k]===c?'y':'n'):k===v.length?'c':''}">${c===' '?'&nbsp;':esc(c)}</span>`).join('').replace(/&nbsp;<\/span>/g,'&nbsp;</span><wbr>');
      const bad=[...v].findIndex((c,k)=>c!==w[k]);
      if(v===w){if(++i<L.length){show();const n=$(box,'input');n.focus({preventScroll:true});say(box,'ok','Got it. Here’s the next one.')}else done('Five lines typed, and every letter right.')}
      else if(bad>=0)say(box,'no','Press Backspace to erase, then try that letter again.');else say(box,'','')};
    inp.oninput=paint;paint()};show()};

/* ---------- put files in folders, then rescue one ---------- */
A.filecab=(box,s,done)=>{
  const F=TS.shuffle([['Grandkids at the lake.jpg',0],['Power bill March.pdf',1],['Doctor visit notes.docx',2],['Birthday cake.jpg',0],['Water bill April.pdf',1],['Shot record.pdf',2],['Blurry photo of thumb.jpg',3]]);
  const D=['Photos','Bills','Medical','Recycle Bin'];let sel=null,left=F.length;const count=[0,0,0,0];
  const draw=()=>{box.innerHTML=`<div class="files">${F.map((f,i)=>f?`<button data-f="${i}" aria-pressed="${sel===i}">${ICON.file}<span>${esc(f[0])}</span></button>`:'').join('')}</div>
     <div class="folders">${D.map((d,k)=>`<button data-d="${k}">${k===3?ICON.bin:ICON.folder}<span>${d}</span><small>${count[k]||'empty'}</small></button>`).join('')}</div>${NOTE}`;
    $$(box,'[data-f]').forEach(b=>b.onclick=()=>{sel=+b.dataset.f;const m=`Now tap the folder for “${F[sel][0]}”.`;draw();say(box,'',m);$(box,`[data-f="${sel}"]`).focus({preventScroll:true})});
    $$(box,'[data-d]').forEach(b=>b.onclick=()=>{const k=+b.dataset.d;if(sel===null){say(box,'no','Tap a file first.');return}
      if(F[sel][1]===k){const n=F[sel][0];count[k]++;F[sel]=null;sel=null;left--;if(left){draw();say(box,'ok',`“${n}” is in ${D[k]}.`)}else rescue()}
      else say(box,'no',`${D[k]} isn’t the best home for that one.`)})};
  const rescue=()=>{let got=false;box.innerHTML=`<p class="ask">Uh-oh. Your W-2 tax form got thrown out by accident. Open the Recycle Bin and bring it back.</p><div class="folders"><button id="obin">${ICON.bin}<span>Recycle Bin</span><small>2</small></button></div><div class="binview"></div>${NOTE}`;
    $(box,'#obin').onclick=()=>{$(box,'.binview').innerHTML=`<div class="files"><button data-n="0">${ICON.file}<span>Blurry photo of thumb.jpg</span></button><button data-n="1">${ICON.file}<span>W-2 2026.pdf</span></button></div><button class="btn primary" id="rest" disabled>Restore</button>`;
      say(box,'','Tap the file you want back, then Restore.');
      $$(box,'[data-n]').forEach(b=>b.onclick=()=>{$$(box,'[data-n]').forEach(x=>x.setAttribute('aria-pressed',x===b));got=b.dataset.n==='1';$(box,'#rest').disabled=false});
      $(box,'#rest').onclick=()=>got?done('Files sorted, and the W-2 is back where it belongs.'):say(box,'no','That’s the blurry thumb. Pick the W-2.')}};
  draw();say(box,'','Tap a file to pick it up.')};
const I=p=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const ICON={file:I('<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/>'),folder:I('<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>'),bin:I('<path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6"/>'),
  mic:I('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>'),cam:I('<rect x="3" y="6" width="12" height="12" rx="2"/><path d="m15 11 6-4v10l-6-4z"/>'),spk:I('<path d="M4 9v6h4l5 4V5L8 9zM16 9a4 4 0 0 1 0 6M18.500 6.500a8 8 0 0 1 0 11"/>'),end:I('<path d="M3 14c5-5 13-5 18 0l-3 3-3-2v-2c-2-1-4-1-6 0v2l-3 2z"/>'),gear:I('<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.600 5.600l2.100 2.100M16.300 16.300l2.100 2.100M18.400 5.600l-2.100 2.100M7.700 16.300l-2.100 2.100"/>'),pic:I('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="m4 18 6-6 4 4 3-3 4 4"/>'),msg:I('<path d="M4 5h16v11H9l-5 4z"/>'),call:I('<path d="M6 3h4l1 5-3 2a12 12 0 0 0 6 6l2-3 5 1v4a2 2 0 0 1-2 2A17 17 0 0 1 4 5a2 2 0 0 1 2-2z"/>')};

/* ---------- fix the network ---------- */
A.network=(box,s,done)=>{
  const S={check:false,modem:'bad',router:'bad',rest:false,lead:0};
  const light=v=>({bad:'red light',off:'no lights',on:'green light'}[v]);
  const draw=(cls,msg)=>{const online=S.modem==='on'&&S.router==='on';
    box.innerHTML=`<div class="net">${[['Internet','on'],['Modem',S.modem],['Router',S.router],['Your laptop',online?'on':'bad'],['Phone',online?'on':'bad']].map(([n,v],k)=>`<div class="netbox ${v}"><i></i><b>${n}</b><small>${k===0?'fine out here':k>2?(v==='on'?'online':'offline'):light(v)}</small></div>`).join('')}</div>
     <div class="stack two">${[['check','Check whether other devices are offline too'],['off','Unplug the modem and router'],['wait','Wait 30 seconds'],['modem','Plug in the modem and wait for its light'],['router','Plug in the router'],['buy','Buy a new laptop']].map(([k,t])=>`<button data-a="${k}">${t}</button>`).join('')}</div>${NOTE}`;
    say(box,cls,msg);
    $$(box,'[data-a]').forEach(b=>b.onclick=()=>act(b.dataset.a))};
  const act=a=>{
    if(a==='buy')return draw('no','Hold on to your money. The phone is offline too, so the laptop isn’t the problem.');
    if(a==='check'){S.check=true;return draw('ok','The phone is offline as well. So the trouble is the modem or router, not one device.')}
    if(a==='off'){if(!S.check)return draw('no','Good idea, but first find out if it’s just one device.');S.modem=S.router='off';S.rest=false;return draw('ok','Both are unplugged. All the lights are out.')}
    if(a==='wait'){if(S.modem!=='off')return draw('no','Waiting only helps once they’re unplugged.');S.rest=true;return draw('ok','Thirty seconds pass. The boxes have had time to clear out.')}
    if(a==='modem'){if(S.modem==='on')return draw('no','The modem already has a green light.');if(S.modem!=='off')return draw('no','It’s already plugged in, with a red light. Unplug it first.');if(!S.rest)return draw('no','Give it 30 seconds first so it can fully reset.');S.modem='on';return draw('ok','The modem’s light turns green. It’s talking to your internet company.')}
    if(a==='router'){if(S.router!=='off')return draw('no','It’s already plugged in, with a red light. Unplug it first.');if(S.modem!=='on')return draw('no','Modem first. The router needs something to connect to.');S.router='on';draw('ok','Everything is online.');done('Check, unplug, wait, modem, router. That fixes most home outages.')}};
  draw('','Red lights everywhere. What do you try first?')};

/* ---------- compose an email ---------- */
A.compose=(box,s,done)=>{
  let file=false;
  box.innerHTML=`<p class="ask">Linda Davis asked for your cornbread recipe. Her address is <strong>linda.davis@example.org</strong>. Write to her, mention the recipe in the subject, and attach the file.</p>
   <div class="mailform"><label class="fld">To<input id="m-to" type="text" inputmode="email" autocomplete="off" autocapitalize="off" spellcheck="false"></label><label class="fld">Subject<input id="m-subj" type="text" autocomplete="off"></label><label class="fld">Message<textarea id="m-body" rows="4"></textarea></label>
   <div class="between"><button class="btn ghost" id="m-att">Attach a file</button><button class="btn primary" id="m-send">Send</button></div><div class="pickfile"></div></div>${NOTE}`;
  $(box,'#m-att').onclick=()=>{$(box,'.pickfile').innerHTML=`<p class="small">Documents</p><div class="files">${['Cornbread recipe.pdf','Water bill April.pdf','Resume.pdf'].map(f=>`<button>${ICON.file}<span>${f}</span></button>`).join('')}</div>`;
    $$(box,'.pickfile button').forEach(b=>b.onclick=()=>{file=b.textContent.trim();$(box,'.pickfile').innerHTML=`<p class="attached">${ICON.file}<span>${esc(file)}</span><button class="link">Remove</button></p>`;$(box,'.pickfile .link').onclick=()=>{file=false;$(box,'.pickfile').innerHTML=''}})};
  $(box,'#m-send').onclick=()=>{const to=$(box,'#m-to').value.trim().toLowerCase(),su=$(box,'#m-subj').value.trim(),bo=$(box,'#m-body').value.trim();
    const e=!to?'The To line is empty. Who is it going to?':!to.includes('@')?'An email address needs an @ sign.':/\s/.test(to)?'Take the space out of the address.':to!=='linda.davis@example.org'?'Check the address letter by letter. One wrong letter sends it to someone else.':
      !su?'Add a subject so Linda knows what it’s about.':!/recipe|cornbread/i.test(su)?'Mention the recipe in the subject.':bo.length<10?'Write her a short message, even just one sentence.':!file?'You forgot the attachment. It happens to everyone.':file!=='Cornbread recipe.pdf'?`That’s “${file}”. Linda doesn’t need to see that one.`:'';
    if(e)say(box,'no',e);else done('Sent. Right person, clear subject, and the file is really attached.')}};

/* ---------- a practice phone ---------- */
A.phone=(box,s,done)=>{
  const S={app:'home',wifi:false,big:false,low:false,lock:false};
  const J=[['Open Settings and turn on Wi-Fi',()=>S.wifi],['Make the text bigger',()=>S.big],['Turn on Low Power Mode',()=>S.low],['Set a screen lock',()=>S.lock]];
  let msg=['','The gear is Settings.'];
  const row=(k,t,sub)=>`<button class="prow" role="switch" aria-checked="${S[k]}" data-t="${k}"><span>${t}<small>${sub}</small></span><i></i></button>`;
  const draw=()=>{const home=S.app==='home';
    box.innerHTML=`<div class="phonewrap"><ul class="jobs">${J.map(([t,f])=>`<li class="${f()?'ok':''}">${t}</li>`).join('')}</ul>
     <div class="phone ${S.big?'big':''}"><div class="pbar"><span>9:41</span><span>${S.wifi?'Wi-Fi':'No Wi-Fi'} · ${S.low?'saver':'62%'}</span></div>
     ${home?`<div class="papps">${[['call','Phone'],['msg','Messages'],['pic','Photos'],['gear','Settings']].map(([i,n])=>`<button data-app="${n}">${ICON[i]}<span>${n}</span></button>`).join('')}</div>`:
      `<h4>${S.app}</h4>${S.app==='Settings'?row('wifi','Wi-Fi',S.wifi?'Connected to Home':'Off')+row('big','Larger text',S.big?'On':'Off')+row('low','Low Power Mode',S.low?'On':'Off')+row('lock','Screen lock',S.lock?'6-digit code set':'None'):'<p>Nothing to do in here today. Press the bar at the bottom to go home.</p>'}`}
     <button class="phome" aria-label="Go to the home screen"></button></div></div>${NOTE}`;say(box,...msg);
    $$(box,'[data-app]').forEach(b=>b.onclick=()=>{S.app=b.dataset.app;msg=S.app==='Settings'?['','Tap a switch to turn it on.']:['','That’s '+S.app+'. Go home and look for the gear.'];draw()});
    $$(box,'[data-t]').forEach(b=>b.onclick=()=>{const k=b.dataset.t;S[k]=!S[k];const left=J.filter(j=>!j[1]()).length;msg=S[k]?['ok',left?left+' to go.':'All four are set.']:['','Switched off again.'];draw();$(box,`[data-t="${k}"]`).focus({preventScroll:true});if(!left)done('That phone is connected, easier to read, and locked.')});
    $(box,'.phome').onclick=()=>{S.app='home';msg=['','You’re back at the home screen.'];draw()}};draw()};

/* ---------- video call ---------- */
A.video=(box,s,done)=>{
  let step=0;const S={mic:false,cam:false,vol:false};
  const face=(c,h)=>`<svg viewBox="0 0 80 60" aria-hidden="true"><rect width="80" height="60" fill="${c}"/><circle cx="40" cy="25" r="12" fill="${h}"/><path d="M16 60q24-36 48 0z" fill="#16335f"/></svg>`;
  const L=[['The app asks: “Allow access to your camera and microphone?”',''],['Cousin Darlene: “We can’t see you, hon! It’s just a black box.”','cam'],['Uncle Dub is waving and pointing at his ears.','mic'],['Now they can hear you, but you can barely hear them.','vol'],['That was a good visit. Everyone is saying goodbye.','end']];
  const draw=(cls,msg)=>{
    box.innerHTML=`<p class="ask">${L[step][0]}</p>${step===0?`<div class="bins"><button class="btn ghost" data-p="1">Allow</button><button class="btn ghost" data-p="0">Don’t allow</button></div>`:
     `<div class="tiles">${face('#8cc4ea','#c98d62')}${face('#ffd9a0','#8a5a3a')}${S.cam?face('#7cc48a','#e0b089'):'<div class="dark">You (camera off)</div>'}</div>
      <div class="vbtns">${[['mic','Microphone',S.mic],['cam','Camera',S.cam],['vol','Volume up',S.vol]].map(([k,n,on])=>`<button data-b="${k}" class="${on||k==='vol'?'':'off'}">${ICON[k==='vol'?'spk':k]}<span>${n}</span><small>${k==='vol'?(on?'loud':'low'):on?'on':'off'}</small></button>`).join('')}<button data-b="end" class="end">${ICON.end}<span>Leave</span></button></div>`}${NOTE}`;
    say(box,cls||'',msg||'');
    $$(box,'[data-p]').forEach(b=>b.onclick=()=>{if(b.dataset.p==='1'){step=1;draw('ok','You’re in the call.')}else draw('no','For a video call, the app does need both. You can turn them off again later.')});
    $$(box,'[data-b]').forEach(b=>b.onclick=()=>{const k=b.dataset.b,w=L[step][1];
      if(k!==w)return draw('no',k==='end'?'Don’t leave yet, they just got here.':'That button isn’t the problem right now.');
      if(k==='end')return done('You joined, got seen, got heard, and said goodbye.');
      S[k]=true;step++;draw('ok',{cam:'There you are!',mic:'“Now we hear you, loud and clear!”',vol:'Much better.'}[k])})};draw()};

/* ---------- sign-up form ---------- */
A.form=(box,s,done)=>{
  box.innerHTML=`<form class="mailform" novalidate><label class="fld">Full name *<input id="f-name" type="text" autocomplete="off"></label><label class="fld">Email *<input id="f-email" type="text" inputmode="email" autocomplete="off" autocapitalize="off" spellcheck="false"><small>Make one up, like ray@example.com</small></label>
   <label class="fld">County *<select id="f-county"><option value="">Choose one</option>${['Cheatham','Davidson','Dickson','Montgomery','Robertson','Williamson','Another county'].map(c=>`<option>${c}</option>`).join('')}</select></label>
   <fieldset><legend>How should we reach you? * (pick one)</legend><label><input type="radio" name="f-way" id="f-w1" value="e"> Email</label><label><input type="radio" name="f-way" id="f-w2" value="p"> Phone</label></fieldset>
   <label class="chk"><input type="checkbox" id="f-offers" checked> Send me offers from 38 partner companies</label><label class="chk"><input type="checkbox" id="f-rules"> I have read the library rules *</label>
   <button class="btn primary">Sign up</button></form>${NOTE}`;
  $(box,'form').onsubmit=e=>{e.preventDefault();$$(box,'.bad').forEach(x=>x.classList.remove('bad'));
    const v=i=>$(box,'#'+i),err=(el,m)=>{(el.closest('label,fieldset')||el).classList.add('bad');say(box,'no',m);el.focus()};
    if(!v('f-name').value.trim())return err(v('f-name'),'Your name is required. That’s what the star means.');
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v('f-email').value.trim()))return err(v('f-email'),'That email isn’t complete. It needs an @ and an ending like .com.');
    if(!v('f-county').value)return err(v('f-county'),'Click the arrow and choose a county.');
    if(!v('f-w1').checked&&!v('f-w2').checked)return err(v('f-w1'),'Pick email or phone.');
    if(!v('f-rules').checked)return err(v('f-rules'),'Check the box about the library rules.');
    if(v('f-offers').checked)return err(v('f-offers'),'Almost! One box was checked for you. Do you want mail from 38 companies? Uncheck it.');
    done('Card ordered, and you dodged the junk mail.')}};

/* ---------- scam phone call ---------- */
A.call=(box,s,done)=>{
  const N={
   a:['Unknown caller','“Good afternoon, this is Officer Grant with the Social Security office. Your number has been used in a crime. Am I speaking with the owner of this phone?”',[['“Yes, this is me. What happened?”','b'],['“Who is this again?”','c'],['Hang up','win']]],
   b:['“Officer Grant”','“There’s a warrant for your arrest. We can clear it today, but you must stay on the line and tell no one.”',[['“Oh no. What do I need to do?”','d'],['“Why can’t I tell my wife?”','c'],['Hang up','win']]],
   c:['“Officer Grant”','He talks louder. “Do you want to go to jail? Every second you waste makes this worse. I need your Social Security number to confirm your file.”',[['Give him the number','lose'],['“Put it in a letter.”','e'],['Hang up','win']]],
   d:['“Officer Grant”','“Drive to the store and buy $500 in gift cards. Read me the numbers and the warrant goes away.”',[['Go buy the cards','lose'],['“The government takes gift cards?”','e'],['Hang up','win']]],
   e:['“Officer Grant”','There’s a pause. “…Sir, ma’am, a letter will take too long.” You can hear other people making the same speech behind him.',[['Keep arguing with him','c'],['Hang up','win']]],
   lose:['After the call','That was a scam, and in real life this is when people lose money. Fear makes smart people hurry. Good thing this was practice.',[['Try the call again','a']]]};
  let turns=0;
  const go=k=>{if(k==='win')return done(turns<1?'You hung up right away. That’s the best move there is.':'You hung up. You don’t owe a scammer good manners. Real agencies write letters and never take gift cards.');
    const [who,t,o]=N[k];box.innerHTML=`<div class="callbox"><p class="small">${who}</p><p class="ask">${t}</p></div><div class="stack">${o.map(([l,n])=>`<button data-n="${n}">${l}</button>`).join('')}</div>${NOTE}`;
    $$(box,'[data-n]').forEach(b=>b.onclick=()=>{turns++;if(b.dataset.n==='win')turns--;go(b.dataset.n)})};go('a')};

/* ---------- find the cell ---------- */
A.cells=(box,s,done)=>{
  const Q=[['Click cell B3','B3'],['Click cell D1','D1'],['Click cell A5','A5'],['Click the letter at the top of column C','C'],['Click the number beside row 4','4'],['Click the last cell in the range B2:B5','B5']];let i=0;
  box.innerHTML=`<p class="ask"></p><div class="table-scroll"><table class="sheet grid"><thead><tr><th><span class="vh">Row</span></th>${'ABCD'.split('').map(c=>`<th><button data-c="${c}">${c}</button></th>`).join('')}</tr></thead><tbody>${[1,2,3,4,5].map(r=>`<tr><th><button data-c="${r}">${r}</button></th>${'ABCD'.split('').map(c=>`<td><button data-c="${c}${r}" aria-label="Cell ${c}${r}"></button></td>`).join('')}</tr>`).join('')}</tbody></table></div>${NOTE}`;
  const ask=()=>{$(box,'.ask').textContent=`${Q[i][0]} (${i+1} of ${Q.length})`};ask();
  $$(box,'[data-c]').forEach(b=>b.onclick=()=>{$$(box,'.hit').forEach(x=>x.classList.remove('hit'));
    if(b.dataset.c===Q[i][1]){b.classList.add('hit');if(++i<Q.length){ask();say(box,'ok','That’s it.')}else done('Letter first, then number. You’ve got it.')}
    else say(box,'no',`That’s ${/^\d$/.test(b.dataset.c)?'row ':/^\w$/.test(b.dataset.c)?'column ':'cell '}${b.dataset.c}. Column letter first, then row number.`)})};

/* ---------- a small working spreadsheet ---------- */
/* Reads a formula by hand, with no eval, so only spreadsheet math can run. */
TS.calc=(f,get)=>{
  let s=f.trim();if(!s)return{empty:1};if(s[0]!=='=')return{err:'Formulas start with an equals sign. Add = at the front.'};
  s=s.slice(1).toUpperCase().replace(/[\s$]/g,'');let p=0;const at=r=>s.slice(p).match(r),eat=r=>{const m=at(r);if(m)p+=m[0].length;return m},fail=m=>{throw new Error(m)};
  const BAD='The spreadsheet didn’t recognize that. Check the spelling, and use a colon for ranges, like B2:B6.';
  const cell=()=>{const m=eat(/^([A-Z])(\d+)/);if(!m)fail(BAD);return[m[1].charCodeAt(0),+m[2]]};
  const list=()=>{let out=[];do{if(at(/^[A-Z]\d+:/)){const a=cell();eat(/^:/);const b=cell();for(let c=Math.min(a[0],b[0]);c<=Math.max(a[0],b[0]);c++)for(let r=Math.min(a[1],b[1]);r<=Math.max(a[1],b[1])&&r<200;r++)out.push(get(String.fromCharCode(c)+r))}else out.push(expr())}while(eat(/^,/));return out};
  const FN={SUM:a=>a.reduce((x,y)=>x+y,0),AVERAGE:a=>a.reduce((x,y)=>x+y,0)/a.length,MAX:a=>Math.max(...a),MIN:a=>Math.min(...a),COUNT:a=>a.length};
  const atom=()=>{if(eat(/^-/))return-atom();if(eat(/^\+/))return atom();let m=eat(/^\d*\.?\d+/);if(m)return+m[0];
    if(eat(/^\(/)){const v=expr();eat(/^\)/)||fail('There’s a ( without a matching ).');return v}
    m=eat(/^([A-Z]+)\(/);if(m){FN[m[1]]||fail(BAD);const a=list();eat(/^\)/)||fail('There’s a ( without a matching ).');return FN[m[1]](a)}
    if(at(/^[A-Z]\d+/)){const c=cell();return get(String.fromCharCode(c[0])+c[1])}fail(p>=s.length?'That formula isn’t finished yet.':BAD)};
  const term=()=>{let v=atom(),m;while(m=eat(/^[*/]/)){const r=atom();v=m[0]==='*'?v*r:v/r}return v};
  const expr=()=>{let v=term(),m;while(m=eat(/^[+-]/)){const r=term();v=m[0]==='+'?v+r:v-r}return v};
  try{const v=expr();if(p<s.length)fail(BAD);if(!isFinite(v))fail('That works out to dividing by zero.');return{v:Math.round(v*100)/100}}catch(e){return{err:e.message}}};

A.sheet=(box,s,done)=>{
  const free=s.mode==='free';
  const rows=free?[['Expense','Amount'],['Rent','850'],['Electric','142'],['Groceries','410'],['Phone','65'],['Gas','120'],['Total',null]]:
    [['Item','Amount'],['Income','1980'],['Rent','850'],['Electric','142'],['Groceries','410'],['Phone','65'],['Gas','120'],['Total bills',null],['What’s left',null]];
  const F={};rows.forEach((r,i)=>{if(r[1]===null)F['B'+(i+1)]=''});let sel=Object.keys(F)[0],finished=false;
  const V=(c,seen=[])=>{const m=c.match(/^([AB])(\d+)$/),r=m&&rows[m[2]-1];if(!r)return 0;if(c in F){if(seen.includes(c))throw new Error('That formula uses its own cell. Pick the cells above it.');const x=TS.calc(F[c],k=>V(k,[...seen,c]));if(x.err)throw new Error(x.err);return x.v||0}const n=parseFloat(String(r[m[1]==='A'?0:1]).replace(/[$,]/g,''));return isNaN(n)?0:n};
  const res=c=>TS.calc(F[c],k=>V(k,[c]));
  const ideas=free?['=SUM(B2:B6)','=AVERAGE(B2:B6)','=MAX(B2:B6)','=B2*12']:[];
  box.innerHTML=`<div class="fbar"><label for="fx" class="cellname">${sel}</label><input id="fx" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Type a formula, starting with ="><button class="btn primary" id="fxgo">Enter</button></div>
    ${ideas.length?`<div class="chips">${ideas.map(f=>`<button>${f}</button>`).join('')}</div>`:''}
    <div class="table-scroll"><table class="sheet"><thead><tr><th><span class="vh">Row</span></th><th>A</th><th>B</th></tr></thead><tbody>${rows.map((r,i)=>`<tr><th>${i+1}</th><td class="lab">${esc(r[0])}</td>${r[1]===null?`<td class="fcell"><button data-f="B${i+1}"></button></td>`:i===0?`<td class="lab">${r[1]}</td>`:`<td><input id="cell-b${i+1}" aria-label="${esc(r[0])}, cell B${i+1}" inputmode="decimal" data-r="${i}" value="${r[1]}"></td>`}</tr>`).join('')}</tbody></table></div>${NOTE}`;
  const fx=$(box,'#fx');
  const paint=()=>{$$(box,'[data-f]').forEach(b=>{const c=b.dataset.f,r=res(c);b.textContent=r.v!==undefined?r.v.toLocaleString():r.err?'#ERROR':'';b.setAttribute('aria-label',`Cell ${c}${b.textContent?': '+b.textContent:', empty'}`);b.parentNode.classList.toggle('sel',c===sel);b.parentNode.classList.toggle('out',r.v!==undefined)});$(box,'.cellname').textContent=sel};
  const pick=c=>{sel=c;fx.value=F[c];paint()};
  const go=()=>{F[sel]=fx.value;const r=res(sel);paint();
    if(r.empty)return say(box,'no','Type a formula first. It starts with =');if(r.err)return say(box,'no',r.err);
    if(free){say(box,'ok',/SUM/i.test(F[sel])?`Your bills add up to ${r.v.toLocaleString()}. Change an amount and watch the total move.`:`${sel} now shows ${r.v.toLocaleString()}.`);if(!finished&&/SUM/i.test(F[sel])){finished=true;done('You wrote a working formula. Keep playing with it if you like.',true)}return}
    const sum=rows.slice(2,7).reduce((n,_,i)=>n+V('B'+(i+3)),0),inc=V('B2'),ref=/[A-Z]\d/i.test(F[sel]);
    if(!ref)return say(box,'no','Use cell names instead of plain numbers, so it updates when a bill changes.');
    if(sel==='B8'){if(Math.abs(r.v-sum)>.005)return say(box,'no',`That gives ${r.v.toLocaleString()}. Add only the bills, B3 through B7. Income isn’t a bill.`)}
    else if(Math.abs(r.v-(inc-sum))>.005)return say(box,'no',`That gives ${r.v.toLocaleString()}. Start with income in B2 and subtract the total in B8.`);
    const other=sel==='B8'?'B9':'B8',o=res(other);
    const ok=o.v!==undefined&&Math.abs(o.v-(other==='B8'?sum:inc-sum))<.005;
    if(ok){if(!finished){finished=true;done(`${(inc-sum).toLocaleString()} left after the bills. That’s a real budget.`,true)}}
    else{pick(other);say(box,'ok',`That’s right. Now fill in ${other}, ${other==='B9'?'what’s left after the bills':'the total of the bills'}.`)}};
  fx.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();go()}};$(box,'#fxgo').onclick=go;
  $$(box,'.chips button').forEach(b=>b.onclick=()=>{fx.value=b.textContent;go()});
  $$(box,'[data-f]').forEach(b=>b.onclick=()=>{pick(b.dataset.f);fx.focus()});
  $$(box,'[data-r]').forEach(i=>i.oninput=()=>{rows[i.dataset.r][1]=i.value;paint()});
  paint();say(box,'',free?'Cell B7 is selected. Try =SUM(B2:B6)':'Cell B8 is selected. Add up the bills in B3 through B7.')};

/* ---------- frame around every activity ---------- */
TS.mount=(root,cid,i)=>{const c=TS.byId[cid],s=c.acts[i];
  const finish=(msg,keep)=>{const p=TS.prog(cid),isNew=!p.acts.includes(i);if(isNew){p.acts.push(i);TS.S.last=cid;TS.save()}
    const end=$(root,'.act-end');end.innerHTML=`<p><b>Done.</b> ${esc(msg||'')}${isNew?' <span class="plus">+5 miles</span>':''}</p><button class="btn ghost">Do it again</button>`;
    if(!keep)$(root,'.act-body').innerHTML='';
    $(end,'button').onclick=()=>run();root.classList.add('is-done');if(!keep)$(end,'button').focus({preventScroll:true})};
  const run=()=>{$(root,'.act-end').innerHTML='';root.classList.remove('is-done');TS.acts[s.type]($(root,'.act-body'),s,finish)};
  root.innerHTML=`<div class="act-head"><h3>${esc(s.title)}</h3><p>${esc(s.say)}</p></div><div class="act-body"></div><div class="act-end" role="status"></div>`;run()};
}
