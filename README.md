<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Quadrant Labs</title>
<meta name="description" content="Quadrant Labs sets up secure, practical AI tools for small law, wealth management and accounting firms in Utah.">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Sora:wght@600;700;800&family=Inter:wght@400;500;600&display=swap">
<style>
/* VOICE: calm, trustworthy local team for small professional firms.
   IDEA: the company name made physical: four blocks forming one square, one lit, turning in 3D.
   PICTURE: a live three.js scene of the four quadrant blocks in the hero.
   COLOUR and TYPE: white ground, near-black ink, deep blue accent, green for checks; Sora + Inter.
   LAYOUT: sticky nav, 3D hero, services, timeline, pricing, security, founders, contact, footer. */
:root{color-scheme:light dark;--bg:light-dark(#ffffff,#0b0e14);--ink:light-dark(#0f1420,#eef1f6);--mute:light-dark(#525c6b,#a3adbb);--line:light-dark(#e4e7ec,#232a36);--soft:light-dark(#f4f6fa,#121826);--blue:light-dark(#1d4ed8,#5b8cff);--blue2:light-dark(#dbe6ff,#1a2747);--green:light-dark(#0f8a5f,#34c58e)}
:root[data-theme=light]{color-scheme:light}:root[data-theme=dark]{color-scheme:dark}
*{box-sizing:border-box;min-width:0}
html{scroll-behavior:smooth;scroll-padding-top:76px}
body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.6 Inter,system-ui,sans-serif;overflow-x:clip}
h1,h2,h3{font-family:Sora,Inter,sans-serif;margin:0;line-height:1.08;text-wrap:balance;letter-spacing:-.02em}
p{margin:0}
a{color:var(--blue)}
.band{padding:clamp(56px,7vw,104px) max(5vw,16px)}
.in{max-width:1160px;margin:0 auto}
.btn{display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:0 22px;border-radius:12px;font-weight:600;text-decoration:none;border:0;cursor:pointer;font:600 16px Inter,sans-serif}
.btn.pri{background:var(--blue);color:#fff}.btn.pri:hover{filter:brightness(1.08)}
.btn.sec{background:transparent;color:var(--ink);border:1px solid var(--line)}.btn.sec:hover{background:var(--soft)}
a:focus-visible,button:focus-visible,input:focus-visible,textarea:focus-visible,select:focus-visible{outline:3px solid var(--blue);outline-offset:2px}
.eyebrow{font-size:14px;font-weight:600;color:var(--blue);margin-bottom:12px}
.sec-h{font-size:clamp(30px,4vw,44px);max-width:20ch}
.sec-p{color:var(--mute);font-size:18px;max-width:62ch;margin-top:14px}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}html{scroll-behavior:auto}}
</style>
</head>
<body>

<style>
.nav{position:sticky;top:0;z-index:20;background:color-mix(in srgb,var(--bg) 88%,transparent);backdrop-filter:blur(12px);border-bottom:1px solid var(--line)}
.nav .in{display:flex;align-items:center;justify-content:space-between;gap:16px;height:68px;padding:0 max(5vw,16px);max-width:none}
.logo{display:flex;align-items:center;gap:10px;font-family:Sora,sans-serif;font-weight:700;font-size:19px;color:var(--ink);text-decoration:none}
.mark{display:grid;grid-template-columns:repeat(2,10px);gap:3px}
.mark i{width:10px;height:10px;border-radius:2px;background:var(--ink)}.mark i:last-child{background:var(--blue)}
.links{display:flex;align-items:center;gap:26px}
.links a{color:var(--mute);text-decoration:none;font-size:15px;font-weight:500}.links a:hover{color:var(--ink)}
.links .btn{color:#fff;min-height:42px;padding:0 16px;font-size:15px}
@media(max-width:900px){.links a:not(.btn){display:none}}
</style>
<nav class="nav" aria-label="Main"><div class="in">
  <a class="logo" href="#top"><span class="mark" aria-hidden="true"><i></i><i></i><i></i><i></i></span>Quadrant Labs</a>
  <div class="links"><a href="#services">Services</a><a href="#how">How it works</a><a href="#pricing">Pricing</a><a href="#security">Security</a><a href="#about">About</a><a class="btn pri" href="#contact">Book a free audit</a></div>
</div></nav>

<style>
.hero{position:relative;overflow:hidden;background:radial-gradient(900px 500px at 75% 40%,var(--blue2),transparent 70%),var(--bg)}
.hero .in{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);gap:32px;align-items:center;min-height:min(640px,82vh)}
@media(max-width:860px){.hero .in{grid-template-columns:minmax(0,1fr);min-height:0}}
.hero h1{font-size:clamp(38px,5.4vw,62px);font-weight:800}
.hero h1 span{color:var(--blue)}
.hero .lead{font-size:clamp(17px,1.6vw,20px);color:var(--mute);margin-top:20px;max-width:46ch}
.ctas{display:flex;flex-wrap:wrap;gap:12px;margin-top:30px}
.pts{display:flex;flex-wrap:wrap;gap:10px 22px;margin-top:28px;font-size:14px;color:var(--mute)}
.pts span::before{content:"✓";color:var(--green);font-weight:700;margin-right:6px}
.stage{position:relative;height:clamp(320px,46vw,560px)}
.stage canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.fallback{position:absolute;inset:0;display:grid;place-items:center}
.fallback .q{display:grid;grid-template-columns:repeat(2,minmax(0,120px));gap:14px;transform:rotate(-12deg)}
.fallback .q i{aspect-ratio:1;border-radius:18px;background:linear-gradient(145deg,var(--soft),var(--line));box-shadow:0 20px 40px rgba(15,20,32,.15)}
.fallback .q i:last-child{background:linear-gradient(145deg,#4f7dff,#1d4ed8)}
.stage.live .fallback{display:none}
.hint{position:absolute;right:8px;bottom:6px;font-size:12px;color:var(--mute)}
</style>
<header class="band hero" id="top"><div class="in">
  <div>
    <p class="eyebrow">AI setup for Utah law, wealth and accounting firms</p>
    <h1>AI that gives your firm back <span>hours every week.</span></h1>
    <p class="lead">We set up secure AI tools for small law, wealth and accounting firms in Utah, train your team, and keep everything running.</p>
    <div class="ctas"><a class="btn pri" href="#contact">Book a free 30-minute AI audit</a><a class="btn sec" href="#services">See what we set up</a></div>
    <div class="pts"><span>Built in your own accounts</span><span>A person reviews every draft</span><span>Local Salt Lake City team</span></div>
  </div>
  <div class="stage" id="stage" aria-label="Four blocks forming a square, the Quadrant Labs mark, turning in 3D">
    <div class="fallback" aria-hidden="true"><div class="q"><i></i><i></i><i></i><i></i></div></div>
    <span class="hint" id="hint" hidden>Move your cursor to turn it</span>
  </div>
</div></header>

<style>
.svc-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr));gap:18px;margin-top:40px}
.svc{border:1px solid var(--line);border-radius:18px;padding:26px;background:var(--bg);transition:transform .25s,box-shadow .25s}
.svc:hover{transform:translateY(-4px);box-shadow:0 18px 40px rgba(15,20,32,.08)}
.svc .ic{width:44px;height:44px;border-radius:12px;background:var(--blue2);color:var(--blue);display:grid;place-items:center;margin-bottom:16px}
.svc h3{font-size:20px}
.svc p{color:var(--mute);margin-top:8px}
.review{margin-top:22px;font-size:15px;color:var(--mute)}
.review b{color:var(--ink)}
</style>
<section class="band" id="services"><div class="in">
  <p class="eyebrow">Services</p>
  <h2 class="sec-h">Five tools that take the busywork off your team</h2>
  <p class="sec-p">We start with what saves the most time at your firm and build on the software you already pay for.</p>
  <div class="svc-grid" id="svcs"></div>
  <p class="review"><b>Always reviewed:</b> a person at your firm approves everything before it reaches a client.</p>
</div></section>

<style>
.how{background:var(--soft)}
.tl{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:16px;margin-top:44px;position:relative}
.tl::before{content:"";position:absolute;left:4%;right:4%;top:19px;height:3px;background:linear-gradient(90deg,var(--blue),var(--green))}
.step{position:relative;padding-top:52px}
.step::before{content:"";position:absolute;top:6px;left:0;width:30px;height:30px;border-radius:50%;background:var(--bg);border:5px solid var(--blue)}
.step:last-child::before{border-color:var(--green)}
.step b{font-size:13px;color:var(--blue);font-weight:600}
.step h3{font-size:18px;margin-top:4px}
.step p{font-size:15px;color:var(--mute);margin-top:6px}
@media(max-width:820px){.tl{grid-template-columns:minmax(0,1fr);gap:26px;padding-left:46px}.tl::before{left:13px;right:auto;top:6px;bottom:6px;width:3px;height:auto;background:linear-gradient(180deg,var(--blue),var(--green))}.step{padding-top:0}.step::before{left:-46px;top:0}}
</style>
<section class="band how" id="how"><div class="in">
  <p class="eyebrow">How it works</p>
  <h2 class="sec-h">From first call to working tools in about four weeks</h2>
  <div class="tl">
    <div class="step"><b>Day 1</b><h3>Free audit call</h3><p>30 minutes to find where your team loses the most time.</p></div>
    <div class="step"><b>Week 1</b><h3>Plan and quote</h3><p>A written plan and price you approve before anything starts.</p></div>
    <div class="step"><b>Weeks 2–3</b><h3>Build</h3><p>Built inside your own accounts and tested with sample data.</p></div>
    <div class="step"><b>Week 4</b><h3>Train</h3><p>One team session and a one-page guide for each tool.</p></div>
    <div class="step"><b>Ongoing</b><h3>Support</h3><p>Fixes, updates and a monthly report of hours saved.</p></div>
  </div>
</div></section>

<style>
.tiers{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px;margin-top:40px;perspective:1200px}
@media(max-width:900px){.tiers{grid-template-columns:minmax(0,1fr)}}
.tier{border:1px solid var(--line);border-radius:20px;padding:28px;display:flex;flex-direction:column;gap:14px;background:var(--bg);transition:transform .35s,box-shadow .35s;transform-style:preserve-3d}
.tier:hover{transform:rotateX(4deg) translateY(-6px);box-shadow:0 26px 50px rgba(15,20,32,.12)}
.tier.pop{border:2px solid var(--blue);position:relative}
.badge{position:absolute;top:-13px;left:24px;background:var(--blue);color:#fff;font-size:13px;font-weight:600;padding:3px 12px;border-radius:20px}
.tier h3{font-size:22px}
.tier .inc{color:var(--mute);flex:1}
.price{font-family:Sora,sans-serif;font-weight:800;font-size:36px;white-space:nowrap}
.price small{font:500 15px Inter,sans-serif;color:var(--mute)}
.mo{font-weight:600;white-space:nowrap}
.note{color:var(--mute);font-size:15px;margin-top:22px;max-width:75ch}
</style>
<section class="band" id="pricing"><div class="in">
  <p class="eyebrow">Pricing</p>
  <h2 class="sec-h">Simple pricing, no surprises</h2>
  <div class="tiers">
    <article class="tier"><h3>Starter</h3><p class="inc">1 tool and a staff training session.</p><p class="price">$1,500 <small>setup</small></p><p class="mo">+ $250 / month support</p><a class="btn sec" href="#contact">Get started</a></article>
    <article class="tier pop"><span class="badge">Most popular</span><h3>Practice</h3><p class="inc">3 tools, training and 30 days of tuning.</p><p class="price">$3,500 <small>setup</small></p><p class="mo">+ $450 / month support</p><a class="btn pri" href="#contact">Book a free audit</a></article>
    <article class="tier"><h3>Full firm</h3><p class="inc">All 5 tools, 60 days of tuning and quarterly reviews.</p><p class="price">$6,000 <small>setup</small></p><p class="mo">+ $750 / month support</p><a class="btn sec" href="#contact">Get started</a></article>
  </div>
  <p class="note">50% of the setup fee is due at the start and 50% at handoff. Firms pay their own software subscriptions directly. Founding clients get a discounted setup.</p>
</div></section>

<style>
.secu{background:var(--ink);color:var(--bg)}
.secu .eyebrow{color:color-mix(in srgb,var(--blue) 60%,var(--bg))}
.secu .sec-p{color:color-mix(in srgb,var(--bg) 70%,var(--ink))}
.sgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:16px;margin-top:40px}
.sitem{border:1px solid color-mix(in srgb,var(--bg) 18%,var(--ink));border-radius:16px;padding:22px}
.sitem h3{font-size:17px;display:flex;gap:10px;align-items:flex-start}
.sitem h3::before{content:"✓";color:var(--green);flex:none}
.sitem p{margin-top:6px;font-size:15px;color:color-mix(in srgb,var(--bg) 70%,var(--ink))}
</style>
<section class="band secu" id="security"><div class="in">
  <p class="eyebrow">Security</p>
  <h2 class="sec-h">Your clients' information stays yours</h2>
  <p class="sec-p">Law, wealth and accounting firms run on trust. These rules are part of every project.</p>
  <div class="sgrid">
    <div class="sitem"><h3>Confidentiality first</h3><p>We sign a confidentiality agreement before we see anything.</p></div>
    <div class="sitem"><h3>Built in your accounts</h3><p>Everything lives in your own Microsoft 365 or Google Workspace.</p></div>
    <div class="sitem"><h3>Business AI only</h3><p>We only use business AI tools that don't train on your data.</p></div>
    <div class="sitem"><h3>People stay in charge</h3><p>A person reviews every draft before it reaches a client.</p></div>
    <div class="sitem"><h3>Everything handed back</h3><p>All passwords and settings are returned to you when we're done.</p></div>
  </div>
</div></section>

<style>
.team{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:18px;margin-top:40px}
@media(max-width:860px){.team{grid-template-columns:repeat(2,minmax(0,1fr))}}
.person{text-align:center}
.ph{aspect-ratio:1;border-radius:20px;background:var(--soft);border:1px dashed var(--line);display:grid;place-items:center;font-family:Sora,sans-serif;font-weight:700;font-size:34px;color:var(--blue)}
.person h3{font-size:18px;margin-top:14px}
.person p{color:var(--mute);font-size:14px}
</style>
<section class="band" id="about"><div class="in">
  <p class="eyebrow">About</p>
  <h2 class="sec-h">Four founders, one local team</h2>
  <p class="sec-p">Quadrant Labs is run by four brothers in Salt Lake City. We set things up in person, train your staff ourselves, and stay on call after launch.</p>
  <div class="team">
    <div class="person"><div class="ph">T</div><h3>Tino Roumpos</h3><p>Founder</p></div>
    <div class="person"><div class="ph">G</div><h3>Giano Roumpos</h3><p>Founder</p></div>
    <div class="person"><div class="ph">L</div><h3>Lucien Roumpos</h3><p>Founder</p></div>
    <div class="person"><div class="ph">W</div><h3>Will Roumpos</h3><p>Founder</p></div>
  </div>
</div></section>

<style>
.contact{background:var(--soft)}
.cgrid{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:40px;align-items:start}
@media(max-width:860px){.cgrid{grid-template-columns:minmax(0,1fr)}}
.info{display:grid;gap:14px;margin-top:26px}
.info div{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.info b{width:70px;color:var(--mute);font-weight:500}
.info span{font-weight:600;user-select:all}
.copy{min-height:36px;padding:0 12px;border-radius:9px;border:1px solid var(--line);background:var(--bg);color:var(--ink);cursor:pointer;font:500 14px Inter,sans-serif}
form{background:var(--bg);border:1px solid var(--line);border-radius:20px;padding:26px;display:grid;gap:14px}
.row2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}
@media(max-width:520px){.row2{grid-template-columns:minmax(0,1fr)}}
label{display:grid;gap:6px;font-size:14px;font-weight:600}
input,select,textarea{font:16px Inter,sans-serif;padding:12px;border:1px solid var(--line);border-radius:10px;background:var(--bg);color:var(--ink);width:100%}
textarea{min-height:110px;resize:vertical}
.out{display:none;background:var(--blue2);border-radius:12px;padding:14px;font-size:15px}
.out.on{display:block}
.out pre{white-space:pre-wrap;font:14px/1.5 Inter,sans-serif;margin:10px 0 0}
</style>
<section class="band contact" id="contact"><div class="in cgrid">
  <div>
    <p class="eyebrow">Contact</p>
    <h2 class="sec-h">Book a free 30-minute AI audit</h2>
    <p class="sec-p">Tell us a little about your firm and we'll find the three biggest time savers, with no obligation.</p>
    <div class="info">
      <div><b>Email</b><span id="em">tinoroumpos@gmail.com</span><button class="copy" type="button" data-copy="em">Copy</button></div>
      <div><b>Phone</b><span id="ph">(801) 865-1754</span><button class="copy" type="button" data-copy="ph">Copy</button></div>
      <div><b>Office</b><span>Salt Lake City, Utah</span></div>
    </div>
  </div>
  <form id="f" novalidate>
    <div class="row2"><label for="n">Name<input id="n" required autocomplete="name"></label><label for="firm">Firm<input id="firm" required autocomplete="organization"></label></div>
    <div class="row2"><label for="e">Email<input id="e" type="email" required autocomplete="email"></label><label for="p">Phone<input id="p" type="tel" autocomplete="tel"></label></div>
    <label for="sz">Firm size<select id="sz"><option>1–5 people</option><option>6–15 people</option><option>16–30 people</option><option>30+ people</option></select></label>
    <label for="m">What takes up most of your team's time?<textarea id="m"></textarea></label>
    <button class="btn pri" type="submit">Request my free audit</button>
    <div class="out" id="out" role="status"></div>
  </form>
</div></section>

<style>
footer{border-top:1px solid var(--line);font-size:14px;color:var(--mute)}
footer .in{display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px}
</style>
<footer class="band" style="padding-block:28px"><div class="in"><span>© 2026 Quadrant Labs · Salt Lake City, Utah</span><span>AI drafts are reviewed by people. We do not provide legal, tax or investment advice.</span></div></footer>

<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
<script>
{
const svcs=[
['Client intake','New inquiries are sorted, a draft reply is written and the first meeting is booked.','M4 6h16M4 12h10M4 18h7'],
['Meeting notes','Every meeting produces a summary, action items and a follow-up email, with client consent.','M6 4h9l3 3v13H6zM9 11h6M9 15h6'],
['Document first drafts','Engagement letters and routine documents drafted for your review.','M5 19l4-1 10-10-3-3L6 15zM14 6l3 3'],
['Internal assistant','Knows your firm’s procedures, so staff stop asking the same questions.','M12 3a6 6 0 0 1 4 10.5V17H8v-3.5A6 6 0 0 1 12 3zM9 21h6'],
['Client follow-up','Automatic reminders for missing documents, annual reviews and deadlines.','M12 7v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z']
];
document.getElementById('svcs').innerHTML=svcs.map(([t,d,p])=>`<article class="svc"><div class="ic"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${p}"/></svg></div><h3>${t}</h3><p>${d}</p></article>`).join('');

for(const b of document.querySelectorAll('.copy'))b.addEventListener('click',async()=>{
  const el=document.getElementById(b.dataset.copy),t=el.textContent;
  try{await navigator.clipboard.writeText(t);b.textContent='Copied'}catch(e){const r=document.createRange();r.selectNodeContents(el);const s=getSelection();s.removeAllRanges();s.addRange(r);b.textContent='Press Ctrl+C'}
  setTimeout(()=>b.textContent='Copy',2000);
});

const f=document.getElementById('f'),out=document.getElementById('out');
f.addEventListener('submit',ev=>{
  ev.preventDefault();
  const v=id=>document.getElementById(id).value.trim();
  if(!v('n')||!v('firm')||!/^\S+@\S+\.\S+$/.test(v('e'))){out.className='out on';out.textContent='Please add your name, firm and a valid email.';return}
  const msg=`Free AI audit request\nName: ${v('n')}\nFirm: ${v('firm')}\nEmail: ${v('e')}\nPhone: ${v('p')||'-'}\nFirm size: ${v('sz')}\nBiggest time sink: ${v('m')||'-'}`;
  out.className='out on';out.textContent='';
  const p1=document.createElement('p');p1.textContent='Almost done. Copy this message and email it to tinoroumpos@gmail.com, and we’ll reply within one business day.';
  const pre=document.createElement('pre');pre.textContent=msg;
  const btn=document.createElement('button');btn.type='button';btn.className='copy';btn.textContent='Copy message';btn.style.marginTop='10px';
  btn.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(msg);btn.textContent='Copied'}catch(e){const r=document.createRange();r.selectNodeContents(pre);const s=getSelection();s.removeAllRanges();s.addRange(r);btn.textContent='Press Ctrl+C'}});
  out.append(p1,pre,btn);
});

/* 3D quadrant mark */
const stage=document.getElementById('stage');
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
function start(){
  if(!window.THREE)return;
  let renderer;
  try{renderer=new THREE.WebGLRenderer({antialias:true,alpha:true})}catch(e){return}
  renderer.setPixelRatio(Math.min(devicePixelRatio,2));
  stage.prepend(renderer.domElement);stage.classList.add('live');
  const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(35,1,0.1,100);cam.position.set(0,0,9.5);
  const dark=()=>getComputedStyle(document.body).backgroundColor.match(/\d+/g).slice(0,3).reduce((a,b)=>a+ +b,0)<200;
  scene.add(new THREE.AmbientLight(0xffffff,.55));
  const key=new THREE.DirectionalLight(0xffffff,.9);key.position.set(4,6,8);scene.add(key);
  const rim=new THREE.PointLight(0x5b8cff,1.2,30);rim.position.set(-5,-3,4);scene.add(rim);
  const group=new THREE.Group();scene.add(group);
  const geo=new THREE.BoxGeometry(1.7,1.7,1.7);
  const edges=new THREE.EdgesGeometry(geo);
  const cubes=[];
  const pos=[[-1,1],[1,1],[-1,-1],[1,-1]];
  pos.forEach(([x,y],i)=>{
    const accent=i===3;
    const mat=new THREE.MeshStandardMaterial({color:accent?0x2f62f0:0xe9edf5,roughness:accent?.35:.55,metalness:accent?.25:.1});
    const m=new THREE.Mesh(geo,mat);m.position.set(x*1.12,y*1.12,0);m.userData={x:x*1.12,y:y*1.12,ph:i*1.3,accent};
    const ln=new THREE.LineSegments(edges,new THREE.LineBasicMaterial({color:accent?0x9db8ff:0xb7c0cf,transparent:true,opacity:.7}));m.add(ln);
    group.add(m);cubes.push(m);
  });
  function theme(){const d=dark();cubes.forEach(c=>{if(!c.userData.accent)c.material.color.set(d?0x1c2433:0xe9edf5)})}
  theme();new MutationObserver(theme).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
  matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change',theme);
  let tx=0,ty=0,rx=0,ry=0;
  const hint=document.getElementById('hint');if(matchMedia('(pointer:fine)').matches)hint.hidden=false;
  stage.addEventListener('pointermove',e=>{const r=stage.getBoundingClientRect();tx=((e.clientX-r.left)/r.width-.5)*0.9;ty=((e.clientY-r.top)/r.height-.5)*0.7});
  stage.addEventListener('pointerleave',()=>{tx=0;ty=0});
  function size(){const w=stage.clientWidth,h=stage.clientHeight;renderer.setSize(w,h,false);cam.aspect=w/h;cam.position.z=w<500?11.5:9.5;cam.updateProjectionMatrix()}
  const ro=new ResizeObserver(size);ro.observe(stage);size();
  let visible=true;const io=new IntersectionObserver(es=>{visible=es[0].isIntersecting});io.observe(stage);
  const clock=new THREE.Clock();
  function frame(){
    requestAnimationFrame(frame);
    if(!visible)return;
    const t=clock.getElapsedTime();
    rx+=(ty-rx)*.05;ry+=(tx-ry)*.05;
    const base=reduce?0:Math.sin(t*.45)*.38;
    group.rotation.set(-.3+rx+(reduce?0:Math.sin(t*.3)*.08),.5+base+ry,-.06);
    cubes.forEach(c=>{const s=reduce?0:Math.sin(t*1.1+c.userData.ph)*.12;const spread=c.userData.accent?1.12:1;c.position.x=c.userData.x*spread;c.position.y=c.userData.y*spread;c.position.z=s+(c.userData.accent?.25:0);c.rotation.y=reduce?0:Math.sin(t*.6+c.userData.ph)*.15});
    renderer.render(scene,cam);
  }
  frame();
}
if(document.readyState==='complete')start();else addEventListener('load',start);
}
</script>
</body>
</html>
