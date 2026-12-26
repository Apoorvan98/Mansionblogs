(() => {
 const $ = (s,root=document)=>root.querySelector(s);
 const esc = s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
 const articles = window.MANSION_ARTICLES || [];
 const dateText = d=>new Date(d+"T12:00:00").toLocaleDateString("en",{month:"short",day:"numeric",year:"numeric"});
 const themeBtn=$("#themeToggle");
 const saved=localStorage.getItem("mansion-theme");
 if(saved==="dark") document.documentElement.dataset.theme="dark";
 const syncTheme=()=>{if(themeBtn){const dark=document.documentElement.dataset.theme==="dark";themeBtn.textContent=dark?"☀":"☾";themeBtn.setAttribute("aria-label",dark?"Switch to light mode":"Switch to dark mode");}};
 syncTheme();
 themeBtn?.addEventListener("click",()=>{const dark=document.documentElement.dataset.theme!=="dark";document.documentElement.dataset.theme=dark?"dark":"light";localStorage.setItem("mansion-theme",dark?"dark":"light");syncTheme();});
 const toggle=$("#menuToggle"),nav=$("#navLinks");
 toggle?.addEventListener("click",()=>{const open=toggle.getAttribute("aria-expanded")!=="true";toggle.setAttribute("aria-expanded",String(open));nav?.classList.toggle("open",open);toggle.textContent=open?"✕":"☰";});
 const year=$("#year");if(year)year.textContent=new Date().getFullYear();

 const card=a=>`<article class="article-card"><a class="article-art art-${esc(a.color)}" href="article.html?id=${encodeURIComponent(a.id)}" aria-label="Read ${esc(a.title)}"><span class="art-orbit"></span><span class="art-symbol">${a.category==="Programming"?"</>":a.category==="AI & Technology"?"✳":a.category==="Software"?"▦":"⌁"}</span><small>${esc(a.tag)}</small></a><div class="article-card-content"><div class="meta"><span>${esc(a.category)}</span><i>•</i><time datetime="${esc(a.date)}">${dateText(a.date)}</time></div><h3><a href="article.html?id=${encodeURIComponent(a.id)}">${esc(a.title)}</a></h3><p>${esc(a.excerpt)}</p><div class="card-bottom"><span>${esc(a.read)}</span><a href="article.html?id=${encodeURIComponent(a.id)}">Read article <b>↗</b></a></div></div></article>`;
 const grid=$("#articleGrid");
 if(grid){
   const search=$("#searchInput"),select=$("#categorySelect"),filters=[...document.querySelectorAll(".filter")];
   let selected=new URLSearchParams(location.search).get("category")||"All";
   if(select)select.value=selected;
   filters.forEach(b=>b.classList.toggle("active",b.dataset.filter===selected));
   const title=$("#libraryTitle");if(title&&selected!=="All")title.textContent=selected;
   function update(){
     const term=(search?.value||"").trim().toLowerCase(),cat=select?select.value:selected;
     const list=articles.filter(a=>(cat==="All"||a.category===cat)&&(!term||[a.title,a.excerpt,a.category,a.tag].join(" ").toLowerCase().includes(term)));
     grid.innerHTML=list.map(card).join("");
     $("#emptyState")?.classList.toggle("hidden",list.length>0);
   }
   search?.addEventListener("input",update);select?.addEventListener("change",update);
   filters.forEach(b=>b.addEventListener("click",()=>{selected=b.dataset.filter;filters.forEach(x=>x.classList.toggle("active",x===b));update();}));
   document.querySelectorAll(".topic-card").forEach(b=>b.addEventListener("click",()=>{location.href="category.html?category="+encodeURIComponent(b.dataset.topic);}));
   $("#resetFilters")?.addEventListener("click",()=>{if(search)search.value="";if(select)select.value="All";selected="All";filters.forEach(x=>x.classList.toggle("active",x.dataset.filter==="All"));update();});
   update();
 }
 const articleRoot=$("#articleContent");
 if(articleRoot){
   const id=new URLSearchParams(location.search).get("id"),a=articles.find(x=>x.id===id);
   if(!a){articleRoot.innerHTML='<div class="not-found"><span class="eyebrow">ARTICLE NOT FOUND</span><h1>This article is unavailable.</h1><p>It may have moved or the link may be incorrect.</p><a class="button" href="category.html">Browse articles →</a></div>';}
   else{
     document.title=a.title+" — Mansion";
     const body=a.body.map(([type,val])=>type==="intro"?`<p class="article-intro">${esc(val)}</p>`:type==="h"?`<h2>${esc(val)}</h2>`:type==="list"?`<ul>${val.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:`<p>${esc(val)}</p>`).join("");
     articleRoot.innerHTML=`<a class="back-link" href="category.html">← All articles</a><div class="meta"><span>${esc(a.category)}</span><i>•</i><time>${dateText(a.date)}</time><i>•</i><span>${esc(a.read)}</span></div><h1>${esc(a.title)}</h1><p class="article-deck">${esc(a.excerpt)}</p><div class="article-cover art-${esc(a.color)}"><span class="art-orbit"></span><span class="art-symbol">${a.category==="Programming"?"</>":a.category==="AI & Technology"?"✳":a.category==="Software"?"▦":"⌁"}</span><small>${esc(a.tag)}</small></div><div class="article-body">${body}</div><div class="article-end"><b>Thanks for reading Mansion.</b><a href="category.html">Explore more articles →</a></div>`;
   }
 }
 $("#newsletterForm")?.addEventListener("submit",e=>{e.preventDefault();$("#newsletterMessage").textContent="Thanks for your interest! This demo does not send or store email addresses.";e.currentTarget.reset();});
 $("#contactForm")?.addEventListener("submit",e=>{e.preventDefault();$("#contactStatus").textContent="Thanks! This demo form does not send or store messages.";e.currentTarget.reset();});
 document.addEventListener("keydown",e=>{if(e.key==="/"&&!["INPUT","TEXTAREA"].includes(document.activeElement.tagName)){const input=$("#searchInput");if(input){e.preventDefault();input.focus();}}});
})();