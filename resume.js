(() => {
  "use strict";
  const byId = id => document.getElementById(id);
  const dialog = byId("options");
  const preset = byId("preset");
  const checks = [...dialog.querySelectorAll("input")];
  const translations = [...document.querySelectorAll("[data-en]")].map(el => [el, el.textContent]);
  const timeline = document.querySelector(".timeline");
  const originalOrder = [...timeline.children];
  const portrait = document.querySelector(".portrait");
  const secondary = byId("secondary");
  const primary = byId("primary");
  const profiles = {
    general: { omit: ["services"] },
    teacher: { omit: ["services"], first: ["school", "practicum"] },
    academic: { omit: ["portrait", "services"] },
    tutoring: { omit: ["works"], first: ["tutor"] }
  };
  const url = new URL(location.href);
  const version = url.searchParams.get("version");
  preset.value = Object.hasOwn(profiles, version) ? version : "general";
  let english = (url.searchParams.get("lang") || (preset.value === "academic" ? "en" : "zh")) === "en";

  function selectSections(omit) {
    for (const cb of checks) cb.checked = !omit.includes(cb.value);
  }

  function render() {
    const kind = preset.value;
    const profile = profiles[kind];
    document.documentElement.lang = english ? "en" : "zh-Hant";
    document.title = english ? "Ming-Yu Li | Mathematics Teacher" : "李明諭｜數學教學履歷";
    byId("tools").setAttribute("aria-label", english ? "Résumé tools" : "履歷工具");
    byId("language").textContent = english ? "中文" : "English";
    byId("language").lang = english ? "zh-Hant" : "en";
    for (const [el, zh] of translations) el.textContent = english ? el.dataset.en : zh;

    timeline.append(...originalOrder);
    if (profile.first) timeline.prepend(...profile.first.map(byId));
    const columns = document.querySelector(".columns");
    const leadWithProfile = kind === "academic" || kind === "tutoring";
    columns.prepend(leadWithProfile ? secondary : primary);
    columns.classList.toggle("reversed", leadWithProfile);
    secondary.append(byId("education"), byId("skills"), byId("works"), byId("services"));
    if (kind === "academic") secondary.insertBefore(byId("works"), byId("skills"));
    if (kind === "tutoring") secondary.prepend(byId("services"));

    const omit = checks.filter(cb => !cb.checked).map(cb => cb.value);
    for (const cb of checks) {
      const item = cb.value === "portrait" ? portrait : byId(cb.value);
      item.hidden = !cb.checked;
    }
    for (const column of [primary, secondary]) {
      column.hidden = !column.querySelector("section:not([hidden])");
    }
    columns.classList.toggle("single", primary.hidden || secondary.hidden);
    document.body.classList.toggle("compact", !omit.includes("services") && !omit.includes("works"));
    document.body.classList.toggle("no-photo", portrait.hidden);
    // Keep presets shareable without storing visitor preferences on the site.
    const params = url.searchParams;
    if (kind === "general") params.delete("version");
    else params.set("version", kind);
    if (english === (kind === "academic")) params.delete("lang");
    else params.set("lang", english ? "en" : "zh");
    if (checks.every(cb => cb.checked !== profile.omit.includes(cb.value))) params.delete("omit");
    else params.set("omit", omit.join(","));
    if (location.protocol !== "file:" && url.href !== location.href) history.replaceState(null, "", url);
  }

  function applyVersion() {
    english = preset.value === "academic";
    selectSections(profiles[preset.value].omit);
    render();
  }

  byId("edit").addEventListener("click", () => dialog.showModal());
  byId("print").addEventListener("click", () => window.print());
  byId("language").addEventListener("click", () => {
    english = !english;
    render();
  });
  byId("reset").addEventListener("click", () => {
    preset.value = "general";
    applyVersion();
  });
  preset.addEventListener("change", applyVersion);
  for (const cb of checks) cb.addEventListener("change", render);
  selectSections(url.searchParams.get("omit")?.split(",") ?? profiles[preset.value].omit);
  render();
})();
