const doctors=[
  {
    "id": "D201",
    "name": "Dr. Elizabeth Blackwell",
    "department": "Cardiology",
    "slots": [
      [
        "Monday",
        "09:00"
      ],
      [
        "Monday",
        "10:00"
      ],
      [
        "Wednesday",
        "14:00"
      ]
    ]
  },
  {
    "id": "D202",
    "name": "Dr. Charles Drew",
    "department": "Dermatology",
    "slots": [
      [
        "Tuesday",
        "10:00"
      ],
      [
        "Tuesday",
        "11:00"
      ],
      [
        "Thursday",
        "15:00"
      ]
    ]
  },
  {
    "id": "D203",
    "name": "Dr. Virginia Apgar",
    "department": "Pediatrics",
    "slots": [
      [
        "Monday",
        "13:00"
      ],
      [
        "Wednesday",
        "09:00"
      ],
      [
        "Wednesday",
        "10:00"
      ]
    ]
  },
  {
    "id": "D204",
    "name": "Dr. Jonas Salk",
    "department": "General Medicine",
    "slots": [
      [
        "Monday",
        "08:00"
      ],
      [
        "Wednesday",
        "11:00"
      ],
      [
        "Friday",
        "09:00"
      ],
      [
        "Friday",
        "10:00"
      ]
    ]
  },
  {
    "id": "D205",
    "name": "Dr. Daniel Hale Williams",
    "department": "Orthopedics",
    "slots": [
      [
        "Thursday",
        "09:00"
      ],
      [
        "Thursday",
        "10:00"
      ],
      [
        "Friday",
        "14:00"
      ]
    ]
  },
  {
    "id": "D206",
    "name": "Dr. Helen Taussig",
    "department": "ENT",
    "slots": [
      [
        "Tuesday",
        "14:00"
      ],
      [
        "Thursday",
        "11:00"
      ]
    ]
  }
];
const page="<!doctype html><html lang=\"en\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><meta name=\"theme-color\" content=\"#203d38\"><title>MediSlot AI | Appointment desk</title><style>\n*{box-sizing:border-box}body{margin:0;background:#f6f4ec;color:#223d36;font:16px/1.55 system-ui,sans-serif}main,header,footer{max-width:1160px;margin:auto;padding:0 5vw}header,footer{display:flex;align-items:center;justify-content:space-between}header{min-height:78px;border-bottom:1px solid #c8cdc0}b.brand{font:700 25px Georgia}.plus{background:#b9d8ac;border-radius:8px;padding:3px 9px;margin-right:8px}button,select,input{font:inherit}button,select{cursor:pointer}button,select,input{border:1px solid #aab7a9;border-radius:7px;background:#fffef8;padding:9px 14px;color:inherit}button:hover,select:hover{border-color:#385849}button:focus-visible,select:focus-visible,input:focus-visible{outline:3px solid #a9582b;outline-offset:3px}.hero{display:grid;grid-template-columns:1.25fr .85fr;align-items:center;gap:7%;padding:55px 0}.eyebrow{font:700 12px/1.5 ui-monospace,monospace;letter-spacing:.13em;text-transform:uppercase}.hero h1{font:normal clamp(50px,6.7vw,91px)/.97 Georgia;margin:12px 0 18px;letter-spacing:-.055em}.hero h1 i{color:#47755b}p{max-width:52ch}.ticket{border-radius:14px;background:#22483e;color:#f2f3d9;transform:rotate(2deg);padding:22px 25px;box-shadow:7px 8px #d6ddcc}.ticket strong{font:normal 38px/1.1 Georgia;display:block;margin:13px 0 5px}.ticket .stub{border-top:1px dashed #adbea8;margin-top:24px;padding-top:12px;display:flex;align-items:center;justify-content:space-between}.bars{width:70px;height:26px;background:repeating-linear-gradient(90deg,#deeaca 0 2px,transparent 2px 4px,#deeaca 4px 5px,transparent 5px 9px)}.desk{border-top:1px solid #b9c4b7;padding:25px 0 45px}.row{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}h2{font:normal 38px Georgia;margin:4px 0 12px}.cards{display:grid;grid-template-columns:repeat(3,1fr);gap:15px;margin-top:20px}.card{border:1px solid #c7d0c3;border-radius:12px;padding:20px;background:#fffef8;display:flex;flex-direction:column;align-items:flex-start}.mark{border-radius:40% 55% 44% 58%;background:#dfe9d6;padding:9px 12px;font:italic 21px Georgia}.card:nth-child(3n+2) .mark{background:#f1d9c4}.card:nth-child(3n) .mark{background:#d9e5e9}h3{font:normal 23px Georgia;margin:12px 0 0}.card p{margin:4px 0 18px;font-size:14px}.card button{margin-top:auto}dialog{border:1px solid #c1cbbc;border-radius:14px;color:inherit;background:#fffef8;width:min(480px,94vw);padding:24px;max-height:90dvh}dialog::backdrop{background:#15352cd4}label{display:block;margin:12px 0 4px;font-weight:600}dialog select,dialog input{width:100%}.action{background:#214b3e;color:white;border:0;margin-top:18px}.feedback{color:#833816}.code{overflow-wrap:anywhere;user-select:all;background:#e7eddc;padding:12px;border-radius:6px}footer{border-top:1px solid #c8cdc0;padding-top:18px;padding-bottom:20px;font-size:13px}button:disabled{opacity:.6;cursor:wait}@media(max-width:780px){.cards{grid-template-columns:repeat(2,1fr)}.hero{gap:5%}.ticket strong{font-size:30px}}@media(max-width:600px){.hero{grid-template-columns:1fr;gap:20px;padding:32px 0}.ticket{transform:none}.ticket .stub{margin-top:12px}.cards{grid-template-columns:1fr}.card{padding:17px}header{min-height:65px}header button{font-size:14px}.row select{width:100%}}\n.assistant{background:#e5ebde;border:1px solid #bdcbb7;border-radius:16px;padding:clamp(16px,3vw,34px);margin-bottom:30px}.assistant h2{margin:4px 0 16px}#messages{max-height:240px;overflow:auto}#messages p{max-width:none;margin:6px 0 10px}#messages b{display:inline-block;margin-right:8px}#choices{display:flex;gap:7px;flex-wrap:wrap;margin:12px 0}#ask{display:flex;gap:8px}#request{flex:1;min-width:0}#ask .action{margin:0}@media(max-width:440px){header{gap:8px}header button{padding:7px;font-size:12px}b.brand{font-size:20px}}.account-actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:15px}</style></head><body><header><b class=\"brand\"><span class=\"plus\">✚</span>MediSlot AI</b><nav aria-label=\"Account and bookings\"><button id=\"manage\">My booking</button> <button id=\"account\">Sign in</button></nav></header><main>\n<section class=\"hero\"><div><span class=\"eyebrow\">Outpatient appointment desk</span><h1>Book a visit<br><i>with AI.</i></h1><p>Tell the scheduling assistant which specialist you need and when you’d like to visit.</p></div><aside class=\"ticket\"><span class=\"eyebrow\">Clinic timetable</span><strong id=\"next\">Upcoming clinics</strong><span id=\"nextDetail\">Appointments for the next four weeks</span><div class=\"stub\"><span class=\"eyebrow\">India Standard Time</span><span aria-hidden=\"true\" class=\"bars\"></span></div></aside></section>\n<section class=\"assistant\" aria-labelledby=\"assistant-title\"><span class=\"eyebrow\">MediSlot AI</span><h2 id=\"assistant-title\">Booking assistant</h2><div id=\"messages\" role=\"log\" aria-live=\"polite\"><p><b>Assistant</b> Who would you like to see? Try “Book a skin specialist on Thursday afternoon.”</p></div><div id=\"choices\" aria-label=\"Suggested replies\"></div><form id=\"ask\"><input id=\"request\" aria-label=\"Message the booking assistant\" maxlength=\"300\" placeholder=\"Ask for an appointment…\" required><button class=\"action\">Send</button></form></section><section class=\"desk\"><div class=\"row\"><h2>Find a specialist</h2><select aria-label=\"Filter by department\" id=\"filter\"><option value=\"\">All departments</option></select></div><div id=\"status\" role=\"status\">Checking availability…</div><div class=\"cards\" id=\"cards\"></div></section></main><footer><span>MediSlot AI</span><span>Demo clinic · fictional visits only</span></footer>\n<dialog id=\"box\"><div class=\"row\"><h2 id=\"title\"></h2><button id=\"close\" aria-label=\"Close dialog\">×</button></div><div id=\"panel\"></div><p id=\"msg\" role=\"status\" class=\"feedback\"></p></dialog>\n<script>\nconst el=id=>document.getElementById(id);let docs=[],revision=0;\nconst fmt=day=>new Date(day+'T12:00:00Z').toLocaleDateString('en-IN',{weekday:'short',day:'numeric',month:'short',timeZone:'UTC'});\nconst label=s=>fmt(s.day)+' · '+s.time+' IST';\nasync function api(path,data){const r=await fetch('/api/'+path,data?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)}:{});const v=await r.json();if(!r.ok)throw Error(v.error||'Please try again.');return v}\nfunction element(tag,txt,cls){const n=document.createElement(tag);n.textContent=txt;if(cls)n.className=cls;return n}\nfunction button(txt,fn,cls){const n=element('button',txt,cls);n.onclick=async()=>{const current=revision;n.disabled=true;try{await fn()}catch(e){if(revision===current)el('msg').textContent=e.message}finally{n.disabled=false}};return n}\nfunction show(title){revision++;el('title').textContent=title;el('msg').textContent='';el('panel').replaceChildren();if(!el('box').open)el('box').showModal();return el('panel')}\nasync function load(){try{docs=await api('schedule');const f=el('filter'),prev=f.value;f.replaceChildren(new Option('All departments',''));docs.forEach(d=>f.add(new Option(d.department,d.department)));f.value=prev;render();el('status').textContent='';const all=docs.flatMap(d=>d.slots.map(s=>({...s,dept:d.department}))).sort((a,b)=>(a.day+a.time).localeCompare(b.day+b.time));el('next').textContent=all.length?fmt(all[0].day):'Fully booked';el('nextDetail').textContent=all.length?'Next opening · '+all[0].dept+' · '+all[0].time:'Check back for openings.'}catch{docs=[];render();el('status').replaceChildren('Availability could not load. ',button('Try again',load))}}\nfunction render(){const grid=el('cards');grid.replaceChildren();docs.filter(d=>!el('filter').value||d.department===el('filter').value).forEach(d=>{const c=element('article','','card');c.append(element('span',d.name.split(' ').slice(1).map(s=>s[0]).slice(0,2).join(''),'mark'),element('h3',d.name),element('p',d.department),element('p',d.slots.length?'Next · '+label(d.slots[0]):'Fully booked'));if(d.slots.length)c.append(button('Choose a time →',()=>book(d)));grid.append(c)})}\nfunction book(d){const p=show('Choose a time');p.append(element('p',d.name+' · '+d.department));const l=element('label','Available appointments');l.htmlFor='slot';const s=element('select','');s.id='slot';d.slots.forEach((v,i)=>s.add(new Option(label(v),i)));p.append(l,s,button('Confirm demo booking',async()=>{const choice=d.slots[Number(s.value)];let v;try{v=await api('book',{doctor:d.id,...choice})}catch(e){await load();throw e}const out=show('Visit confirmed');out.append(element('p',d.name+' · '+label(choice)),element('p','Save this private code to look up or cancel your booking.'),element('p',v.key,'code'));await load()},'action'))}\nfunction manage(){const p=show('My booking'),l=element('label','Private booking code'),i=element('input','');l.htmlFor=i.id='key';i.autocomplete='off';p.append(l,i,button('Find booking',async()=>{const key=i.value.trim();const v=await api('find',{key});const out=show('Booking details');out.append(element('p',(docs.find(d=>d.id===v.doctor)?.name||v.doctor)+' · '+label(v)),button('Cancel this visit',()=>{const confirm=show('Cancel this visit?');confirm.append(element('p','Your appointment time will become available again.'),button('Yes, cancel visit',async()=>{await api('cancel',{key});show('Visit cancelled').append(element('p','The time has been released.'));await load()},'action'),button('Keep my visit',()=>el('box').close()))}))},'action'))}\nel('manage').onclick=manage;el('close').onclick=()=>el('box').close();el('filter').onchange=render;load();\n// Nearest-neighbour character n-gram classifier for the clinic's six booking intents.\nconst examples={\n Cardiology:['cardiology','cardiologist','heart specialist','cardiac clinic'],\n Dermatology:['dermatology','dermatologist','skin doctor','skin specialist'],\n Pediatrics:['pediatrics','paediatrics','pediatrician','paediatrician','child specialist','children','kids clinic','baby doctor'],\n Orthopedics:['orthopedics','orthopaedics','orthopedist','bone doctor','joint specialist','orthopedic surgeon'],\n ENT:['ent','ear specialist','nose specialist','throat doctor','ear nose and throat','otolaryngologist'],\n 'General Medicine':['general medicine','general practitioner','family doctor','primary care','general physician','regular checkup','gp']\n};\nfunction grams(text){\n const set=new Set();\n for(const word of text.toLowerCase().match(/[a-z]+/g)||[]){\n  const v='^'+word+'$';\n  for(let i=0;i<v.length-2;i++)set.add(v.slice(i,i+3));\n }\n return set;\n}\nconst training=Object.entries(examples).flatMap(([dept,rows])=>rows.map(row=>({dept,features:grams(row.replace(/\\b(doctor|specialist)\\b/g,' '))})));\nfunction classify(input){\n const words=input.toLowerCase().replace(/\\b(doctor|specialist)\\b/g,' ').trim();\n const query=grams(words),scores={};\n for(const {dept,features} of training){\n  const hits=[...features].filter(v=>query.has(v)).length;\n  const score=hits/features.size;\n  scores[dept]=Math.max(scores[dept]||0,score);\n }\n const ranked=Object.entries(scores).sort((a,b)=>b[1]-a[1]);\n return ranked[0][1]>=0.53 && ranked[0][1]-ranked[1][1]>=0.12?ranked[0][0]:null;\n}\nconst chat=document.querySelector('#messages'),form=document.querySelector('#ask'),input=document.querySelector('#request');\nlet prefs={},offers=[],selected=null,busy=false;\nfunction say(who,txt){const p=element('p','');p.append(element('b',who+'  '),document.createTextNode(txt));chat.append(p);chat.scrollTop=chat.scrollHeight}\nfunction controls(items=[]){const wrap=el('choices');wrap.replaceChildren();for(const [label,send] of items){const b=element('button',label);b.type='button';b.onclick=()=>run(send);wrap.append(b)}}\nasync function run(raw){\n if(busy||!raw.trim())return;\n const text=raw.trim(),t=text.toLowerCase();say('You',text);input.value='';busy=true;form.querySelector('button').disabled=true;\n try{\n if(/^(start over|reset|restart)$/.test(t)){prefs={};offers=[];selected=null;controls();say('Assistant','What department or doctor would you like to see?');return}\n if(/^(yes|confirm|confirm booking|book it|yes please)[.!]?$/.test(t)&&selected){\n const choice=selected;let v;\n try{v=await api('book',choice)}catch(e){selected=null;offers=[];controls([['Find openings','Show available times']]);throw e}\n selected=null;offers=[];prefs={};controls([['Start another booking','Start over']]);say('Assistant','Confirmed for '+choice.name+' on '+label(choice)+'. Save your private booking code: '+v.key);await load();return}\n const ordinal=t.match(/^(?:option |number |the )?(1|2|3|first|second|third)(?: one)?[.!]?$/);\n if(ordinal && offers.length){const n=({first:1,second:2,third:3}[ordinal[1]]||Number(ordinal[1]))-1;if(!offers[n]){say('Assistant','Choose one of the listed options.');return}selected=offers[n];say('Assistant','Reserve '+selected.name+' on '+label(selected)+'?');controls([['Confirm booking','Confirm booking'],['Start over','Start over']]);return}\n selected=null;offers=[];controls();\n const all=await api('schedule'),doctor=all.find(d=>t.includes(d.name.split(' ').at(-1).toLowerCase()));\n const dept=doctor?.department||classify(t);\n if(dept)prefs.dept=dept;\n if(/\\b(any department|any doctor|any specialist)\\b/.test(t))prefs.dept='any';\n if(/\\b(any day|any date|whenever|anytime|any time)\\b/.test(t)){delete prefs.day;delete prefs.weekday;delete prefs.period;delete prefs.time}\n const weekday=t.match(/\\b(mon(?:day)?|tue(?:sday)?|wed(?:nesday)?|thu(?:rsday)?|fri(?:day)?|sat(?:urday)?|sun(?:day)?)\\b/);\n const iso=t.match(/\\b\\d{4}-\\d{2}-\\d{2}\\b/);\n if(weekday){prefs.weekday=weekday[0].slice(0,3);delete prefs.day}\n if(iso||/\\b(today|tomorrow)\\b/.test(t)){prefs.day=iso?iso[0]:new Date(Date.now()+19800000+(/tomorrow/.test(t)?86400000:0)).toISOString().slice(0,10);delete prefs.weekday}\n const period=t.match(/\\b(morning|afternoon|evening)\\b/);\n if(period){prefs.period=period[1];delete prefs.time}\n const hour=t.match(/\\b(\\d{1,2})(?::(\\d{2}))?\\s*([ap]m)\\b|\\b(\\d{1,2}):(\\d{2})\\b/);\n if(hour){prefs.time=String(hour[3]?(Number(hour[1])%12+(hour[3]==='pm'?12:0)):Number(hour[4])).padStart(2,'0')+':'+(hour[2]||hour[5]||'00');delete prefs.period}\n if(!prefs.dept){say('Assistant','Which specialist should I check? You can also say “any doctor”.');controls(Object.keys(examples).map(d=>[d,d]));return}\n const matches=all.filter(d=>prefs.dept==='any'||d.department===prefs.dept).flatMap(d=>d.slots.map(s=>({...s,doctor:d.id,name:d.name}))).filter(s=>{\n const h=Number(s.time.slice(0,2));return (!prefs.day||prefs.day===s.day)&&(!prefs.weekday||fmt(s.day).toLowerCase().startsWith(prefs.weekday))&&(!prefs.time||s.time===prefs.time)&&(!prefs.period||(prefs.period==='morning'?h<12:prefs.period==='afternoon'?h>=12&&h<17:h>=17))\n }).sort((a,b)=>(a.day+a.time).localeCompare(b.day+b.time));\n offers=matches.slice(0,3);\n const criteria=[prefs.dept==='any'?'all departments':prefs.dept,prefs.day||prefs.weekday,prefs.time||prefs.period].filter(Boolean).join(' · ');\n if(!offers.length){say('Assistant','No open times match '+criteria+' in the next four weeks. Shall I check other times?');controls([['Check any time','Any time'],['Start over','Start over']]);return}\n say('Assistant','Open times for '+criteria+'. Choose an option or tell me a different preference.');\n controls(offers.map((s,i)=>[(i+1)+'. '+s.name+' · '+label(s),String(i+1)]));\n }catch(e){say('Assistant',e.message)}finally{busy=false;form.querySelector('button').disabled=false}\n}\nform.onsubmit=e=>{e.preventDefault();run(input.value)};\ncontrols([['Dermatologist in the morning','Book a dermatologist in the morning'],['Next heart specialist','Find the next heart specialist']]);\n\nlet identity=null,googleLibrary;\nasync function refreshAccount(){\n identity=await api('account/me');el('account').textContent=identity.handle?'My account':'Sign in';return identity;\n}\nfunction field(form,title,name,type,autocomplete){\n const l=element('label',title),i=document.createElement('input');i.id='acct-'+name;l.htmlFor=i.id;i.name=name;i.type=type;i.required=true;i.autocomplete=autocomplete;form.append(l,i);return i;\n}\nasync function accountHome(){\n const me=await refreshAccount();\n if(!me.handle){accountForm('login');return}\n const p=show('My account');p.append(element('p','Signed in as '+me.handle),element('h3','Your reservations'));\n if(!me.visits.length)p.append(element('p','Bookings you make while signed in will appear here.'));\n for(const v of me.visits)p.append(element('p',(docs.find(d=>d.id===v.doctor)?.name||v.doctor)+' · '+label(v)));\n p.append(button('Sign out',async()=>{await api('account/logout',{});await refreshAccount();el('box').close()},'action'));\n}\nasync function installGoogle(target){\n const cfg=await api('account/google/start',{});\n if(!googleLibrary)googleLibrary=new Promise((resolve,reject)=>{\n  const script=document.createElement('script');script.src='https://accounts.google.com/gsi/client';script.onload=resolve;script.onerror=()=>{googleLibrary=null;reject(Error('Google sign-in could not load.'))};document.head.append(script);\n });\n await googleLibrary;if(!target.isConnected)return;\n google.accounts.id.initialize({client_id:cfg.clientId,nonce:cfg.nonce,callback:async({credential})=>{\n  try{await api('account/google',{credential});await accountHome()}catch(e){el('msg').textContent=e.message}\n }});\n google.accounts.id.renderButton(target,{theme:'outline',size:'large',text:'continue_with'});\n}\nfunction accountForm(mode){\n const titles={login:'Sign in',signup:'Create account',reset:'Reset password'};\n const p=show(titles[mode]),form=document.createElement('form');\n if(mode==='signup')p.append(element('p','Choose a username and a password with at least 12 characters. Save the recovery code shown after signup.'));\n if(mode==='reset')p.append(element('p','Enter the recovery code you saved when you created your account.'));\n field(form,'Username','handle','text','username');\n if(mode==='reset')field(form,'Recovery code','recovery','text','off');\n const pw=field(form,mode==='reset'?'New password':'Password','password','password',mode==='login'?'current-password':'new-password');pw.minLength=12;pw.maxLength=128;\n const submit=element('button',titles[mode],'action');submit.type='submit';form.append(submit);p.append(form);\n form.onsubmit=async e=>{e.preventDefault();submit.disabled=true;el('msg').textContent='';try{\n  const r=await api('account/'+mode,Object.fromEntries(new FormData(form)));\n  if(r.recovery){el('account').textContent='My account';const view=show('Save your recovery code');view.append(element('p','Keep this code somewhere private. Use it with your username if you forget your password.'),element('p',r.recovery,'code'),button('I saved my code',accountHome));return}\n  await accountHome();\n }catch(e){el('msg').textContent=e.message}finally{submit.disabled=false}};\n const actions=element('div','','account-actions');p.append(actions);\n if(mode!=='login')actions.append(button('Back to sign in',()=>accountForm('login')));\n if(mode==='login')actions.append(button('Create account',()=>accountForm('signup')),button('Forgot password?',()=>accountForm('reset')));\n if(identity?.google&&mode!=='reset'){const target=element('div','');p.append(target);installGoogle(target).catch(()=>target.textContent='Google sign-in is temporarily unavailable.')}\n}\nel('account').onclick=()=>accountHome().catch(()=>{show('Account unavailable').append(element('p','Please try again.'))});\nrefreshAccount().catch(()=>{});\n\n</script></body></html>\n";
const json=(body,status=200)=>Response.json(body,{status,headers:{'Cache-Control':'no-store'}});
const hash=async key=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(key))),b=>b.toString(16).padStart(2,'0')).join('');
function allowedOrigin(req){
 const origin=req.headers.get('origin');
 return origin===new URL(req.url).origin || origin==='https://medislot-ai-charan.vercel.app';
}
function schedule(doc,now=Date.now()){
  const start=new Date(now+19800000).toISOString().slice(0,10);
  const result=[];
  for(let n=0;n<28;n++){
    const date=new Date(Date.parse(start+'T00:00:00Z')+86400000*n);
    const day=date.toISOString().slice(0,10);
    const weekday=date.toLocaleString('en-US',{weekday:'long',timeZone:'UTC'});
    for(const [w,time] of doc.slots) if(w===weekday && Date.parse(day+'T'+time+':00+05:30')>now) result.push({day,time});
  }
  return result;
}
const cookieName='__Host-medislot';
const cookie=(name,value,age)=>name+'='+value+'; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age='+age;
function readCookie(req,name){return (req.headers.get('cookie')||'').split(/;\s*/).find(p=>p.startsWith(name+'='))?.slice(name.length+1)}
const secret=()=>crypto.randomUUID()+crypto.randomUUID();
async function getAccount(req,db){
 const token=readCookie(req,cookieName);
 if(!token)return null;
 return db.prepare('SELECT a.id,a.handle,a.version FROM accounts a JOIN account_sessions s ON a.id=s.account_id AND a.version=s.version WHERE s.digest=? AND s.expires>?').bind(await hash(token),Date.now()).first();
}
async function passwordProof(password,salt){
 const encode=s=>new TextEncoder().encode(s);
 const key=await crypto.subtle.importKey('raw',encode(password),'PBKDF2',false,['deriveBits']);
 return Array.from(new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:encode(salt),iterations:100000},key,256)),b=>b.toString(16).padStart(2,'0')).join('');
}
async function signIn(db,account,extra={}){
 const token=secret(),age=604800;
 await db.prepare('DELETE FROM account_sessions WHERE expires<=?').bind(Date.now()).run();
 await db.prepare('INSERT INTO account_sessions VALUES(?,?,?,?)').bind(await hash(token),account.id,account.version,Date.now()+age*1000).run();
 const r=json({signedIn:true,...extra});r.headers.append('Set-Cookie',cookie(cookieName,token,age));return r;
}
async function allowAttempt(req,db){
 const window=900000,now=Date.now(),bucket=Math.floor(now/window);
 const id=await hash(bucket+'|'+(req.headers.get('CF-Connecting-IP')||'local'));
 await db.prepare('DELETE FROM login_limits WHERE expires<=?').bind(now).run();
 const row=await db.prepare('INSERT INTO login_limits VALUES(?,1,?) ON CONFLICT(id) DO UPDATE SET count=count+1 RETURNING count').bind(id,(bucket+1)*window).first();
 return row.count<=35;
}
async function accountRoute(req,env,path){
 const db=env.DB;
 if(path==='/api/account/me'&&req.method==='GET'){
  const a=await getAccount(req,db);
  const visits=a?(await db.prepare('SELECT doctor,day,time FROM visits WHERE account_id=? ORDER BY day,time').bind(a.id).all()).results:[];
  return json({handle:a?(a.handle.startsWith('google:')?'Google account':a.handle):null,visits,google:!!env.GOOGLE_CLIENT_ID});
 }
 if(req.method!=='POST')return json({error:'Method unavailable.'},405);
 if(!allowedOrigin(req))return json({error:'Invalid origin.'},403);
 const body=await req.json().catch(()=>null);
 if(!body)return json({error:'Invalid form.'},400);
 if(path==='/api/account/logout'){
  await db.prepare('DELETE FROM account_sessions WHERE digest=?').bind(await hash(readCookie(req,cookieName)||'')).run();
  const r=json({signedOut:true});r.headers.append('Set-Cookie',cookie(cookieName,'',0));return r;
 }
 if(!await allowAttempt(req,db))return json({error:'Too many attempts. Try again in 15 minutes.'},429);
 if(path==='/api/account/google/start'){
  if(!env.GOOGLE_CLIENT_ID)return json({error:'Google sign-in has not been configured.'},503);
  const nonce=secret();const r=json({clientId:env.GOOGLE_CLIENT_ID,nonce});
  r.headers.append('Set-Cookie',cookie('__Host-gstate',nonce,300));return r;
 }
 if(path==='/api/account/google'){
  const nonce=readCookie(req,'__Host-gstate');
  if(!nonce||!env.GOOGLE_CLIENT_ID)return json({error:'Restart Google sign-in.'},401);
  const sub=await googleSubject(body.credential,env.GOOGLE_CLIENT_ID,nonce);
  if(!sub)return json({error:'Google sign-in could not be verified.'},401);
  const handle='google:'+sub;
  await db.prepare('INSERT INTO accounts(id,handle) VALUES(?,?) ON CONFLICT(handle) DO NOTHING').bind(crypto.randomUUID(),handle).run();
  const a=await db.prepare('SELECT id,version FROM accounts WHERE handle=?').bind(handle).first();
  const r=await signIn(db,a);r.headers.append('Set-Cookie',cookie('__Host-gstate','',0));return r;
 }
 const handle=typeof body.handle==='string'?body.handle.trim().toLowerCase():'';
 const pw=body.password;
 if(!/^[a-z0-9_.-]{3,40}$/.test(handle)||typeof pw!=='string'||pw.length<12||pw.length>128)return json({error:'Use a 3–40 character username and a 12–128 character password.'},400);
 if(path==='/api/account/signup'){
  const id=crypto.randomUUID(),salt=crypto.randomUUID(),recovery=crypto.randomUUID();
  const r=await db.prepare('INSERT INTO accounts(id,handle,salt,proof,recovery) VALUES(?,?,?,?,?) ON CONFLICT(handle) DO NOTHING').bind(id,handle,salt,await passwordProof(pw,salt),await hash(recovery)).run();
  return r.meta.changes?signIn(db,{id,version:0},{recovery}):json({error:'That username is unavailable.'},409);
 }
 if(path==='/api/account/reset'){
  const salt=crypto.randomUUID(),recovery=crypto.randomUUID();
  if(typeof body.recovery!=='string'||body.recovery.trim().length!==36)return json({error:'Check the username and recovery code.'},400);
  const a=await db.prepare('UPDATE accounts SET salt=?,proof=?,recovery=?,version=version+1 WHERE handle=? AND recovery=? RETURNING id,version').bind(salt,await passwordProof(pw,salt),await hash(recovery),handle,await hash(body.recovery.trim())).first();
  return a?signIn(db,a,{recovery}):json({error:'Check the username and recovery code.'},401);
 }
 if(path==='/api/account/login'){
  const a=await db.prepare('SELECT id,version,salt,proof FROM accounts WHERE handle=?').bind(handle).first();
  const proof=await passwordProof(pw,a?.salt||'unknown-account');
  return a&&a.proof===proof?signIn(db,a):json({error:'Check your username and password.'},401);
 }
 return json({error:'Page unavailable.'},404);
}
const decode64=v=>Uint8Array.from(atob(v.replace(/-/g,'+').replace(/_/g,'/')),ch=>ch.charCodeAt(0));
let googleKeys=null;
async function googleSubject(token,audience,nonce){
 try{
  if(typeof token!=='string'||token.length>16000)return null;
  const parts=token.split('.');if(parts.length!==3)return null;
  const unpack=v=>JSON.parse(new TextDecoder().decode(decode64(v)));
  const head=unpack(parts[0]),claims=unpack(parts[1]),now=Date.now()/1000;
  if(head.alg!=='RS256'||!['accounts.google.com','https://accounts.google.com'].includes(claims.iss)||claims.aud!==audience||claims.nonce!==nonce||!Number.isFinite(claims.exp)||claims.exp<=now||!Number.isFinite(claims.iat)||claims.iat>now+60||typeof claims.sub!=='string'||!claims.sub)return null;
  if(!googleKeys||googleKeys.until<=now){const r=await fetch('https://www.googleapis.com/oauth2/v3/certs');if(!r.ok)return null;googleKeys={keys:(await r.json()).keys,until:now+300}}
  const jwk=googleKeys.keys.find(k=>k.kid===head.kid);if(!jwk)return null;
  const key=await crypto.subtle.importKey('jwk',jwk,{name:'RSASSA-PKCS1-v1_5',hash:'SHA-256'},false,['verify']);
  return await crypto.subtle.verify('RSASSA-PKCS1-v1_5',key,decode64(parts[2]),new TextEncoder().encode(parts.slice(0,2).join('.')))?claims.sub:null;
 }catch{return null}
}

export default {async fetch(req,env){
 try {
  const path=new URL(req.url).pathname;
  if(path.startsWith('/api/account/'))return await accountRoute(req,env,path);
  if(path==='/' && req.method==='GET')return new Response(page,{headers:{'Content-Type':'text/html;charset=utf-8','Referrer-Policy':'no-referrer'}});
  if(path==='/api/schedule' && req.method==='GET'){
    const today=new Date(Date.now()+19800000).toISOString().slice(0,10);
    const {results}=await env.DB.prepare('SELECT doctor, day, time FROM visits WHERE day>=?').bind(today).all();
    const busy=new Set(results.map(v=>[v.doctor,v.day,v.time].join('|')));
    return json(doctors.map(d=>({...d,slots:schedule(d).filter(s=>!busy.has([d.id,s.day,s.time].join('|')))})));
  }
  if(req.method!=='POST')return json({error:'Page unavailable.'},404);
  if(req.headers.get('origin') && !allowedOrigin(req))return json({error:'Invalid origin.'},403);
  const body=await req.json().catch(()=>null);
  if(!body)return json({error:'Invalid request.'},400);
  if(path==='/api/book'){
   const doc=doctors.find(d=>d.id===body.doctor);
   if(!doc || !schedule(doc).some(s=>s.day===body.day && s.time===body.time))return json({error:'Choose a future clinic appointment.'},400);
   const key=crypto.randomUUID();
   const account=await getAccount(req,env.DB);
   const r=await env.DB.prepare('INSERT INTO visits(access_hash,doctor,day,time,account_id) VALUES(?,?,?,?,?) ON CONFLICT(doctor,day,time) DO NOTHING').bind(await hash(key),doc.id,body.day,body.time,account?.id||null).run();
   return r.meta.changes?json({key},201):json({error:'Someone just reserved that time. Choose another.'},409);
  }
  if(!['/api/find','/api/cancel'].includes(path))return json({error:'Page unavailable.'},404);
  if(typeof body.key!=='string'||body.key.length!==36)return json({error:'Check your booking code.'},400);
  const digest=await hash(body.key);
  if(path==='/api/find'){
   const visit=await env.DB.prepare('SELECT doctor,day,time FROM visits WHERE access_hash=?').bind(digest).first();
   return visit?json(visit):json({error:'No active booking matches this code.'},404);
  }
  const r=await env.DB.prepare('DELETE FROM visits WHERE access_hash=?').bind(digest).run();
  return r.meta.changes?json({cancelled:true}):json({error:'No active booking matches this code.'},404);
 }catch{return json({error:'The booking desk is temporarily unavailable. Please try again.'},503);}
}};
