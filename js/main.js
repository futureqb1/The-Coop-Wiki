const $=(s,r=document)=>r.querySelector(s);
const pic=c=>`<div class="pic" style="position:relative"><img src="images/${c.id}.jpg" alt="${c.name}" style="position:absolute;inset:0" onerror="this.remove()"><span aria-hidden="true">${c.emoji}</span></div>`;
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
 root.innerHTML=`<div class="wrap"><div class="breed-head"><div><h1>${c.name}</h1><p class="tag">${c.tagline}</p><p>${c.desc}</p></div>${pic(c)}</div>
 <div class="stats">${[["Weight",c.size],["Eggs",c.eggs],["Temperament",c.temperament],["Origin",c.origin]].map(s=>`<div class="stat reveal"><small>${s[0]}</small>${s[1]}</div>`).join("")}</div>
 <div class="article"><h2 class="reveal">Personality</h2><p class="reveal">${c.personality}</p>
 <h2 class="reveal">What they look like</h2><p class="reveal">${c.looks}</p>
 <h2 class="reveal">Care notes</h2><p class="reveal">${c.care}</p></div>
 <div class="nav-breeds"><a class="btn" href="breed.html?id=${prev.id}">← ${prev.name}</a><a class="btn" href="index.html#breeds">All chickens</a><a class="btn" href="breed.html?id=${next.id}">${next.name} →</a></div></div>`;
}
reveal();
requestAnimationFrame(()=>document.body.classList.add("ready"));
addEventListener("pageshow",()=>document.body.classList.remove("leaving"));
document.addEventListener("click",e=>{const a=e.target.closest("a");
 if(!a||a.target||e.metaKey||e.ctrlKey||a.origin!==location.origin||(a.pathname===location.pathname&&a.hash))return;
 e.preventDefault();document.body.classList.add("leaving");setTimeout(()=>location.href=a.href,230)});
