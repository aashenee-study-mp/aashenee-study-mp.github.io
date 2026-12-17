/* ================= AASHENEE v4.6: STUDY SPARK ENGINE (STUDY REELS + STREAK + 60s RAPID FIRE + 3 DAILY GOALS + WEEKLY CARD) ================= */
(function () {
  // 1. Register Sidebar Menu Item cleanly (right after Home!)
  if (typeof MENU_ITEMS !== "undefined" && Array.isArray(MENU_ITEMS)) {
    if (!MENU_ITEMS.some(m => m.id === "study_spark")) {
      MENU_ITEMS.splice(1, 0, {
        id: "study_spark",
        icon: "🔥",
        label: "स्टडी रील्स, स्ट्रीक व 60-सेकंड खेल"
      });
    }
  }

  // 2. Inject lightweight scoped CSS for Reels, Streak Bar, Rapid Fire & Weekly Card
  if (!document.getElementById("studySparkStyles")) {
    const st = document.createElement("style");
    st.id = "studySparkStyles";
    st.textContent = `
      .sp-home-box {
        background: linear-gradient(135deg, #1b1033 0%, #0d1d3d 55%, #1c1406 100%);
        border: 2px solid rgba(251, 191, 36, 0.72);
        border-radius: 16px;
        padding: 14px;
        margin-bottom: 14px;
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35);
      }
      .sp-streak-strip {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        align-items: center;
        justify-content: space-between;
        padding-bottom: 10px;
        border-bottom: 1px dashed rgba(251, 191, 36, 0.35);
        margin-bottom: 10px;
      }
      .sp-pill {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        padding: 4px 10px;
        border-radius: 999px;
        font-size: 12px;
        font-weight: 800;
        background: rgba(15, 23, 42, 0.85);
        border: 1px solid rgba(56, 189, 248, 0.45);
        color: #fff;
      }
      .sp-pill.fire {
        background: linear-gradient(135deg, #ea580c, #f59e0b);
        border-color: #fde047;
        color: #1c0f00;
      }
      .sp-pill.lvl {
        background: rgba(124, 58, 237, 0.28);
        border-color: #a78bfa;
        color: #ede9fe;
      }
      .sp-tasks-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(185px, 1fr));
        gap: 8px;
      }
      .sp-task-btn {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        width: 100%;
        text-align: left;
        padding: 10px 11px;
        border-radius: 12px;
        border: 1.5px solid rgba(56, 189, 248, 0.38);
        background: rgba(8, 17, 36, 0.88);
        color: #f8fafc;
        cursor: pointer;
        font-family: inherit;
        transition: transform 0.12s ease, border-color 0.15s ease;
      }
      .sp-task-btn:active { transform: scale(0.98); }
      .sp-task-btn.done {
        border-color: #10b981;
        background: rgba(6, 78, 59, 0.35);
      }
      .sp-reel-shell {
        position: relative;
        border-radius: 20px;
        min-height: 410px;
        padding: 18px 16px 16px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        color: #ffffff;
        box-shadow: 0 12px 30px rgba(0, 0, 0, 0.45);
        border: 2px solid rgba(255, 255, 255, 0.18);
        touch-action: pan-x;
        user-select: none;
        overflow: hidden;
      }
      .sp-reel-card-body {
        flex: 1;
        display: flex;
        flex-direction: column;
        justify-content: center;
        padding: 12px 4px;
      }
      .sp-reel-ans-box {
        margin-top: 12px;
        padding: 12px 14px;
        border-radius: 14px;
        background: rgba(5, 10, 24, 0.68);
        border: 1.5px solid rgba(251, 191, 36, 0.55);
        font-size: 14.8px;
        line-height: 1.65;
        color: #fef3c7;
      }
      .sp-reel-actions {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        justify-content: space-between;
        align-items: center;
        padding-top: 12px;
        border-top: 1px solid rgba(255, 255, 255, 0.18);
      }
      .sp-rf-hud {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        align-items: center;
        justify-content: space-between;
        background: linear-gradient(135deg, #170d2e, #0d1d3d);
        border: 1.5px solid rgba(245, 158, 11, 0.6);
        border-radius: 14px;
        padding: 10px 14px;
        margin-bottom: 12px;
      }
      .sp-rf-timer {
        font-size: 24px;
        font-weight: 900;
        font-family: monospace;
        color: #fde047;
      }
      .sp-rf-timer.urgent { color: #f87171; }
      .sp-toast {
        position: fixed;
        bottom: 74px;
        left: 50%;
        transform: translateX(-50%);
        z-index: 9999;
        background: linear-gradient(135deg, #065f46, #047857);
        color: #ffffff;
        border: 2px solid #6ee7b7;
        border-radius: 14px;
        padding: 10px 16px;
        font-size: 13.5px;
        font-weight: 800;
        box-shadow: 0 10px 28px rgba(0, 0, 0, 0.5);
        max-width: 92vw;
        text-align: center;
      }
    `;
    document.head.appendChild(st);
  }

  // 3. Levels & State Management
  const SPARK_LEVELS = [
    { minXp: 0,    name: "शुरुआत",        icon: "🌱", badge: "Level 1" },
    { minXp: 150,  name: "तेज़ विद्यार्थी",  icon: "⚡", badge: "Level 2" },
    { minXp: 400,  name: "कक्षा स्टार",     icon: "🌟", badge: "Level 3" },
    { minXp: 800,  name: "ज़िला टॉपर",     icon: "🏅", badge: "Level 4" },
    { minXp: 1500, name: "बोर्ड चैंपियन",   icon: "🏆", badge: "Level 5" }
  ];

  const REEL_GRADIENTS = [
    "linear-gradient(155deg, #1e1b4b 0%, #312e81 48%, #0f172a 100%)",
    "linear-gradient(155deg, #064e3b 0%, #0f766e 50%, #082f49 100%)",
    "linear-gradient(155deg, #4c1d95 0%, #701a75 50%, #1e1b4b 100%)",
    "linear-gradient(155deg, #7c2d12 0%, #9a3412 45%, #1c1917 100%)",
    "linear-gradient(155deg, #0c4a6e 0%, #1d4ed8 50%, #0f172a 100%)",
    "linear-gradient(155deg, #831843 0%, #9d174d 45%, #1f1235 100%)"
  ];

  function getTodayISO() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return y + "-" + m + "-" + day;
  }

  function daysBetweenISO(isoA, isoB) {
    if (!isoA || !isoB) return 999;
    const a = new Date(isoA + "T00:00:00");
    const b = new Date(isoB + "T00:00:00");
    return Math.round((b.getTime() - a.getTime()) / 86400000);
  }

  function getLevelInfo(xp) {
    let cur = SPARK_LEVELS[0];
    let next = SPARK_LEVELS[1];
    for (let i = 0; i < SPARK_LEVELS.length; i++) {
      if (xp >= SPARK_LEVELS[i].minXp) {
        cur = SPARK_LEVELS[i];
        next = SPARK_LEVELS[i + 1] || null;
      }
    }
    return { cur, next };
  }

  function ensureSparkState() {
    if (!state.studySpark || typeof state.studySpark !== "object") {
      state.studySpark = {
        streak: 0,
        bestStreak: 0,
        shields: 1,
        xp: 0,
        lastActiveDate: "",
        todayDate: "",
        todayReels: 0,
        todayRapid: 0,
        todayWeakFixed: 0,
        todayCelebrated: false,
        masteredReels: {},
        bookmarkedReels: {},
        weakPool: [],
        rapidBestScore: 0,
        rapidGamesPlayed: 0,
        weeklyLog: {} // { "YYYY-MM-DD": { reels, rapid, xp } }
      };
    }
    const sp = state.studySpark;
    const today = getTodayISO();

    // Daily rollover + automatic streak shield protection!
    if (sp.todayDate !== today) {
      if (sp.lastActiveDate) {
        const gap = daysBetweenISO(sp.lastActiveDate, today);
        if (gap === 2 && sp.streak > 0) {
          if (sp.shields > 0) {
            sp.shields -= 1;
            // Streak protected by 1 shield!
          } else {
            sp.streak = 0;
          }
        } else if (gap > 2) {
          sp.streak = 0;
        }
      }
      sp.todayDate = today;
      sp.todayReels = 0;
      sp.todayRapid = 0;
      sp.todayWeakFixed = 0;
      sp.todayCelebrated = false;
    }

    if (!sp.masteredReels) sp.masteredReels = {};
    if (!sp.bookmarkedReels) sp.bookmarkedReels = {};
    if (!Array.isArray(sp.weakPool)) sp.weakPool = [];
    if (!sp.weeklyLog || typeof sp.weeklyLog !== "object") sp.weeklyLog = {};
    return sp;
  }

  function showSparkToast(msg) {
    const old = document.getElementById("spToastBox");
    if (old) old.remove();
    const div = document.createElement("div");
    div.id = "spToastBox";
    div.className = "sp-toast";
    div.textContent = msg;
    document.body.appendChild(div);
    setTimeout(() => { if (div && div.parentNode) div.remove(); }, 3400);
  }

  function playSparkTone(type) {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      const ac = new AC();
      const osc = ac.createOscillator();
      const g = ac.createGain();
      osc.type = type === "wrong" ? "sawtooth" : "triangle";
      const now = ac.currentTime;
      if (type === "good") {
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.exponentialRampToValueAtTime(783.99, now + 0.11);
      } else if (type === "win") {
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.setValueAtTime(659.25, now + 0.09);
        osc.frequency.setValueAtTime(783.99, now + 0.18);
      } else {
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.exponentialRampToValueAtTime(140, now + 0.14);
      }
      g.gain.setValueAtTime(0.001, now);
      g.gain.exponentialRampToValueAtTime(0.11, now + 0.02);
      g.gain.exponentialRampToValueAtTime(0.001, now + (type === "win" ? 0.34 : 0.16));
      osc.connect(g); g.connect(ac.destination);
      osc.start(now); osc.stop(now + 0.36);
    } catch (e) {}
  }

  function awardSparkActivity(xpGain, fieldName) {
    const sp = ensureSparkState();
    const today = getTodayISO();
    if (!sp.weeklyLog[today]) sp.weeklyLog[today] = { reels: 0, rapid: 0, xp: 0 };

    if (xpGain > 0) {
      sp.xp = (sp.xp || 0) + xpGain;
      sp.weeklyLog[today].xp += xpGain;
    }
    if (fieldName === "reel") {
      sp.todayReels += 1;
      sp.weeklyLog[today].reels += 1;
    } else if (fieldName === "rapid") {
      sp.todayRapid += 1;
      sp.weeklyLog[today].rapid += 1;
    } else if (fieldName === "weak") {
      sp.todayWeakFixed += 1;
    }

    // Activate daily streak once minimum 5-minute activity is reached (5 reels OR 1 rapid game OR 1 weak fix)
    const hitMinToday = (sp.todayReels >= 5 || sp.todayRapid >= 1 || sp.todayWeakFixed >= 1);
    if (hitMinToday && sp.lastActiveDate !== today) {
      const gap = sp.lastActiveDate ? daysBetweenISO(sp.lastActiveDate, today) : 1;
      if (!sp.lastActiveDate || gap <= 2) {
        sp.streak = (sp.streak || 0) + 1;
      } else {
        sp.streak = 1;
      }
      sp.lastActiveDate = today;
      if (sp.streak > (sp.bestStreak || 0)) sp.bestStreak = sp.streak;
      // Earn 1 Streak Shield every 3 consecutive days (max 3 shields)
      if (sp.streak % 3 === 0 && sp.shields < 3) {
        sp.shields += 1;
        showSparkToast("🔥 " + sp.streak + " दिन की स्ट्रीक पूरी! आपको 1 नया 🛡️ बचाव कवच मिला!");
      } else {
        showSparkToast("🔥 आज की स्ट्रीक जल गई! लगातार दिन: " + sp.streak);
      }
      playSparkTone("win");
    }

    // Celebrate when ALL 3 daily tiny goals are ticked!
    if (!sp.todayCelebrated && sp.todayReels >= 5 && sp.todayRapid >= 1 && sp.todayWeakFixed >= 1) {
      sp.todayCelebrated = true;
      sp.xp += 30;
      sp.weeklyLog[today].xp += 30;
      showSparkToast("🎉 वाह! आज के तीनों छोटे लक्ष्य पूरे! +30 बोनस XP मिले!");
      playSparkTone("win");
    }

    // Prune weeklyLog to last 21 days so localStorage stays super lightweight
    const keys = Object.keys(sp.weeklyLog).sort();
    while (keys.length > 21) {
      delete sp.weeklyLog[keys.shift()];
    }

    if (typeof saveState === "function") saveState();
  }

  // 4. Dynamic Zero-Bloat Reel & Rapid-Fire Content Builder (pulls from existing offline banks!)
  let _cachedReels = null;
  let _cachedRapidPool = null;

  function buildAllStudyReels() {
    if (_cachedReels && _cachedReels.length) return _cachedReels;
    const list = [];
    let uid = 1;

    // A. Geography definitions & objectives (Part A, B, C)
    if (typeof APP_DATA !== "undefined" && APP_DATA.geo) {
      ["a", "b", "c"].forEach(pid => {
        const part = APP_DATA.geo[pid];
        if (!part || !Array.isArray(part.chapters)) return;
        part.chapters.forEach(c => {
          (c.definitions || []).forEach(d => {
            list.push({
              id: "r_geo_d_" + (uid++),
              sub: "geo", subLabel: "🌍 भूगोल", tag: "परिभाषा • अध्याय " + c.no,
              front: d.term,
              back: d.meaning,
              hint: c.title
            });
          });
          (c.objectives || []).forEach(o => {
            list.push({
              id: "r_geo_o_" + (uid++),
              sub: "geo", subLabel: "🌍 भूगोल", tag: "1-अंक बोर्ड तथ्य",
              front: o.q,
              back: o.a,
              hint: c.title
            });
          });
        });
      });
    }

    // B. Flashcards & Math Formulas
    if (typeof APP_DATA !== "undefined") {
      (APP_DATA.flashcards || []).forEach(fc => {
        list.push({
          id: "r_fc_" + (uid++),
          sub: "geo", subLabel: "🏆 टॉपर कार्ड", tag: "त्वरित रिवीज़न",
          front: fc.q,
          back: fc.a,
          hint: "बोर्ड परीक्षा विशेष"
        });
      });
      (APP_DATA.math_formulas || []).forEach(mf => {
        list.push({
          id: "r_mf_" + (uid++),
          sub: "geo", subLabel: "📐 सूत्र कार्ड", tag: mf.topic,
          front: mf.topic + " का सूत्र क्या है?",
          back: mf.formula + "\n" + mf.example,
          hint: "गणना सूत्र"
        });
      });
    }

    // C. History, Political Science, Hindi, English from VARSHIK_EXTRA_BANKS
    const subNames = { hist: "🏛️ इतिहास", pol: "⚖️ राजनीति", hin: "📖 हिंदी", eng: "🔤 अंग्रेज़ी" };
    if (typeof VARSHIK_EXTRA_BANKS !== "undefined") {
      Object.keys(subNames).forEach(sk => {
        const bk = VARSHIK_EXTRA_BANKS[sk];
        if (!bk || !Array.isArray(bk.chapterFacts)) return;
        bk.chapterFacts.forEach((grp, gi) => {
          (grp || []).forEach(f => {
            list.push({
              id: "r_" + sk + "_" + (uid++),
              sub: sk, subLabel: subNames[sk], tag: "इकाई " + (gi + 1) + " • मुख्य तथ्य",
              front: f.q || f.term,
              back: f.ans + (f.stmt ? ("\n" + f.stmt) : ""),
              hint: f.term
            });
          });
        });
      });
    }

    // D. Computer Course (v4.5)
    if (window.AASHENEE_COMPUTER_DATA && Array.isArray(window.AASHENEE_COMPUTER_DATA.quizBank)) {
      window.AASHENEE_COMPUTER_DATA.quizBank.forEach(cq => {
        list.push({
          id: "r_comp_" + (uid++),
          sub: "comp", subLabel: "💻 कंप्यूटर", tag: cq.cat,
          front: cq.qHi + "\n(" + cq.qEn + ")",
          back: "✅ " + cq.opts[cq.ans] + "\n" + cq.expHi,
          hint: "A-to-Z कंप्यूटर कोर्स"
        });
      });
    }

    _cachedReels = list;
    return _cachedReels;
  }

  function buildAllRapidQuestions() {
    if (_cachedRapidPool && _cachedRapidPool.length) return _cachedRapidPool;
    const pool = [];
    let qid = 1;

    // 1. Existing quiz_bank
    if (typeof APP_DATA !== "undefined" && Array.isArray(APP_DATA.quiz_bank)) {
      APP_DATA.quiz_bank.forEach(q => {
        if (q && Array.isArray(q.opts) && q.opts.length === 4) {
          const sk = q.sub === "इतिहास" ? "hist" : (q.sub === "राजनीति" ? "pol" : "geo");
          pool.push({
            id: "rf_qb_" + (qid++), sub: sk, subLabel: q.sub || "भूगोल",
            q: q.q, opts: q.opts.slice(), ans: q.ans, exp: "सही उत्तर: " + q.opts[q.ans]
          });
        }
      });
    }

    // 2. All 10 papers' MCQs in EXAMS_2026_DATA
    if (typeof EXAMS_2026_DATA !== "undefined" && Array.isArray(EXAMS_2026_DATA.papers)) {
      const sn = { geo: "भूगोल", hist: "इतिहास", pol: "राजनीति", hin: "हिंदी", eng: "अंग्रेज़ी" };
      EXAMS_2026_DATA.papers.forEach(p => {
        (p.mcqs || []).forEach(m => {
          if (m && Array.isArray(m.opts) && m.opts.length === 4) {
            pool.push({
              id: "rf_ex_" + (qid++), sub: p.subId || "geo", subLabel: sn[p.subId] || "बोर्ड",
              q: m.q, opts: m.opts.slice(), ans: m.ans, exp: "सही उत्तर: " + m.opts[m.ans]
            });
          }
        });
      });
    }

    // 3. Computer Course 60 MCQs
    if (window.AASHENEE_COMPUTER_DATA && Array.isArray(window.AASHENEE_COMPUTER_DATA.quizBank)) {
      window.AASHENEE_COMPUTER_DATA.quizBank.forEach(cq => {
        pool.push({
          id: "rf_cp_" + (qid++), sub: "comp", subLabel: "कंप्यूटर",
          q: cq.qHi, opts: cq.opts.slice(), ans: cq.ans, exp: cq.expHi
        });
      });
    }

    _cachedRapidPool = pool;
    return _cachedRapidPool;
  }

  function shuffleArr(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  // 5. Module Local Session State
  let sparkTab = "reels"; // "reels" | "rapid" | "weak" | "weekly" | "timer"
  let reelFilter = "all";
  let reelList = [];
  let reelIdx = 0;
  let reelRevealed = false;
  let reelTouchStartY = 0;

  let rfState = null; // Active 60s Rapid Fire session
  let rfTimerId = null;

  let weakFixCur = null; // Active single weak question fix card
  let weakFixAnswered = false;
  let weakFixPicked = -1;

  function clearRapidTimer() {
    if (rfTimerId) {
      clearInterval(rfTimerId);
      rfTimerId = null;
    }
  }

  function prepareReelFeed(filterKey, onlySaved) {
    const sp = ensureSparkState();
    const all = buildAllStudyReels();
    let filtered = all;
    if (onlySaved) {
      filtered = all.filter(r => sp.bookmarkedReels[r.id]);
    } else if (filterKey && filterKey !== "all") {
      filtered = all.filter(r => r.sub === filterKey);
    }
    if (!filtered.length) filtered = all;
    // Prioritize unmastered reels first for better learning
    const unmastered = shuffleArr(filtered.filter(r => !sp.masteredReels[r.id]));
    const mastered = shuffleArr(filtered.filter(r => sp.masteredReels[r.id]));
    reelList = unmastered.concat(mastered);
    reelIdx = 0;
    reelRevealed = false;
  }

  // 6. Exposed Safe Interactive Handlers
  window.openStudySparkTab = function (tabName) {
    clearRapidTimer();
    sparkTab = tabName || "reels";
    if (sparkTab === "reels" && !reelList.length) prepareReelFeed(reelFilter, false);
    if (sparkTab === "weak") loadNextWeakFixQuestion();
    if (typeof goRoot === "function") goRoot("study_spark");
  };

  window.setStudySparkTab = function (tabName) {
    clearRapidTimer();
    sparkTab = tabName || "reels";
    if (sparkTab === "reels" && !reelList.length) prepareReelFeed(reelFilter, false);
    if (sparkTab === "weak") loadNextWeakFixQuestion();
    if (typeof renderApp === "function") renderApp();
  };

  window.setSparkReelFilter = function (fKey) {
    reelFilter = fKey || "all";
    prepareReelFeed(reelFilter, fKey === "saved");
    renderApp();
  };

  window.revealSparkReel = function () {
    reelRevealed = !reelRevealed;
    renderApp();
  };

  window.stepSparkReel = function (dir) {
    if (!reelList.length) prepareReelFeed(reelFilter, reelFilter === "saved");
    if (!reelList.length) return;
    if (dir > 0) {
      awardSparkActivity(5, "reel");
      reelIdx = (reelIdx + 1) % reelList.length;
    } else {
      reelIdx = (reelIdx - 1 + reelList.length) % reelList.length;
    }
    reelRevealed = false;
    renderApp();
  };

  window.toggleReelMastered = function (rid) {
    const sp = ensureSparkState();
    const nowOn = !sp.masteredReels[rid];
    if (nowOn) {
      sp.masteredReels[rid] = true;
      awardSparkActivity(8, "reel");
      playSparkTone("good");
      showSparkToast("❤️ याद हो गया! +8 XP");
      // Smoothly move to next reel after marking mastered
      if (reelList.length > 1) {
        reelIdx = (reelIdx + 1) % reelList.length;
        reelRevealed = false;
      }
    } else {
      delete sp.masteredReels[rid];
      if (typeof saveState === "function") saveState();
    }
    renderApp();
  };

  window.toggleReelBookmark = function (rid) {
    const sp = ensureSparkState();
    if (sp.bookmarkedReels[rid]) {
      delete sp.bookmarkedReels[rid];
      showSparkToast("🔖 बुकमार्क से हटाया गया");
    } else {
      sp.bookmarkedReels[rid] = true;
      showSparkToast("🔖 'दोबारा पढ़ें' सूची में सेव किया गया");
    }
    if (typeof saveState === "function") saveState();
    renderApp();
  };

  window.speakCurrentSparkReel = function () {
    const r = reelList[reelIdx];
    if (!r || typeof speakTextUniversal !== "function") return;
    speakTextUniversal(r.front + "\n" + r.back, "स्टडी रील", null);
  };

  window.onReelTouchStart = function (ev) {
    if (ev && ev.touches && ev.touches.length === 1) {
      reelTouchStartY = ev.touches[0].clientY;
    }
  };

  window.onReelTouchEnd = function (ev) {
    if (!ev || !ev.changedTouches || !ev.changedTouches.length) return;
    const dy = reelTouchStartY - ev.changedTouches[0].clientY;
    if (dy > 48) {
      window.stepSparkReel(1); // Swipe Up = Next Reel!
    } else if (dy < -48) {
      window.stepSparkReel(-1); // Swipe Down = Prev Reel!
    }
  };

  // --- Rapid Fire 60-Second Game Handlers ---
  window.startRapidFireGame = function (subFilter) {
    clearRapidTimer();
    const all = buildAllRapidQuestions();
    const filtered = (subFilter && subFilter !== "all") ? all.filter(q => q.sub === subFilter) : all;
    const deck = shuffleArr(filtered.length >= 4 ? filtered : all);
    rfState = {
      subFilter: subFilter || "all",
      deck: deck,
      idx: 0,
      secsLeft: 60,
      lives: 3,
      score: 0,
      combo: 0,
      maxCombo: 0,
      correctCnt: 0,
      wrongCnt: 0,
      feedback: "",
      feedbackGood: true,
      done: false
    };
    sparkTab = "rapid";
    renderApp();

    rfTimerId = setInterval(() => {
      if (!rfState || rfState.done) { clearRapidTimer(); return; }
      rfState.secsLeft -= 1;
      const tEl = document.getElementById("spRfTimerNum");
      if (tEl) {
        tEl.textContent = rfState.secsLeft + "s";
        if (rfState.secsLeft <= 10) tEl.classList.add("urgent");
      }
      if (rfState.secsLeft <= 0) {
        finishRapidFireGame("समय पूरा हुआ!");
      }
    }, 1000);
  };

  function finishRapidFireGame(reason) {
    clearRapidTimer();
    if (!rfState || rfState.done) return;
    rfState.done = true;
    rfState.endReason = reason || "खेल पूर्ण!";
    const sp = ensureSparkState();
    sp.rapidGamesPlayed = (sp.rapidGamesPlayed || 0) + 1;
    if (rfState.score > (sp.rapidBestScore || 0)) {
      sp.rapidBestScore = rfState.score;
      rfState.isNewRecord = true;
    }
    const earnedXp = Math.max(15, Math.min(80, Math.round(rfState.score / 2) + 15));
    rfState.earnedXp = earnedXp;
    awardSparkActivity(earnedXp, "rapid");
    playSparkTone("win");
    renderApp();
  }

  window.answerRapidFire = function (optIdx) {
    if (!rfState || rfState.done) return;
    const q = rfState.deck[rfState.idx];
    if (!q) { finishRapidFireGame("सभी प्रश्न पूरे!"); return; }

    const sp = ensureSparkState();
    if (optIdx === q.ans) {
      rfState.combo += 1;
      if (rfState.combo > rfState.maxCombo) rfState.maxCombo = rfState.combo;
      const mult = rfState.combo >= 8 ? 5 : (rfState.combo >= 5 ? 3 : (rfState.combo >= 3 ? 2 : 1));
      const pts = 10 * mult;
      rfState.score += pts;
      rfState.correctCnt += 1;
      rfState.feedback = "✅ सही! +" + pts + " अंक" + (mult > 1 ? " (" + mult + "x कॉम्बो! 🔥)" : "");
      rfState.feedbackGood = true;
      playSparkTone("good");
    } else {
      rfState.combo = 0;
      rfState.lives -= 1;
      rfState.wrongCnt += 1;
      rfState.feedback = "❌ गलत! सही उत्तर: " + q.opts[q.ans];
      rfState.feedbackGood = false;
      playSparkTone("wrong");
      // Add to weak pool so Daily Goal #3 helps fix it!
      if (!sp.weakPool.some(w => w.id === q.id)) {
        sp.weakPool.unshift({ id: q.id, subLabel: q.subLabel, q: q.q, opts: q.opts, ans: q.ans, exp: q.exp });
        if (sp.weakPool.length > 30) sp.weakPool.pop();
        if (typeof saveState === "function") saveState();
      }
      if (rfState.lives <= 0) {
        finishRapidFireGame("तीनों जीवन-रेखा समाप्त हुईं");
        return;
      }
    }

    rfState.idx += 1;
    if (rfState.idx >= rfState.deck.length) {
      rfState.deck = shuffleArr(rfState.deck);
      rfState.idx = 0;
    }
    renderApp();
  };

  // --- Daily Goal #3: Weak Question Fixer ---
  function loadNextWeakFixQuestion() {
    const sp = ensureSparkState();
    weakFixAnswered = false;
    weakFixPicked = -1;
    if (sp.weakPool && sp.weakPool.length) {
      weakFixCur = Object.assign({ fromWeak: true }, sp.weakPool[0]);
    } else {
      const all = buildAllRapidQuestions();
      const pick = all[Math.floor(Math.random() * all.length)];
      weakFixCur = pick ? Object.assign({ fromWeak: false }, pick) : null;
    }
  }

  window.answerWeakFix = function (optIdx) {
    if (!weakFixCur || weakFixAnswered) return;
    weakFixAnswered = true;
    weakFixPicked = optIdx;
    const sp = ensureSparkState();
    if (optIdx === weakFixCur.ans) {
      if (weakFixCur.fromWeak) {
        sp.weakPool = sp.weakPool.filter(w => w.id !== weakFixCur.id);
      }
      awardSparkActivity(20, "weak");
      playSparkTone("good");
      showSparkToast("🎯 शाबाश! प्रश्न सुधर गया! +20 XP");
    } else {
      playSparkTone("wrong");
    }
    renderApp();
  };

  window.nextWeakFixCard = function () {
    loadNextWeakFixQuestion();
    renderApp();
  };

  // --- Weekly Achievement HD PNG Card (with Student Photo & Golden DSM Seal) ---
  function getWeeklyStatsSummary() {
    const sp = ensureSparkState();
    const today = new Date();
    let weekReels = 0, weekRapid = 0, weekXp = 0, activeDays = 0;
    for (let i = 0; i < 7; i++) {
      const d = new Date(today.getTime() - i * 86400000);
      const iso = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
      const rec = sp.weeklyLog[iso];
      if (rec && (rec.reels > 0 || rec.rapid > 0 || rec.xp > 0)) {
        activeDays += 1;
        weekReels += (rec.reels || 0);
        weekRapid += (rec.rapid || 0);
        weekXp += (rec.xp || 0);
      }
    }
    const masteredCnt = Object.keys(sp.masteredReels || {}).length;
    return { activeDays, weekReels, weekRapid, weekXp, masteredCnt };
  }

  window.exportWeeklySparkCardHD = async function (doShare) {
    const sp = ensureSparkState();
    const wk = getWeeklyStatsSummary();
    const lv = getLevelInfo(sp.xp || 0);
    const stu = (typeof getStudentCardDetails === "function") ? getStudentCardDetails() : {
      name: (state.profile && state.profile.name) || "विद्यार्थी",
      school: (state.profile && state.profile.school) || "MP Board कक्षा 12वीं",
      photo: (typeof getUserAvatarSrc === "function") ? getUserAvatarSrc() : "./dsm_seal.png"
    };
    const stEl = document.getElementById("spWeeklyMsg");
    if (stEl) stEl.textContent = "⏳ आपका साप्ताहिक उपलब्धि कार्ड तैयार हो रहा है...";

    const loadImg = (typeof loadCardImage === "function") ? loadCardImage : (src => new Promise(res => {
      const im = new Image(); im.crossOrigin = "anonymous";
      im.onload = () => res(im); im.onerror = () => res(null); im.src = src;
    }));

    const [logoImg, photoImg, sealImg] = await Promise.all([
      loadImg(typeof AASHENEE_LOGO_URI !== "undefined" ? AASHENEE_LOGO_URI : "./icon-192.png"),
      loadImg(stu.photo),
      loadImg(typeof DSM_SEAL_URI !== "undefined" ? DSM_SEAL_URI : "./dsm_seal.png")
    ]);

    const W = 1080, H = 1350;
    const cv = document.createElement("canvas");
    cv.width = W; cv.height = H;
    const ctx = cv.getContext("2d");

    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, "#120a2e"); bg.addColorStop(0.5, "#0b1e3f"); bg.addColorStop(1, "#241404");
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

    ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 10; ctx.strokeRect(26, 26, W - 52, H - 52);
    ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 3; ctx.strokeRect(42, 42, W - 84, H - 84);

    if (logoImg) ctx.drawImage(logoImg, 68, 68, 90, 90);
    ctx.textAlign = "center";
    ctx.fillStyle = "#fde047"; ctx.font = "bold 22px sans-serif";
    ctx.fillText("★ AASHENEE WEEKLY STUDY ACHIEVEMENT CARD ★", W / 2 + 20, 102);
    ctx.fillStyle = "#ffffff"; ctx.font = "900 38px sans-serif";
    ctx.fillText("साप्ताहिक पढ़ाई उपलब्धि रिपोर्ट", W / 2 + 20, 152);
    ctx.fillStyle = "#7dd3fc"; ctx.font = "bold 20px sans-serif";
    ctx.fillText("दिनांक: " + new Date().toLocaleDateString("hi-IN") + "  •  लक्ष्य: बोर्ड परीक्षा 2027", W / 2 + 20, 190);

    // Circular Student Portrait
    const cx = W / 2, cy = 326, r = 92;
    ctx.beginPath(); ctx.arc(cx, cy, r + 7, 0, Math.PI * 2); ctx.fillStyle = "#fbbf24"; ctx.fill();
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fillStyle = "#081226"; ctx.fill();
    if (photoImg) {
      ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r - 3, 0, Math.PI * 2); ctx.clip();
      const sc = Math.max((r * 2) / photoImg.width, (r * 2) / photoImg.height);
      ctx.drawImage(photoImg, cx - photoImg.width * sc / 2, cy - photoImg.height * sc / 2, photoImg.width * sc, photoImg.height * sc);
      ctx.restore();
    }

    ctx.fillStyle = "#ffffff"; ctx.font = "900 38px sans-serif";
    ctx.fillText(stu.name, W / 2, 474);
    ctx.fillStyle = "#fcd34d"; ctx.font = "bold 24px sans-serif";
    ctx.fillText(lv.cur.icon + " " + lv.cur.name + " (" + lv.cur.badge + ")  •  कुल XP: " + (sp.xp || 0), W / 2, 516);
    ctx.fillStyle = "#cbd5e1"; ctx.font = "bold 19px sans-serif";
    ctx.fillText(stu.school, W / 2, 550);

    // 4 Stat Cards (2x2)
    const stats = [
      ["🔥 वर्तमान पढ़ाई स्ट्रीक", (sp.streak || 0) + " दिन", "सर्वश्रेष्ठ: " + (sp.bestStreak || 0) + " दिन • 🛡️ " + (sp.shields || 0), "#f97316"],
      ["📱 इस सप्ताह स्टडी रील्स", String(wk.weekReels), "कुल याद किए तथ्य: " + wk.masteredCnt, "#38bdf8"],
      ["⚡ रैपिड फ़ायर सर्वश्रेष्ठ", String(sp.rapidBestScore || 0) + " अंक", "इस सप्ताह खेल: " + wk.weekRapid, "#a78bfa"],
      ["📅 इस सप्ताह सक्रिय दिन", wk.activeDays + " / 7 दिन", "सप्ताह में अर्जित XP: +" + wk.weekXp, "#10b981"]
    ];
    stats.forEach((s, i) => {
      const col = i % 2, row = Math.floor(i / 2);
      const bx = 76 + col * 476, by = 590 + row * 172, bw = 452, bh = 148;
      ctx.fillStyle = "rgba(15, 23, 42, 0.88)"; ctx.fillRect(bx, by, bw, bh);
      ctx.strokeStyle = s[3]; ctx.lineWidth = 3; ctx.strokeRect(bx, by, bw, bh);
      ctx.textAlign = "center";
      ctx.fillStyle = "#cbd5e1"; ctx.font = "bold 21px sans-serif"; ctx.fillText(s[0], bx + bw / 2, by + 40);
      ctx.fillStyle = s[3]; ctx.font = "900 40px sans-serif"; ctx.fillText(s[1], bx + bw / 2, by + 94);
      ctx.fillStyle = "#e2e8f0"; ctx.font = "bold 17px sans-serif"; ctx.fillText(s[2], bx + bw / 2, by + 130);
    });

    // Founder Seal & Signature
    if (typeof drawFounderSignatureBlockCanvas === "function") {
      drawFounderSignatureBlockCanvas(ctx, W / 2, 976, sealImg, false);
    }

    ctx.textAlign = "center"; ctx.fillStyle = "#94a3b8"; ctx.font = "bold 15px sans-serif";
    ctx.fillText("AASHENEE Study Spark • रोज़ 15 मिनट स्मार्ट पढ़ाई से बोर्ड परीक्षा में 95% का सफ़र!", W / 2, H - 56);

    if (typeof shareOrDownloadCanvas === "function") {
      shareOrDownloadCanvas(
        cv,
        "AASHENEE_Weekly_Report_" + stu.name.replace(/\s+/g, "_") + ".png",
        "🔥 साप्ताहिक पढ़ाई रिपोर्ट — " + stu.name,
        stu.name + " की साप्ताहिक पढ़ाई स्ट्रीक: " + (sp.streak || 0) + " दिन • स्तर: " + lv.cur.name + "!",
        "spWeeklyMsg",
        doShare
      );
    } else {
      const a = document.createElement("a");
      a.download = "AASHENEE_Weekly_Report.png";
      a.href = cv.toDataURL("image/png");
      a.click();
    }
  };

  // 7. Render Home Dashboard Compact Widget ("आज के केवल 3 छोटे काम + स्ट्रीक")
  function renderHomeSparkWidget() {
    const sp = ensureSparkState();
    const lv = getLevelInfo(sp.xp || 0);
    const t1Done = sp.todayReels >= 5;
    const t2Done = sp.todayRapid >= 1;
    const t3Done = sp.todayWeakFixed >= 1;
    const doneCount = (t1Done ? 1 : 0) + (t2Done ? 1 : 0) + (t3Done ? 1 : 0);

    return `
      <div class="sp-home-box">
        <div class="sp-streak-strip">
          <div class="flex-row" style="gap:6px;flex-wrap:wrap;">
            <span class="sp-pill fire">🔥 ${sp.streak || 0} दिन स्ट्रीक</span>
            <span class="sp-pill">🛡️ ${sp.shields || 0} कवच</span>
            <span class="sp-pill lvl">${lv.cur.icon} ${esc(lv.cur.name)} (${sp.xp || 0} XP)</span>
          </div>
          <button type="button" class="btn btn-amber" style="padding:5px 11px;font-size:12px;" onclick="openStudySparkTab('reels')">📱 स्टडी रील्स खोलें →</button>
        </div>

        <div class="flex-between" style="margin-bottom:8px;">
          <div style="font-size:13.5px;font-weight:800;color:#fde68a;">🎯 आज के केवल 3 छोटे काम (15 मिनट आसान लक्ष्य)</div>
          <span class="badge ${doneCount === 3 ? 'badge-green' : 'badge-amber'}">${doneCount} / 3 पूर्ण</span>
        </div>

        <div class="sp-tasks-grid">
          <button type="button" class="sp-task-btn ${t1Done ? 'done' : ''}" onclick="openStudySparkTab('reels')">
            <div>
              <div style="font-size:13px;font-weight:800;">📱 5 स्टडी रील्स देखें</div>
              <div style="font-size:11.5px;color:#94a3b8;">प्रगति: ${Math.min(5, sp.todayReels)} / 5 कार्ड</div>
            </div>
            <span style="font-size:18px;">${t1Done ? '✅' : '▶️'}</span>
          </button>

          <button type="button" class="sp-task-btn ${t2Done ? 'done' : ''}" onclick="openStudySparkTab('rapid')">
            <div>
              <div style="font-size:13px;font-weight:800;">⚡ 60-सेकंड रैपिड खेल</div>
              <div style="font-size:11.5px;color:#94a3b8;">सर्वश्रेष्ठ: ${sp.rapidBestScore || 0} अंक</div>
            </div>
            <span style="font-size:18px;">${t2Done ? '✅' : '🎮'}</span>
          </button>

          <button type="button" class="sp-task-btn ${t3Done ? 'done' : ''}" onclick="openStudySparkTab('weak')">
            <div>
              <div style="font-size:13px;font-weight:800;">🎯 1 कमज़ोर प्रश्न सुधारें</div>
              <div style="font-size:11.5px;color:#94a3b8;">बाकी कमज़ोर प्रश्न: ${sp.weakPool.length}</div>
            </div>
            <span style="font-size:18px;">${t3Done ? '✅' : '🛠️'}</span>
          </button>
        </div>
      </div>
    `;
  }

  // 8. Main Study Spark View (5 Tabs: Reels | Rapid Fire | Weak Fixer | Weekly Card | Timer Guide)
  function viewStudySparkHub() {
    const sp = ensureSparkState();
    const lv = getLevelInfo(sp.xp || 0);
    const nextXpPct = lv.next
      ? Math.min(100, Math.round(((sp.xp - lv.cur.minXp) / (lv.next.minXp - lv.cur.minXp)) * 100))
      : 100;

    let tabBody = "";

    if (sparkTab === "reels") {
      if (!reelList.length) prepareReelFeed(reelFilter, reelFilter === "saved");
      const r = reelList[reelIdx] || { id: "empty", subLabel: "📚", tag: "", front: "सभी कार्ड तैयार हैं", back: "अगला विषय चुनें", hint: "" };
      const grad = REEL_GRADIENTS[reelIdx % REEL_GRADIENTS.length];
      const isMastered = !!sp.masteredReels[r.id];
      const isSaved = !!sp.bookmarkedReels[r.id];
      const filters = [
        ["all", "✨ सभी विषय"], ["geo", "🌍 भूगोल"], ["hist", "🏛️ इतिहास"],
        ["pol", "⚖️ राजनीति"], ["hin", "📖 हिंदी"], ["eng", "🔤 अंग्रेज़ी"],
        ["comp", "💻 कंप्यूटर"], ["saved", "🔖 दोबारा पढ़ें"]
      ];

      tabBody = `
        <div class="flex-row mb-12" style="gap:6px;overflow-x:auto;padding-bottom:4px;">
          ${filters.map(([k, lbl]) => `
            <button type="button" class="btn ${reelFilter === k ? 'btn-amber' : ''}" style="padding:5px 10px;font-size:12px;white-space:nowrap;" onclick="setSparkReelFilter('${k}')">${lbl}</button>
          `).join("")}
        </div>

        <div class="sp-reel-shell" style="background:${grad};" ontouchstart="onReelTouchStart(event)" ontouchend="onReelTouchEnd(event)">
          <div class="flex-between">
            <span class="badge badge-amber">${esc(r.subLabel)} • ${esc(r.tag)}</span>
            <span style="font-size:12px;font-weight:800;color:#e2e8f0;">रील ${reelIdx + 1} / ${reelList.length}</span>
          </div>

          <div class="sp-reel-card-body" onclick="revealSparkReel()" style="cursor:pointer;">
            <div style="font-size:12px;color:#bae6fd;font-weight:700;margin-bottom:8px;">📌 ${esc(r.hint || "30 सेकंड स्मार्ट तथ्य")}</div>
            <div style="font-size:20px;font-weight:900;line-height:1.5;color:#ffffff;white-space:pre-line;">
              ${esc(r.front)}
            </div>

            ${reelRevealed ? `
              <div class="sp-reel-ans-box" style="white-space:pre-line;">
                <strong style="color:#6ee7b7;">💡 सही उत्तर / मुख्य सार:</strong><br>${esc(r.back)}
              </div>
            ` : `
              <div style="margin-top:18px;display:inline-block;padding:8px 14px;border-radius:10px;background:rgba(255,255,255,0.14);font-size:13px;font-weight:800;color:#fde68a;">
                👆 उत्तर देखने के लिए कार्ड पर टैप करें
              </div>
            `}
          </div>

          <div class="sp-reel-actions">
            <div class="flex-row" style="gap:6px;">
              <button type="button" class="btn ${isMastered ? 'btn-green' : ''}" style="padding:6px 10px;font-size:12.5px;" onclick="toggleReelMastered('${r.id}')">${isMastered ? '❤️ याद हो गया' : '🤍 याद हुआ'}</button>
              <button type="button" class="btn ${isSaved ? 'btn-amber' : ''}" style="padding:6px 10px;font-size:12.5px;" onclick="toggleReelBookmark('${r.id}')">${isSaved ? '🔖 सेव है' : '🔖 बाद में'}</button>
              <button type="button" class="btn btn-primary" style="padding:6px 10px;font-size:12.5px;" onclick="speakCurrentSparkReel()">🔊 सुनें</button>
            </div>
            <div class="flex-row" style="gap:6px;">
              <button type="button" class="btn" style="padding:6px 10px;font-size:12.5px;" onclick="stepSparkReel(-1)">⬆️ पिछली</button>
              <button type="button" class="btn btn-amber" style="padding:6px 12px;font-size:12.5px;" onclick="stepSparkReel(1)">⬇️ अगली रील</button>
            </div>
          </div>
        </div>
        <div style="text-align:center;font-size:12px;color:#94a3b8;margin-top:8px;">👆 उँगली से ऊपर स्वाइप करें या 'अगली रील' दबाएँ • आज की रील्स: <strong>${sp.todayReels}</strong> (लक्ष्य: 5)</div>
      `;
    } else if (sparkTab === "rapid") {
      if (!rfState) {
        tabBody = `
          <div class="card" style="text-align:center;border:2px solid rgba(245,158,11,0.6);">
            <div style="font-size:44px;">⚡🎮🔥</div>
            <h2 style="color:#fde047;margin-top:6px;">60-सेकंड रैपिड फ़ायर चैलेंज</h2>
            <p style="font-size:13.5px;color:#cbd5e1;margin-top:6px;line-height:1.6;">
              आपके पास <strong>60 सेकंड</strong> और <strong>3 जीवन-रेखा (❤️❤️❤️)</strong> हैं। लगातार सही जवाब देने पर <strong>2x, 3x और 5x कॉम्बो स्कोर</strong> मिलेगा! गलत सवाल अपने-आप सुधार बॉक्स में सेव हो जाएँगे।
            </p>
            <div class="flex-row mt-12" style="justify-content:center;gap:8px;">
              <span class="badge badge-amber">🏆 सर्वश्रेष्ठ स्कोर: ${sp.rapidBestScore || 0} अंक</span>
              <span class="badge badge-green">🎮 कुल खेले गए खेल: ${sp.rapidGamesPlayed || 0}</span>
            </div>
            <div class="flex-row mt-12" style="justify-content:center;gap:8px;">
              <button type="button" class="btn btn-amber" style="padding:10px 18px;font-size:14.5px;" onclick="startRapidFireGame('all')">🚀 ऑल-सब्जेक्ट मिक्स खेल शुरू करें</button>
              <button type="button" class="btn btn-primary" onclick="startRapidFireGame('geo')">🌍 भूगोल रैपिड</button>
              <button type="button" class="btn btn-green" onclick="startRapidFireGame('comp')">💻 कंप्यूटर रैपिड</button>
            </div>
          </div>
        `;
      } else if (rfState.done) {
        tabBody = `
          <div class="card" style="text-align:center;border:2px solid #10b981;">
            <div style="font-size:44px;">${rfState.isNewRecord ? '🏆🎉🔥' : '⚡👏'}</div>
            <span class="badge ${rfState.isNewRecord ? 'badge-amber' : 'badge-green'}">${esc(rfState.endReason)} ${rfState.isNewRecord ? '• नया रिकॉर्ड!' : ''}</span>
            <h2 style="font-size:28px;color:#fde047;margin:10px 0 4px;">${rfState.score} अंक</h2>
            <div style="font-size:14px;color:#6ee7b7;font-weight:800;">+${rfState.earnedXp || 15} XP अर्जित किए!</div>
            <div class="m95-stats-grid mt-12">
              <div class="m95-stat"><div class="m95-stat-val" style="color:#6ee7b7;">${rfState.correctCnt}</div><div class="m95-stat-lbl">सही उत्तर</div></div>
              <div class="m95-stat"><div class="m95-stat-val" style="color:#fca5a5;">${rfState.wrongCnt}</div><div class="m95-stat-lbl">गलत उत्तर</div></div>
              <div class="m95-stat"><div class="m95-stat-val" style="color:#fde047;">${rfState.maxCombo}x</div><div class="m95-stat-lbl">अधिकतम कॉम्बो</div></div>
            </div>
            <div class="flex-row mt-12" style="justify-content:center;gap:8px;">
              <button type="button" class="btn btn-amber" onclick="startRapidFireGame('${rfState.subFilter}')">🔄 फिर से खेलें</button>
              ${rfState.wrongCnt > 0 ? `<button type="button" class="btn btn-primary" onclick="setStudySparkTab('weak')">🛠️ गलत सवाल अभी सुधारें</button>` : ""}
              <button type="button" class="btn btn-green" onclick="setStudySparkTab('weekly')">🏆 साप्ताहिक कार्ड देखें</button>
            </div>
          </div>
        `;
      } else {
        const q = rfState.deck[rfState.idx];
        const hearts = "❤️".repeat(Math.max(0, rfState.lives)) + "🖤".repeat(Math.max(0, 3 - rfState.lives));
        const mult = rfState.combo >= 8 ? 5 : (rfState.combo >= 5 ? 3 : (rfState.combo >= 3 ? 2 : 1));
        tabBody = `
          <div class="sp-rf-hud">
            <div style="font-size:18px;">${hearts}</div>
            <div id="spRfTimerNum" class="sp-rf-timer ${rfState.secsLeft <= 10 ? 'urgent' : ''}">${rfState.secsLeft}s</div>
            <div style="text-align:right;">
              <div style="font-size:16px;font-weight:900;color:#6ee7b7;">स्कोर: ${rfState.score}</div>
              <div style="font-size:11.5px;color:#fcd34d;font-weight:800;">कॉम्बो: ${rfState.combo} (${mult}x)</div>
            </div>
          </div>

          ${rfState.feedback ? `
            <div style="margin-bottom:10px;padding:8px 12px;border-radius:10px;font-size:13px;font-weight:800;background:${rfState.feedbackGood ? 'rgba(16,185,129,0.18)' : 'rgba(239,68,68,0.18)'};color:${rfState.feedbackGood ? '#6ee7b7' : '#fca5a5'};border:1px solid ${rfState.feedbackGood ? '#10b981' : '#ef4444'};">
              ${esc(rfState.feedback)}
            </div>
          ` : ""}

          <div class="card">
            <span class="badge badge-amber">${esc(q.subLabel)} • तेज़ जवाब दें</span>
            <div style="font-size:17.5px;font-weight:800;color:#fff;margin:10px 0 14px;line-height:1.45;">${esc(q.q)}</div>
            <div style="display:flex;flex-direction:column;gap:9px;">
              ${q.opts.map((o, oi) => `
                <button type="button" class="quiz-opt" onclick="answerRapidFire(${oi})">
                  <strong style="color:#fcd34d;margin-right:6px;">${["अ", "ब", "स", "द"][oi]}.</strong> ${esc(o)}
                </button>
              `).join("")}
            </div>
          </div>
        `;
      }
    } else if (sparkTab === "weak") {
      if (!weakFixCur) loadNextWeakFixQuestion();
      const q = weakFixCur;
      tabBody = q ? `
        <div class="card" style="border-color:rgba(56,189,248,0.55);">
          <div class="flex-between mb-12">
            <span class="badge ${q.fromWeak ? 'badge-amber' : 'badge-green'}">${q.fromWeak ? '🛠️ रैपिड खेल में गलत हुआ प्रश्न (' + sp.weakPool.length + ' बाकी)' : '🎯 दैनिक त्वरित सुधार प्रश्न'}</span>
            <span class="badge">${esc(q.subLabel)}</span>
          </div>
          <div style="font-size:17.5px;font-weight:800;color:#fff;margin-bottom:14px;line-height:1.5;">${esc(q.q)}</div>
          <div style="display:flex;flex-direction:column;gap:9px;">
            ${q.opts.map((o, oi) => {
              let cls = "quiz-opt";
              if (weakFixAnswered) {
                if (oi === q.ans) cls += " correct";
                else if (oi === weakFixPicked) cls += " wrong";
              }
              return `<button type="button" class="${cls}" onclick="answerWeakFix(${oi})" ${weakFixAnswered ? 'disabled' : ''}>${["अ", "ब", "स", "द"][oi]}. ${esc(o)}</button>`;
            }).join("")}
          </div>
          ${weakFixAnswered ? `
            <div class="qa-a mt-12">
              <strong>${weakFixPicked === q.ans ? '✅ बिल्कुल सही! आज का सुधार लक्ष्य पूरा!' : '❌ सही उत्तर: ' + esc(q.opts[q.ans])}</strong><br>
              ${esc(q.exp || "")}
            </div>
            <div class="mt-12" style="text-align:right;">
              <button type="button" class="btn btn-amber" onclick="nextWeakFixCard()">अगला प्रश्न सुधारें →</button>
            </div>
          ` : ""}
        </div>
      ` : `<div class="card">अभी कोई कमज़ोर प्रश्न बाकी नहीं है! 🎉</div>`;
    } else if (sparkTab === "weekly") {
      const wk = getWeeklyStatsSummary();
      tabBody = `
        <div class="card" style="border:2px solid rgba(251,191,36,0.65);">
          <div style="text-align:center;">
            <span class="badge badge-amber">🏆 साप्ताहिक पढ़ाई उपलब्धि कार्ड</span>
            <h2 style="color:#fff;margin-top:8px;">${lv.cur.icon} ${esc(lv.cur.name)} (${lv.cur.badge})</h2>
            <p style="font-size:13px;color:#cbd5e1;margin-top:4px;">हर रविवार अपना यह रिपोर्ट कार्ड डाउनलोड करके अपने भाई/परिवार को गर्व से दिखाएँ!</p>
          </div>
          <div class="m95-stats-grid mt-12">
            <div class="m95-stat"><div class="m95-stat-val" style="color:#fb923c;">🔥 ${sp.streak || 0}</div><div class="m95-stat-lbl">वर्तमान स्ट्रीक (दिन)</div></div>
            <div class="m95-stat"><div class="m95-stat-val" style="color:#38bdf8;">${wk.weekReels}</div><div class="m95-stat-lbl">इस सप्ताह रील्स</div></div>
            <div class="m95-stat"><div class="m95-stat-val" style="color:#a78bfa;">${sp.rapidBestScore || 0}</div><div class="m95-stat-lbl">रैपिड बेस्ट स्कोर</div></div>
            <div class="m95-stat"><div class="m95-stat-val" style="color:#6ee7b7;">${wk.activeDays}/7</div><div class="m95-stat-lbl">इस सप्ताह सक्रिय दिन</div></div>
          </div>
          <div class="flex-row mt-12" style="justify-content:center;gap:8px;">
            <button type="button" class="btn btn-green" onclick="exportWeeklySparkCardHD(false)">🖼️ HD साप्ताहिक कार्ड सेव करें</button>
            <button type="button" class="btn btn-amber" onclick="exportWeeklySparkCardHD(true)">📤 परिवार के साथ शेयर करें</button>
          </div>
          <div id="spWeeklyMsg" style="text-align:center;font-size:12.5px;color:#6ee7b7;font-weight:700;margin-top:8px;"></div>
        </div>
      `;
    } else if (sparkTab === "timer") {
      tabBody = `
        <div class="card mb-12" style="border-color:rgba(16,185,129,0.55);">
          <div class="card-title" style="color:#6ee7b7;">📱 रेडमी 9ए / एंड्रॉइड फ़ोन में इंस्टाग्राम व स्नैपचैट पर 30-मिनट टाइमर कैसे लगाएँ?</div>
          <p style="font-size:13px;color:#cbd5e1;margin-top:6px;line-height:1.6;">
            पूरी तरह फ़ोन छीनने से चिड़चिड़ापन होता है। सबसे अच्छा तरीका है आपसी सहमति से सोशल मीडिया के लिए दिन में <strong>30 मिनट की सीमा</strong> तय करना—समय पूरा होते ही ऐप अपने-आप ग्रे (बंद) हो जाएगा:
          </p>
          <div class="qa-item mt-12">
            <div class="qa-q">कदम 1: फ़ोन की Settings (सेटिंग्स) खोलें</div>
            <div class="qa-a">नीचे स्क्रॉल करके <strong>Digital Wellbeing &amp; parental controls</strong> (डिजिटल वेलबीइंग) पर टैप करें।</div>
          </div>
          <div class="qa-item">
            <div class="qa-q">कदम 2: Dashboard (डैशबोर्ड) खोलें</div>
            <div class="qa-a">यहाँ दिखेगा कि आज किस ऐप पर कितना समय गया। सूची में <strong>Instagram</strong> और <strong>Snapchat</strong> खोजें।</div>
          </div>
          <div class="qa-item">
            <div class="qa-q">कदम 3: App Timer (ऐप टाइमर) सेट करें</div>
            <div class="qa-a">ऐप के सामने बने रेतघड़ी (⏳) आइकन पर टैप करें और समय <strong>0 घंटे 30 मिनट</strong> चुनकर OK दबा दें।</div>
          </div>
          <div class="qa-item">
            <div class="qa-q">कदम 4: सकारात्मक इनाम नियम अपनाएँ</div>
            <div class="qa-a">तय करें कि पहले AASHENEE के <strong>आज के 3 छोटे काम</strong> (15 मिनट) पूरे होंगे, उसके बाद ही मनोरंजन वाले ऐप खुलेंगे—और 7 दिन की स्ट्रीक पूरी होने पर परिवार की तरफ़ से छोटा-सा पसंद का इनाम मिलेगा!</div>
          </div>
        </div>
      `;
    }

    return `
      <div class="hero-banner" style="border-color:rgba(251,191,36,0.65);background:linear-gradient(135deg,#1f113d,#0c1e3e,#261604);">
        <div class="flex-between">
          <div>
            <span class="badge badge-amber">🔥 स्टडी स्पार्क • पढ़ाई को खेल व आदत बनाएँ</span>
            <h1 style="margin-top:6px;">🔥 स्टडी रील्स, स्ट्रीक व 60-सेकंड रैपिड फ़ायर</h1>
            <p>रोचक 30-सेकंड रील्स स्वाइप करें, स्ट्रीक जलाएँ, 60-सेकंड खेल में रिकॉर्ड तोड़ें और हर रविवार अपना उपलब्धि कार्ड पाएँ।</p>
          </div>
        </div>
        <div class="flex-row mt-12" style="gap:8px;flex-wrap:wrap;">
          <span class="sp-pill fire">🔥 ${sp.streak || 0} दिन स्ट्रीक</span>
          <span class="sp-pill">🛡️ ${sp.shields || 0} बचाव कवच</span>
          <span class="sp-pill lvl">${lv.cur.icon} ${esc(lv.cur.name)} • ${sp.xp || 0} XP</span>
        </div>
        <div style="margin-top:10px;">
          <div class="flex-between" style="font-size:12px;color:#cbd5e1;">
            <span>अगले स्तर की प्रगति</span>
            <strong>${lv.next ? (lv.next.icon + " " + lv.next.name + " (" + lv.next.minXp + " XP)") : "🏆 सर्वोच्च स्तर प्राप्त!"}</strong>
          </div>
          <div class="progress-bar-wrap"><div class="progress-bar-fill" style="width:${nextXpPct}%"></div></div>
        </div>
      </div>

      <div class="tabs">
        <button type="button" class="tab-btn ${sparkTab==='reels'?'active':''}" onclick="setStudySparkTab('reels')">📱 स्टडी रील्स</button>
        <button type="button" class="tab-btn ${sparkTab==='rapid'?'active':''}" onclick="setStudySparkTab('rapid')">⚡ 60s रैपिड खेल</button>
        <button type="button" class="tab-btn ${sparkTab==='weak'?'active':''}" onclick="setStudySparkTab('weak')">🛠️ प्रश्न सुधार (${sp.weakPool.length})</button>
        <button type="button" class="tab-btn ${sparkTab==='weekly'?'active':''}" onclick="setStudySparkTab('weekly')">🏆 साप्ताहिक कार्ड</button>
        <button type="button" class="tab-btn ${sparkTab==='timer'?'active':''}" onclick="setStudySparkTab('timer')">⏳ ऐप टाइमर गाइड</button>
      </div>

      ${tabBody}
    `;
  }

  // 9. Inject "आज के 3 छोटे काम + स्ट्रीक" cleanly at top of Home Dashboard
  const origViewHomeSpark = (typeof window.viewHome === "function") ? window.viewHome : null;
  if (origViewHomeSpark) {
    window.viewHome = function () {
      let htmlOut = origViewHomeSpark();
      const searchMarker = '<div class="search-panel">';
      const pos = htmlOut.indexOf(searchMarker);
      const widget = renderHomeSparkWidget();
      if (pos !== -1) {
        htmlOut = htmlOut.slice(0, pos) + widget + htmlOut.slice(pos);
      } else {
        htmlOut = widget + htmlOut;
      }
      return htmlOut;
    };
  }

  // 10. Safely hook into renderApp() router (with automatic timer cleanup when leaving)
  const origRenderAppSpark = (typeof window.renderApp === "function") ? window.renderApp : null;
  if (origRenderAppSpark) {
    window.renderApp = function () {
      const cur = (typeof navStack !== "undefined" && navStack.length) ? navStack[navStack.length - 1] : null;
      if (!cur || cur.view !== "study_spark" || sparkTab !== "rapid") {
        clearRapidTimer();
      }
      if (cur && cur.view === "study_spark") {
        if (typeof renderChrome === "function") renderChrome();
        if (typeof stopVpTimer === "function") stopVpTimer();
        if (typeof clearVpAutoTimers === "function") clearVpAutoTimers();
        if (typeof stopUniversalSpeech === "function") stopUniversalSpeech();

        const el = document.getElementById("appView");
        if (el) {
          el.innerHTML = viewStudySparkHub() + `
            <footer class="app-footer">
              <div class="flex-row" style="justify-content:center;margin-bottom:6px;">
                <img src="${typeof AASHENEE_LOGO_URI !== 'undefined' ? AASHENEE_LOGO_URI : './icon-192.png'}" alt="AASHENEE" style="width:20px;height:20px;border-radius:5px;">
                <strong>AASHENEE</strong> • निर्माता एवं डेवलपर: <strong>DHARMENDRA SINGH MARKO</strong> • 100% मौलिक एवं कॉपीराइट-मुक्त
              </div>
              <div>
                <button type="button" class="link-btn" onclick="goRoot('legal')">📜 नियम, शर्तें व गोपनीयता नीति</button> •
                <button type="button" class="link-btn" onclick="goRoot('profile')">👤 प्रोफाइल व लोगो</button> •
                <button type="button" class="link-btn" onclick="logoutAccount()">🚪 खाता बदलें</button>
              </div>
            </footer>
          `;
        }
        document.body.classList.toggle("in-active-test", false);
        if (typeof attachSectionSpeakers === "function") attachSectionSpeakers();
        if (typeof applyBilingualSubtitles === "function") applyBilingualSubtitles();
        return;
      }
      return origRenderAppSpark();
    };
  }
})();
