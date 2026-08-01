/* Interactions: scroll reveal, mobile nav, services survey. */

document.addEventListener("DOMContentLoaded", () => {
  // --- scroll reveal ---
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add("in"));
  }

  // --- mobile nav ---
  const burger = document.querySelector(".nav-burger");
  const links = document.querySelector(".nav-links");
  if (burger && links) {
    burger.addEventListener("click", () => links.classList.toggle("open"));
    links.querySelectorAll("a").forEach(a => a.addEventListener("click", () => links.classList.remove("open")));
  }

  // --- maturity level tabs (landing) ---
  const levelTabs = document.querySelectorAll(".level-tab");
  if (levelTabs.length) {
    const panels = document.querySelectorAll(".level-panel");
    levelTabs.forEach(tab => tab.addEventListener("click", () => {
      const lvl = tab.dataset.level;
      levelTabs.forEach(t => t.setAttribute("aria-selected", t === tab ? "true" : "false"));
      panels.forEach(p => p.classList.toggle("active", p.dataset.level === lvl));
    }));
  }

  // --- "watch a task disappear" demo (landing) ---
  const demoOut = document.querySelector(".demo-out");
  if (demoOut && typeof I18N !== "undefined") {
    const tasks = document.querySelectorAll(".demo-task");
    let timer = null;
    function playDemo(key) {
      const lang = document.documentElement.lang === "fr" ? "fr" : "en";
      const text = (I18N[lang] || I18N.en)["demo." + key] || "";
      clearInterval(timer);
      demoOut.textContent = "";
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { demoOut.textContent = text; return; }
      let i = 0;
      timer = setInterval(() => {
        i += 2 + Math.floor(Math.random() * 3);
        demoOut.textContent = text.slice(0, i);
        if (i >= text.length) { demoOut.textContent = text; clearInterval(timer); }
      }, 24);
    }
    let demoIO = null;
    tasks.forEach(t => t.addEventListener("click", () => {
      if (demoIO) { demoIO.disconnect(); demoIO = null; }
      tasks.forEach(x => x.setAttribute("aria-pressed", x === t ? "true" : "false"));
      playDemo(t.dataset.demo);
    }));
    if (tasks[0]) {
      tasks[0].setAttribute("aria-pressed", "true");
      if ("IntersectionObserver" in window) {
        demoIO = new IntersectionObserver(es => {
          es.forEach(e => { if (e.isIntersecting && demoIO) { demoIO.disconnect(); demoIO = null; playDemo("o1"); } });
        }, { threshold: 0.4 });
        demoIO.observe(demoOut);
      } else { playDemo("o1"); }
    }
    document.addEventListener("langchange", () => {
      const act = document.querySelector(".demo-task[aria-pressed='true']");
      if (act) playDemo(act.dataset.demo);
    });
  }

  // --- service detail modal ---
  const scrim = document.querySelector(".modal-scrim");
  if (scrim) {
    const mTitle = scrim.querySelector(".m-title");
    const mOutcome = scrim.querySelector(".m-outcome");
    const mPv = scrim.querySelector(".m-pv");
    const mList = scrim.querySelector(".m-list");
    const mMetaText = scrim.querySelector(".m-meta-text");
    const mTags = scrim.querySelector(".m-tags");
    const closeBtn = scrim.querySelector(".modal-close");

    function openModal(card) {
      mTitle.textContent = card.querySelector("h3").textContent;
      mOutcome.textContent = card.querySelector(".outcome").textContent;
      const pvList = card.querySelector(".pv ul");
      if (pvList) {
        mList.innerHTML = pvList.innerHTML;
        mPv.style.display = "";
      } else {
        mPv.style.display = "none";
      }
      mMetaText.textContent = card.querySelector(".meta").textContent;
      mTags.textContent = [...card.querySelectorAll(".tags span:not(.lvlchip)")].map(t => t.textContent).join(" · ");
      const mCur = scrim.querySelector(".m-cur");
      if (mCur) {
        const cur = card.dataset.curriculum;
        if (cur) { mCur.style.display = "inline-flex"; mCur.href = "curriculum.html?t=" + cur; }
        else { mCur.style.display = "none"; }
      }
      scrim.classList.add("open");
      document.body.classList.add("modal-open");
      closeBtn.focus();
    }
    function closeModal() {
      scrim.classList.remove("open");
      document.body.classList.remove("modal-open");
    }

    document.querySelectorAll(".svc").forEach(card => {
      card.tabIndex = 0;
      card.setAttribute("role", "button");
      card.addEventListener("click", e => { if (!e.target.closest("a")) openModal(card); });
      card.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openModal(card); }
      });
    });
    // deep links from level panels: services.html#svc-<id> auto-opens that card
    document.querySelectorAll(".svc").forEach(card => { if (card.dataset.svc) card.id = "svc-" + card.dataset.svc; });
    if (location.hash.indexOf("#svc-") === 0) {
      const target = document.getElementById(location.hash.slice(1));
      if (target) setTimeout(() => { target.scrollIntoView({ block: "center" }); openModal(target); }, 350);
    }

    closeBtn.addEventListener("click", closeModal);
    scrim.addEventListener("click", e => { if (e.target === scrim) closeModal(); });
    document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });
    document.addEventListener("langchange", closeModal);
  }

  // --- services survey ---
  const survey = document.querySelector(".survey");
  if (!survey) return;

  // service id -> { goals: [], pri: { priority: weight } }
  const SCORING = {
    found:  { goals: ["train", "unsure"],  pri: { people: 3, ethics: 1, edge: 1, efficiency: 1 } },
    hands:  { goals: ["train"],            pri: { people: 3, efficiency: 2 } },
    npo:    { goals: ["train"],            pri: { ethics: 3, people: 2 } },
    policy: { goals: ["train"],            pri: { ethics: 3 } },
    exec:   { goals: ["train"],            pri: { edge: 2, efficiency: 1 } },
    audit:  { goals: ["automate", "unsure"], pri: { efficiency: 3, edge: 1 } },
    build:  { goals: ["automate"],         pri: { efficiency: 3 } },
    assist: { goals: ["automate", "tools"], pri: { efficiency: 2, people: 1 } },
    select: { goals: ["tools"],            pri: { efficiency: 2, edge: 2 } },
    adopt:  { goals: ["tools", "train"],   pri: { people: 3 } },
    web:    { goals: ["web"],              pri: { edge: 2, efficiency: 1 } },
    proto:  { goals: ["web", "automate"],  pri: { efficiency: 2 } },
    startup:{ goals: ["train", "web"],     pri: { edge: 3, efficiency: 1 } },
    advisory:{ goals: ["train", "tools", "unsure"], pri: { people: 2, edge: 2 } },
    custom: { goals: ["train", "automate", "tools", "web", "unsure"], pri: {} }
  };

  const goalChips = survey.querySelectorAll(".chips.goals .chip");
  const priChips = survey.querySelectorAll(".chips.priority .chip");
  const resetBtn = survey.querySelector(".survey-reset");
  const banner = document.querySelector(".reco-banner");

  const state = { goals: new Set(), priority: null };

  goalChips.forEach(chip => chip.addEventListener("click", () => {
    const g = chip.dataset.goal;
    if (state.goals.has(g)) state.goals.delete(g); else state.goals.add(g);
    chip.setAttribute("aria-pressed", state.goals.has(g) ? "true" : "false");
    update();
  }));

  priChips.forEach(chip => chip.addEventListener("click", () => {
    const p = chip.dataset.pri;
    state.priority = state.priority === p ? null : p;
    priChips.forEach(c => c.setAttribute("aria-pressed", c.dataset.pri === state.priority ? "true" : "false"));
    update();
  }));

  if (resetBtn) resetBtn.addEventListener("click", () => {
    state.goals.clear(); state.priority = null;
    goalChips.forEach(c => c.setAttribute("aria-pressed", "false"));
    priChips.forEach(c => c.setAttribute("aria-pressed", "false"));
    update();
  });

  function update() {
    const active = state.goals.size > 0 || state.priority !== null;
    const cards = document.querySelectorAll(".svc");

    if (banner) banner.classList.toggle("visible", state.goals.has("unsure"));

    if (!active) {
      cards.forEach(c => c.classList.remove("recommended", "dimmed"));
      return;
    }

    const scores = [];
    cards.forEach(card => {
      const cfg = SCORING[card.dataset.svc];
      if (!cfg) return;
      let score = 0;
      state.goals.forEach(g => { if (cfg.goals.includes(g)) score += 2; });
      if (state.priority && cfg.pri[state.priority]) score += cfg.pri[state.priority];
      scores.push({ card, score });
    });

    const top = scores.filter(s => s.score > 0).sort((a, b) => b.score - a.score).slice(0, 3);
    const topCards = new Set(top.map(s => s.card));

    scores.forEach(({ card, score }) => {
      card.classList.toggle("recommended", topCards.has(card));
      card.classList.toggle("dimmed", score === 0);
    });
  }
});
