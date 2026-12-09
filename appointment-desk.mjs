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
const page="<!doctype html><html lang=\"en\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><meta name=\"theme-color\" content=\"#203d38\"><title>MediSlot AI | Appointment desk</title><style>\n*{box-sizing:border-box}body{margin:0;background:#f6f4ec;color:#223d36;font:16px/1.55 system-ui,sans-serif}main,header,footer{max-width:1160px;margin:auto;padding:0 5vw}header,footer{display:flex;align-items:center;justify-content:space-between}header{min-height:78px;border-bottom:1px solid #c8cdc0}b.brand{font:700 25px Georgia}.plus{background:#b9d8ac;border-radius:8px;padding:3px 9px;margin-right:8px}button,select,input{font:inherit}button,select{cursor:pointer}button,select,input{border:1px solid #aab7a9;border-radius:7px;background:#fffef8;padding:9px 14px;color:inherit}button:hover,select:hover{border-color:#385849}button:focus-visible,select:focus-visible,input:focus-visible{outline:3px solid #a9582b;outline-offset:3px}.hero{display:grid;grid-template-columns:1.25fr .85fr;align-items:center;gap:7%;padding:55px 0}.eyebrow{font:700 12px/1.5 ui-monospace,monospace;letter-spacing:.13em;text-transform:uppercase}.hero h1{font:normal clamp(50px,6.7vw,91px)/.97 Georgia;margin:12px 0 18px;letter-spacing:-.055em}.hero h1 i{color:#47755b}p{max-width:52ch}.ticket{border-radius:14px;background:#22483e;color:#f2f3d9;transform:rotate(2deg);padding:22px 25px;box-shadow:7px 8px #d6ddcc}.ticket strong{font:normal 38px/1.1 Georgia;display:block;margin:13px 0 5px}.ticket .stub{border-top:1px dashed #adbea8;margin-top:24px;padding-top:12px;display:flex;align-items:center;justify-content:space-between}.bars{width:70px;height:26px;background:repeating-linear-gradient(90deg,#deeaca 0 2px,transparent 2px 4px,#deeaca 4px 5px,transparent 5px 9px)}.desk{border-top:1px solid #b9c4b7;padding:25px 0 45px}.row{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}h2{font:normal 38px Georgia;margin:4px 0 12px}.cards{display:grid;grid-template-columns:repeat(3,1fr);gap:15px;margin-top:20px}.card{border:1px solid #c7d0c3;border-radius:12px;padding:20px;background:#fffef8;display:flex;flex-direction:column;align-items:flex-start}.mark{border-radius:40% 55% 44% 58%;background:#dfe9d6;padding:9px 12px;font:italic 21px Georgia}.card:nth-child(3n+2) .mark{background:#f1d9c4}.card:nth-child(3n) .mark{background:#d9e5e9}h3{font:normal 23px Georgia;margin:12px 0 0}.card p{margin:4px 0 18px;font-size:14px}.card button{margin-top:auto}dialog{border:1px solid #c1cbbc;border-radius:14px;color:inherit;background:#fffef8;width:min(480px,94vw);padding:24px;max-height:90dvh}dialog::backdrop{background:#15352cd4}label{display:block;margin:12px 0 4px;font-weight:600}dialog select,dialog input{width:100%}.action{background:#214b3e;color:white;border:0;margin-top:18px}.feedback{color:#833816}.code{overflow-wrap:anywhere;user-select:all;background:#e7eddc;padding:12px;border-radius:6px}footer{border-top:1px solid #c8cdc0;padding-top:18px;padding-bottom:20px;font-size:13px}button:disabled{opacity:.6;cursor:wait}@media(max-width:780px){.cards{grid-template-columns:repeat(2,1fr)}.hero{gap:5%}.ticket strong{font-size:30px}}@media(max-width:600px){.hero{grid-template-columns:1fr;gap:20px;padding:32px 0}.ticket{transform:none}.ticket .stub{margin-top:12px}.cards{grid-template-columns:1fr}.card{padding:17px}header{min-height:65px}header button{font-size:14px}.row select{width:100%}}\n</style></head><body><header><b class=\"brand\"><span class=\"plus\">✚</span>MediSlot AI</b><button id=\"manage\">My booking</button></header><main>\n<section class=\"hero\"><div><span class=\"eyebrow\">Outpatient appointment desk</span><h1>Find a time<br><i>for your visit.</i></h1><p>Browse specialists, pick an open time and keep your booking code to manage your visit.</p></div><aside class=\"ticket\"><span class=\"eyebrow\">Clinic timetable</span><strong id=\"next\">Upcoming clinics</strong><span id=\"nextDetail\">Appointments for the next four weeks</span><div class=\"stub\"><span class=\"eyebrow\">India Standard Time</span><span aria-hidden=\"true\" class=\"bars\"></span></div></aside></section>\n<section class=\"desk\"><div class=\"row\"><h2>Find a specialist</h2><select aria-label=\"Filter by department\" id=\"filter\"><option value=\"\">All departments</option></select></div><div id=\"status\" role=\"status\">Checking availability…</div><div class=\"cards\" id=\"cards\"></div></section></main><footer><span>MediSlot AI</span><span>Demo clinic · fictional visits only</span></footer>\n<dialog id=\"box\"><div class=\"row\"><h2 id=\"title\"></h2><button id=\"close\" aria-label=\"Close dialog\">×</button></div><div id=\"panel\"></div><p id=\"msg\" role=\"status\" class=\"feedback\"></p></dialog>\n<script>\nconst el=id=>document.getElementById(id);let docs=[],revision=0;\nconst fmt=day=>new Date(day+'T12:00:00Z').toLocaleDateString('en-IN',{weekday:'short',day:'numeric',month:'short',timeZone:'UTC'});\nconst label=s=>fmt(s.day)+' · '+s.time+' IST';\nasync function api(path,data){const r=await fetch('/api/'+path,data?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)}:{});const v=await r.json();if(!r.ok)throw Error(v.error||'Please try again.');return v}\nfunction element(tag,txt,cls){const n=document.createElement(tag);n.textContent=txt;if(cls)n.className=cls;return n}\nfunction button(txt,fn,cls){const n=element('button',txt,cls);n.onclick=async()=>{const current=revision;n.disabled=true;try{await fn()}catch(e){if(revision===current)el('msg').textContent=e.message}finally{n.disabled=false}};return n}\nfunction show(title){revision++;el('title').textContent=title;el('msg').textContent='';el('panel').replaceChildren();if(!el('box').open)el('box').showModal();return el('panel')}\nasync function load(){try{docs=await api('schedule');const f=el('filter'),prev=f.value;f.replaceChildren(new Option('All departments',''));docs.forEach(d=>f.add(new Option(d.department,d.department)));f.value=prev;render();el('status').textContent='';const all=docs.flatMap(d=>d.slots.map(s=>({...s,dept:d.department}))).sort((a,b)=>(a.day+a.time).localeCompare(b.day+b.time));el('next').textContent=all.length?fmt(all[0].day):'Fully booked';el('nextDetail').textContent=all.length?'Next opening · '+all[0].dept+' · '+all[0].time:'Check back for openings.'}catch{docs=[];render();el('status').replaceChildren('Availability could not load. ',button('Try again',load))}}\nfunction render(){const grid=el('cards');grid.replaceChildren();docs.filter(d=>!el('filter').value||d.department===el('filter').value).forEach(d=>{const c=element('article','','card');c.append(element('span',d.name.split(' ').slice(1).map(s=>s[0]).slice(0,2).join(''),'mark'),element('h3',d.name),element('p',d.department),element('p',d.slots.length?'Next · '+label(d.slots[0]):'Fully booked'));if(d.slots.length)c.append(button('Choose a time →',()=>book(d)));grid.append(c)})}\nfunction book(d){const p=show('Choose a time');p.append(element('p',d.name+' · '+d.department));const l=element('label','Available appointments');l.htmlFor='slot';const s=element('select','');s.id='slot';d.slots.forEach((v,i)=>s.add(new Option(label(v),i)));p.append(l,s,button('Confirm demo booking',async()=>{const choice=d.slots[Number(s.value)];let v;try{v=await api('book',{doctor:d.id,...choice})}catch(e){await load();throw e}const out=show('Visit confirmed');out.append(element('p',d.name+' · '+label(choice)),element('p','Save this private code to look up or cancel your booking.'),element('p',v.key,'code'));await load()},'action'))}\nfunction manage(){const p=show('My booking'),l=element('label','Private booking code'),i=element('input','');l.htmlFor=i.id='key';i.autocomplete='off';p.append(l,i,button('Find booking',async()=>{const key=i.value.trim();const v=await api('find',{key});const out=show('Booking details');out.append(element('p',(docs.find(d=>d.id===v.doctor)?.name||v.doctor)+' · '+label(v)),button('Cancel this visit',()=>{const confirm=show('Cancel this visit?');confirm.append(element('p','Your appointment time will become available again.'),button('Yes, cancel visit',async()=>{await api('cancel',{key});show('Visit cancelled').append(element('p','The time has been released.'));await load()},'action'),button('Keep my visit',()=>el('box').close()))}))},'action'))}\nel('manage').onclick=manage;el('close').onclick=()=>el('box').close();el('filter').onchange=render;load();\n</script></body></html>\n";
const json=(body,status=200)=>Response.json(body,{status,headers:{'Cache-Control':'no-store'}});
const hash=async key=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(key))),b=>b.toString(16).padStart(2,'0')).join('');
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
export default {async fetch(req,env){
 try {
  const path=new URL(req.url).pathname;
  if(path==='/' && req.method==='GET')return new Response(page,{headers:{'Content-Type':'text/html;charset=utf-8','Referrer-Policy':'no-referrer'}});
  if(path==='/api/schedule' && req.method==='GET'){
    const today=new Date(Date.now()+19800000).toISOString().slice(0,10);
    const {results}=await env.DB.prepare('SELECT doctor, day, time FROM visits WHERE day>=?').bind(today).all();
    const busy=new Set(results.map(v=>[v.doctor,v.day,v.time].join('|')));
    return json(doctors.map(d=>({...d,slots:schedule(d).filter(s=>!busy.has([d.id,s.day,s.time].join('|')))})));
  }
  if(req.method!=='POST')return json({error:'Page unavailable.'},404);
  if(req.headers.get('origin') && req.headers.get('origin')!==new URL(req.url).origin)return json({error:'Invalid origin.'},403);
  const body=await req.json().catch(()=>null);
  if(!body)return json({error:'Invalid request.'},400);
  if(path==='/api/book'){
   const doc=doctors.find(d=>d.id===body.doctor);
   if(!doc || !schedule(doc).some(s=>s.day===body.day && s.time===body.time))return json({error:'Choose a future clinic appointment.'},400);
   const key=crypto.randomUUID();
   const r=await env.DB.prepare('INSERT INTO visits(access_hash,doctor,day,time) VALUES(?,?,?,?) ON CONFLICT(doctor,day,time) DO NOTHING').bind(await hash(key),doc.id,body.day,body.time).run();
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
