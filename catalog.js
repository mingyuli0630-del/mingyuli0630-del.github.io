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
    const render = () => {
      const normalize = value => value.replace(/\s+/g, "").toLocaleLowerCase();
      const q = normalize(search?.value || "");
      const items = (content.materials || []).filter(item => {
        const inCategory = filters.every(select => !select.value || item[select.dataset.field] === select.value);
        const fields = [item.title, item.level, item.type, item.topic, item.description, ...(item.tags || [])];
        return inCategory && (!q || normalize(fields.join(" ")).includes(q));
      });
      materialGrid.innerHTML = items.map(item => {
        const page = safeLink(item.page);
        const pdf = safeLink(item.pdf);
        const collection = safeLink(item.collection?.pdf);
        const symbols = { 幾何: "△", 代數: "x²", 函數: "ƒ(x)", 計數: "n!", 數論: "≡", 綜合: "∑", 機率: "P(A)" };
        const tags = (item.tags || []).map(tag => `<span class="resource-tag">${esc(tag)}</span>`).join("");
        const read = page
          ? `<a class="resource-link primary" href="${page}">查看教材</a>`
          : pdf ? `<a class="resource-link primary" href="${pdf}" target="_blank" rel="noopener">線上閱讀 ↗</a>` : "";
        return `
          <article class="resource-card" id="material-${esc(item.id)}">
            <div class="resource-cover" data-symbol="${esc(item.symbol)}">
              <span class="level">${esc(item.level)} · ${esc(item.topic)}</span>
              <span class="symbol" aria-hidden="true">${esc(item.symbol || symbols[item.topic] || "∑")}</span>
            </div>
            <div class="resource-body">
              <div class="resource-meta">
                <span>${esc(item.type)}${item.pages ? " · " + esc(item.pages) + " 頁" : ""}</span>
                <span>${esc(item.date)}</span>
              </div>
              <h3>${esc(item.title)}</h3>
              <p>${esc(item.description)}</p>
              <div class="resource-tags">${tags}</div>
              <div class="resource-actions">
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
    search?.addEventListener("input", render);
    filters.forEach(select => select.addEventListener("change", render));
    document.getElementById("clearMaterials").addEventListener("click", () => {
      search.value = "";
      filters.forEach(select => { select.value = ""; });
      render();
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
          <div class="science-article-no">文章 ${esc(item.number || String(articles.indexOf(item) + 1).padStart(3, "0"))} <span>${esc(item.date)}</span></div>
          <div>
            <p class="eyebrow">${esc(item.category)}</p>
            <h3>${esc(item.title)}</h3>
            <p>${esc(item.description)}</p>
            <div class="science-tags">${(item.tags || []).map(tag => `<span>${esc(tag)}</span>`).join("")}</div>
            ${guide}
            <div class="science-actions">${actions}</div>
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
