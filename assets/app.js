(() => {
 const data=window.STORYBOOK_CONTENT||{stories:[],grammar:[],vocabulary:[]},$=id=>document.getElementById(id);
 const safe=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
 const stories=Array.isArray(data.stories)?data.stories:[],grammar=Array.isArray(data.grammar)?data.grammar:[],vocabulary=Array.isArray(data.vocabulary)?data.vocabulary:[];
 const storyMonth=date=>{const m=String(date||"").match(/^(\d{4})[-/年](\d{1,2})/);return m?m[1]+"-"+String(m[2]).padStart(2,"0"):"";};
 const validImage=v=>{const s=String(v||"").trim();return s.startsWith("https://")||(s.startsWith("assets/images/")&&!s.includes(".."))?safe(s):"";};
 const thumbnailImage=v=>{const s=String(v||"");if(!s.startsWith("assets/images/"))return s;const name=s.split("/").pop().replace(/\.[^.]+$/,".webp");return "assets/images/thumbs/"+name;};
 function renderStories(){
  const search=$("story-search"),list=$("story-list"),monthSelect=$("story-month");if(!list)return;
  const q=search?search.value.trim().toLowerCase():"",month=monthSelect?monthSelect.value:"all";
  const filtered=stories.filter(x=>(month==="all"||storyMonth(x.date)===month)&&[x.title,x.summary,x.content].join(" ").toLowerCase().includes(q));
  if($("story-total"))$("story-total").textContent=filtered.length+" 篇";
  if(!filtered.length){list.innerHTML='<div class="empty-state">目前還沒有故事內容。</div>';return;}
  const groups=new Map();filtered.forEach(s=>{const d=s.date||"未標示日期";if(!groups.has(d))groups.set(d,[]);groups.get(d).push(s)});
  list.innerHTML=[...groups.entries()].sort((a,b)=>b[0].localeCompare(a[0])).map(([date,items])=>{
   const cover=items.find(x=>x.image||x.imageUrl)||{},img=validImage(cover.image||cover.imageUrl);
   return '<section class="daily-story-group"><div class="daily-story-heading"><span class="card-meta">'+safe(date)+'</span><span class="daily-story-count">'+items.length+' 篇故事</span></div><div class="daily-story-body"><div class="daily-cover">'+(img?'<a class="image-open-link" href="'+img+'" data-image-preview aria-label="預覽'+safe(date)+'完整插畫"><img src="'+thumbnailImage(img)+'" alt="'+safe(date)+' 晝涼每日故事插畫" loading="lazy"></a>':'<div class="daily-cover-placeholder"><span class="placeholder-mark">昼 涼</span><strong>今日の物語</strong><small>當日故事插畫預留位置</small></div>')+'</div><div class="daily-story-content"><p class="daily-summary-label">TODAY\'S STORY</p><p class="daily-summary">'+safe(cover.daySummary||cover.summary||"當日故事的代表畫面")+'</p><div class="daily-story-cards">'+items.map(x=>'<details class="story-card story-fold"'+(window.matchMedia("(max-width: 760px)").matches?"":" open")+'><summary><span class="card-meta">'+safe(x.level||"日常會話")+'</span><h3>'+safe(x.title)+'</h3><p>'+safe(x.summary||"")+'</p><span class="story-fold-hint">展開故事內容　＋</span></summary><div class="story-fold-content"><p class="story-japanese">'+safe(x.content||"")+'</p>'+(Array.isArray(x.originalText)?'<details class="correction-details"><summary>查看原句與修正版</summary><div class="correction-columns"><div><strong>最初の文</strong>'+x.originalText.map(t=>'<p>'+safe(t)+'</p>').join("")+'</div><div><strong>修正版</strong>'+((x.corrections||[]).map(t=>'<p>'+safe(t)+'</p>').join(""))+'</div></div></details>':"")+'</div></details>').join("")+'</div></div></div></section>';
  }).join("");
  list.querySelectorAll(".daily-story-body").forEach(group=>{
   const cards=group.querySelectorAll(".story-fold");
   const syncImage=()=>group.classList.toggle("story-image-visible",Array.from(cards).some(card=>card.open));
   syncImage();
   cards.forEach(card=>{
    const summary=card.querySelector(":scope > summary");
    if(summary)summary.addEventListener("click",event=>{
     event.preventDefault();
     card.open=!card.open;
    });
    card.addEventListener("toggle",syncImage);
   });
  });
 }
 function renderGallery(){
  const list=$("daily-gallery-list");if(!list)return;const groups=new Map();stories.forEach(s=>{const d=s.date||"未標示日期";if(!groups.has(d))groups.set(d,[]);groups.get(d).push(s)});
  list.innerHTML=groups.size?[...groups.entries()].sort((a,b)=>b[0].localeCompare(a[0])).map(([date,items])=>{const c=items.find(x=>x.image||x.imageUrl)||{},img=validImage(c.image||c.imageUrl);return '<article class="gallery-card"><div class="gallery-image">'+(img?'<a class="image-open-link" href="'+img+'" data-image-preview aria-label="預覽'+safe(date)+'完整插畫"><img src="'+thumbnailImage(img)+'" alt="'+safe(date)+'故事插畫" loading="lazy"></a>':'<div class="daily-cover-placeholder"><span class="placeholder-mark">昼 涼</span><strong>今日の物語</strong><small>尚未加入插畫</small></div>')+'</div><div class="gallery-caption"><span class="card-meta">'+safe(date)+'</span><strong>'+safe(c.title||items[0].title||"晝涼の小話")+'</strong><small>'+items.length+' 篇故事</small></div></article>'}).join(""):'<div class="empty-state">每日完成故事後，這裡會收藏當天的代表插畫。</div>';
 }
 function renderGrammar(level="all"){
  const list=$("grammar-list");if(!list)return;const f=grammar.filter(x=>level==="all"||x.level===level);
  list.innerHTML=f.length?f.map(x=>'<article class="note-card"><div class="note-card-top"><span class="level-tag">'+safe(x.level||"未分類")+'</span><span class="card-meta">'+safe(x.category||"文法")+'</span></div><h3>'+safe(x.title)+'</h3><p>'+safe(x.explanation||"")+'</p>'+(x.example?'<p class="grammar-example">'+safe(x.example)+(x.translation?"<br>"+safe(x.translation):"")+'</p>':"")+'</article>').join(""):'<div class="empty-state">這個級別的文法筆記尚未新增。</div>';
  document.querySelectorAll('[data-target="grammar"] .level-tab').forEach(b=>b.classList.toggle("active",b.dataset.level===level));
 }
 function renderVocabulary(){
  const list=$("vocab-list");if(!list)return;const q=$("vocab-search")?$("vocab-search").value.trim().toLowerCase():"",lv=$("vocab-level")?$("vocab-level").value:"all";
  const f=vocabulary.filter(x=>(lv==="all"||x.level===lv)&&[x.word,x.reading,x.meaning,x.example].join(" ").toLowerCase().includes(q));
  list.innerHTML=f.length?f.map(x=>'<article class="vocab-card"><div class="note-card-top"><span class="level-tag">'+safe(x.level||"未分類")+'</span></div><div class="word">'+safe(x.word)+'</div><div class="reading">'+safe(x.reading||"")+'</div><p class="meaning">'+safe(x.meaning||"")+'</p>'+(x.example?'<p class="grammar-example">'+safe(x.example)+'</p>':"")+'</article>').join(""):'<div class="empty-state">找不到符合條件的單字。</div>';
 }
 function initPage(){
  if($("story-count"))$("story-count").textContent=stories.length;
  if($("grammar-count"))$("grammar-count").textContent=grammar.length;
  if($("vocab-count"))$("vocab-count").textContent=vocabulary.length;
  const monthSelect=$("story-month");
  if(monthSelect){const months=[...new Set(stories.map(x=>storyMonth(x.date)).filter(Boolean))].sort().reverse();monthSelect.innerHTML='<option value="all">所有月份</option>'+months.map(m=>'<option value="'+m+'">'+m.replace("-"," 年 ")+' 月</option>').join("");monthSelect.addEventListener("change",renderStories);}
  if($("story-search"))$("story-search").addEventListener("input",renderStories);
  if($("vocab-search"))$("vocab-search").addEventListener("input",renderVocabulary);
  if($("vocab-level"))$("vocab-level").addEventListener("change",renderVocabulary);
  document.querySelectorAll('[data-target="grammar"] .level-tab').forEach(b=>b.addEventListener("click",()=>renderGrammar(b.dataset.level)));
  renderStories();renderGallery();renderGrammar();renderVocabulary();
 }
 initPage();

 const preview=document.createElement("div");
 preview.className="image-lightbox";preview.setAttribute("role","dialog");preview.setAttribute("aria-modal","true");preview.setAttribute("aria-label","圖片預覽");preview.hidden=true;
 preview.innerHTML='<button class="image-lightbox-close" type="button" aria-label="關閉圖片預覽">×</button><img class="image-lightbox-content" alt="">';
 document.body.appendChild(preview);
 const previewImage=preview.querySelector(".image-lightbox-content");
 const closePreview=()=>{preview.hidden=true;previewImage.removeAttribute("src");document.body.classList.remove("image-lightbox-open");};
 if("scrollRestoration" in history)history.scrollRestoration="manual";
 const pageScrollPositions=new Map();
 let activePagePath=location.pathname;
 let sharedScrollY=window.scrollY;
 const isStatsFrozen=()=>{
  const dashboard=document.querySelector(".home-dashboard");
  return !!dashboard&&dashboard.getBoundingClientRect().top<=0;
 };
 window.addEventListener("scroll",()=>{
  if(isStatsFrozen())pageScrollPositions.set(activePagePath,window.scrollY);
  else sharedScrollY=window.scrollY;
 },{passive:true});
 const restorePageScroll=path=>{
  const y=pageScrollPositions.has(path)?pageScrollPositions.get(path):sharedScrollY;
  window.scrollTo(0,y);
  requestAnimationFrame(()=>{window.scrollTo(0,y);requestAnimationFrame(()=>window.scrollTo(0,y));});
 };
 let navigationSequence=0,navigationController=null;
 async function navigatePage(href,addHistory){
  const sequence=++navigationSequence;
  if(navigationController)navigationController.abort();
  navigationController=new AbortController();
  const currentY=window.scrollY;
  const currentFrozen=isStatsFrozen();
  if(currentFrozen){
   pageScrollPositions.set(activePagePath,currentY);
  }else{
   sharedScrollY=currentY;
  }
  const target=new URL(href,location.href);
  if(currentFrozen&&!pageScrollPositions.has(target.pathname))pageScrollPositions.set(target.pathname,currentY);
  if(target.origin!==location.origin){location.href=target.href;return;}
  try{
   const response=await fetch(target.href,{credentials:"same-origin",signal:navigationController.signal});
   if(sequence!==navigationSequence)return;
   if(!response.ok)throw new Error("Page request failed");
   const html=await response.text();
   if(sequence!==navigationSequence)return;
   const doc=new DOMParser().parseFromString(html,"text/html");
   const nextMain=doc.querySelector("main#content-area"),currentMain=document.querySelector("main#content-area");
   if(!nextMain||!currentMain)throw new Error("Page content missing");
   closePreview();currentMain.replaceWith(nextMain);document.title=doc.title||document.title;
   document.querySelectorAll(".quick-stats a").forEach(a=>{a.removeAttribute("aria-current");if(new URL(a.href).pathname===target.pathname)a.setAttribute("aria-current","page");});
   if(addHistory)history.pushState({page:target.pathname},"",target.pathname+target.search+target.hash);
   activePagePath=target.pathname;
   initPage();
   restorePageScroll(target.pathname);
  }catch(error){
   if(error.name==="AbortError"||sequence!==navigationSequence)return;
   console.error("頁面切換失敗，保留目前頁面：",error);
  }
 }
 document.addEventListener("click",async event=>{
  const imageLink=event.target.closest("a[data-image-preview]");
  if(imageLink){event.preventDefault();previewImage.src=imageLink.href;previewImage.alt=imageLink.querySelector("img")?.alt||"插畫原圖";preview.hidden=false;document.body.classList.add("image-lightbox-open");preview.querySelector(".image-lightbox-close").focus();return;}
  if(event.target===preview||event.target.closest(".image-lightbox-close"))closePreview();
  const pageLink=event.target.closest(".quick-stats a");
  if(pageLink){const href=pageLink.getAttribute("href");if(!href||new URL(href,location.href).pathname===location.pathname)return;event.preventDefault();await navigatePage(href,true);}
 });
 document.addEventListener("keydown",event=>{if(event.key==="Escape"&&!preview.hidden)closePreview();});
 previewImage.addEventListener("click",event=>event.stopPropagation());
 window.addEventListener("popstate",()=>navigatePage(location.href,false));
})();
