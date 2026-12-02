const DATA=[
 {t:"formation",d:"En ce moment",now:1,h:"Bachelor cybersécurité",o:"ESAIP, Saint-Barthélemy d’Anjou",
  l:["Je suis des cours de cybersécurité, de réseaux, de systèmes et de programmation","Je fais des travaux pratiques pour comprendre comment fonctionne un systéme","Je travaille en groupe sur des projets et je présente mes résultats","Je poursuis mes projets perso en Python et en web sur GitHub"],
  s:["Bases solides en sécurité informatique","Compréhension des réseaux et des systèmes Linux et Windows","Rigueur et méthode face à un problème technique","Travail en équipe sur un projet","Veille et curiosité technique"]},
 {t:"stage",d:"2026",h:"Stage organisation services numériques",o:"Direction numérique mutualisée, Cap Atlantique, La Baule-Guérande (44)",
  l:["J’ai participé à l’administration des réseaux et des archives","J’ai aidé à gérer le parc informatique : postes, configuration, dépannage","J’ai découvert les enjeux de sécurité des systèmes d’information dans une collectivité","J’ai traité des tickets d’utilisateurs, de la demande à la résolution","J’ai participé à différents projets numériques et administratifs du service"],
  s:["Administration réseau et parc informatique","Sécurité des SI en conditions réelles","Écoute et patience avec des utilisateurs non techniciens","Priorisation des demandes","Fonctionnement d’une direction informatique","Autonomie dans un cadre professionnel"],x:"Stage de terminale."},
 {t:"asso",d:"2025–2026",h:"Co-président de l’association Alypa",o:"Association lycéenne pour Panzi",
  p:"Aide aux femmes victimes de violences sexuelles en RDC en finançant l’hôpital de Panzi du Dr Denis Mukwege, prix Nobel de la paix 2018.",
  l:["J’ai co-dirigé l’association avec une autre personne","J’ai organisé des actions au lycée pour récolter des fonds","J’ai coordonné les bénévoles et réparti les tâches","J’ai fait connaître la cause et l’hôpital de Panzi auprès des élèves"],
  s:["Leadership et prise de décision","Organisation d’événements","Communication et prise de parole","Coordination d’une équipe de bénévoles","Engagement pour une cause","Sens des responsabilités"]},
 {t:"formation",d:"2023–2026",h:"Bac général : maths, NSI, physique-chimie",o:"Lycée Urbain Mongazon, Angers",
  l:["J’ai suivi les spécialités maths, NSI et physique-chimie","J’ai programmé en Python et appris l’algorithmique en NSI","J’ai fait des exercices et des projets de logique et de résolution de problèmes","J’ai préparé le bac en gérant un gros volume de travail"],
  s:["Programmation Python et algorithmique","Raisonnement logique","Esprit scientifique","Organisation et régularité dans le travail","Bases de la culture numérique"]},
 {t:"asso",d:"2023–2025",h:"Scouts Unitaires de France",o:"Membre",
  p:"Activités de plein air, camps et projets collectifs.",
  l:["J’ai participé à des camps et à des activités de plein air","J’ai monté des projets avec le groupe et pris des responsabilités","J’ai vécu en collectivité et partagé les tâches du quotidien","J’ai aidé les plus jeunes à progresser"],
  s:["Autonomie et débrouillardise","Esprit d’équipe","Leadership et sens des responsabilités","Sens de l’engagement","Adaptation aux imprévus"]},
 {t:"stage",d:"2024",h:"Stage d’usinage",o:"AMGV, Loire-Authion (49)",
  l:["J’ai usiné des pièces sur un centre d’usinage Hurco VM10","J’ai travaillé sur un tour numérique","J’ai appris le mortaisage","J’ai réalisé une carte de visite et une publicité vidéo pour l’entreprise","J’ai observé le travail des opérateurs et posé des questions"],
  s:["Précision et rigueur","Respect strict des consignes de sécurité","Découverte des machines à commande numérique","Création de supports de communication","Curiosité pour un métier technique"],x:"Stage de seconde."},
 {t:"formation",d:"2023",h:"Diplôme national du brevet",o:"Collège Notre-Dame, Baugé-en-Anjou",
  l:["J’ai terminé le collège et obtenu le DNB","J’ai fait mon premier stage en entreprise, à la boulangerie","J’ai préparé les épreuves finales en m’organisant seul"],
  s:["Socle de connaissances générales","Autonomie dans le travail","Gestion de la pression des examens","Premier contact avec le monde professionnel"]},
 {t:"stage",d:"2022",h:"Stage de vente",o:"Boulangerie Bernard, Baugé-en-Anjou (49)",
  l:["J’ai servi et conseillé les clients en magasin","J’ai tenu la caisse et rendu la monnaie","J’ai réalisé l’inventaire des produits","J’ai aidé à ranger et à préparer le magasin"],
  s:["Relation client et politesse","Rigueur dans le comptage et l’inventaire","Rapidité et organisation","Résistance à la fatigue et aux horaires matinaux","Travail avec une équipe"],x:"Stage de troisième."},
 {t:"job",d:"Été 2022 à 2026",h:"Employé saisonnier agricole",o:"GAEC Moreau, Fontaine-Guérin",
  l:["J’ai fait la castration du maïs","J’ai arraché les échalotes","J’ai travaillé en équipe dans les champs, souvent tôt le matin","Je suis revenu chaque été depuis 2022"],
  s:["Endurance physique","Fiabilité et ponctualité, puisqu’on me rappelle chaque année","Travail en équipe en extérieur","Respect des consignes et de la qualité du travail","Sens de l’effort"],x:"Chaque été depuis 2022."}
];
const NAMES={all:"Tout",formation:"Formation",stage:"Stages",asso:"Bénévolat",job:"Emploi"};
const tl=document.getElementById("tl"),fl=document.getElementById("filters");
function el(tag,cls,txt){const e=document.createElement(tag);if(cls)e.className=cls;if(txt)e.textContent=txt;return e}
DATA.forEach(e=>{
  const li=el("li",e.now?"now":"");li.dataset.t=e.t;
  li.append(el("time","",e.d));
  const box=el("div","entry");box.dataset.t=e.t;
  box.append(el("h3","",e.h),el("em","",e.o));
  if(e.p)box.append(el("p","",e.p));
  const m=el("div","more");
  m.append(el("h4","","Ce que j’ai fait"));
  const ul=el("ul");e.l.forEach(x=>ul.append(el("li","",x)));m.append(ul);
  m.append(el("h4","","Ce que ça m’a apporté"));
  const tg=el("ul","tags");e.s.forEach(x=>tg.append(el("li","",x)));m.append(tg);
  if(e.x)m.append(el("p","",e.x));
  box.append(m);
  const b=el("button","","détails");b.setAttribute("aria-expanded","false");
  b.onclick=()=>{const o=box.classList.toggle("open");b.textContent=o?"masquer":"détails";b.setAttribute("aria-expanded",o)};
  box.append(b);
  li.append(box);tl.append(li);
});
Object.entries(NAMES).forEach(([k,v],i)=>{
  const b=el("button","btn"+(i?"":" on"),v);b.setAttribute("aria-pressed",!i);
  b.onclick=()=>{
    fl.querySelectorAll("button").forEach(x=>{x.classList.remove("on");x.setAttribute("aria-pressed",false)});
    b.classList.add("on");b.setAttribute("aria-pressed",true);
    [...tl.children].forEach(li=>li.classList.toggle("hide",k!=="all"&&li.dataset.t!==k));
  };
  fl.append(b);
});

/* terminal */
const out=document.getElementById("out"),inp=document.getElementById("in"),hist=[];let hi=0;
const GH="https://github.com/SkylightCrash",LI="https://www.linkedin.com/in/evan-beltran-delaunay-1629453a1/";
function line(html,cls){const p=document.createElement("p");if(cls)p.className=cls;p.innerHTML=html;out.append(p);out.scrollTop=out.scrollHeight}
const C={
 help:()=>[
  "Commandes disponibles :",
  "  help             affiche cette aide",
  "  whoami           qui je suis",
  "  cv               va à mon parcours",
  "  download         télécharge mon CV (PDF)",
  "  skills           mes compétences et mes langues",
  "  projets          mes dépôts GitHub",
  "  contact          mon adresse mail",
  "  github           ouvre mon GitHub",
  "  linkedin         ouvre mon LinkedIn",
  "  ls               liste les rubriques",
  "  search <mot>     cherche un mot ou une phrase dans le site",
  "  date             date et heure",
  "  clear            vide le terminal",
  "  exit             ferme le terminal",
  "",
  "Astuces : ↑ ↓ pour l’historique, Tab pour compléter."
 ].join("\n"),
 download:()=>"Téléchargement du CV…",
 exit:()=>"À bientôt.",
 whoami:()=>"Evan Beltran-Delaunay :\nÉtudiant en bachelor cybersécurité à l’ESAIP, Angers.\nPython, Linux, réseaux, et un peu d’accordéon.",
 cv:()=>"Je te montre le parcours.",
 skills:()=>"Python · HTML/CSS/JS · Windows/Linux/macOS · réseaux · sécurité des SI\nLangues : anglais B1, espagnol B2",
 projets:()=>"Mes dépôts sont sur GitHub : <a href='"+GH+"' target='_blank' rel='noopener'>SkylightCrash</a>",
 contact:()=>"<a href='mailto:evan.beltrandelaunay@gmail.com'>evan.beltrandelaunay@gmail.com</a>",
 github:()=>"Ouverture de GitHub…",
 linkedin:()=>"Ouverture de LinkedIn…",
 ls:()=>"formation/  stages/  benevolat/  competences/",
 date:()=>new Date().toLocaleString("fr-FR"),
 sudo:()=>"Bien essayé. Evan n’est pas dans le fichier sudoers de ce site.",
 clear:()=>{out.innerHTML="";return null}
};
const HTMLCMD=["projets","contact"];
const esc=t=>t.replace(/[<>&"]/g,m=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"}[m]));
const norm=t=>t.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
const IDX=[];
function reveal(i){
  fl.querySelector("button").click();
  const box=tl.children[i].querySelector(".entry");
  if(!box.classList.contains("open"))box.querySelector("button").click();
  box.scrollIntoView({behavior:"smooth",block:"start"});
  box.classList.add("flash");setTimeout(()=>box.classList.remove("flash"),2500);
}
DATA.forEach((e,i)=>IDX.push({lab:e.h+" ("+e.d+")",txt:[e.h,e.o,e.p||"",...e.l,...e.s,e.x||"",e.d].join(" · "),go:()=>reveal(i)}));
[["Présentation",".hero p"],["Compétences","#competences .tags li"],["Langues","#competences .lang"],["Contact","footer p"]].forEach(([lab,sel])=>{
  document.querySelectorAll(sel).forEach(n=>IDX.push({lab,txt:n.textContent.replace(/\s+/g," ").trim(),go:()=>{n.scrollIntoView({behavior:"smooth",block:"center"})}}));
});
function search(q){
  q=q.trim();
  if(!q){line("Usage : search &lt;mot ou phrase&gt;, par exemple : search python","dim");return}
  const nq=norm(q),hits=IDX.filter(x=>norm(x.txt).includes(nq));
  if(!hits.length){line("Aucun résultat pour « "+esc(q)+" ».","dim");return}
  line(hits.length+" résultat"+(hits.length>1?"s":"")+" pour « "+esc(q)+" » :");
  hits.slice(0,8).forEach(h=>{
    const k=norm(h.txt).indexOf(nq),a=Math.max(0,k-28),z=Math.min(h.txt.length,k+q.length+28);
    const sn=(a?"…":"")+h.txt.slice(a,z)+(z<h.txt.length?"…":"");
    const p=document.createElement("p");
    const l=document.createElement("a");l.textContent="› "+h.lab;l.tabIndex=0;l.role="link";
    const go=()=>{win.classList.remove("max");win.classList.add("side");setTimeout(h.go,60)};
    l.onclick=go;l.onkeydown=e=>{if(e.key==="Enter")go()};
    p.append(l,document.createTextNode("\n   "+sn));out.append(p);
  });
  if(hits.length>8)line("… et "+(hits.length-8)+" autres. Précise ta recherche.","dim");
  out.scrollTop=out.scrollHeight;
}
function run(raw){
  const c=raw.trim().toLowerCase().split(/\s+/)[0];if(!c)return;
  const p=document.createElement("p");p.className="cmd";p.innerHTML="<span class='pr'>$</span> ";p.append(document.createTextNode(raw));out.append(p);
  if(c.startsWith("sudo")||raw.startsWith("sudo")){line(C.sudo());return}
  if(c==="search"||c==="find"||c==="recherche"){search(raw.trim().split(/\s+/).slice(1).join(" "));return}
  if(!C[c]){line("commande inconnue : "+raw.replace(/[<>&]/g,"")+". Essaie help.","dim");return}
  const r=C[c]();if(r===null)return;
  line(HTMLCMD.includes(c)?r:r.replace(/[<>&]/g,m=>({"<":"&lt;",">":"&gt;","&":"&amp;"}[m])));
  if(c==="cv")document.getElementById("parcours").scrollIntoView({behavior:"smooth"});
  if(c==="github")window.open(GH,"_blank","noopener");
  if(c==="download"){const a=document.createElement("a");a.href="assets/CV-Evan-Beltran-Delaunay.pdf";a.download="";a.click()}
  if(c==="exit")setTimeout(closeWin,500);
  if(c==="linkedin")window.open(LI,"_blank","noopener");
}
document.getElementById("f").onsubmit=e=>{e.preventDefault();const v=inp.value;if(v.trim()){hist.push(v);hi=hist.length}run(v);inp.value=""};
out.onclick=e=>{if(!getSelection().toString()&&!e.target.closest("a"))inp.focus()};
const NAMES_C=()=>Object.keys(C).concat(["search"]);
inp.onkeydown=e=>{
  if(e.key==="Tab"&&inp.value.trim()&&!inp.value.includes(" ")){
    e.preventDefault();const m=NAMES_C().filter(k=>k.startsWith(inp.value.trim().toLowerCase()));
    if(m.length===1)inp.value=m[0]+(m[0]==="search"?" ":"");
    else if(m.length>1)line(m.join("   "),"dim");
  }
  if(e.key==="ArrowUp"&&hi>0){inp.value=hist[--hi];e.preventDefault()}
  if(e.key==="ArrowDown"){inp.value=hist[++hi]||"";hi=Math.min(hi,hist.length)}
};
["help","whoami","skills","cv","download","search","contact","clear"].forEach(n=>{
  const b=el("button","",n);b.type="button";b.onclick=()=>{if(n==="search"){inp.value="search ";inp.focus()}else run(n)};document.getElementById("chips").append(b);
});
/* intro : une seule animation au chargement */
function intro(){
  line("Bienvenue. Tape help puis Entrée, ou clique sur un bouton.","dim");
  const p=document.createElement("p");p.className="cmd";p.innerHTML="<span class='pr'>$</span> ";
  const sp=document.createElement("span");p.append(sp);out.append(p);
  const cmd="whoami",done=()=>line(C.whoami());
  if(matchMedia("(prefers-reduced-motion:reduce)").matches){sp.textContent=cmd;done();return}
  let i=0;const t=setInterval(()=>{sp.textContent=cmd.slice(0,++i);if(i===cmd.length){clearInterval(t);done()}},60);
}
/* fenêtre du terminal */
const win=document.getElementById("win"),dock=document.getElementById("dock");let introDone=false;
function openWin(){
  win.classList.remove("moved","max","side","min");win.style.left=win.style.top="";
  win.classList.add("open");dock.hidden=true;inp.focus({preventScroll:true});
  if(!introDone){introDone=true;intro()}
}
function closeWin(){win.classList.remove("open","min");dock.hidden=true;document.getElementById("openTerm").focus()}
function minWin(){win.classList.add("min");dock.hidden=false;dock.focus()}
function restore(){win.classList.remove("min");dock.hidden=true;inp.focus()}
function toggle(c,other){win.classList.remove(other);win.classList.toggle(c);inp.focus({preventScroll:true})}
win.querySelector(".x").onclick=closeWin;
win.querySelector(".m").onclick=minWin;
win.querySelector(".z").onclick=()=>toggle("max","side");
win.querySelector(".s").onclick=()=>toggle("side","max");
document.getElementById("openTerm").onclick=openWin;
dock.onclick=restore;
function syncDock(){
  const d=win.classList.contains("open")&&win.classList.contains("side")&&!win.classList.contains("min");
  document.documentElement.style.setProperty("--sbw",(innerWidth-document.documentElement.clientWidth)+"px");
  document.body.classList.toggle("docked",d);
}
new MutationObserver(syncDock).observe(win,{attributes:true,attributeFilter:["class"]});
const bar=document.getElementById("bar");
bar.ondblclick=e=>{if(!e.target.closest("button"))toggle("max","side")};
bar.onpointerdown=e=>{
  if(e.target.closest("button")||win.classList.contains("max")||win.classList.contains("side"))return;
  const r=win.getBoundingClientRect(),dx=e.clientX-r.left,dy=e.clientY-r.top;
  win.classList.add("moved");win.style.left=r.left+"px";win.style.top=r.top+"px";
  bar.setPointerCapture(e.pointerId);
  bar.onpointermove=ev=>{
    win.style.left=Math.min(Math.max(0,ev.clientX-dx),innerWidth-80)+"px";
    win.style.top=Math.min(Math.max(0,ev.clientY-dy),innerHeight-40)+"px";
  };
  bar.onpointerup=bar.onpointercancel=()=>{bar.onpointermove=bar.onpointerup=bar.onpointercancel=null};
};
