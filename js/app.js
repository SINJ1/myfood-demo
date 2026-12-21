const row=([n,d,p])=>`<div class="r"><span>${n}<small>${d}</small></span><b>${p.split(" / ").join(" / ")} €</b></div>`;
const all=Object.entries(M).map(([k,v])=>[k,v.split(";").map(x=>x.split("|"))]);
menu.innerHTML=all.map(([k,v])=>{const [t,h]=k.split(" : ");return `<h3 class="cat">${t}</h3>${h?`<div class="hd">${h.split(" / ").map(c=>`<span>${c}</span>`).join("")}</div>`:""}${v.map(([n,d,p])=>`<div class="it"><div class="ln"><strong>${n}</strong><u></u>${p.split(" / ").map(x=>`<b>${x}</b>`).join("")}</div><small>${d}</small></div>`).join("")}<div class="gap"></div>`}).join("");
function route(){const h=location.hash.slice(1),v=h==="mentions"?h:"accueil";document.querySelectorAll(".page").forEach(p=>p.classList.toggle("on",p.id==="v-"+v));dispatchEvent(new Event("resize"));const el=(h==="carte"||h==="contact")&&document.getElementById(h);el?el.scrollIntoView():scrollTo(0,0)}
addEventListener("hashchange",route);route();
{const d=new Date(new Date().toLocaleString("en-US",{timeZone:"Europe/Paris"})),j=d.getDay(),m=d.getHours()*60+d.getMinutes(),late=j>4?1320:1290;
const s=j===0?[[1080,1290]]:[2,4,5,6].includes(j)?[[690,840],[1080,late]]:null,f=x=>Math.floor(x/60)+"h"+(x%60||"");
if(!s)now.textContent="Aujourd’hui : horaires à confirmer par téléphone";else{const o=s.find(x=>m>=x[0]&&m<x[1]),n=s.find(x=>m<x[0]);now.textContent=o?"Ouvert, jusqu’à "+f(o[1]):n?"Fermé, ouvre à "+f(n[0]):"Fermé pour aujourd’hui"}}
