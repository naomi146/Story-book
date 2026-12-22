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

  function renderStories() {
    const q = $("story-search").value.trim().toLowerCase();
    const filtered = stories.filter(x => [x.title,x.summary,x.content].join(" ").toLowerCase().includes(q));
    $("story-total").textContent = filtered.length + " 篇";
    $("story-list").innerHTML = filtered.length ? filtered.map(x => `<article class="story-card"><span class="card-meta">${safe(x.date || "晝涼の小話")}　·　${safe(x.level || "日常會話")}</span><h3>${safe(x.title)}</h3><p>${safe(x.summary || x.content || "")}</p></article>`).join("") : '<div class="empty-state">目前還沒有故事內容。新增故事後，這裡就會出現新的篇章。</div>';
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