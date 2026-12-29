// The conference page, flashpointhistory.com/nyscss (BK 2026-12-28 14:55). Words: CJ's Conference-Page DRAFT v3, unchanged.
// One static page in public/nyscss/, apart from the React site. Unlisted and noindex. `npm run build` writes it first.
import fs from 'fs'
const W = 'What it is', Q = 'The question', S = 'Standards practiced', K = 'Skills practiced', C = 'Content', T = 'Time and setup', N = 'Before you use it'
const both = (g, u) => `<b>Global:</b> ${g}<br><b>US:</b> ${u}`
const SECTIONS = [
  { id: 'global', short: 'Global 10R', name: 'Global History and Geography 10R', items: [
    { id: 'long-day', t: '1832: The Long Day', img: 'long', alt: 'The game at its first build: Manchester in 1782, a map, and two things the player can build', url: 'longday.flashpointhistory.com', log: 1, rows: {
      [W]: 'Students are Manchester. On each of six turns they choose what to build, predict who pays most for it, and watch the town grow. A ledger keeps track of what the city makes and what it costs the people.',
      [Q]: "Was Manchester's growth worth what it cost?",
      [S]: ['10.3a farming changes in Great Britain', '10.3b what a place needs to industrialize', '10.3c how factories and cities changed daily life, and Britain beside Meiji Japan', '10.3d labor reform, Marxism and the Irish potato famine'],
      [K]: 'Explanation · Document Use',
      [C]: "Enclosure, Arkwright's mill, the Bridgewater Canal, Robert Owen, child labor and the Sadler Committee, the Liverpool and Manchester Railway, the Factory Act of 1833, Engels and Marx, the Public Health Act, Osaka in 1883",
      [T]: 'About 25 minutes of class. One student per device, with partners for turns 3 and 4. Students write their final answer on a paper log.',
      [N]: 'The testimony describes children being beaten and working 16-hour days. Preview it.' } },
    { id: 'price-of-empire', t: 'The Price of Empire', img: 'empire', alt: 'The game in India: a mill, ships at sea, and fields switched between food and cotton', url: 'priceofempire.flashpointhistory.com', rows: {
      [W]: 'Students keep a trade running in India, China, the Congo and Japan, and see what each choice does to the people who live there. After each place they name the kind of control it was under. At the end they write four short answers.',
      [Q]: '“Who do you think will pay this time?” The game asks it before China, the Congo and Japan.',
      [S]: ['10.4a why industrial countries wanted colonies, and how they controlled them', '10.4b how Japan answered Western imperialism'],
      [K]: 'Explanation · Document Use',
      [C]: "Indian cotton and the famine of 1876, the opium trade, Lin Zexu, the First Opium War, the Treaty of Nanjing, Leopold's Congo, the Meiji government, the Iwakura Mission, the Satsuma Rebellion",
      [T]: 'About 20 minutes of class. Solo. Students download a PDF game log and turn it in.',
      [N]: 'Students give orders for Britain and for King Leopold. The game covers famine, addiction and forced labor. Preview it. Its scenes were made with AI, and the first screen says so.' } },
    { id: 'world-on-fire', t: 'World on Fire', img: 'wof', alt: 'Choosing Sides: a map of Europe with a clue to match to the powers it describes', url: 'worldonfire.flashpointhistory.com' }] },
  { id: 'us', short: 'US 11R', name: 'US History and Government 11R', items: [
    { id: 'family-lines', t: 'Family Lines: The Ashwoods in Crisis (1820–1861)', img: 'family', alt: 'A sealed letter from the family trunk, with a button to break the seal', url: 'familylines.flashpointhistory.com', log: 1, rows: {
      [W]: "Students open a family's trunk and read nine documents in order: letters, journal pages, newspapers and notes. They watch one Missouri family split over slavery, then answer one question with two documents as proof.",
      [Q]: 'Was the Civil War inevitable?',
      [S]: ['11.3b how the fight over slavery in new territories divided the country', "11.3c Lincoln's election, secession and the start of the war"],
      [K]: 'Thesis · Document Use · Explanation',
      [C]: "The Missouri Compromise, the Compromise of 1850, the Fugitive Slave Act, the Kansas-Nebraska Act, Bleeding Kansas, Dred Scott, John Brown's raid, the election of 1860, Fort Sumter",
      [T]: 'One class period. Solo, with three questions to talk over with a partner. Students write on a paper log.',
      [N]: 'The Ashwoods are an invented family. The events around them are real. The house, trunk and family pictures were made with AI. It uses language from the time about Black Americans, including words from the Dred Scott decision. Preview it.' } },
    { id: '1861', t: '1861: The Weight of the Union', img: 'l1861', alt: "Lincoln's blockade proclamation beside an advisor's questions", url: '1861.flashpointhistory.com', log: 1, rows: {
      [W]: 'Students are Abraham Lincoln. An advisor brings a real document, asks them to find the proof in it, and pushes back on their order. They make seven calls, then see what Lincoln did.',
      [Q]: "How did one president's decisions help save the Union?",
      [S]: ['11.3c why the North won', 'how presidential power grew, with habeas corpus and the Emancipation Proclamation', 'the ideas in the Gettysburg Address'],
      [K]: 'Document Use · Explanation · Civic Principle',
      [C]: 'Fort Sumter and the blockade, habeas corpus in Maryland, the Trent affair, the Emancipation Proclamation, the Vallandigham arrest, Gettysburg, Grant, the election of 1864',
      [T]: "Built for three class periods. One student per device, with one partner stop. Students need the paper log. It's the only record of their work." } }] },
  { id: 'both', short: 'Both courses', name: 'Both courses', items: [
    { id: 'review-bowl', t: 'Skills Review Bowl', img: 'bowl', alt: 'Football, volleyball and basketball screens, and a training screen where a right answer improves a player', url: 'reviewbowl.flashpointhistory.com', rows: {
      [W]: 'Students run a football, volleyball or basketball team. Right answers to history questions make their players better.',
      [S]: both('10.1a–b · 10.2a–b · 10.3a–d · 10.4a–c', '11.1a–c · 11.2c–d · 11.3a–b, and key terms from 11.3c'),
      [K]: 'Historical Context · Document Use · Enduring Issue (Global) · Civic Principle (US)',
      [C]: both('the world in 1750 through imperialism. It skips the French and Latin American revolutions and the unifications of Italy and Germany.', 'colonial America through the start of the Civil War.'),
      [T]: 'Solo. No set length. Students can stop after any game and keep a code to pick it back up.' } },
    { id: 'review-day', t: 'Review Day', img: 'day', alt: 'Document Detective on the class board: a document beside four questions', url: 'reviewday.flashpointhistory.com', rows: {
      [W]: 'You pick the units, the time and a game, and teams answer together from the board. Global has ten games and US has eleven, from a quiz board to Document Detective.',
      [S]: both('10.1a–b · 10.2a–d · 10.3a–d', '11.1a–c · 11.2a–d'),
      [K]: 'Document Use · Enduring Issue (Global) · Civic Principle (US)',
      [C]: both('1750 to the Industrial Revolution', 'colonial America to 1824'),
      [T]: 'Whole class in teams, or a small group at one laptop. Games run 5 to 40 minutes. Each team needs a board and a marker.',
      [N]: 'A few Global questions mention materials from my own class. Skip those.' } },
    { id: 'arena', t: 'The Arena', img: 'arena', img2: 'docassist', alt: "The Arena's front door, with one side for each course", alt2: 'Three tools a student can turn on beside a document: a walk-through, an easier version, and how to annotate', url: 'thearena.flashpointhistory.com', rows: {
      [W]: 'A practice site for both courses, unit by unit. Students get help reading the documents from class, practice one skill at a time in five levels, and review before a test. Global also has an Enduring Issues map.',
      [S]: both('10.1a–b · 10.2a–d · 10.3a–d · 10.4a–c', '11.1a–c · 11.2a–d · 11.3a–b'),
      [K]: 'Historical Context · Thesis · Document Use · Explanation · Outside Information · Enduring Issue (Global) · Civic Principle (US)',
      [C]: both('the world in 1750 through imperialism', 'colonial America to the coming of the Civil War'),
      [T]: 'Solo, any length.',
      [N]: 'It follows my calendar and talks to my students, so some rooms may be closed when you visit.' } },
    { id: 'docket', t: 'Inside the Arena: The Docket', inside: 1, rows: {
      [W]: 'Students sit as a Supreme Court justice. They study six exhibits, rule on three questions, defend their rulings in writing, and then see how the Court really ruled.',
      [Q]: 'Each case has three. <i>Marbury</i> opens with “Did Marbury have a legal right to his commission once Adams signed it?”',
      [S]: ['11.2d early Supreme Court cases that strengthened the federal government', '11.3a <i>Worcester v. Georgia</i> and Indian removal'],
      [K]: 'All six US skills',
      [C]: '<i>Marbury v. Madison, McCulloch v. Maryland, Gibbons v. Ogden, Worcester v. Georgia</i>',
      [T]: 'Solo. Designed for about 30 minutes a case. Students download a PDF of their writing.' } },
    // No link and no picture: both show the 10.4 test. They go on only after every student has taken it (P68; last sitting Wed 1/6)
    { id: 'next-step', t: 'Know Your Next Step', plate: '1 2 3', soon: 1, note: 'No test in hand? Tap any three questions to try it.', rows: {
      [W]: "After a unit test, students go back to three questions they missed. On most of them, they mark the proof in the document, then answer again. Next, they put one of their own short written answers beside a model and say what the model does that theirs doesn't. They finish by naming what kept going wrong and picking one or two habits to work on.",
      [Q]: 'What kept happening on the questions you missed?',
      [S]: 'The same ones as the unit test. This one is mostly 10.4a–c, imperialism, with five questions from earlier units.',
      [K]: 'All six',
      [T]: 'Solo, in one sitting, with the marked test in hand. Nothing is saved. Students download a report and turn it in.' } }] }]
const val = v => Array.isArray(v) ? `<ul>${v.map(x => `<li>${x.replace(/^(1[01]\.\d[a-d])/, '<b>$1</b>')}</li>`).join('')}</ul>` : `<p>${v}</p>`
const plate = p => `<div class="plate" aria-hidden="true"><span>${p}</span></div>`
function entry(e) {
  const R = e.rows || {}, fold = [S, K, C].filter(k => R[k]).map(k => `<details><summary>${k}</summary>${val(R[k])}</details>`).join('')
  const H = { bowl: 633, docassist: 715, arena: 682, l1861: 646 }, im = (f, alt) => `<img src="img/${f}.webp" alt="${alt}" loading="lazy" width="1200" height="${H[f] || 675}">`, pic = e.img ? im(e.img, e.alt) : e.plate ? plate(e.plate) : ''
  const act = e.inside ? '' : `<div class="act">${e.soon ? '<span class="btn off">Coming</span>' : `<a class="btn" href="https://${e.url}" target="_blank" rel="noopener">Open it</a>`}${e.log ? '<span class="log">Paper log (PDF): coming</span>' : ''}${e.url ? `<span class="addr">${e.url}</span>` : ''}</div>`
  return `<article class="entry${e.inside ? ' inside' : ''}${e.soon ? ' soon' : ''}${e.rows ? '' : ' bare'}" id="${e.id}">${pic ? `<div class="pics">${pic}${e.img2 ? im(e.img2, e.alt2) : ''}</div>` : ''}<div class="body"><h3>${e.t}</h3>${R[W] ? `<p class="what">${R[W]}</p>` : ''}${e.note ? `<p class="try">${e.note}</p>` : ''}${act}${R[Q] ? `<div class="ask"><h4>${Q}</h4><p>${R[Q]}</p></div>` : ''}${R[T] ? `<div class="row"><h4>${T}</h4><p>${R[T]}</p></div>` : ''}${R[N] ? `<div class="row heads"><h4>${N}</h4><p>${R[N]}</p></div>` : ''}</div>${fold ? `<div class="folds">${fold}</div>` : ''}</article>`
}
// The gauge: the Arena's own brass face with its ticks, numbers and needle (thearena src/ladder.jsx GaugeFace), one per reading (BK 12/28 19:55)
const gauge = v => {
  const at = k => -120 + k * 48, pt = (d, r) => [50 + r * Math.sin(d * Math.PI / 180), 50 - r * Math.cos(d * Math.PI / 180)].map(n => n.toFixed(2))
  const tick = (k, r) => `M${pt(at(k), r)}L${pt(at(k), 36)}`
  const minor = [...Array(20).keys()].filter(n => n % 4).map(n => tick(n / 4, 33.6)).join(''), six = [0, 1, 2, 3, 4, 5]
  return `<div class="face" aria-hidden="true"><img src="img/gauge-face.webp" alt="" loading="lazy" width="360" height="360"><svg viewBox="0 0 100 100"><path class="mi" d="${minor}"/><path class="ma" d="${six.map(k => tick(k, 30.5)).join('')}"/><path class="nd" d="M50,17.5L51.8,50L50,55.5L48.2,50Z" transform="rotate(${at(v)} 50 50)"/>${six.map(k => { const [x, y] = pt(at(k), 23.8); return `<text x="${x}" y="${y}"${k === v ? ' class="on"' : ''}>${k || 'E'}</text>` }).join('')}<circle cx="50" cy="50" r="4.2" fill="#1a1408" stroke="#E3B341" stroke-width="1.3"/><circle cx="50" cy="50" r="1.6" fill="#3a2e14"/></svg></div>`
}
// one skill per gauge (BK 12/28 20:13). The readings are a sample; together they show all six steps of the scale
const GRADE = [['Historical Context', 3, 82], ['Thesis', 2, 70], ['Document Use', 5, 100], ['Explanation', 1, 55], ['<span>Civic Principle <i>(US)</i></span> <span>Enduring Issue <i>(Global)</i></span>', 4, 92], ['Outside Information', 0, 0]], live = SECTIONS.flatMap(s => s.items).filter(e => e.img)
const css = `@font-face{font-family:Barlow;font-weight:600;font-display:swap;src:url(fonts/barlow-condensed-latin-600-normal.woff2)}@font-face{font-family:Barlow;font-weight:700;font-display:swap;src:url(fonts/barlow-condensed-latin-700-normal.woff2)}@font-face{font-family:Outfit;font-weight:100 900;font-display:swap;src:url(fonts/outfit-latin-wght-normal.woff2)}
:root{--navy:#0B1220;--card:#17233C;--gold:#E3B341;--deep:#7A5600;--ink:#16203A;--soft:#4C5872;--page:#EEF1F6;--line:#CDD5E3;--orange:#FF6A13}
*{box-sizing:border-box;margin:0}html{scroll-behavior:smooth;scroll-padding-top:70px;-webkit-text-size-adjust:100%}body{font:400 17.5px/1.5 Outfit,system-ui,sans-serif;color:var(--ink);background:var(--page)}a{color:inherit}img{display:block;max-width:100%;height:auto}h1,h2,h3{font-family:Barlow,"Arial Narrow",sans-serif;font-weight:700;line-height:1.05;text-wrap:balance}:focus-visible{outline:3px solid #1B6FE0;outline-offset:3px;border-radius:4px}
.wrap{max-width:1080px;margin:auto;padding:0 18px}
header{background:var(--navy);color:#fff;padding:34px 0 0;overflow:hidden}h1{font-size:clamp(46px,13.4vw,104px);line-height:.92;letter-spacing:-.01em}h1 em{font-style:normal;color:var(--gold);display:block}.by{color:#C6CFE2;margin-top:14px;font-size:17px}.hi{font-size:19.5px;margin-top:12px;max-width:34em;line-height:1.42}
.strip{display:flex;gap:10px;margin-top:26px;overflow-x:auto;scroll-snap-type:x proximity;padding:0 18px 22px;scrollbar-width:none}.strip::-webkit-scrollbar{display:none}.strip a{flex:0 0 min(58vw,250px);scroll-snap-align:center;text-decoration:none;color:#fff;font:600 18px/1.1 Barlow,sans-serif}.strip img{width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:8px;border:2px solid #33425F;margin-bottom:8px}.strip a:hover img{border-color:var(--gold)}
nav{position:sticky;top:0;z-index:5;background:var(--navy);border-top:1px solid #2A3854;box-shadow:0 6px 16px rgba(11,18,32,.18)}nav .wrap{display:flex;gap:8px;padding-block:9px}nav a{flex:1;text-align:center;text-decoration:none;color:#fff;font:600 19px/1 Barlow,sans-serif;padding:12px 6px;border-radius:9px;background:var(--card);white-space:nowrap}nav a.on{background:var(--gold);color:var(--navy)}
.tools{display:grid;gap:14px;padding-block:26px 8px}.box{background:#fff;border-radius:14px;padding:20px 18px;border:1px solid var(--line)}.box h2{font-size:29px;margin-bottom:7px}.box.desk{background:var(--card);color:#fff;border:0}.box.desk .btns{margin-top:15px}
.btns{display:flex;flex-wrap:wrap;gap:10px;margin-top:13px}.btn{display:inline-grid;place-items:center;min-height:50px;padding:9px 24px;border-radius:10px;background:var(--gold);color:var(--navy);font:700 20px/1 Outfit,sans-serif;font-size:17.5px;text-decoration:none;border:0;cursor:pointer}.btn:hover{background:#F0C65C}.btn.two{background:none;color:#fff;box-shadow:inset 0 0 0 2px #7F8DAA}.btn.off{background:#DCE2EC;color:var(--soft);cursor:default}
.gauges{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 12px;margin-top:16px;padding:0;list-style:none;text-align:center}.gauges .face{position:relative;width:min(100%,142px);aspect-ratio:1;margin:0 auto 9px}.face img,.face svg{position:absolute;inset:0;width:100%;height:100%}.mi,.ma{stroke:#E3B341;stroke-linecap:round;fill:none}.mi{stroke-width:.7;opacity:.75}.ma{stroke-width:2.2}.nd{fill:var(--orange)}.face text{font:700 7.6px Barlow,sans-serif;fill:#A9B4C9;text-anchor:middle;dominant-baseline:central;paint-order:stroke;stroke:#0E1524;stroke-width:2.4px;stroke-linejoin:round}.face .on{fill:#fff;font-size:11px}.samp{margin-top:14px;font-weight:700;color:var(--gold)}.gauges li{display:grid;grid-template-rows:subgrid;grid-row:span 4;gap:0;justify-items:center}.gauges h3{font:700 clamp(15px,4.75vw,21px)/1.1 Barlow,sans-serif;align-self:end;margin-bottom:9px;text-wrap:balance}.gauges h3 span{display:block;white-space:nowrap}.gauges h3 i{font-style:normal;font-weight:600;font-size:.72em;color:#C6CFE2}.gauges b{font:700 17px/1 Outfit,sans-serif;color:#C6CFE2}.gauges strong{display:block;margin-bottom:22px;font:700 36px/1.05 Barlow,sans-serif;color:var(--gold)}.box.dark{background:var(--card);color:#fff;border:0}
.opener{display:grid;gap:16px;align-items:center}.opener h2{font-size:clamp(31px,8.4vw,42px)}.opener .btns{margin-top:15px}.opener img{border-radius:10px;width:100%}.bio{margin-block:30px 0}.bio p+p{margin-top:11px}.bio p{max-width:40em}
.rules{list-style:none;padding:0;display:grid;gap:11px}.rules li{padding-left:16px;border-left:4px solid var(--gold)}
section{padding-top:30px}.sec{background:var(--navy);color:#fff;padding:16px 0}.sec h2{font-size:clamp(31px,8.2vw,48px);color:var(--gold)}
.list{display:grid;gap:22px;padding-block:20px 6px}.entry{background:#fff;border-radius:16px;overflow:hidden;border:1px solid var(--line);scroll-margin-top:78px}.pics{background:var(--navy);display:grid;align-content:start;gap:3px}.pics img{width:100%}.body{padding:18px 18px 2px}.folds{padding:0 18px 6px}h3{font-size:clamp(31px,8.4vw,42px)}.what{margin-top:9px}.try{font-weight:600;margin-top:10px}
.act{display:flex;flex-wrap:wrap;align-items:center;gap:8px 14px;margin:15px 0 17px}.act .btn{flex:1 0 170px}.addr{font-size:15.5px;color:var(--soft);flex-basis:100%;overflow-wrap:anywhere}.log{font-size:15.5px;color:var(--soft)}
h4{font:700 15.5px/1.2 Outfit,sans-serif;color:var(--deep);margin-bottom:3px}.ask{border-top:1px solid var(--line);padding:14px 0}.ask p{font:600 25px/1.14 Barlow,sans-serif;text-wrap:balance}.row{border-top:1px solid var(--line);padding:12px 0}.heads{background:#FFF4D6;border:0;border-radius:10px;padding:12px 14px;margin:2px 0 12px}
details{border-top:1px solid var(--line)}summary{list-style:none;cursor:pointer;min-height:50px;display:flex;align-items:center;justify-content:space-between;font-weight:700;font-size:15.5px;color:var(--deep)}summary::-webkit-details-marker{display:none}summary::after{content:"";width:9px;height:9px;border:solid var(--soft);border-width:0 2.5px 2.5px 0;transform:rotate(45deg) translate(-3px,-3px);margin-right:5px;transition:transform .2s}details[open] summary::after{transform:rotate(225deg)}details p,details ul{padding-bottom:14px}details ul{padding-left:0;list-style:none;display:grid;gap:7px}
.plate{background:var(--navy);display:grid;place-items:center;min-height:150px;height:100%}@media(min-width:960px){.plate{min-height:230px}}.bare .body{padding-bottom:8px}.plate span{font:700 104px/1 Barlow,sans-serif;color:transparent;-webkit-text-stroke:2.5px #40506F}.inside{margin-left:14px;border-left:6px solid var(--gold);border-radius:4px 16px 16px 4px}
footer{height:46px}
@media(max-width:699px){.gauges li:nth-child(n){min-width:0}}
@media(min-width:700px){.tools{grid-template-columns:1fr 1fr}.box{padding:26px}.gauges{grid-template-columns:repeat(3,minmax(0,1fr))}.opener{grid-template-columns:minmax(0,1.08fr) minmax(0,1fr);gap:28px}.bio.photo{display:grid;grid-template-columns:200px 1fr;gap:28px}.wide{grid-column:1/-1}.wide .rules{grid-template-columns:repeat(3,1fr);gap:22px}nav a{flex:0 0 auto;padding-inline:26px}.strip a{flex:1 1 0;min-width:0}.strip{max-width:1080px;margin-inline:auto;overflow:visible}.act .btn{flex:0 0 auto}.addr{flex-basis:auto}}
@media(min-width:1080px){.gauges{grid-template-columns:repeat(6,minmax(0,1fr))}.gauges h3{font-size:19.5px}.gauges strong{margin-bottom:0}}
@media(min-width:960px){.entry{display:grid;grid-template-columns:minmax(0,1.08fr) minmax(0,1fr);grid-template-rows:auto 1fr}.pics{grid-area:1/1}.folds{grid-area:2/1;padding:12px 28px 14px}.folds details:first-child{border-top:0}.body{grid-area:1/2/3/3;padding:26px 28px 14px}.inside .body{grid-area:1/1/3/2}.inside .folds{grid-area:1/2/3/3;padding-top:20px}.entry.bare .body{grid-area:1/2}header{padding-top:58px}h1{max-width:9.5em}}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}*{transition:none!important}}
@media print{nav,.strip,.act .btn{display:none}.entry{break-inside:avoid}}`
const js = `const $=s=>document.querySelector(s),L=[...document.querySelectorAll('nav a')],S=L.map(a=>$(a.hash));const f=()=>{let k=-1;S.forEach((s,i)=>{if(s.getBoundingClientRect().top<130)k=i});L.forEach((a,i)=>{a.classList.toggle('on',i===k);i===k?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')})};addEventListener('scroll',f,{passive:true});f();
if(innerWidth>=960)document.querySelectorAll('details').forEach(d=>d.open=true);
const T=fetch('Give-Your-AI-a-Desk.md').then(r=>r.ok?r.text():Promise.reject()),b=$('#copy');b.onclick=async()=>{const w=b.dataset.w||(b.dataset.w=b.textContent);let ok=false;try{if(navigator.clipboard&&window.ClipboardItem){await navigator.clipboard.write([new ClipboardItem({'text/plain':T.then(t=>new Blob([t],{type:'text/plain'}))})]);ok=true}}catch(e){}if(!ok)try{const t=await T,a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;opacity:0';document.body.append(a);a.select();ok=document.execCommand('copy');a.remove()}catch(e){}if(ok){b.textContent='Copied';setTimeout(()=>b.textContent=w,2500)}}`
// .bio takes a photo later: add class "photo" and an img first (BK 12/28 19:05 "Later")
const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><meta name="theme-color" content="#0B1220"><title>It's Not the Tool, It's the Teacher</title><base href="/nyscss/"><link rel="icon" href="/favicon.png"><style>${css}</style></head><body>
<header><div class="wrap"><h1>It's Not the Tool, <em>It's the Teacher</em></h1><p class="by">Bryan Kelley · NYSCSS 2027</p><p class="hi">Thanks for coming. The games and tools from my talk are here, free to use with your students.</p></div>
<div class="strip">${live.map(e => `<a href="/nyscss/#${e.id}"><img src="img/${e.img}.webp" alt="" width="1200" height="675">${e.t.replace(/: The (Ashwoods|Weight).*/, '')}</a>`).join('')}</div></header>
<nav aria-label="Courses"><div class="wrap">${SECTIONS.map(s => `<a href="/nyscss/#${s.id}">${s.short}</a>`).join('')}</div></nav><main>
<div class="wrap tools"><div class="box desk"><h2>Give Your AI a Desk: A Walkthrough</h2><p>Give this to the AI you already use, and type “Let's start.” It helps you build a few short files, so your AI knows your course, your rules and where you left off.</p><div class="btns"><button class="btn" id="copy" aria-live="polite">Copy all</button><a class="btn two" href="Give-Your-AI-a-Desk.md" download>Download</a></div></div>
<div class="box"><h2>Questions I didn't get to</h2><p>Ask me here. I need your name, your school and district, and an email so I can write back. Please don't include anything about a student.</p><div class="btns"><a class="btn" href="https://forms.gle/e6PUnazimUePuuAL7" target="_blank" rel="noopener">Ask a question</a></div></div>
<div class="box wide opener"><img src="img/ouy.webp" alt="A teacher at a desk at night with a hard document, choosing whether to spend five free hours on an easier version" loading="lazy" width="1200" height="675"><div><h2>One Unit, Three Years</h2><p>The game that opened my talk. Teach one unit three times, and see what changes when the help does. About 7 to 9 minutes.</p><div class="btns"><span class="btn off">Coming</span></div></div></div>
<div class="box wide dark"><h2>How a gauge becomes a grade</h2><p>Each skill is its own line in a regular 0-to-100 gradebook. Every gauge reading turns into a number.</p><p class="samp">A sample student</p><ul class="gauges">${GRADE.map(([k, v, n]) => `<li><h3>${k}</h3>${gauge(v)}<b>${v || 'E'}</b><strong>${n}</strong></li>`).join('')}</ul></div>
<div class="box wide"><h2>Before you use the games</h2><ul class="rules"><li><b>No log-ins, and no student data collected.</b> When a student types a name, it goes on their own PDF.</li><li><b>Free to use, never to sell.</b> Some documents come from New Visions, released Regents exams and other published sources. Keep the credit lines with them.</li><li><b>I built these for my own classes.</b> Play one yourself before you give it to yours.</li></ul></div></div>
${SECTIONS.map(s => `<section id="${s.id}"><div class="sec"><div class="wrap"><h2>${s.name}</h2></div></div><div class="wrap list">${s.items.map(entry).join('\n')}</div></section>`).join('\n')}
<div class="wrap"><div class="box bio" id="bio"><div><h2>Who built this</h2><p>I'm Bryan Kelley. I've taught high school social studies in New York for 19 years. This year I teach five classes a day of Global 10R and US History 11R.</p><p>In August 2025, I started using AI to write my class notes. Now it helps me build what you see on this page. I still decide what goes in front of my students, and I still do my own grading.</p></div></div></div>
</main><footer></footer><script>${js}</script></body></html>`
fs.writeFileSync(new URL('../public/nyscss/index.html', import.meta.url), html); console.log('nyscss page', (html.length / 1024).toFixed(0), 'KB')
