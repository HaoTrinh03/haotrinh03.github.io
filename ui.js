// Icons from Lucide. License in assets/lucide-LICENSE.txt
const paths={"github":"<path d=\"M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4\" />  <path d=\"M9 18c-4.51 2-5-2-7-2\" />","calendar":"<path d=\"M8 2v4\" />  <path d=\"M16 2v4\" />  <rect width=\"18\" height=\"18\" x=\"3\" y=\"4\" rx=\"2\" />  <path d=\"M3 10h18\" />  <path d=\"M8 14h.01\" />  <path d=\"M12 14h.01\" />  <path d=\"M16 14h.01\" />  <path d=\"M8 18h.01\" />  <path d=\"M12 18h.01\" />  <path d=\"M16 18h.01\" />","grad":"<path d=\"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z\" />  <path d=\"M22 10v6\" />  <path d=\"M6 12.5V16a6 3 0 0 0 12 0v-3.5\" />","orbit":"<path d=\"M16.466 7.5C15.643 4.237 13.952 2 12 2 9.239 2 7 6.477 7 12s2.239 10 5 10c.342 0 .677-.069 1-.2\" />  <path d=\"m15.194 13.707 3.814 1.86-1.86 3.814\" />  <path d=\"M19 15.57c-1.804.885-4.274 1.43-7 1.43-5.523 0-10-2.239-10-5s4.477-5 10-5c4.838 0 8.873 1.718 9.8 4\" />","layers":"<path d=\"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z\" />  <path d=\"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12\" />  <path d=\"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17\" />","timeline":"<rect width=\"18\" height=\"18\" x=\"3\" y=\"4\" rx=\"2\" />  <path d=\"M16 2v4\" />  <path d=\"M3 10h18\" />  <path d=\"M8 2v4\" />  <path d=\"M17 14h-6\" />  <path d=\"M13 18H7\" />  <path d=\"M7 14h.01\" />  <path d=\"M17 18h.01\" />","cube":"<path d=\"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z\" />  <path d=\"m3.3 7 8.7 5 8.7-5\" />  <path d=\"M12 22V12\" />","reset":"<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\" />  <path d=\"M3 3v5h5\" />","users":"<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\" />  <circle cx=\"9\" cy=\"7\" r=\"4\" />  <path d=\"M22 21v-2a4 4 0 0 0-3-3.87\" />  <path d=\"M16 3.13a4 4 0 0 1 0 7.75\" />","grid":"<rect width=\"7\" height=\"7\" x=\"3\" y=\"3\" rx=\"1\" />  <rect width=\"7\" height=\"7\" x=\"14\" y=\"3\" rx=\"1\" />  <rect width=\"7\" height=\"7\" x=\"14\" y=\"14\" rx=\"1\" />  <rect width=\"7\" height=\"7\" x=\"3\" y=\"14\" rx=\"1\" />","list":"<path d=\"M3 12h.01\" />  <path d=\"M3 18h.01\" />  <path d=\"M3 6h.01\" />  <path d=\"M8 12h13\" />  <path d=\"M8 18h13\" />  <path d=\"M8 6h13\" />","code":"<path d=\"m18 16 4-4-4-4\" />  <path d=\"m6 8-4 4 4 4\" />  <path d=\"m14.5 4-5 16\" />","video":"<path d=\"m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5\" />  <rect x=\"2\" y=\"6\" width=\"14\" height=\"12\" rx=\"2\" />","results":"<path d=\"M12 7v14\" />  <path d=\"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z\" />","pdf":"<path d=\"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z\" />  <path d=\"M14 2v4a2 2 0 0 0 2 2h4\" />  <path d=\"M10 9H8\" />  <path d=\"M16 13H8\" />  <path d=\"M16 17H8\" />","save":"<path d=\"M8 2v4\" />  <path d=\"M16 2v4\" />  <path d=\"M21 13V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8\" />  <path d=\"M3 10h18\" />  <path d=\"M16 19h6\" />  <path d=\"M19 16v6\" />","details":"<circle cx=\"12\" cy=\"12\" r=\"10\" />  <path d=\"M12 16v-4\" />  <path d=\"M12 8h.01\" />","menu":"<line x1=\"4\" x2=\"20\" y1=\"12\" y2=\"12\" />  <line x1=\"4\" x2=\"20\" y1=\"6\" y2=\"6\" />  <line x1=\"4\" x2=\"20\" y1=\"18\" y2=\"18\" />","sun":"<circle cx=\"12\" cy=\"12\" r=\"4\" />  <path d=\"M12 2v2\" />  <path d=\"M12 20v2\" />  <path d=\"m4.93 4.93 1.41 1.41\" />  <path d=\"m17.66 17.66 1.41 1.41\" />  <path d=\"M2 12h2\" />  <path d=\"M20 12h2\" />  <path d=\"m6.34 17.66-1.41 1.41\" />  <path d=\"m19.07 4.93-1.41 1.41\" />","moon":"<path d=\"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z\" />","close":"<path d=\"M18 6 6 18\" />  <path d=\"m6 6 12 12\" />","id":"<path d=\"M16 2v2\" />  <path d=\"M7 22v-2a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2\" />  <path d=\"M8 2v2\" />  <circle cx=\"12\" cy=\"11\" r=\"3\" />  <rect x=\"3\" y=\"4\" width=\"18\" height=\"18\" rx=\"2\" />","team":"<path d=\"M18 21a8 8 0 0 0-16 0\" />  <circle cx=\"10\" cy=\"8\" r=\"5\" />  <path d=\"M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3\" />","down":"<path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\" />  <polyline points=\"7 10 12 15 17 10\" />  <line x1=\"12\" x2=\"12\" y1=\"15\" y2=\"3\" />"};
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const ico=k=>'<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">'+paths[k]+'</svg>';
const ext='target="_blank" rel="noopener noreferrer"';
const day=s=>new Date(s+'T00:00:00Z').toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric',timeZone:'UTC'});
const tagDate=(s,t='Due')=>`<time class="date" datetime="${s}">${ico('calendar')}${t} ${day(s)}</time>`;
const c=course, group=c.project;
$('header').innerHTML=`<div class="wrap bar"><a class="brand" href="#overview"><img src="assets/mark.svg" alt="">${c.name}</a>
<nav id="nav" aria-label="Page"><a href="#overview" class="active">Overview</a><a href="#group">Group Project</a><a href="#individual">Assignments</a></nav>
<div class="nav-actions"><a class="btn profile" href="${c.github}" ${ext} aria-label="GitHub profile">${ico('github')}GitHub</a>
<button id="theme" class="iconbtn"></button><button class="iconbtn" id="menu" aria-label="Menu" aria-expanded="false" aria-controls="nav">${ico('menu')}</button></div></div>`;
function theme(){
 const bright=document.documentElement.dataset.theme==='light';
 $('#theme').innerHTML=ico(bright?'moon':'sun');
 $('#theme').title=bright?'Use dark theme':'Use light theme';$('#theme').setAttribute('aria-label',$('#theme').title);
}
theme();
$('#theme').onclick=()=>{let next=document.documentElement.dataset.theme==='light'?'dark':'light';document.documentElement.dataset.theme=next;try{localStorage.setItem('cv-theme',next)}catch{}theme();window.dispatchEvent(new Event('themechange'))};
function toggleMenu(show){$('#nav').classList.toggle('open',show);$('#menu').setAttribute('aria-expanded',show);$('#menu').innerHTML=ico(show?'close':'menu')}
$('#menu').onclick=()=>toggleMenu(!$('#nav').classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('#menu')&&$('#nav').classList.contains('open'))toggleMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#nav').classList.contains('open')){toggleMenu(false);$('#menu').focus()}});
$('#cohort').textContent=c.cohort;$('#university').textContent=c.university;
$('#student').textContent=c.id?'Student ID '+c.id:'';
function resources(links,project){
 const names={results:'Results',pdf:'PDF Report',code:'Code',video:'Video'};
 return '<div class="resources">'+Object.keys(names).map(key=>{
  const body=ico(key)+names[key],label=project+' · '+names[key];
  return links[key]?`<a href="${links[key]}" class="res live" aria-label="${label}" ${ext}>${body}</a>`:
  `<span class="res wait" tabindex="0" aria-label="${label} pending" aria-disabled="true" title="Pending publication">${body}</span>`
 }).join('')+'</div>';
}
$('#cover').href=group.links.results;$('#cover').target='_blank';$('#cover').rel='noopener noreferrer';
$('#features').innerHTML=[[36,62],[92,23],[179,109],[215,149],[229,80],[78,194],[118,129],[268,151],[272,55],[308,125],[369,154],[407,91],[340,44],[180,166],[326,169],[54,145],[136,84]].map(([x,y],i)=>`<g transform="translate(${x} ${y})" stroke="${i%3===1?'#e3ff7a':'#5affcd'}" fill="none" stroke-width="1.3"><circle r="${i%4+4}"/><path d="M-2.4 0h4.8M0-2.4v4.8"/></g>`).join('');
$('#group-info').innerHTML=`<div class="labels"><button class="tag" id="proposal" title="Read the proposal draft">${group.stage} ${ico('details')}</button>${tagDate(c.milestones[4][1],'Final due')}</div>
<h3><a href="${group.links.results}" ${ext}>${group.title}</a></h3><p>${group.summary}</p>
<div class="team">${ico('team')}${c.members.map(m=>m.url?`<a href="${m.url}" ${ext}>${m.name}</a>`:m.name).join('<b>·</b>')}</div>${resources(group.links,'Group project')}`;
const label=item=>`<div class="labels"><span class="tag">${item.id}</span>${tagDate(item.date)}</div>`;
$('#items').innerHTML=c.assignments.map(({id,title,summary,links},i)=>`<article class="assignment" id="${id}">${label(c.assignments[i])}<h3><button data-item="${i}" title="View assignment details">${title}${ico('details')}</button></h3><p>${summary}</p>${resources(links,id)}</article>`).join('');
$('footer').innerHTML=`<div class="wrap"><div class="subfoot"><span>${c.name} · ${c.cohort}</span><a href="#overview">Back to top</a></div>
<small>Interactive model from the <a href="https://graphics.stanford.edu/data/3Dscanrep/#bunny" ${ext}>Stanford 3D Scanning Repository</a> · <button class="disclosure">Credits &amp; AI disclosure</button></small></div>`;
$$('[data-ico]').forEach(x=>x.innerHTML=ico(x.dataset.ico));
const modal=$('dialog'),panel=$('.panel');
function openPanel(title,body){
 panel.innerHTML=`<div class="section-heading"><h2 id="dialog-title">${title}</h2><button class="iconbtn" aria-label="Close" autofocus>${ico('close')}</button></div>${body}`;
 $('.panel .iconbtn').onclick=()=>modal.close();modal.showModal();modal.scrollTop=0;
}
modal.onclick=e=>{if(e.target===modal)modal.close()};
$('.disclosure').onclick=()=>openPanel('Credits & AI disclosure',`<p>This portfolio adapts the structure of <a href="https://dtuan39.github.io/" ${ext}>Nguyễn Đăng Tuấn’s course page</a>. Individual assignment topics and dates follow that page. Group milestones follow the VGU project brief.</p><p>The interactive model uses the Stanford Bunny mesh distributed by Mikola Lysenko. Icons are from Lucide. Typefaces are Manrope and DM Mono.</p><p>OpenAI ChatGPT helped with the website, the proposal draft and starter code. The street scene and its feature markers illustrate the idea. They are not measured results.</p>`);
$('#proposal').onclick=()=>openPanel('G1 proposal draft',`<p class="small">Proposed topic · ${day(c.milestones[0][1])}</p><h3>${group.title}</h3><p>When a robot turns past a sign, a moving camera can blur the letters. Which method still matches the right corners to an earlier view?</p><h3>Planned comparison</h3><p>We propose testing 60 image pairs from 12 HPatches sequences. Each method can keep up to 500 keypoints per image. We will compare original images with 5- and 9-pixel horizontal blur, using a 3-pixel tolerance, correct match counts and CPU time.</p><p>We expect ORB’s matching accuracy to fall more than SIFT’s. This is a hypothesis. The team page carries the shared project record.</p><div class="resources"><a class="res live" href="${group.links.results}" ${ext}>${ico('users')}Group page</a><a class="res" href="https://github.com/hpatches/hpatches-dataset#full-image-sequences" ${ext}>${ico('layers')}HPatches</a></div><p class="small">AI disclosure · ChatGPT assisted with the proposal, literature search and starter code. Benchmark evaluation is pending.</p>`);
$$('[data-item]').forEach(b=>b.onclick=()=>{let item=c.assignments[+b.dataset.item];openPanel(item.title,label(item)+'<p>'+item.summary+'</p><ul>'+item.plan.map(t=>'<li>'+t+'</li>').join('')+'</ul>'+resources(item.links,item.id)+'<p class="small">Dashed items are pending publication.</p>')});
$$('[data-view]').forEach(b=>b.onclick=()=>{$('#items').classList.toggle('list',b.dataset.view==='list');$$('[data-view]').forEach(t=>t.setAttribute('aria-pressed',t===b))});
const events=c.milestones.concat(c.assignments.map(x=>[x.id,x.date,x.title])).sort((a,b)=>a[1].localeCompare(b[1]));
function calendar(rows){
 const compact=s=>s.replaceAll('-',''),stamp=new Date().toISOString().replace(/[-:]/g,'').slice(0,15)+'Z';
 let lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//VGU CV Coursework//EN','CALSCALE:GREGORIAN'];
 for(const [id,t,name,end] of rows){
   lines.push('BEGIN:VEVENT','UID:cvpai-'+id+'-'+compact(t)+'@haotrinh03.github.io','DTSTAMP:'+stamp);
   if(id.startsWith('G')&&!end)lines.push('DTSTART:'+compact(t)+'T165900Z','DTEND:'+compact(t)+'T170000Z');
   else{let next=new Date((end||t)+'T00:00:00Z');next.setUTCDate(next.getUTCDate()+1);lines.push('DTSTART;VALUE=DATE:'+compact(t),'DTEND;VALUE=DATE:'+compact(next.toISOString().slice(0,10)))}
   lines.push('SUMMARY:CVPAI '+id+' - '+name,'END:VEVENT')
 }
 lines.push('END:VCALENDAR');let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([lines.join('\r\n')+'\r\n'],{type:'text/calendar'}));a.download='cvpai-schedule.ics';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
}
function schedule(initial){
 openPanel('Course schedule',`<p class="small">Group submissions are due at 23:59 Vietnam time. Individual deadlines are listed by date.</p>
 <div class="filters" role="group" aria-label="Filter deadlines">${['All','Group','Individual'].map(t=>'<button>'+t+'</button>').join('')}</div><div id="dates"></div><button class="btn" id="ical">${ico('save')}Download calendar</button>`);
 function filter(t){
  $$('.filters button').forEach(x=>x.setAttribute('aria-pressed',x.textContent===t));
  let rows=events.filter(([id])=>t==='All'||t[0]===id[0]);
  $('#dates').innerHTML=rows.map(([id,d,title,end])=>`<div class="event"><span class="code ${id[0]==='I'?'individual':''}">${id}</span><span>${title}</span><time datetime="${d}">${end?day(d).replace(',', '–'+Number(end.slice(-2))+','):day(d)}</time></div>`).join('');
  $('#ical').onclick=()=>calendar(rows)
 }
 $$('.filters button').forEach(x=>x.onclick=()=>filter(x.textContent));filter(initial);
}
$$('[data-schedule]').forEach(b=>b.onclick=()=>schedule(b.dataset.schedule));
function scrollState(){
 const current=$('#individual').getBoundingClientRect().top<120||window.innerHeight+scrollY>=document.documentElement.scrollHeight-3?'individual':$('#group').getBoundingClientRect().top<125?'group':'overview';
 $$('nav a').forEach(a=>{let active=a.hash==='#'+current;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});
}
addEventListener('scroll',scrollState,{passive:true});scrollState();
