(() => {
 const data=window.STORYBOOK_CONTENT||{stories:[],grammar:[],vocabulary:[]},$=id=>document.getElementById(id);
 const safe=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
 const stories=Array.isArray(data.stories)?data.stories:[],grammar=Array.isArray(data.grammar)?data.grammar:[],vocabulary=Array.isArray(data.vocabulary)?data.vocabulary:[];
 if($("story-count"))$("story-count").textContent=stories.length;if($("grammar-count"))$("grammar-count").textContent=grammar.length;if($("vocab-count"))$("vocab-count").textContent=vocabulary.length;
 const validImage=v=>{const s=String(v||"").trim();return s.startsWith("https://")||(s.startsWith("assets/images/")&&!s.includes(".."))?safe(s):""};
 function storyMonth(date){const m=String(date||"").match(/^(\\d{4})[-/年](\\d{1,2})/);return m?m[1]+"-"+String(m[2]).padStart(2,"0"):"";}
 const monthSelect=$("story-month");
 if(monthSelect){
  const months=[...new Set(stories.map(x=>storyMonth(x.date)).filter(Boolean))].sort().reverse();
  monthSelect.innerHTML='<option value="all">所有月份</option>'+months.map(m=>'<option value="'+m+'">'+m.replace("-"," 年 ")+' 月</option>').join("");
 }
 function renderStories(){
 const search=$("story-search"),list=$("story-list");if(!list)return;const q=search?search.value.trim().toLowerCase():"",month=monthSelect?monthSelect.value:"all";
 const filtered=stories.filter(x=>(month==="all"||storyMonth(x.date)===month)&&[x.title,x.summary,x.content].join(" ").toLowerCase().includes(q));if($("story-total"))$("story-total").textContent=filtered.length+" 篇";
 if(!filtered.length){list.innerHTML='<div class="empty-state">目前還沒有故事內容。</div>';return}
 const groups=new Map();filtered.forEach(s=>{const d=s.date||"未標示日期";if(!groups.has(d))groups.set(d,[]);groups.get(d).push(s)});
 list.innerHTML=[...groups.entries()].sort((a,b)=>b[0].localeCompare(a[0])).map(([date,items])=>{const cover=items.find(x=>x.image||x.imageUrl)||{},img=validImage(cover.image||cover.imageUrl);
 return '<section class="daily-story-group"><div class="daily-story-heading"><span class="card-meta">'+safe(date)+'</span><span class="daily-story-count">'+items.length+' 篇故事</span></div><div class="daily-story-body"><div class="daily-cover">'+(img?'<a class="image-open-link" href="'+img+'" data-image-preview aria-label="預覽'+safe(date)+'完整插畫"><img src="'+img+'" alt="'+safe(date)+' 晝涼每日故事插畫" loading="lazy"></a>':'<div class="daily-cover-placeholder"><span class="placeholder-mark">昼 涼</span><strong>今日の物語</strong><small>當日故事插畫預留位置</small></div>')+'</div><div class="daily-story-content"><p class="daily-summary-label">TODAY\'S STORY</p><p class="daily-summary">'+safe(cover.daySummary||cover.summary||"當日故事的代表畫面")+'</p><div class="daily-story-cards">'+items.map(x=>'<article class="story-card"><span class="card-meta">'+safe(x.level||"日常會話")+'</span><h3>'+safe(x.title)+'</h3><p>'+safe(x.summary||"")+'</p><p class="story-japanese">'+safe(x.content||"")+'</p>'+(Array.isArray(x.originalText)?'<details class="correction-details"><summary>查看原句與修正版</summary><div class="correction-columns"><div><strong>最初の文</strong>'+x.originalText.map(t=>'<p>'+safe(t)+'</p>').join("")+'</div><div><strong>修正版</strong>'+((x.corrections||[]).map(t=>'<p>'+safe(t)+'</p>').join(""))+'</div></div></details>':"")+'</article>').join("")+'</div></div></div></section>';
 }).join("");
 }
 function renderGallery(){const list=$("daily-gallery-list");if(!list)return;const groups=new Map();stories.forEach(s=>{const d=s.date||"未標示日期";if(!groups.has(d))groups.set(d,[]);groups.get(d).push(s)});
 list.innerHTML=groups.size?[...groups.entries()].sort((a,b)=>b[0].localeCompare(a[0])).map(([date,items])=>{const c=items.find(x=>x.image||x.imageUrl)||{},img=validImage(c.image||c.imageUrl);return '<article class="gallery-card"><div class="gallery-image">'+(img?'<a class="image-open-link" href="'+img+'" data-image-preview aria-label="預覽'+safe(date)+'完整插畫"><img src="'+img+'" alt="'+safe(date)+'故事插畫" loading="lazy"></a>':'<div class="daily-cover-placeholder"><span class="placeholder-mark">昼 涼</span><strong>今日の物語</strong><small>尚未加入插畫</small></div>')+'</div><div class="gallery-caption"><span class="card-meta">'+safe(date)+'</span><strong>'+safe(c.title||items[0].title||"晝涼の小話")+'</strong><small>'+items.length+' 篇故事</small></div></article>'}).join(""):'<div class="empty-state">每日完成故事後，這裡會收藏當天的代表插畫。</div>'}
 let level="all";function renderGrammar(){const list=$("grammar-list");if(!list)return;const f=grammar.filter(x=>level==="all"||x.level===level);list.innerHTML=f.length?f.map(x=>'<article class="note-card"><div class="note-card-top"><span class="level-tag">'+safe(x.level||"未分類")+'</span><span class="card-meta">'+safe(x.category||"文法")+'</span></div><h3>'+safe(x.title)+'</h3><p>'+safe(x.explanation||"")+'</p>'+(x.example?'<p class="grammar-example">'+safe(x.example)+(x.translation?"<br>"+safe(x.translation):"")+'</p>':"")+'</article>').join(""):'<div class="empty-state">這個級別的文法筆記尚未新增。</div>'}
 function renderVocabulary(){const list=$("vocab-list");if(!list)return;const q=$("vocab-search")?$("vocab-search").value.trim().toLowerCase():"",lv=$("vocab-level")?$("vocab-level").value:"all";const f=vocabulary.filter(x=>(lv==="all"||x.level===lv)&&[x.word,x.reading,x.meaning,x.example].join(" ").toLowerCase().includes(q));list.innerHTML=f.length?f.map(x=>'<article class="vocab-card"><div class="note-card-top"><span class="level-tag">'+safe(x.level||"未分類")+'</span></div><div class="word">'+safe(x.word)+'</div><div class="reading">'+safe(x.reading||"")+'</div><p class="meaning">'+safe(x.meaning||"")+'</p>'+(x.example?'<p class="grammar-example">'+safe(x.example)+'</p>':"")+'</article>').join(""):'<div class="empty-state">找不到符合條件的單字。</div>'}
 if(monthSelect)monthSelect.addEventListener("change",renderStories); if($("story-search"))$("story-search").addEventListener("input",renderStories);if($("vocab-search"))$("vocab-search").addEventListener("input",renderVocabulary);if($("vocab-level"))$("vocab-level").addEventListener("change",renderVocabulary);
 document.querySelectorAll('[data-target="grammar"] .level-tab').forEach(b=>b.addEventListener("click",()=>{level=b.dataset.level;document.querySelectorAll('[data-target="grammar"] .level-tab').forEach(x=>x.classList.toggle("active",x===b));renderGrammar()}));
 renderStories();renderGallery();renderGrammar();renderVocabulary();

 // 圖片在目前頁面以燈箱預覽，不另開分頁。
 const preview=document.createElement("div");
 preview.className="image-lightbox";
 preview.setAttribute("role","dialog");
 preview.setAttribute("aria-modal","true");
 preview.setAttribute("aria-label","圖片預覽");
 preview.setAttribute("hidden","");
 preview.innerHTML='<button class="image-lightbox-close" type="button" aria-label="關閉圖片預覽">×</button><img class="image-lightbox-content" alt="">';
 document.body.appendChild(preview);
 const previewImage=preview.querySelector(".image-lightbox-content");
 const closePreview=()=>{preview.hidden=true;previewImage.removeAttribute("src");document.body.classList.remove("image-lightbox-open")};
 document.addEventListener("click",event=>{
  const link=event.target.closest("a[data-image-preview]");
  if(link){event.preventDefault();previewImage.src=link.href;previewImage.alt=link.querySelector("img")?.alt||"插畫原圖";preview.hidden=false;document.body.classList.add("image-lightbox-open");preview.querySelector(".image-lightbox-close").focus();return}
  if(event.target===preview||event.target.closest(".image-lightbox-close"))closePreview();
 });
 document.addEventListener("keydown",event=>{if(event.key==="Escape"&&!preview.hidden)closePreview()});
 previewImage.addEventListener("click",event=>event.stopPropagation());

 // 切換四欄統計分頁時，保存目前捲動位置；新頁載入後還原相同位置，
 // 讓統計列在視窗中的位置完全不變（無論它目前是否已吸附在頂端）。
 const scrollKey="storybook-dashboard-scroll-y";
 const savedScroll=sessionStorage.getItem(scrollKey);
 if(savedScroll!==null){
  sessionStorage.removeItem(scrollKey);
  const restore=()=>window.scrollTo(0,Number(savedScroll)||0);
  requestAnimationFrame(()=>requestAnimationFrame(restore));
 }
 document.querySelectorAll(".quick-stats a").forEach(link=>link.addEventListener("click",event=>{
  const href=link.getAttribute("href");
  if(!href)return;
  event.preventDefault();
  sessionStorage.setItem(scrollKey,String(window.scrollY));
  window.location.href=new URL(href,window.location.href).href;
 }));
})();