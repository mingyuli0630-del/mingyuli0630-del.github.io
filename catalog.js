/* 公開作品呈現邏輯；日後只需要編輯 content.js，不必修改這個檔案。 */
(() => {
  "use strict";
  const content = window.siteContent || { materials: [], articles: [] };
  const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c]));
  const safeLink = value => {
    const url = String(value || "").trim();
    if (!url || /^(?:[a-z]+:|\/\/)/i.test(url) || url.includes("..") || url.startsWith("/")) return "";
    return esc(url);
  };
  // Homepage: combine both content types, newest first; never fabricate placeholders.
  const latestGrid = document.getElementById("latestWorksGrid");
  if (latestGrid) {
    const dateKey = value => {
      // Accept YYYY.MM, YYYY-MM or YYYY-MM-DD; unknown dates sort last.
      const match = String(value || "").match(/^(\d{4})[.\/-](\d{1,2})(?:[.\/-](\d{1,2}))?/);
      return match ? Number(match[1]) * 10000 + Number(match[2]) * 100 + Number(match[3] || 0) : 0;
    };
    const entries = [
      ...(content.materials || []).map((item, order) => ({...item, kind: "教材", order, href: item.page || item.pdf, action: "查看教材"})),
      ...(content.articles || []).map((item, order) => ({...item, kind: item.kind || "數學科普", order, href: item.page || item.pdf, action: "閱讀文章"}))
    ].filter(item => safeLink(item.href));
    entries.sort((a, b) => dateKey(b.date) - dateKey(a.date) || a.kind.localeCompare(b.kind, "zh-Hant") || a.order - b.order);
    latestGrid.innerHTML = entries.slice(0, 3).map(item => `
      <article class="home-work-card">
        <div class="home-work-meta"><span>${esc(item.kind)}${item.level ? " · " + esc(item.level) : ""}</span><time>${esc(item.date || "")}</time></div>
        <h3>${esc(item.title)}</h3><p>${esc(item.description || "")}</p>
        <a href="${safeLink(item.href)}" ${item.href.toLowerCase().endsWith(".pdf") ? 'target="_blank" rel="noopener"' : ""}>${esc(item.action)} →</a>
      </article>`).join("") || '<p class="home-latest-empty">公開作品整理中，歡迎稍後再來。</p>';
  }
  const materialGrid = document.getElementById("resourceGrid");
  if (materialGrid) {
    const search = document.getElementById("resourceSearch");
    const filters = [...document.querySelectorAll(".material-filters select")];
    for (const select of filters) {
      const values = (content.materials || []).map(item => item[select.dataset.field]).filter(Boolean);
      for (const value of new Set(values)) select.add(new Option(value, value));
    }
    let view = 'all';
    const difficulty = document.getElementById('difficulty');
    const rank = item => item.level.includes('科學班') ? '資優' : item.level === '高中' ? '進階' : '基礎';
    const covers = 'triangle-area circle congruence primes vectors quadratic-equations pythagoras-cosine triangle-metrics counting coordinate-geometry quadratic-functions exponents bayes waves space polynomial-quiz roots-quiz factoring-review grade8-review-a cosine-quiz counting-quiz divisors-quiz review-1 cosine-review cosine-mock review-3 review-4 review-5 review-7 review-8'.split(' ');
    const render = () => {
      const {saved, recent} = window.studyState;
      const normalize = value => value.replace(/\s+/g, "").toLocaleLowerCase();
      const q = normalize(search?.value || "");
      const items = (content.materials || []).filter(item => {
        const inCategory = filters.every(select => !select.value || item[select.dataset.field] === select.value);
        const fields = [item.title, item.level, item.type, item.topic, item.description, ...(item.tags || [])];
        return (!difficulty.value || rank(item) === difficulty.value) &&
          (view !== 'saved' || saved.includes(item.id)) &&
          (view !== 'recent' || recent.includes(item.id)) && inCategory && (!q || normalize(fields.join(" ")).includes(q));
      });
      if(view==='recent') items.sort((a,b)=>recent.indexOf(a.id)-recent.indexOf(b.id));
      if(view==='latest') items.sort((a,b)=>b.date.localeCompare(a.date));
      window.visibleBooks=items;
      materialGrid.innerHTML = items.map(item => {
        const page = safeLink(item.page);
        const pdf = safeLink(item.pdf);
        const collection = safeLink(item.collection?.pdf);
        const n=covers.indexOf(item.id);
        const favorite=saved.includes(item.id);
        const sheet=n<0 ? '' : 'style="background-image:url(covers.webp);background-position:'+n%6*20+'% '+Math.floor(n/6)*25+'%"';
        const tags = (item.tags || []).map(tag => `<span class="resource-tag">${esc(tag)}</span>`).join("");
        const read = page
          ? `<a class="resource-link primary" href="${page}">查看教材</a>`
          : pdf ? `<a class="resource-link primary" href="${pdf}" target="_blank" rel="noopener">原始 PDF ↗</a>` : "";
        return `
          <article class="resource-card" id="material-${esc(item.id)}">
            <div class="jacket">
              <button data-book="${esc(item.id)}" class="sheet" ${sheet} aria-label="閱讀${esc(item.title)}">${n<0?'PDF':''}</button>
              <div><b>${esc(item.level)}</b><br>${esc(item.topic)} · ${rank(item)}</div>
              <button data-save="${esc(item.id)}" aria-pressed="${favorite}" aria-label="收藏${esc(item.title)}">${favorite?'★':'☆'}</button>
            </div>
            <div class="resource-body">
              <div class="resource-meta">
                <span>${esc(item.type)}${item.pages ? " · " + esc(item.pages) + " 頁" : ""}</span>
                <span>${esc(item.date)}</span>
              </div>
              <h3>${esc(item.title)}</h3>
              <p>${esc(item.description)}</p>
              <div class="resource-tags">${tags}</div>
              <a class="versions" href="https://github.com/mingyuli0630-del/mingyuli0630-del.github.io/commits/main/${pdf}" target="_blank" rel="noopener">版本紀錄 ↗</a>
              <div class="resource-actions">
                <button class="resource-link primary" data-book="${esc(item.id)}">${recent.includes(item.id)?'繼續閱讀':'站內閱讀'}</button>
                ${read}
                ${pdf ? `<a class="resource-link" href="${pdf}" download>下載 PDF ↓</a>` : ""}
                ${collection ? `<a class="resource-link" href="${collection}" download>${esc(item.collection.label)} ↓</a>` : ""}
              </div>
            </div>
          </article>`;
      }).join("") || '<p class="catalog-empty">目前沒有符合條件的教材，請試試其他關鍵字。</p>';
      const count = document.getElementById("resourceCount");
      if (count) count.textContent = `顯示 ${items.length} 份，共 ${content.materials.length} 份教材`;
    };
    function setView(value){
      view=value;
      document.getElementById('forget').hidden=view!=='recent';
      document.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.view===view)));
      render();
    }
    document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>setView(b.dataset.view));
    document.getElementById('forget').onclick=()=>window.clearHistory();
    difficulty.onchange=render;
    window.refreshLibrary=render;
    search?.addEventListener("input", render);
    filters.forEach(select => select.addEventListener("change", render));
    document.getElementById("clearMaterials").addEventListener("click", () => {
      search.value = "";
      filters.forEach(select => { select.value = ""; });
      difficulty.value="";setView("all");
      search.focus();
    });
    render();
  }
  const articleList = document.getElementById("scienceArticleList");
  if (articleList) {
    const search = document.getElementById("scienceSearch");
    const contents = document.getElementById("scienceContents");
    const types = [...document.querySelectorAll(".article-types button")];
    let kind = "";
    const articles = content.articles || [];

    function renderArticle(item, index, visible) {
      const page = safeLink(item.page);
      const pdf = safeLink(item.pdf);
      const link = page || pdf;
      const guide = item.guide?.length ? `
        <details class="reading-guide">
          <summary>閱讀前，先想一想</summary>
          <ol>${item.guide.map(point => `<li>${esc(point)}</li>`).join("")}</ol>
        </details>` : "";
      const related = visible.find(other =>
        other.id !== item.id && (other.kind || "數學科普") === (item.kind || "數學科普")
      );
      const actions = link ? `
        <a class="science-primary" href="${link}" ${page ? "" : 'target="_blank" rel="noopener"'}>
          閱讀完整文章 ${page ? "→" : "↗"}
        </a>
        ${pdf ? `<a href="${pdf}" download>下載 PDF ↓</a>` : ""}` : "<span>文章即將公開</span>";
      return `
        <article class="science-article" id="read-${esc(item.id)}" tabindex="-1">
          <div class="science-article-no">文章 ${esc(item.number || String(articles.indexOf(item) + 1).padStart(3, "0"))} <span>${esc(item.date)}${item.minutes ? " · 約 "+esc(item.minutes)+" 分鐘" : ""}</span></div>
          <div>
            <p class="eyebrow">${esc(item.category)}</p>
            <h3>${esc(item.title)}</h3>
            <p>${esc(item.description)}</p>
            <div class="science-tags">${(item.tags || []).map(tag => `<span>${esc(tag)}</span>`).join("")}</div>
            ${guide}
            <div class="science-actions"><button data-article="${esc(item.id)}">站內閱讀</button><button data-cite="${esc(item.id)}">複製引用</button>${actions}</div>
            <div class="reading-links">
              <a href="#scienceContents">回到文章目錄</a>
              ${related ? `<a href="#read-${esc(related.id)}">延伸閱讀：${esc(related.title)}</a>` : ""}
            </div>
          </div>
        </article>`;
    }

    function render() {
      const query = search.value.trim().toLocaleLowerCase();
      const items = articles.filter(item => {
        const type = item.kind || "數學科普";
        const fields = [type, item.title, item.category, item.description, ...(item.tags || [])];
        return (!kind || type === kind) && fields.join(" ").toLocaleLowerCase().includes(query);
      });
      contents.innerHTML = items.map(item =>
        `<li><a href="#read-${esc(item.id)}">${esc(item.title)}</a></li>`
      ).join("");
      contents.parentElement.hidden = !items.length;
      articleList.innerHTML = items.map(renderArticle).join("") ||
        '<p class="catalog-empty">找不到符合的文章，請更換關鍵字或分類。</p>';
      document.getElementById("scienceCount").textContent = `目前顯示 ${items.length} 篇，共 ${articles.length} 篇`;
    }

    function selectKind(button) {
      kind = button.dataset.kind;
      types.forEach(type => type.setAttribute("aria-pressed", String(type === button)));
      render();
    }

    types.forEach(button => button.addEventListener("click", () => selectKind(button)));
    search.addEventListener("input", render);
    render();
  }
})();
