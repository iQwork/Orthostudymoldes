import { ACADEMY_PAGES, PAGE_REVIEWS, HIGH_YIELD_REVIEW } from "./data/lectureData.js";
import { MCQ_BANK } from "./data/mcqBank.js";
import {
  translateSelectionLiteral,
  translateSentenceLiteral,
  translateWordLiteral
} from "./data/literalDict.js";
import { cleanupAllStudios, mountMediaStudio } from "./mediaStudio.js";

const PAGES = ACADEMY_PAGES;
const REVIEWS = PAGE_REVIEWS;
const HIGH_YIELD = HIGH_YIELD_REVIEW;
const QBANK = MCQ_BANK;

window.ACADEMY_PAGES = PAGES;
window.PAGE_REVIEWS = REVIEWS;
window.HIGH_YIELD_REVIEW = HIGH_YIELD;
window.MCQ_BANK = QBANK;
window.VisualSimEngine = {
  cleanupAll: cleanupAllStudios,
  mountTopicVisual: (topic) => {
    if (!topic || !topic.id) return;
    const stage = document.getElementById("vis-" + topic.id);
    if (!stage) return;
    mountMediaStudio(stage, topic);
  }
};

const STORAGE_KEY = "dr_yaser_ortho_study_models_v1";
const IDB_NAME = "DrYaserOrthoStudyModelsDB";

const state = {
  theme: "light",
  currentView: "lecture",
  currentPage: 1,
  completedPages: [],
  completedTopics: [],
  bookmarkedTopics: [],
  reviewCompletedTopics: [],
  reviewHardTopics: [],
  answeredMcqs: {},
  testHistory: []
};

function applyTheme(t) {
  state.theme = t === "dark" ? "dark" : "light";
  document.documentElement.classList.toggle("dark", state.theme === "dark");
}

function saveToIdb(payload) {
  if (!window.indexedDB) return;
  try {
    const req = indexedDB.open(IDB_NAME, 1);
    req.onupgradeneeded = (e) => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains("academyState")) {
        db.createObjectStore("academyState", { keyPath: "id" });
      }
    };
    req.onsuccess = (e) => {
      const db = e.target.result;
      const tx = db.transaction(["academyState"], "readwrite");
      tx.objectStore("academyState").put({
        id: "main",
        data: payload,
        updatedAt: Date.now()
      });
    };
  } catch {
  }
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object") {
        Object.keys(state).forEach((k) => {
          const val = parsed[k];
          if (val !== void 0) {
            state[k] = val;
          }
        });
      }
    }
  } catch {
  }
  if (state.currentPage < 1 || state.currentPage > PAGES.length) {
    state.currentPage = 1;
  }
  applyTheme(state.theme);
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
  }
  saveToIdb(state);
  updateGlobalProgressUI();
}

function esc(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// Safely render semantic <mark class="hl-..."> tags in focused review while escaping everything else
function safeReviewHtml(str) {
  const escaped = esc(str);
  return escaped
    .replace(/&lt;mark class=&quot;(hl-(?:def|func|cause|warn|class|diff|num|exam|explain))&quot;(?: data-pair=&quot;(\d+)&quot;)?&gt;/g, (_, cls, pair) => {
      return pair ? '<mark class="' + cls + '" data-pair="' + pair + '">' : '<mark class="' + cls + '">';
    })
    .replace(/&lt;\/mark&gt;/g, "</mark>");
}

function stripHtml(html) {
  const d = document.createElement("div");
  d.innerHTML = html || "";
  return (d.textContent || "").trim();
}

function showToast(msg) {
  const el = document.getElementById("toastBanner");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  window.clearTimeout(window.__toastTimer);
  window.__toastTimer = window.setTimeout(() => {
    el.classList.remove("show");
  }, 2600);
}

function openDrawer() {
  document.getElementById("sideDrawer")?.classList.add("open");
  document.getElementById("drawerBackdrop")?.classList.add("open");
}

function closeDrawer() {
  document.getElementById("sideDrawer")?.classList.remove("open");
  document.getElementById("drawerBackdrop")?.classList.remove("open");
}

function updateGlobalProgressUI() {
  const totalTopics = PAGES.reduce((acc, p) => acc + p.topics.length, 0);
  const pct = totalTopics ? Math.round(state.completedTopics.length / totalTopics * 100) : 0;
  const fill = document.getElementById("globalProgressFill");
  if (fill) fill.style.width = pct + "%";
  const resBtn = document.getElementById("resumeStudyBtn");
  if (resBtn) {
    resBtn.textContent = state.currentPage > 1 ? "استئناف من الصفحة " + state.currentPage : "ابدأ من الصفحة 1";
  }
  const drawerGrid = document.getElementById("drawerPagesGrid");
  if (drawerGrid) {
    drawerGrid.innerHTML = PAGES.map((p) => {
      let cls = "drawer-page-chip";
      if (p.pageNumber === state.currentPage) cls += " current";
      else if (state.completedPages.indexOf(p.pageNumber) !== -1) cls += " done";
      return '<button class="' + cls + '" data-jump-page="' + p.pageNumber + '">' + p.pageNumber + "</button>";
    }).join("");
    drawerGrid.querySelectorAll("[data-jump-page]").forEach((b) => {
      b.addEventListener("click", () => {
        const pn = Number(b.getAttribute("data-jump-page"));
        closeDrawer();
        switchView("lecture");
        goToPage(pn);
      });
    });
  }
}

function switchView(view) {
  const normalized = view === "review" || view === "qbank" ? view : "lecture";
  state.currentView = normalized;
  saveState();
  document.querySelectorAll(".nav-tab").forEach((t) => {
    t.classList.toggle("active", t.getAttribute("data-view") === normalized);
  });
  document.querySelectorAll(".drawer-section-btn").forEach((t) => {
    t.classList.toggle(
      "active",
      t.getAttribute("data-drawer-view") === normalized
    );
  });
  document.getElementById("viewLecture")?.classList.toggle("hidden", normalized !== "lecture");
  document.getElementById("viewReview")?.classList.toggle("hidden", normalized !== "review");
  document.getElementById("viewQbank")?.classList.toggle("hidden", normalized !== "qbank");
  if (normalized === "lecture") renderLecturePage(state.currentPage);
  if (normalized === "review") renderFocusedReviewView();
  if (normalized === "qbank") renderQbankView();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openLightbox(title, html) {
  const titleEl = document.getElementById("lightboxTitle");
  const bodyEl = document.getElementById("lightboxBody");
  if (titleEl) titleEl.textContent = title;
  if (bodyEl) bodyEl.innerHTML = html;
  document.getElementById("lightboxOverlay")?.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  if (window.__closeActiveLiteralBar) window.__closeActiveLiteralBar();
  document.getElementById("lightboxOverlay")?.classList.remove("open");
  const bodyEl = document.getElementById("lightboxBody");
  if (bodyEl) bodyEl.innerHTML = "";
  document.body.style.overflow = "";
}

function findTopic(topicId) {
  for (let i = 0; i < PAGES.length; i++) {
    for (let j = 0; j < PAGES[i].topics.length; j++) {
      if (PAGES[i].topics[j].id === topicId) {
        return { page: PAGES[i], topic: PAGES[i].topics[j] };
      }
    }
  }
  return null;
}

function jumpToQuestionSource(qId) {
  const q = QBANK.find((item) => item.id === qId);
  if (!q) return;
  closeLightbox();
  closeDrawer();
  state.currentView = "lecture";
  state.currentPage = q.page;
  saveState();
  document.querySelectorAll(".nav-tab").forEach((t) => {
    t.classList.toggle("active", t.getAttribute("data-view") === "lecture");
  });
  document.querySelectorAll(".drawer-section-btn").forEach((t) => {
    t.classList.toggle("active", t.getAttribute("data-drawer-view") === "lecture");
  });
  document.getElementById("viewLecture")?.classList.remove("hidden");
  document.getElementById("viewReview")?.classList.add("hidden");
  document.getElementById("viewQbank")?.classList.add("hidden");
  renderLecturePage(q.page);

  window.setTimeout(() => {
    const topicEl = document.getElementById("topic-" + q.topicId);
    if (!topicEl) return;
    const pairs = Array.from(topicEl.querySelectorAll(".segment-pair"));
    const needle = String(q.sourceQuote || "").trim().toLowerCase();
    let targetPair = null;

    if (needle) {
      for (const pair of pairs) {
        const enText = (pair.querySelector(".en-block")?.textContent || "").toLowerCase();
        if (enText.includes(needle)) {
          targetPair = pair;
          break;
        }
      }
    }

    const scrollTarget = targetPair || topicEl;
    scrollTarget.scrollIntoView({ behavior: "smooth", block: "center" });

    if (targetPair) {
      targetPair.classList.remove("mcq-source-focus");
      void targetPair.offsetWidth;
      targetPair.classList.add("mcq-source-focus");

      if (needle) {
        const marks = Array.from(targetPair.querySelectorAll("mark"));
        for (const mk of marks) {
          const mkTxt = (mk.textContent || "").toLowerCase();
          if (mkTxt.includes(needle) || needle.split(/\s+/).filter((w) => w.length > 4).some((w) => mkTxt.includes(w))) {
            mk.classList.add("ms-sync-flash");
            const pid = mk.getAttribute("data-pair");
            if (pid) {
              targetPair.querySelectorAll('mark[data-pair="' + pid + '"]').forEach((p) => p.classList.add("ms-sync-flash"));
            }
          }
        }
      }
    }
    showToast("تم نقلك مباشرة إلى موضع السؤال في صفحة " + q.page);
  }, 140);
}

function openTopicReviewLightbox(topicId) {
  const res = findTopic(topicId);
  if (!res) return;
  const t = res.topic;
  const rev = t.review || { focusPoints: [], terms: [], compare: null };
  const isRevDone = state.reviewCompletedTopics.indexOf(t.id) !== -1;
  const isHard = state.reviewHardTopics.indexOf(t.id) !== -1;
  let html = '<div class="lb-literal-host review-literal-scope"><div style="margin-bottom:16px;"><div style="font-size:0.85rem; color:var(--turquoise); font-weight:800;">' + esc(t.indexLabel) + '</div><div class="ltr" style="font-size:1.15rem; font-weight:800; color:var(--navy);">' + esc(t.titleEn) + '</div><div style="color:var(--text-secondary); font-weight:700;">' + esc(t.titleAr) + "</div></div>";
  if (rev.simpleWay) {
    html += '<div style="padding:14px 16px; border-radius:12px; background:var(--gold-bg); border:1px solid rgba(180,138,62,0.34); margin-bottom:16px;"><div style="font-weight:800; color:var(--gold); margin-bottom:6px; font-size:0.95rem;">أبسط طريقة تفهمها:</div><div style="font-weight:600; color:var(--text-primary); line-height:1.75;">' + safeReviewHtml(rev.simpleWay) + "</div></div>";
  }
  html += '<div style="padding:16px; border-radius:12px; background:var(--bg-canvas); border:1px solid var(--border-hairline); margin-bottom:16px;"><div style="font-weight:800; color:var(--navy); margin-bottom:10px;">أبرز النقاط المركزة للامتحان:</div><ul style="padding-right:18px; display:flex; flex-direction:column; gap:8px;">';
  rev.focusPoints.forEach((pt) => {
    html += "<li>" + safeReviewHtml(pt) + "</li>";
  });
  html += "</ul></div>";
  if (rev.terms && rev.terms.length) {
    html += '<div style="font-weight:800; color:var(--navy); margin-bottom:10px;">بطاقات استرجاع المصطلحات (اضغط على البطاقة لكشف الشرح أو على أي كلمة إنجليزية للترجمة الفصيحة):</div><div style="display:grid; grid-template-columns:repeat(auto-fit,minmax(230px,1fr)); gap:10px; margin-bottom:16px;">';
    rev.terms.forEach((term) => {
      html += '<div class="flashcard"><div class="ltr" style="font-weight:800; color:var(--navy);">' + esc(term.en) + '</div><div style="font-size:0.78rem; color:var(--turquoise); margin-top:4px;">اضغط هنا لإظهار المعنى</div><div class="fc-ans hidden" style="margin-top:8px; padding-top:8px; border-top:1px dashed var(--border-strong); font-size:0.9rem;">' + safeReviewHtml(term.iq) + "</div></div>";
    });
    html += "</div>";
  }
  if (rev.compare) {
    html += '<div style="padding:16px; border-radius:12px; background:var(--turquoise-bg); border:1px solid rgba(13,148,136,0.25); margin-bottom:16px;"><div style="font-weight:800; color:var(--navy); margin-bottom:10px;">' + esc(rev.compare.title) + '</div><div style="display:grid; grid-template-columns:repeat(auto-fit,minmax(220px,1fr)); gap:12px;"><div style="background:var(--bg-surface); padding:12px; border-radius:8px;"><div style="font-weight:800; color:var(--turquoise);">' + esc(rev.compare.aLabel) + "</div><div>" + safeReviewHtml(rev.compare.aText) + '</div></div><div style="background:var(--bg-surface); padding:12px; border-radius:8px;"><div style="font-weight:800; color:var(--gold);">' + esc(rev.compare.bLabel) + "</div><div>" + safeReviewHtml(rev.compare.bText) + "</div></div></div></div>";
  }
  html += '<div style="display:flex; flex-wrap:wrap; gap:10px; justify-content:space-between; padding-top:12px; border-top:1px solid var(--border-hairline);"><button class="btn-primary" id="lbMarkRevDone">' + (isRevDone ? "تمت مراجعة هذا الموضوع" : "تثبيت إتمام المراجعة") + '</button><button class="btn-secondary" id="lbToggleHard">' + (isHard ? "محدد كموضوع يحتاج تكراراً" : "إضافة لقائمة التكرار الصعب") + "</button></div></div>";
  openLightbox("مراجعة الموضوع: " + t.titleAr, html);
  const lbBody = document.getElementById("lightboxBody");
  if (lbBody) {
    lbBody.querySelectorAll(".flashcard").forEach((fc) => {
      fc.addEventListener("click", (e) => {
        if (e.target.closest(".en-word, .literal-bar")) return;
        fc.querySelector(".fc-ans")?.classList.toggle("hidden");
      });
    });
    attachEnglishLiteralBars(lbBody);
  }
  document.getElementById("lbMarkRevDone")?.addEventListener("click", function() {
    if (state.reviewCompletedTopics.indexOf(t.id) === -1) {
      state.reviewCompletedTopics.push(t.id);
    }
    saveState();
    this.textContent = "تمت مراجعة هذا الموضوع";
    showToast("تم حفظ تقدم مراجعة الموضوع");
  });
  document.getElementById("lbToggleHard")?.addEventListener("click", function() {
    const idx = state.reviewHardTopics.indexOf(t.id);
    if (idx === -1) {
      state.reviewHardTopics.push(t.id);
      this.textContent = "محدد كموضوع يحتاج تكراراً";
      showToast("أضيف إلى قائمة التكرار");
    } else {
      state.reviewHardTopics.splice(idx, 1);
      this.textContent = "إضافة لقائمة التكرار الصعب";
      showToast("أزيل من قائمة التكرار");
    }
    saveState();
  });
}

function openPageReviewLightbox(pageNum) {
  const pr = REVIEWS[pageNum];
  if (!pr) return;
  let html = '<div class="lb-literal-host review-literal-scope">';
  if (pr.simpleWay) {
    html += '<div style="padding:14px 16px; border-radius:12px; background:var(--turquoise-bg); border:1px solid rgba(13,148,136,0.3); margin-bottom:16px;"><div style="font-weight:800; color:var(--turquoise); margin-bottom:6px; font-size:0.95rem;">أبسط طريقة تفهم بيها زبدة الصفحة:</div><div style="font-weight:600; color:var(--text-primary); line-height:1.75;">' + safeReviewHtml(pr.simpleWay) + "</div></div>";
  }
  html += '<div style="padding:16px; border-radius:12px; background:var(--bg-canvas); border:1px solid var(--border-hairline); margin-bottom:16px;"><div style="font-weight:800; color:var(--navy); margin-bottom:10px;">الخلاصة الكاملة للصفحة ' + pageNum + ':</div><ul style="padding-right:18px; display:flex; flex-direction:column; gap:8px;">';
  (pr.takeaways || []).forEach((item) => {
    html += "<li>" + safeReviewHtml(item) + "</li>";
  });
  html += "</ul></div>";
  html += '<div style="padding:16px; border-radius:12px; background:var(--gold-bg); border:1px solid rgba(180,138,62,0.30);"><div style="font-weight:800; color:var(--gold); margin-bottom:8px;">مهم وراد بالامتحان في هذه الصفحة:</div><ul style="padding-right:18px; display:flex; flex-direction:column; gap:6px;">';
  (pr.traps || []).forEach((tr) => {
    html += "<li>" + safeReviewHtml(tr) + "</li>";
  });
  html += "</ul></div></div>";
  openLightbox(pr.title, html);
  const lbBody = document.getElementById("lightboxBody");
  if (lbBody) attachEnglishLiteralBars(lbBody);
}

const LEVEL_AR = {
  easy: "سهل",
  medium: "متوسط",
  hard: "صعب",
  clinical: "سريري",
  precise: "دقيق جداً",
  application: "تطبيقي"
};

function buildExpHtml(q, chosenIdx) {
  const ok = chosenIdx === q.correctIndex;
  let h = '<div style="font-weight:800; color:' + (ok ? "#059669" : "#DC2626") + '; margin-bottom:6px;">' + (ok ? "إجابة صحيحة! أحسنت يا دكتور" : "إجابة خاطئة — الإجابة الصحيحة هي الاختيار " + String.fromCharCode(65 + q.correctIndex)) + '</div><div class="mcq-exp-why" style="margin-bottom:8px;"><strong>لماذا هي الصحيحة؟</strong> ' + esc(q.whyCorrectIq) + "</div>";
  if (q.whyWrongIq && q.whyWrongIq.length) {
    h += '<div style="font-size:0.84rem; color:var(--text-secondary);"><strong>تحليل بقية الخيارات:</strong><ul style="padding-right:18px; margin-top:4px;">';
    q.whyWrongIq.forEach((w, i) => {
      h += "<li><strong>" + String.fromCharCode(65 + i) + ":</strong> " + esc(w) + "</li>";
    });
    h += "</ul></div>";
  }
  h += '<div class="mcq-return-wrap"><button type="button" class="btn-return-source" data-return-source="' + esc(q.id) + '"><span>الرجوع لدراسة السؤال ومصدره في الصفحة ' + q.page + '</span><span aria-hidden="true">&#8592;</span></button></div>';
  return h;
}

function renderQuizCardsInto(mountEl, questions, titleContext) {
  if (!mountEl) return;
  if (!questions.length) {
    mountEl.innerHTML = '<div style="padding:20px; text-align:center; color:var(--text-muted);">لا توجد أسئلة مطابقة للتصفية الحالية.</div>';
    return;
  }
  const scoreBox = document.createElement("div");
  scoreBox.style.cssText = "padding:12px 16px; border-radius:10px; background:var(--turquoise-bg); border:1px solid rgba(13,148,136,0.25); margin-bottom:16px; display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px;";
  mountEl.innerHTML = "";
  mountEl.appendChild(scoreBox);

  const updateScore = () => {
    let ans = 0;
    let cor = 0;
    questions.forEach((q) => {
      const r = state.answeredMcqs[q.id];
      if (r) {
        ans++;
        if (r.correct) cor++;
      }
    });
    const optTrOn = mountEl.classList.contains("mcq-opt-translate-on");
    scoreBox.innerHTML =
      '<div style="font-weight:800; color:var(--navy);">نتيجتك في ' + esc(titleContext) + ': <span class="tabular-nums" style="color:var(--turquoise);">' + cor + " / " + questions.length + "</span> (المُجاب: " + ans + ')</div>' +
      '<div style="display:flex; flex-wrap:wrap; gap:8px; align-items:center;">' +
      '<button type="button" class="sim-btn ' + (optTrOn ? "active" : "") + '" data-toggle-opt-literal style="padding:6px 12px; font-size:0.8rem;">' + (optTrOn ? "ترجمة كلمات الخيارات: مفعلة" : "ترجمة كلمات الخيارات") + '</button>' +
      '<button type="button" class="btn-secondary" data-reset-quiz style="padding:6px 12px; font-size:0.8rem;">إعادة اختبار هذه المجموعة</button>' +
      "</div>";
    scoreBox.querySelector("[data-toggle-opt-literal]")?.addEventListener("click", () => {
      mountEl.classList.toggle("mcq-opt-translate-on");
      updateScore();
    });
    scoreBox.querySelector("[data-reset-quiz]")?.addEventListener("click", () => {
      questions.forEach((q) => {
        delete state.answeredMcqs[q.id];
      });
      saveState();
      renderQuizCardsInto(mountEl, questions, titleContext);
    });
  };

  questions.forEach((q, idx) => {
    const card = document.createElement("div");
    card.className = "mcq-card";
    const prev = state.answeredMcqs[q.id];
    let html = '<div class="mcq-meta">سؤال ' + (idx + 1) + " من " + questions.length + " · صفحة " + q.page + " · المستوى: " + (LEVEL_AR[q.level] || q.level) + '</div><div class="mcq-question-en">' + esc(q.qEn) + '</div><div class="mcq-question-iq">' + esc(q.qIq) + '</div><div class="mcq-options">';
    q.options.forEach((opt, oi) => {
      let cls = "mcq-option-btn";
      if (prev) {
        cls += " is-answered";
        if (oi === q.correctIndex) cls += " correct";
        else if (oi === prev.selected) cls += " wrong";
      }
      html += '<button type="button" class="' + cls + '" data-oi="' + oi + '"' + (prev ? ' aria-disabled="true"' : "") + '><span class="mcq-opt-en">' + String.fromCharCode(65 + oi) + ". " + esc(opt) + '</span><span class="mcq-opt-iq">' + esc(q.optionsIq[oi]) + "</span></button>";
    });
    html += '</div><div class="mcq-explanation ' + (prev ? "" : "hidden") + '">' + (prev ? buildExpHtml(q, prev.selected) : "") + "</div>";
    card.innerHTML = html;
    mountEl.appendChild(card);

    const bindReturnBtn = () => {
      card.querySelector("[data-return-source]")?.addEventListener("click", () => {
        jumpToQuestionSource(q.id);
      });
    };
    if (prev) bindReturnBtn();

    card.querySelectorAll(".mcq-option-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        if (e.target.closest(".en-word") && (btn.classList.contains("is-answered") || mountEl.classList.contains("mcq-opt-translate-on"))) {
          return;
        }
        if (btn.classList.contains("is-answered")) return;
        const chosen = Number(btn.getAttribute("data-oi"));
        const ok = chosen === q.correctIndex;
        state.answeredMcqs[q.id] = {
          selected: chosen,
          correct: ok,
          ts: Date.now()
        };
        state.testHistory.push({
          id: q.id,
          page: q.page,
          topicId: q.topicId,
          correct: ok,
          ts: Date.now()
        });
        if (state.testHistory.length > 300) state.testHistory.shift();
        saveState();
        card.querySelectorAll(".mcq-option-btn").forEach((b2, bIdx) => {
          b2.classList.add("is-answered");
          b2.setAttribute("aria-disabled", "true");
          if (bIdx === q.correctIndex) b2.classList.add("correct");
          else if (bIdx === chosen && !ok) b2.classList.add("wrong");
        });
        const exp = card.querySelector(".mcq-explanation");
        if (exp) {
          exp.innerHTML = buildExpHtml(q, chosen);
          exp.classList.remove("hidden");
          bindReturnBtn();
          tokenizeScope(exp, { allowPureDigits: false, canExpandScope: false });
        }
        updateScore();
      });
    });
  });
  updateScore();
  attachEnglishLiteralBars(mountEl);
}

function openTopicQuizLightbox(topicId) {
  const res = findTopic(topicId);
  if (!res) return;
  const qs = QBANK.filter((q) => q.topicId === topicId);
  openLightbox("اختبار الموضوع: " + res.topic.titleAr, '<div id="lbQuizHost"></div>');
  renderQuizCardsInto(
    document.getElementById("lbQuizHost"),
    qs,
    res.topic.titleAr
  );
}

function openPageQuizLightbox(pageNum) {
  const qs = QBANK.filter((q) => q.page === pageNum);
  openLightbox("جميع أسئلة الصفحة " + pageNum, '<div id="lbPageQuizHost"></div>');
  renderQuizCardsInto(
    document.getElementById("lbPageQuizHost"),
    qs,
    "الصفحة " + pageNum
  );
}

// ================= Interactive Formal Literal Translation Engine (Lecture, Review & MCQ) =================
function tokenizeScope(scopeEl, opts = {}) {
  if (!scopeEl) return;
  const allowPureDigits = Boolean(opts.allowPureDigits);
  const canExpandScope = opts.canExpandScope !== false;
  let sentCounter = 0;
  let wordCounter = 0;
  const blockContainers = Array.from(scopeEl.querySelectorAll("h4, p, li, .mcq-question-en, .mcq-question-iq, .mcq-opt-en, .mcq-exp-why, .hy-en-block, .ltr"));
  const roots = blockContainers.length ? blockContainers : [scopeEl];
  const tokenTest = allowPureDigits ? /[A-Za-z0-9]/ : /[A-Za-z]/;

  roots.forEach((rootEl) => {
    if (rootEl.closest(".literal-bar")) return;
    const walker = document.createTreeWalker(rootEl, NodeFilter.SHOW_TEXT, null);
    const textNodes = [];
    let curNode;
    while ((curNode = walker.nextNode())) {
      if (
        curNode.nodeValue &&
        curNode.nodeValue.trim() &&
        !curNode.parentElement?.closest(".en-word, .literal-bar, button.btn-secondary, button.btn-primary, button.btn-return-source")
      ) {
        textNodes.push(curNode);
      }
    }
    if (!textNodes.length) return;

    const currentBlockSentBase = sentCounter;
    let localSentOffset = 0;

    textNodes.forEach((tn) => {
      const txt = tn.nodeValue;
      const frag = document.createDocumentFragment();
      const parts = txt.split(/(\s+)/);
      parts.forEach((part) => {
        if (!part) return;
        if (/^\s+$/.test(part)) {
          frag.appendChild(document.createTextNode(part));
          return;
        }
        if (tokenTest.test(part)) {
          const span = document.createElement("span");
          span.className = "en-word";
          span.setAttribute("data-sent", String(currentBlockSentBase + localSentOffset));
          span.setAttribute("data-widx", String(wordCounter++));
          if (canExpandScope) span.setAttribute("data-can-expand", "1");
          span.textContent = part;
          frag.appendChild(span);

          const lowerPart = part.toLowerCase();
          const isAbbrev = /^(e\.g\.|i\.e\.|etc\.|prof\.|dr\.|a\.|hd\.|\d+\.)$/i.test(lowerPart);
          if (!isAbbrev && /[.?!]$/.test(part)) {
            localSentOffset++;
          }
        } else {
          frag.appendChild(document.createTextNode(part));
        }
      });
      tn.parentNode?.replaceChild(frag, tn);
    });
    sentCounter = currentBlockSentBase + localSentOffset + 1;
  });
}

function attachEnglishLiteralBars(mountEl) {
  if (!mountEl) return;

  const clearSelectionMarks = (scope) => {
    (scope || document).querySelectorAll(".en-word-active, .en-word-selected").forEach((el) => {
      el.classList.remove("en-word-active", "en-word-selected");
    });
  };

  const closeActiveBar = () => {
    document.querySelectorAll(".literal-bar").forEach((b) => b.remove());
    clearSelectionMarks(document);
  };
  window.__closeActiveLiteralBar = closeActiveBar;

  const positionBarBelowAnchor = (hostBlock, anchorEl, barEl) => {
    const blockRect = hostBlock.getBoundingClientRect();
    const anchorRect = anchorEl.getBoundingClientRect();
    const topPx = anchorRect.bottom - blockRect.top + hostBlock.scrollTop + 8;
    barEl.style.top = topPx + "px";
    barEl.style.left = "10px";
    barEl.style.right = "auto";
    const maxLeft = Math.max(10, hostBlock.clientWidth - barEl.offsetWidth - 10);
    const desiredLeft = Math.min(maxLeft, Math.max(10, anchorRect.left - blockRect.left));
    barEl.style.left = desiredLeft + "px";
  };

  const showLiteralBar = (hostBlock, anchorWordEl, opts) => {
    closeActiveBar();
    const bar = document.createElement("div");
    bar.className = "literal-bar";
    bar.setAttribute("role", "region");
    bar.setAttribute("aria-label", "شريط الترجمة الحرفية الفصيحة");

    const showExpandBtn = Boolean(opts.canExpand && opts.sentId !== null);
    bar.innerHTML =
      '<div class="literal-bar-head">' +
      '<span class="literal-bar-kicker">الترجمة الحرفية الفصيحة</span>' +
      '<button type="button" class="literal-close-btn" aria-label="إغلاق الترجمة">&times;</button>' +
      "</div>" +
      '<div class="literal-bar-src">' + esc(opts.sourceText) + "</div>" +
      '<div class="literal-bar-body">' + esc(opts.arabicText) + "</div>" +
      (showExpandBtn
        ? '<div class="literal-bar-actions"><button type="button" class="literal-expand-btn">توسيع التحديد إلى الجملة كاملة</button></div>'
        : "");

    hostBlock.appendChild(bar);

    if (opts.highlightMode === "word") {
      anchorWordEl.classList.add("en-word-active");
    } else if (opts.selectedSpans && opts.selectedSpans.length) {
      opts.selectedSpans.forEach((sp) => sp.classList.add("en-word-selected"));
    }

    positionBarBelowAnchor(hostBlock, anchorWordEl, bar);

    bar.querySelector(".literal-close-btn")?.addEventListener("click", (e) => {
      e.stopPropagation();
      closeActiveBar();
    });

    bar.querySelector(".literal-expand-btn")?.addEventListener("click", (e) => {
      e.stopPropagation();
      const sentRoot = opts.sentRoot || hostBlock;
      const sentSpans = Array.from(sentRoot.querySelectorAll('.en-word[data-sent="' + opts.sentId + '"]'));
      if (!sentSpans.length) return;
      const fullText = sentSpans.map((s) => s.textContent).join(" ");
      const fullLiteral = translateSentenceLiteral(fullText);
      const lastSpan = sentSpans[sentSpans.length - 1];
      showLiteralBar(hostBlock, lastSpan, {
        sourceText: fullText,
        arabicText: fullLiteral,
        highlightMode: "sentence",
        selectedSpans: sentSpans,
        canExpand: false,
        sentId: opts.sentId
      });
    });
  };

  const hostSelector = ".en-block, .review-literal-card, .mcq-card, .lb-literal-host";
  const hosts = mountEl.matches(hostSelector)
    ? [mountEl]
    : Array.from(mountEl.querySelectorAll(hostSelector));

  hosts.forEach((hostBlock) => {
    if (hostBlock.classList.contains("en-block")) {
      tokenizeScope(hostBlock, { allowPureDigits: true, canExpandScope: true });
    } else if (hostBlock.classList.contains("hy-card")) {
      tokenizeScope(hostBlock.querySelector(".hy-en-block"), { allowPureDigits: true, canExpandScope: true });
      hostBlock.querySelectorAll(".ltr").forEach((el) => tokenizeScope(el, { allowPureDigits: true, canExpandScope: true }));
      tokenizeScope(hostBlock.querySelector(".hy-iq-block"), { allowPureDigits: false, canExpandScope: false });
    } else if (hostBlock.classList.contains("mcq-card")) {
      tokenizeScope(hostBlock.querySelector(".mcq-question-en"), { allowPureDigits: true, canExpandScope: true });
      tokenizeScope(hostBlock.querySelector(".mcq-question-iq"), { allowPureDigits: false, canExpandScope: false });
      hostBlock.querySelectorAll(".mcq-opt-en").forEach((el) => tokenizeScope(el, { allowPureDigits: true, canExpandScope: true }));
      tokenizeScope(hostBlock.querySelector(".mcq-explanation"), { allowPureDigits: false, canExpandScope: false });
    } else {
      // Review cards & review lightboxes (mixed Arabic + English + .ltr titles)
      hostBlock.querySelectorAll(".ltr").forEach((el) => tokenizeScope(el, { allowPureDigits: true, canExpandScope: true }));
      tokenizeScope(hostBlock, { allowPureDigits: false, canExpandScope: false });
    }

    hostBlock.addEventListener("click", (e) => {
      if (e.target.closest(".literal-bar")) return;
      const sel = window.getSelection();
      if (sel && !sel.isCollapsed && sel.toString().trim().length > 0) {
        return;
      }
      const wordEl = e.target.closest(".en-word");
      if (!wordEl) {
        if (hostBlock.querySelector(".literal-bar")) closeActiveBar();
        return;
      }
      const optBtn = wordEl.closest(".mcq-option-btn");
      if (optBtn && !optBtn.classList.contains("is-answered") && !mountEl.classList.contains("mcq-opt-translate-on")) {
        return;
      }
      e.stopPropagation();
      const rawWord = wordEl.textContent || "";
      const sentId = wordEl.getAttribute("data-sent");
      const sentRoot = wordEl.closest(".en-block, .hy-en-block, .mcq-question-en, .mcq-opt-en, .ltr") || hostBlock;
      const canExpand = wordEl.getAttribute("data-can-expand") === "1";
      const literalWord = translateWordLiteral(rawWord);
      showLiteralBar(hostBlock, wordEl, {
        sourceText: rawWord.replace(/[.,;:?!()]+$/g, ""),
        arabicText: literalWord,
        highlightMode: "word",
        canExpand,
        sentId,
        sentRoot
      });
    });

    const handleRangeSelection = () => {
      const sel = window.getSelection();
      if (!sel || sel.isCollapsed || sel.rangeCount === 0) return;
      const selectedStr = sel.toString().trim();
      if (!selectedStr) return;
      const range = sel.getRangeAt(0);
      if (!hostBlock.contains(range.commonAncestorContainer)) return;

      const allWords = Array.from(hostBlock.querySelectorAll(".en-word"));
      const matchedSpans = allWords.filter((sp) => {
        try {
          return range.intersectsNode(sp);
        } catch {
          return false;
        }
      });
      if (!matchedSpans.length) return;

      const phraseText = matchedSpans.map((s) => s.textContent).join(" ");
      const firstSentId = matchedSpans[0].getAttribute("data-sent");
      const sentRoot = matchedSpans[0].closest(".en-block, .hy-en-block, .mcq-question-en, .mcq-opt-en, .ltr") || hostBlock;
      const sameSent = matchedSpans.every((s) => s.getAttribute("data-sent") === firstSentId);
      const canExpand = sameSent && matchedSpans[0].getAttribute("data-can-expand") === "1";
      const fullSentSpans = sameSent
        ? Array.from(sentRoot.querySelectorAll('.en-word[data-sent="' + firstSentId + '"]'))
        : [];
      const isWholeSent = sameSent && fullSentSpans.length === matchedSpans.length;
      const translated = isWholeSent
        ? translateSentenceLiteral(phraseText)
        : translateSelectionLiteral(phraseText);
      const lastWordEl = matchedSpans[matchedSpans.length - 1];

      showLiteralBar(hostBlock, lastWordEl, {
        sourceText: phraseText,
        arabicText: translated,
        highlightMode: "sentence",
        selectedSpans: matchedSpans,
        canExpand: canExpand && !isWholeSent,
        sentId: firstSentId,
        sentRoot
      });
    };

    hostBlock.addEventListener("mouseup", () => window.setTimeout(handleRangeSelection, 10));
    hostBlock.addEventListener("touchend", () => window.setTimeout(handleRangeSelection, 40));
  });

  if (window.__literalDocHandler) {
    document.removeEventListener("click", window.__literalDocHandler);
  }
  window.__literalDocHandler = (e) => {
    if (!e.target.closest(".literal-bar") && !e.target.closest(".en-word")) {
      closeActiveBar();
    }
  };
  document.addEventListener("click", window.__literalDocHandler);
}

function goToPage(pageNum) {
  let target = pageNum;
  if (target < 1) target = 1;
  if (target > PAGES.length) target = PAGES.length;
  state.currentPage = target;
  saveState();
  renderLecturePage(target);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderLecturePage(pageNum) {
  cleanupAllStudios();
  const pageObj = PAGES.find((p) => p.pageNumber === pageNum) || PAGES[0];
  if (!pageObj) return;
  const pills = document.getElementById("pagePillsContainer");
  if (pills) {
    pills.innerHTML = PAGES.map((p) => {
      let cls = "page-step-btn";
      if (p.pageNumber === pageObj.pageNumber) cls += " active";
      else if (state.completedPages.indexOf(p.pageNumber) !== -1) cls += " completed";
      return '<button class="' + cls + '" data-nav-page="' + p.pageNumber + '">صفحة ' + p.pageNumber + "</button>";
    }).join("");
    pills.querySelectorAll("[data-nav-page]").forEach((b) => {
      b.addEventListener(
        "click",
        () => goToPage(Number(b.getAttribute("data-nav-page")))
      );
    });
  }
  const prevBtn = document.getElementById("prevPageBtn");
  const nextBtn = document.getElementById("nextPageBtn");
  if (prevBtn) prevBtn.disabled = pageObj.pageNumber <= 1;
  if (nextBtn) nextBtn.disabled = pageObj.pageNumber >= PAGES.length;

  const isPageDone = state.completedPages.indexOf(pageObj.pageNumber) !== -1;
  let html = '<div class="page-banner"><div class="page-kicker">' + esc(pageObj.subtitle) + '</div><h2 class="page-title-ar">' + esc(pageObj.titleAr) + '</h2><div class="page-title-en">' + esc(pageObj.titleEn) + '</div><div class="page-toolbar"><div style="font-size:0.85rem; color:var(--text-muted); font-weight:700;">مواضيع هذه الصفحة: ' + pageObj.topics.length + ' مواضيع مستقلة</div><button id="togglePageCompleteBtn" class="action-chip-btn ' + (isPageDone ? "active" : "") + '">' + (isPageDone ? "الصفحة مكتملة" : "تحديد الصفحة كمكتملة") + "</button></div></div>";

  pageObj.topics.forEach((t) => {
    const isTopicDone = state.completedTopics.indexOf(t.id) !== -1;
    const isBook = state.bookmarkedTopics.indexOf(t.id) !== -1;
    const cleanSimMeta = String(t.simTitle || "").replace(
      "محاكاة 3D تفاعلية مع الشرح العراقي:",
      "استوديو تشريحي تفاعلي (4 طبقات):"
    );
    html += '<article class="topic-section" id="topic-' + esc(t.id) + '"><div class="topic-header"><div><div class="topic-index">' + esc(t.indexLabel) + '</div><h3 class="topic-title-en">' + esc(t.titleEn) + '</h3><div class="topic-title-ar">' + esc(t.titleAr) + '</div></div><div class="topic-actions-inline"><button class="action-chip-btn ' + (isTopicDone ? "active" : "") + '" data-toggle-topic="' + esc(t.id) + '">' + (isTopicDone ? "مكتمل" : "تحديد كمكتمل") + '</button><button class="action-chip-btn ' + (isBook ? "bookmarked" : "") + '" data-toggle-book="' + esc(t.id) + '">' + (isBook ? "محفوظ للمراجعة" : "حفظ للمراجعة") + "</button></div></div>";
    t.segments.forEach((seg) => {
      html += '<div class="segment-pair"><div class="en-block">' + seg.enHtml + '</div><div class="iq-block">' + seg.iqHtml + "</div></div>";
    });
    if (t.helperNote) {
      html += '<div class="helper-note"><div class="helper-note-title">توضيح علمي إضافي خارج النص الأصلي للملزمة:</div><div>' + esc(t.helperNote) + "</div></div>";
    }
    html += '<div class="visual-section"><div class="visual-header"><div class="visual-title"><span>تذكرها بصرياً</span></div><div class="visual-mode-meta">' + esc(cleanSimMeta) + '</div></div><div class="visual-stage paper-canvas dark-capable" id="vis-' + esc(t.id) + '"></div></div>';
    html += '<div class="topic-divider"></div><div class="topic-gate-actions"><button type="button" class="gate-btn" data-open-topic-rev="' + esc(t.id) + '"><span>مراجعة هذا الموضوع</span><span>&#8592;</span></button><button type="button" class="gate-btn quiz-gate" data-open-topic-quiz="' + esc(t.id) + '"><span>اختبر نفسك في هذا الموضوع</span><span>&#8592;</span></button></div></article>';
  });

  html += '<div class="page-end-divider"><span>نهاية الصفحة ' + pageObj.pageNumber + " من " + PAGES.length + '</span></div><div class="page-gate-grid"><button type="button" class="page-gate-card" id="openPageRevGateBtn"><div><div style="font-weight:800; color:var(--navy); font-size:1.05rem;">مراجعة سريعة للصفحة ' + pageObj.pageNumber + '</div><div style="font-size:0.84rem; color:var(--text-muted);">خلاصة النقاط الذهبية وما هو مهم وراد بالامتحان</div></div><span style="font-size:1.25rem; color:var(--turquoise);">&#8592;</span></button><button type="button" class="page-gate-card" id="openPageQuizGateBtn"><div><div style="font-weight:800; color:var(--navy); font-size:1.05rem;">جميع الأسئلة التي تخص هذه الصفحة</div><div style="font-size:0.84rem; color:var(--text-muted);">اختبار شامل لكل مواضيع الصفحة ' + pageObj.pageNumber + '</div></div><span style="font-size:1.25rem; color:var(--gold);">&#8592;</span></button></div>';

  const mount = document.getElementById("lecturePageMount");
  if (!mount) return;
  mount.innerHTML = html;

  attachEnglishLiteralBars(mount);

  pageObj.topics.forEach((t) => {
    const stage = document.getElementById("vis-" + t.id);
    if (stage) mountMediaStudio(stage, t);
  });

  document.getElementById("togglePageCompleteBtn")?.addEventListener("click", () => {
    const idx = state.completedPages.indexOf(pageObj.pageNumber);
    if (idx === -1) {
      state.completedPages.push(pageObj.pageNumber);
      pageObj.topics.forEach((t) => {
        if (state.completedTopics.indexOf(t.id) === -1) {
          state.completedTopics.push(t.id);
        }
      });
      showToast("تم تسجيل الصفحة " + pageObj.pageNumber + " كمكتملة");
    } else {
      state.completedPages.splice(idx, 1);
      showToast("تم إلغاء إكمال الصفحة " + pageObj.pageNumber);
    }
    saveState();
    renderLecturePage(pageObj.pageNumber);
  });

  mount.querySelectorAll("[data-toggle-topic]").forEach((b) => {
    b.addEventListener("click", () => {
      const tid = b.getAttribute("data-toggle-topic");
      if (!tid) return;
      const idx = state.completedTopics.indexOf(tid);
      if (idx === -1) {
        state.completedTopics.push(tid);
        showToast("تم حفظ إكمال الموضوع");
      } else {
        state.completedTopics.splice(idx, 1);
      }
      saveState();
      renderLecturePage(pageObj.pageNumber);
    });
  });

  mount.querySelectorAll("[data-toggle-book]").forEach((b) => {
    b.addEventListener("click", () => {
      const tid = b.getAttribute("data-toggle-book");
      if (!tid) return;
      const idx = state.bookmarkedTopics.indexOf(tid);
      if (idx === -1) {
        state.bookmarkedTopics.push(tid);
        showToast("تم حفظ الموضوع للمراجعة");
      } else {
        state.bookmarkedTopics.splice(idx, 1);
      }
      saveState();
      renderLecturePage(pageObj.pageNumber);
    });
  });

  mount.querySelectorAll("[data-open-topic-rev]").forEach((b) => {
    b.addEventListener("click", () => {
      const tid = b.getAttribute("data-open-topic-rev");
      if (tid) openTopicReviewLightbox(tid);
    });
  });

  mount.querySelectorAll("[data-open-topic-quiz]").forEach((b) => {
    b.addEventListener("click", () => {
      const tid = b.getAttribute("data-open-topic-quiz");
      if (tid) openTopicQuizLightbox(tid);
    });
  });

  document.getElementById("openPageRevGateBtn")?.addEventListener("click", () => openPageReviewLightbox(pageObj.pageNumber));
  document.getElementById("openPageQuizGateBtn")?.addEventListener("click", () => openPageQuizLightbox(pageObj.pageNumber));

  mount.querySelectorAll(".segment-pair").forEach((pairBox) => {
    const setPairState = (pid, active) => {
      if (!pid) return;
      pairBox.querySelectorAll('mark[data-pair="' + pid + '"]').forEach((el) => {
        el.classList.toggle("hl-pair-active", active);
      });
    };
    pairBox.querySelectorAll("mark[data-pair]").forEach((mk) => {
      const pid = mk.getAttribute("data-pair");
      mk.addEventListener("mouseenter", () => setPairState(pid, true));
      mk.addEventListener("mouseleave", () => setPairState(pid, false));
      mk.addEventListener("click", () => {
        const on = !mk.classList.contains("hl-pair-active");
        pairBox.querySelectorAll("mark.hl-pair-active").forEach((x) => x.classList.remove("hl-pair-active"));
        setPairState(pid, on);
      });
    });
  });
}

function buildShamsaSvg() {
  return '<svg class="hy-shamsa-bg" viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true">' +
    '<circle cx="100" cy="100" r="88" stroke-dasharray="4 4"/>' +
    '<circle cx="100" cy="100" r="68"/>' +
    '<polygon points="100,10 124,76 190,100 124,124 100,190 76,124 10,100 76,76"/>' +
    '<polygon points="100,10 124,76 190,100 124,124 100,190 76,124 10,100 76,76" transform="rotate(45 100 100)"/>' +
    '<circle cx="100" cy="100" r="32"/>' +
    "</svg>";
}

function renderFocusedReviewView() {
  const host = document.getElementById("viewReview");
  if (!host) return;
  const activePage = host.getAttribute("data-hy-page") || "all";
  const onlyExam = host.getAttribute("data-hy-exam") === "1";

  const filtered = HIGH_YIELD.filter((card) => {
    if (activePage !== "all" && String(card.page) !== activePage) return false;
    if (onlyExam && !card.isExamImportant) return false;
    return true;
  });
  const examTotal = HIGH_YIELD.filter((c) => c.isExamImportant).length;

  let h = '<div class="workspace-panel hy-shell">';

  // 1. Title + Brief Description
  h += '<div class="hy-header-intro">' +
    '<h2 class="hy-title">المراجعة المركزة الذهبية</h2>' +
    '<p class="hy-desc">خلاصة شاملة تغطي جميع فقرات وملاحظات المحاضرة السبع مع النص الإنجليزي الكامل والشرح العراقي والطبقة الكحلية للفهم العميق والترجمة الفورية لأي كلمة إنجليزية</p>' +
    "</div>";

  // 2. Multi-layer Animated Motivational Stage (3 stacked glass panels + bottom note bar, no extra subheadings, no 01/02)
  h += '<div class="hy-motivate-stage">' +
    '<div class="hy-glass-layer layer-1">كل دقيقة تقضيها الآن في تثبيت تفاصيل قوالب الدراسة وتحليلات بونت وليندر هارث وبولتون ترفع ثقتك داخل قاعة الامتحان وفي العيادة</div>' +
    '<div class="hy-glass-layer layer-2">الإتقان الحقيقي يبدأ عندما تقرأ الجملة العلمية بالإنجليزية وتفهم جذرها التشريحي والسريري بالعربي بدون حفظ أعمى</div>' +
    '<div class="hy-glass-layer layer-3">ركز على الأرقام والمعالم الفارقة بين الضواحك والأرحاء فالفارق بين التفوق والعلامة العادية يكمن في هذه التفاصيل الدقيقة</div>' +
    '<div class="hy-motivate-note">اضغط على أي كلمة إنجليزية داخل البطاقات للحصول على ترجمتها الفصيحة أو اضغط على المقاطع الملونة لمطابقة الجملة مع شرحها مباشرة</div>' +
    "</div>";

  // 3. Ornate Gold Quranic Plaque with Rotating Islamic Shamsa + Shimmer
  h += '<div class="hy-quran-frame">' +
    buildShamsaSvg() +
    '<div class="hy-quran-inner">' +
    '<div class="hy-basmala">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div>' +
    '<div class="hy-verse">﴿ وَقُل رَّبِّ زِدْنِي عِلْمًا ﴾</div>' +
    "</div>" +
    "</div>";

  // 4. 9-Color Layer Legend Bar + Filter Buttons (Pages + مهم وراد بالامتحان)
  h += '<div class="legend-bar" style="margin-bottom:0;">' +
    '<div style="font-size:0.85rem; font-weight:800; color:var(--navy);">دليل الطبقات اللونية التسع في المراجعة المركزة</div>' +
    '<div class="legend-items">' +
    '<span class="legend-item"><span class="legend-swatch" style="background:var(--hl-def)"></span>تعاريف</span>' +
    '<span class="legend-item"><span class="legend-swatch" style="background:var(--hl-func)"></span>وظائف ومميزات</span>' +
    '<span class="legend-item"><span class="legend-swatch" style="background:var(--hl-cause)"></span>أسباب ودواعي</span>' +
    '<span class="legend-item"><span class="legend-swatch" style="background:var(--hl-warn)"></span>أعراض ومساوئ</span>' +
    '<span class="legend-item"><span class="legend-swatch" style="background:var(--hl-class)"></span>تصنيفات</span>' +
    '<span class="legend-item"><span class="legend-swatch" style="background:var(--hl-diff)"></span>فروقات</span>' +
    '<span class="legend-item"><span class="legend-swatch" style="background:var(--hl-num)"></span>أرقام مهمة</span>' +
    '<span class="legend-item"><span class="legend-swatch" style="background:var(--hl-exam)"></span>مهم للامتحان</span>' +
    '<span class="legend-item"><span class="legend-swatch legend-swatch-explain"></span>شرح عميق (الطبقة الكحلية)</span>' +
    "</div></div>";

  h += '<div class="hy-filter-bar">' +
    '<button type="button" class="hy-filter-btn ' + (activePage === "all" && !onlyExam ? "active" : "") + '" data-hy-page="all">كل المحاضرة (' + HIGH_YIELD.length + ")</button>" +
    '<button type="button" class="hy-filter-btn exam-pill ' + (onlyExam ? "active" : "") + '" data-hy-exam-toggle="1">مهم وراد بالامتحان (' + examTotal + ")</button>" +
    PAGES.map((p) => (
      '<button type="button" class="hy-filter-btn ' + (activePage === String(p.pageNumber) ? "active" : "") + '" data-hy-page="' + p.pageNumber + '">صفحة ' + p.pageNumber + "</button>"
    )).join("") +
    "</div>";

  // 5. Comprehensive High-Yield Review Cards
  h += '<div class="hy-cards-list">';
  if (!filtered.length) {
    h += '<div style="padding:26px; text-align:center; background:var(--bg-canvas); border-radius:12px; color:var(--text-muted);">لا توجد بطاقات مطابقة للتصفية الحالية</div>';
  } else {
    filtered.forEach((card) => {
      h += '<article class="hy-card review-literal-card ' + (card.isExamImportant ? "is-exam" : "") + '">' +
        '<div class="hy-card-head">' +
        '<div>' +
        '<div class="hy-card-meta-row">' +
        '<span class="hy-page-tag">صفحة ' + card.page + "</span>" +
        (card.isExamImportant ? '<span class="hy-badge-exam">مهم وراد بالامتحان</span>' : "") +
        "</div>" +
        '<div class="hy-card-title-en ltr">' + esc(card.titleEn) + "</div>" +
        '<div class="hy-card-title-ar">' + esc(card.titleAr) + "</div>" +
        "</div>" +
        '<div class="hy-card-actions">' +
        '<button type="button" class="btn-secondary" data-hy-goto-page="' + card.page + '" data-hy-goto-topic="' + esc(card.topicId) + '" style="padding:7px 12px; font-size:0.8rem;">المصدر بالمحاضرة</button>' +
        '<button type="button" class="btn-secondary" data-rev-quiz="' + esc(card.topicId) + '" style="padding:7px 12px; font-size:0.8rem;">اختبر نفسك</button>' +
        "</div>" +
        "</div>" +
        '<div class="hy-en-block">' + card.enHtml + "</div>" +
        '<div class="hy-iq-block">' + card.iqHtml + "</div>" +
        "</article>";
    });
  }
  h += "</div></div>";

  host.innerHTML = h;
  attachEnglishLiteralBars(host);

  // Sync <mark data-pair="N"> hover & click inside each card
  host.querySelectorAll(".hy-card").forEach((cardEl) => {
    const setPairState = (pid, active) => {
      if (!pid) return;
      cardEl.querySelectorAll('mark[data-pair="' + pid + '"]').forEach((el) => {
        el.classList.toggle("hl-pair-active", active);
      });
    };
    cardEl.querySelectorAll("mark[data-pair]").forEach((mk) => {
      const pid = mk.getAttribute("data-pair");
      mk.addEventListener("mouseenter", () => setPairState(pid, true));
      mk.addEventListener("mouseleave", () => setPairState(pid, false));
      mk.addEventListener("click", (e) => {
        if (e.target.closest(".en-word")) return;
        const on = !mk.classList.contains("hl-pair-active");
        cardEl.querySelectorAll("mark.hl-pair-active").forEach((x) => x.classList.remove("hl-pair-active"));
        setPairState(pid, on);
      });
    });
  });

  host.querySelectorAll("[data-hy-page]").forEach((b) => {
    b.addEventListener("click", () => {
      const pVal = b.getAttribute("data-hy-page") || "all";
      host.setAttribute("data-hy-page", pVal);
      if (pVal === "all") host.setAttribute("data-hy-exam", "0");
      renderFocusedReviewView();
    });
  });

  host.querySelector("[data-hy-exam-toggle]")?.addEventListener("click", () => {
    host.setAttribute("data-hy-exam", onlyExam ? "0" : "1");
    renderFocusedReviewView();
  });

  host.querySelectorAll("[data-hy-goto-page]").forEach((b) => {
    b.addEventListener("click", () => {
      const pn = Number(b.getAttribute("data-hy-goto-page"));
      const tid = b.getAttribute("data-hy-goto-topic");
      switchView("lecture");
      goToPage(pn);
      if (tid) {
        window.setTimeout(() => {
          document.getElementById("topic-" + tid)?.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 140);
      }
    });
  });

  host.querySelectorAll("[data-rev-quiz]").forEach((b) => {
    b.addEventListener("click", () => {
      const tid = b.getAttribute("data-rev-quiz");
      if (tid) openTopicQuizLightbox(tid);
    });
  });
}

function renderQbankView() {
  const host = document.getElementById("viewQbank");
  if (!host) return;
  const fPage = host.getAttribute("data-fpage") || "all";
  const fLevel = host.getAttribute("data-flevel") || "all";
  const fStatus = host.getAttribute("data-fstatus") || "all";
  const shuffleOn = host.getAttribute("data-shuffle") === "1";

  let list = QBANK.filter((q) => {
    if (fPage !== "all" && String(q.page) !== fPage) return false;
    if (fLevel !== "all" && q.level !== fLevel) return false;
    const rec = state.answeredMcqs[q.id];
    if (fStatus === "unanswered" && rec) return false;
    if (fStatus === "wrong" && (!rec || rec.correct)) return false;
    return true;
  });
  if (shuffleOn) {
    list = list.slice().sort(() => Math.random() - 0.5);
  }
  const totalAns = Object.keys(state.answeredMcqs).length;
  const totalCor = Object.keys(state.answeredMcqs).filter(
    (k) => state.answeredMcqs[k].correct
  ).length;

  const h = '<div class="workspace-panel"><div style="display:flex; flex-wrap:wrap; justify-content:space-between; gap:12px; align-items:center;"><div><h2 style="font-size:1.5rem; font-weight:800; color:var(--navy);">بنك الأسئلة الطبي الشامل</h2><p style="color:var(--text-secondary);">' + QBANK.length + ' سؤال MCQ من صميم المحاضرة مع تحليل تفصيلي لكل خيار صح أو خطأ وزر للعودة المباشرة لمصدر السؤال</p></div><div style="padding:10px 16px; border-radius:10px; background:var(--turquoise-bg); font-weight:800; color:var(--navy);">الإجمالي: <span class="tabular-nums" style="color:var(--turquoise);">' + totalCor + " / " + totalAns + '</span> صحيحة</div></div><div class="filter-grid"><select id="qbPage" class="select-input"><option value="all">كل الصفحات (1 - ' + PAGES.length + ")</option>" + PAGES.map(
    (p) => '<option value="' + p.pageNumber + '" ' + (fPage === String(p.pageNumber) ? "selected" : "") + ">صفحة " + p.pageNumber + "</option>"
  ).join("") + '</select><select id="qbLevel" class="select-input"><option value="all">كل المستويات</option>' + Object.keys(LEVEL_AR).filter((lv) => QBANK.some((q) => q.level === lv)).map(
    (lv) => '<option value="' + lv + '" ' + (fLevel === lv ? "selected" : "") + ">" + LEVEL_AR[lv] + "</option>"
  ).join("") + '</select><select id="qbStatus" class="select-input"><option value="all" ' + (fStatus === "all" ? "selected" : "") + '>كل الأسئلة</option><option value="unanswered" ' + (fStatus === "unanswered" ? "selected" : "") + '>غير المحلولة فقط</option><option value="wrong" ' + (fStatus === "wrong" ? "selected" : "") + '>الأخطاء السابقة للمراجعة</option></select><button id="qbShuffleBtn" class="btn-secondary">' + (shuffleOn ? "خلط عشوائي مفعل" : "خلط عشوائي للأسئلة") + '</button></div><div id="qbQuestionsHost"></div></div>';
  host.innerHTML = h;
  renderQuizCardsInto(
    document.getElementById("qbQuestionsHost"),
    list,
    "البنك المصفى"
  );

  document.getElementById("qbPage")?.addEventListener("change", (e) => {
    host.setAttribute("data-fpage", e.target.value);
    renderQbankView();
  });
  document.getElementById("qbLevel")?.addEventListener("change", (e) => {
    host.setAttribute("data-flevel", e.target.value);
    renderQbankView();
  });
  document.getElementById("qbStatus")?.addEventListener("change", (e) => {
    host.setAttribute("data-fstatus", e.target.value);
    renderQbankView();
  });
  document.getElementById("qbShuffleBtn")?.addEventListener("click", () => {
    host.setAttribute("data-shuffle", shuffleOn ? "0" : "1");
    renderQbankView();
  });
}

function openSearchLightbox() {
  const html = '<div class="search-input-wrap"><input id="smartSearchInput" class="text-input" type="search" placeholder="ابحث بالعربي أو الإنجليزي... مثل: Pont / Bolton / Kesling / Linder Harth / Anatomic / Artistic / Wax bite / 80 / 85 / 64" autofocus /></div><div id="smartSearchResults" style="color:var(--text-muted); font-size:0.9rem;">اكتب أي مصطلح علمي أو رقم للبحث الفوري في كل صفحات المحاضرة الـ ' + PAGES.length + "</div>";
  openLightbox(
    "البحث الذكي في ملزمة قوالب الدراسة التقويمية (Study Models)",
    html
  );
  const inp = document.getElementById("smartSearchInput");
  const resBox = document.getElementById("smartSearchResults");
  if (!inp || !resBox) return;
  inp.addEventListener("input", () => {
    const q = inp.value.trim().toLowerCase();
    if (!q) {
      resBox.innerHTML = "اكتب أي كلمة مفتاحية للبحث السريع";
      return;
    }
    const matches = [];
    PAGES.forEach((p) => {
      p.topics.forEach((t) => {
        const blob = (t.titleEn + " " + t.titleAr + " " + t.segments.map((s) => stripHtml(s.enHtml) + " " + stripHtml(s.iqHtml)).join(" ")).toLowerCase();
        if (blob.indexOf(q) !== -1) matches.push({ page: p.pageNumber, topic: t });
      });
    });
    if (!matches.length) {
      resBox.innerHTML = "لا توجد نتائج مطابقة لهذا المصطلح";
      return;
    }
    resBox.innerHTML = matches.map(
      (m) => '<button type="button" class="search-result-item" data-sjump-page="' + m.page + '" data-sjump-topic="' + esc(m.topic.id) + '"><div style="font-size:0.78rem; color:var(--turquoise); font-weight:800;">صفحة ' + m.page + '</div><div class="ltr" style="font-weight:800; color:var(--navy);">' + esc(m.topic.titleEn) + '</div><div style="font-size:0.86rem; color:var(--text-secondary);">' + esc(m.topic.titleAr) + "</div></button>"
    ).join("");
    resBox.querySelectorAll("[data-sjump-page]").forEach((b) => {
      b.addEventListener("click", () => {
        const pn = Number(b.getAttribute("data-sjump-page"));
        const tid = b.getAttribute("data-sjump-topic");
        closeLightbox();
        switchView("lecture");
        goToPage(pn);
        window.setTimeout(() => {
          const el = document.getElementById("topic-" + tid);
          if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 150);
      });
    });
  });
}

function animateHeroCounters() {
  const pEl = document.getElementById("cntPages");
  const tEl = document.getElementById("cntTopics");
  const sEl = document.getElementById("cntSlides");
  const qEl = document.getElementById("cntQuestions");
  if (pEl) pEl.setAttribute("data-counter", String(PAGES.length));
  if (tEl) tEl.setAttribute("data-counter", String(PAGES.reduce((a, p) => a + p.topics.length, 0)));
  if (sEl) sEl.setAttribute("data-counter", String(PAGES.length));
  if (qEl) qEl.setAttribute("data-counter", String(QBANK.length));
  document.querySelectorAll("[data-counter]").forEach((el) => {
    const target = Number(el.getAttribute("data-counter")) || 0;
    let cur = 0;
    const step = Math.max(1, Math.ceil(target / 24));
    const timer = window.setInterval(() => {
      cur += step;
      if (cur >= target) {
        el.textContent = String(target);
        window.clearInterval(timer);
      } else {
        el.textContent = String(cur);
      }
    }, 22);
  });
}

function boot() {
  document.getElementById("gh-static-css")?.remove();
  loadState();
  animateHeroCounters();
  updateGlobalProgressUI();
  document.getElementById("openDrawerBtn")?.addEventListener("click", openDrawer);
  document.getElementById("closeDrawerBtn")?.addEventListener("click", closeDrawer);
  document.getElementById("drawerBackdrop")?.addEventListener("click", closeDrawer);
  document.getElementById("openSearchBtn")?.addEventListener("click", openSearchLightbox);
  document.getElementById("themeToggleBtn")?.addEventListener("click", () => {
    applyTheme(state.theme === "dark" ? "light" : "dark");
    saveState();
  });
  document.getElementById("lightboxCloseBtn")?.addEventListener("click", closeLightbox);
  document.getElementById("lightboxOverlay")?.addEventListener("click", function(e) {
    if (e.target === this) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeLightbox();
      closeDrawer();
    }
  });
  document.querySelectorAll(".nav-tab").forEach((b) => {
    b.addEventListener(
      "click",
      () => switchView(b.getAttribute("data-view") || "lecture")
    );
  });
  document.querySelectorAll("[data-drawer-view]").forEach((b) => {
    b.addEventListener("click", () => {
      closeDrawer();
      switchView(b.getAttribute("data-drawer-view") || "lecture");
    });
  });
  document.getElementById("prevPageBtn")?.addEventListener("click", () => goToPage(state.currentPage - 1));
  document.getElementById("nextPageBtn")?.addEventListener("click", () => goToPage(state.currentPage + 1));
  document.getElementById("resumeStudyBtn")?.addEventListener("click", () => {
    switchView("lecture");
    document.getElementById("lecturePageMount")?.scrollIntoView({ behavior: "smooth" });
  });
  document.getElementById("quickGoQbankBtn")?.addEventListener("click", () => switchView("qbank"));
  switchView(state.currentView);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot);
} else {
  boot();
}
