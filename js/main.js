const $=(s,r=document)=>r.querySelector(s);
const EXTS=["jpg","jpeg","png","webp","gif","avif","JPG","JPEG","PNG","WEBP"];
function imgFail(img){const i=+img.dataset.i+1;if(i<EXTS.length){img.dataset.i=i;img.src=`images/${img.dataset.id}.${EXTS[i]}`}else img.remove()}
const pic=c=>`<div class="pic" style="position:relative"><img src="images/${c.id}.${EXTS[0]}" data-id="${c.id}" data-i="0" alt="${c.name}" style="position:absolute;inset:0" onerror="imgFail(this)"><span aria-hidden="true">${c.emoji}</span></div>`;
function reveal(){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12});
 document.querySelectorAll(".reveal:not(.in)").forEach(el=>io.observe(el))}
const grid=$("#grid");
if(grid){
 const draw=q=>{const list=CHICKENS.filter(c=>(c.name+c.desc+c.tagline).toLowerCase().includes(q.toLowerCase()));
  grid.innerHTML=list.length?list.map(c=>`<article class="card reveal">${pic(c)}<div class="body"><h3>${c.name}</h3><p>${c.desc}</p>
  <a class="btn" href="breed.html?id=${c.id}">Personality</a></div></article>`).join(""):"<p>No chickens match that search.</p>";reveal()};
 draw("");$("#search").addEventListener("input",e=>draw(e.target.value));
}
const root=$("#breed");
if(root){
 const i=Math.max(0,CHICKENS.findIndex(c=>c.id===new URLSearchParams(location.search).get("id")));
 const c=CHICKENS[i],prev=CHICKENS[(i+CHICKENS.length-1)%CHICKENS.length],next=CHICKENS[(i+1)%CHICKENS.length];
 document.title=c.name+" | The Coop Wiki";
 const d=DETAILS[c.id]||{pros:[],cons:[]};const S=(h,t)=>t?`<h2 class="reveal">${h}</h2><p class="reveal">${t}</p>`:"";const L=a=>a.map(x=>`<li>${x}</li>`).join("");
 root.innerHTML=`<div class="wrap"><div class="breed-head"><div><h1>${c.name}</h1><p class="tag">${c.tagline}</p><p>${c.desc}</p></div>${pic(c)}</div>
 <div class="stats">${[["Weight",c.size],["Eggs",c.eggs],["Temperament",c.temperament],["Origin",c.origin]].map(s=>`<div class="stat reveal"><small>${s[0]}</small>${s[1]}</div>`).join("")}</div>
 <div class="article">${S("Personality",c.personality)}${S("What they look like",c.looks)}${S("Around people and other hens",d.social)}${S("Laying and broodiness",d.laying)}<h2 class="reveal">Pros and cons</h2><div class="pc reveal"><div><h3>What to love</h3><ul>${L(d.pros)}</ul></div><div><h3>Watch out for</h3><ul>${L(d.cons)}</ul></div></div>${S("History",d.history)}${S("Care notes",c.care)}${S("Fun fact",d.fun)}</div>
 <div class="nav-breeds"><a class="btn" href="breed.html?id=${prev.id}">← ${prev.name}</a><a class="btn" href="chickens.html">All chickens</a><a class="btn" href="breed.html?id=${next.id}">${next.name} →</a></div></div>`;
}
reveal();
requestAnimationFrame(()=>document.body.classList.add("ready"));
addEventListener("pageshow",()=>document.body.classList.remove("leaving"));
document.addEventListener("click",e=>{const a=e.target.closest("a");
 if(!a||a.target||e.metaKey||e.ctrlKey||a.origin!==location.origin||(a.pathname===location.pathname&&a.hash))return;
 e.preventDefault();document.body.classList.add("leaving");setTimeout(()=>location.href=a.href,230)});

const cg=$("#care-grid");
if(cg){cg.innerHTML=CARE.map(t=>`<article class="card reveal"><div class="pic" style="aspect-ratio:16/7"><span>${t.emoji}</span></div><div class="body"><h3>${t.title}</h3><p>${t.summary}</p><a class="btn" href="topic.html?id=${t.id}">Read the full guide</a></div></article>`).join("");reveal()}
const tp=$("#topic");
if(tp){
 const i=Math.max(0,CARE.findIndex(t=>t.id===new URLSearchParams(location.search).get("id")));
 const t=CARE[i],pv=CARE[(i+CARE.length-1)%CARE.length],nx=CARE[(i+1)%CARE.length];
 document.title=t.title+" | The Coop Wiki";
 tp.innerHTML=`<div class="wrap"><div class="topic-head"><div class="em" aria-hidden="true">${t.emoji}</div><h1>${t.title}</h1><p class="tag">${t.intro}</p></div><div class="article">${t.sections.map(x=>`<h2 class="reveal">${x.h}</h2>${x.t?`<p class="reveal">${x.t}</p>`:""}${x.items?`<ul class="reveal">${x.items.map(y=>`<li>${y}</li>`).join("")}</ul>`:""}`).join("")}</div>
 <div class="nav-breeds"><a class="btn" href="topic.html?id=${pv.id}">&larr; ${pv.title}</a><a class="btn alt" href="care.html">All care guides</a><a class="btn" href="topic.html?id=${nx.id}">${nx.title} &rarr;</a></div></div>`;
 reveal();
}
