(() => {
  const data = window.STORYBOOK_CONTENT || { stories: [], grammar: [], vocabulary: [] };
  const $ = (id) => document.getElementById(id);
  const safe = (value) => String(value ?? "").replace(/[&<>"']/g, (c) => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const stories = Array.isArray(data.stories) ? data.stories : [];
  const grammar = Array.isArray(data.grammar) ? data.grammar : [];
  const vocabulary = Array.isArray(data.vocabulary) ? data.vocabulary : [];
  $("story-count").textContent = stories.length;
  $("grammar-count").textContent = grammar.length;
  $("vocab-count").textContent = vocabulary.length;

  const validImage = (value) => {
    const src = String(value || "").trim();
    if (src.startsWith("https://") || (src.startsWith("assets/images/") && !src.includes(".."))) return safe(src);
    return "";
  };
  function renderStories() {
    const q = $("story-search").value.trim().toLowerCase();
    const filtered = stories.filter(x => [x.title,x.summary,x.content].join(" ").toLowerCase().includes(q));
    $("story-total").textContent = filtered.length + " 篇";
    if (!filtered.length) {
      $("story-list").innerHTML = '<div class="empty-state">目前還沒有故事內容。新增故事後，這裡就會出現新的篇章。</div>';
      $("daily-gallery-list").innerHTML = '<div class="empty-state">每日完成故事後，這裡會收藏當天的代表插畫。</div>';
      return;
    }
    const groups = new Map();
    filtered.forEach((story, index) => {
      const date = story.date || "未標示日期";
      if (!groups.has(date)) groups.set(date, []);
      groups.get(date).push({...story, _index:index});
    });
    const ordered = [...groups.entries()].sort((a,b) => b[0].localeCompare(a[0]));
    $("story-list").innerHTML = ordered.map(([date, items]) => {
      const cover = items.find(x => x.image || x.imageUrl) || {};
      const image = validImage(cover.image || cover.imageUrl);
      const daySummary = cover.daySummary || cover.summary || "當日故事的代表畫面";
      return `<section class="daily-story-group">
        <div class="daily-story-heading"><span class="card-meta">${safe(date)}</span><span class="daily-story-count">${items.length} 篇故事</span></div>
        <div class="daily-story-body">
          <div class="daily-cover">${image ? `<img src="${image}" alt="${safe(date)} 晝涼每日故事插畫" loading="lazy">` : `<div class="daily-cover-placeholder"><span class="placeholder-mark">昼 涼</span><strong>今日の物語</strong><small>當日故事插畫預留位置</small></div>`}</div>
          <div class="daily-story-content"><p class="daily-summary-label">TODAY'S STORY</p><p class="daily-summary">${safe(daySummary)}</p>
            <div class="daily-story-cards">${items.map(x => `<article class="story-card"><span class="card-meta">${safe(x.level || "日常會話")}</span><h3>${safe(x.title)}</h3><p>${safe(x.summary || "")}</p><p class="story-japanese">${safe(x.content || "")}</p>${x.originalText ? `<details class="correction-details"><summary>查看原句與修正版</summary><div class="correction-columns"><div><strong>最初の文</strong>${x.originalText.map(t => `<p>${safe(t)}</p>`).join("")}</div><div><strong>修正版</strong>${x.corrections.map(t => `<p>${safe(t)}</p>`).join("")}</div></div></details>` : ""}</article>`).join("")}</div>
          </div>
        </div>
      </section>`;
    }).join("");
    $("daily-gallery-list").innerHTML = ordered.map(([date, items]) => {
      const cover = items.find(x => x.image || x.imageUrl) || {};
      const image = validImage(cover.image || cover.imageUrl);
      return `<article class="gallery-card"><div class="gallery-image">${image ? `<img src="${image}" alt="${safe(date)}故事插畫" loading="lazy">` : `<div class="daily-cover-placeholder"><span class="placeholder-mark">昼 涼</span><strong>今日の物語</strong><small>尚未加入插畫</small></div>`}</div><div class="gallery-caption"><span class="card-meta">${safe(date)}</span><strong>${safe(cover.title || items[0].title || "晝涼の小話")}</strong><small>${items.length} 篇故事</small></div></article>`;
    }).join("");
  }
  let grammarLevel = "all";
  function renderGrammar() {
    const filtered = grammar.filter(x => grammarLevel === "all" || x.level === grammarLevel);
    $("grammar-list").innerHTML = filtered.length ? filtered.map(x => `<article class="note-card"><div class="note-card-top"><span class="level-tag">${safe(x.level || "未分類")}</span><span class="card-meta">${safe(x.category || "文法")}</span></div><h3>${safe(x.title)}</h3><p>${safe(x.explanation || "")}</p>${x.example ? `<p class="grammar-example">${safe(x.example)}${x.translation ? "<br>"+safe(x.translation) : ""}</p>` : ""}</article>`).join("") : '<div class="empty-state">這個級別的文法筆記尚未新增。</div>';
  }
  function renderVocabulary() {
    const q = $("vocab-search").value.trim().toLowerCase();
    const level = $("vocab-level").value;
    const filtered = vocabulary.filter(x => (level === "all" || x.level === level) && [x.word,x.reading,x.meaning,x.example].join(" ").toLowerCase().includes(q));
    $("vocab-list").innerHTML = filtered.length ? filtered.map(x => `<article class="vocab-card"><div class="note-card-top"><span class="level-tag">${safe(x.level || "未分類")}</span></div><div class="word">${safe(x.word)}</div><div class="reading">${safe(x.reading || "")}</div><p class="meaning">${safe(x.meaning || "")}</p>${x.example ? `<p class="grammar-example">${safe(x.example)}</p>` : ""}</article>`).join("") : '<div class="empty-state">找不到符合條件的單字。</div>';
  }
  $("story-search").addEventListener("input", renderStories);
  $("vocab-search").addEventListener("input", renderVocabulary);
  $("vocab-level").addEventListener("change", renderVocabulary);
  document.querySelectorAll('[data-target="grammar"] .level-tab').forEach(button => button.addEventListener("click", () => {
    grammarLevel = button.dataset.level;
    document.querySelectorAll('[data-target="grammar"] .level-tab').forEach(x => x.classList.toggle("active", x === button));
    renderGrammar();
  }));
  renderStories(); renderGrammar(); renderVocabulary();
})();