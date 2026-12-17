/* ================= AASHENEE v4.7: FULL-SCREEN AUTO-VOICE STUDY REELS + CINEMATIC MUSIC + STREAK + 60s RAPID FIRE ================= */
(function () {
  // 1. Register Sidebar Menu Item cleanly (right after Home)
  if (typeof MENU_ITEMS !== "undefined" && Array.isArray(MENU_ITEMS)) {
    if (!MENU_ITEMS.some(m => m.id === "study_spark")) {
      MENU_ITEMS.splice(1, 0, {
        id: "study_spark",
        icon: "🎬",
        label: "फुल-स्क्रीन स्टडी रील्स, स्ट्रीक व खेल"
      });
    } else {
      const it = MENU_ITEMS.find(m => m.id === "study_spark");
      if (it) { it.icon = "🎬"; it.label = "फुल-स्क्रीन स्टडी रील्स, स्ट्रीक व खेल"; }
    }
  }

  // 2. Inject Scoped Professional Full-Screen Reels & Spark CSS
  const oldStyle = document.getElementById("studySparkStyles");
  if (oldStyle) oldStyle.remove();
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
      display: flex; flex-wrap: wrap; gap: 8px;
      align-items: center; justify-content: space-between;
      padding-bottom: 10px;
      border-bottom: 1px dashed rgba(251, 191, 36, 0.35);
      margin-bottom: 10px;
    }
    .sp-pill {
      display: inline-flex; align-items: center; gap: 5px;
      padding: 4px 10px; border-radius: 999px;
      font-size: 12px; font-weight: 800;
      background: rgba(15, 23, 42, 0.85);
      border: 1px solid rgba(56, 189, 248, 0.45);
      color: #fff;
    }
    .sp-pill.fire { background: linear-gradient(135deg, #ea580c, #f59e0b); border-color: #fde047; color: #1c0f00; }
    .sp-pill.lvl { background: rgba(124, 58, 237, 0.28); border-color: #a78bfa; color: #ede9fe; }
    .sp-tasks-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(185px, 1fr)); gap: 8px; }
    .sp-task-btn {
      display: flex; align-items: center; justify-content: space-between; gap: 8px;
      width: 100%; text-align: left; padding: 10px 11px; border-radius: 12px;
      border: 1.5px solid rgba(56, 189, 248, 0.38); background: rgba(8, 17, 36, 0.88);
      color: #f8fafc; cursor: pointer; font-family: inherit;
    }
    .sp-task-btn.done { border-color: #10b981; background: rgba(6, 78, 59, 0.35); }
    .sp-rf-hud {
      display: flex; flex-wrap: wrap; gap: 8px; align-items: center; justify-content: space-between;
      background: linear-gradient(135deg, #170d2e, #0d1d3d);
      border: 1.5px solid rgba(245, 158, 11, 0.6); border-radius: 14px;
      padding: 10px 14px; margin-bottom: 12px;
    }
    .sp-rf-timer { font-size: 24px; font-weight: 900; font-family: monospace; color: #fde047; }
    .sp-rf-timer.urgent { color: #f87171; }
    .sp-toast {
      position: fixed; bottom: 26px; left: 50%; transform: translateX(-50%);
      z-index: 10050; background: linear-gradient(135deg, #065f46, #047857);
      color: #ffffff; border: 2px solid #6ee7b7; border-radius: 14px;
      padding: 10px 16px; font-size: 13.5px; font-weight: 800;
      box-shadow: 0 10px 28px rgba(0, 0, 0, 0.55); max-width: 92vw; text-align: center;
      pointer-events: none;
    }

    /* ===== TRUE FULL-SCREEN INSTAGRAM-STYLE REELS OVERLAY ===== */
    #fsReelsOverlay {
      position: fixed; inset: 0; width: 100vw; height: 100dvh; height: 100vh;
      z-index: 9800; background: #040712; display: none; flex-direction: column;
      overflow: hidden; overscroll-behavior: contain; touch-action: none;
      font-family: inherit; color: #ffffff;
    }
    #fsReelsOverlay.open { display: flex; }
    .fsr-top-bar {
      position: relative; z-index: 5;
      display: flex; align-items: center; justify-content: space-between; gap: 8px;
      padding: max(10px, env(safe-area-inset-top)) 12px 8px;
      background: linear-gradient(180deg, rgba(4,7,18,0.88) 0%, rgba(4,7,18,0) 100%);
    }
    .fsr-close-btn {
      width: 36px; height: 36px; border-radius: 50%; border: 1.5px solid rgba(255,255,255,0.28);
      background: rgba(15,23,42,0.72); color: #fff; font-size: 16px; font-weight: 900;
      cursor: pointer; display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0;
    }
    .fsr-chap-pill {
      flex: 1; min-width: 0; display: inline-flex; align-items: center; justify-content: center; gap: 6px;
      padding: 7px 12px; border-radius: 999px;
      background: rgba(15,23,42,0.76); border: 1px solid rgba(251,191,36,0.55);
      color: #fde68a; font-size: 12.2px; font-weight: 800; cursor: pointer;
      white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    }
    .fsr-prog-line {
      height: 3px; width: 100%; background: rgba(255,255,255,0.14); flex-shrink: 0;
    }
    .fsr-prog-fill {
      height: 100%; background: linear-gradient(90deg, #38bdf8, #fbbf24, #10b981);
      transition: width 0.25s ease;
    }
    .fsr-stage {
      position: relative; flex: 1; width: 100%; overflow: hidden;
      display: flex; flex-direction: column;
    }
    .fsr-slide {
      position: relative; flex: 1; width: 100%; height: 100%;
      padding: 10px 66px 14px 14px;
      display: flex; flex-direction: column; justify-content: space-between;
      overflow-y: auto; -webkit-overflow-scrolling: touch;
      will-change: transform, opacity;
      transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.22s ease;
    }
    .fsr-slide.anim-up { transform: translateY(-34px); opacity: 0.25; }
    .fsr-slide.anim-down { transform: translateY(34px); opacity: 0.25; }
    .fsr-slide.anim-shake { animation: fsrShake 0.32s ease; }
    @keyframes fsrShake {
      0%, 100% { transform: translateY(0); }
      30% { transform: translateY(-10px); }
      65% { transform: translateY(4px); }
    }
    .fsr-meta-tags {
      display: flex; flex-wrap: wrap; gap: 6px; align-items: center; margin-bottom: 10px;
    }
    .fsr-q-box {
      font-size: 18px; font-weight: 900; line-height: 1.5; color: #ffffff;
      text-shadow: 0 2px 10px rgba(0,0,0,0.45);
      margin-bottom: 12px;
    }
    .fsr-opts {
      display: flex; flex-direction: column; gap: 9px;
    }
    .fsr-opt {
      width: 100%; text-align: left; padding: 11px 13px; border-radius: 13px;
      border: 1.5px solid rgba(255,255,255,0.24);
      background: rgba(8, 14, 30, 0.62);
      color: #f8fafc; font-size: 14px; font-weight: 700; line-height: 1.45;
      cursor: pointer; font-family: inherit;
      transition: transform 0.1s ease, background 0.18s ease, border-color 0.18s ease;
      white-space: pre-line;
    }
    .fsr-opt:active { transform: scale(0.985); }
    .fsr-opt.big-opt { font-size: 12.8px; padding: 9px 11px; line-height: 1.45; }
    .fsr-opt.ok { background: rgba(6, 95, 70, 0.85); border-color: #34d399; color: #ecfdf5; }
    .fsr-opt.bad { background: rgba(153, 27, 27, 0.85); border-color: #f87171; color: #fef2f2; }
    .fsr-explain {
      margin-top: 12px; padding: 12px 13px; border-radius: 14px;
      background: rgba(5, 10, 24, 0.84); border: 1.5px solid rgba(251, 191, 36, 0.65);
      font-size: 13.4px; line-height: 1.6; color: #fef3c7; white-space: pre-line;
    }
    .fsr-swipe-cue {
      margin-top: 14px; text-align: center; padding: 8px 10px; border-radius: 999px;
      background: rgba(16, 185, 129, 0.22); border: 1px solid rgba(52, 211, 153, 0.65);
      color: #a7f3d0; font-size: 12.5px; font-weight: 800;
      animation: fsrFloatUp 1.4s ease-in-out infinite;
    }
    .fsr-lock-cue {
      margin-top: 14px; text-align: center; padding: 7px 10px; border-radius: 999px;
      background: rgba(15, 23, 42, 0.55); border: 1px dashed rgba(255, 255, 255, 0.25);
      color: #cbd5e1; font-size: 11.8px; font-weight: 700;
    }
    @keyframes fsrFloatUp {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-5px); }
    }

    /* Right-side Instagram-style vertical icon rail */
    .fsr-rail {
      position: absolute; right: 8px; bottom: 26px; z-index: 6;
      display: flex; flex-direction: column; gap: 14px; align-items: center;
    }
    .fsr-rail-btn {
      display: flex; flex-direction: column; align-items: center; gap: 3px;
      background: none; border: none; color: #ffffff; cursor: pointer;
      font-family: inherit; padding: 0;
    }
    .fsr-rail-ico {
      width: 44px; height: 44px; border-radius: 50%;
      background: rgba(8, 15, 32, 0.72); border: 1.5px solid rgba(255,255,255,0.28);
      display: flex; align-items: center; justify-content: center;
      font-size: 20px; box-shadow: 0 4px 12px rgba(0,0,0,0.4);
      transition: transform 0.14s ease, background 0.18s ease;
    }
    .fsr-rail-btn:active .fsr-rail-ico { transform: scale(1.16); }
    .fsr-rail-btn.liked .fsr-rail-ico { background: rgba(225, 29, 72, 0.85); border-color: #fda4af; }
    .fsr-rail-btn.active-on .fsr-rail-ico { background: rgba(16, 185, 129, 0.72); border-color: #6ee7b7; }
    .fsr-rail-lbl {
      font-size: 10px; font-weight: 800; color: #f1f5f9;
      text-shadow: 0 1px 4px rgba(0,0,0,0.85);
    }

    /* Chapter Picker Sheet inside Full-Screen Reels */
    #fsrChapSheet {
      position: fixed; inset: 0; z-index: 9920;
      background: rgba(4, 7, 18, 0.82); display: none;
      align-items: flex-end; justify-content: center;
    }
    #fsrChapSheet.open { display: flex; }
    .fsr-sheet-box {
      width: 100%; max-width: 560px; max-height: 76vh;
      background: #0b152a; border-top: 2px solid #fbbf24;
      border-radius: 20px 20px 0 0; padding: 14px;
      display: flex; flex-direction: column; overflow: hidden;
    }
    .fsr-sheet-list {
      overflow-y: auto; margin-top: 10px; display: flex; flex-direction: column; gap: 7px;
      padding-bottom: 14px;
    }
    .fsr-chap-row {
      width: 100%; text-align: left; padding: 10px 12px; border-radius: 12px;
      border: 1px solid rgba(56,189,248,0.28); background: rgba(15,23,42,0.88);
      color: #f8fafc; font-size: 13px; font-weight: 700; cursor: pointer;
      display: flex; align-items: center; justify-content: space-between; gap: 8px;
    }
    .fsr-chap-row.cur { border-color: #fbbf24; background: rgba(245,158,11,0.18); color: #fde68a; }
  `;
  document.head.appendChild(st);

  // 3. Levels, Gradients & State
  const SPARK_LEVELS = [
    { minXp: 0,    name: "शुरुआत",        icon: "🌱", badge: "Level 1" },
    { minXp: 150,  name: "तेज़ विद्यार्थी",  icon: "⚡", badge: "Level 2" },
    { minXp: 400,  name: "कक्षा स्टार",     icon: "🌟", badge: "Level 3" },
    { minXp: 800,  name: "ज़िला टॉपर",     icon: "🏅", badge: "Level 4" },
    { minXp: 1500, name: "बोर्ड चैंपियन",   icon: "🏆", badge: "Level 5" }
  ];

  const REEL_GRADIENTS = [
    "linear-gradient(160deg, #17133b 0%, #241d5c 48%, #090f24 100%)",
    "linear-gradient(160deg, #063b33 0%, #0d5c55 50%, #071f33 100%)",
    "linear-gradient(160deg, #3b135c 0%, #581c5f 48%, #130f2c 100%)",
    "linear-gradient(160deg, #4a1d0b 0%, #732c11 45%, #161110 100%)",
    "linear-gradient(160deg, #0a3454 0%, #154285 50%, #0a1024 100%)",
    "linear-gradient(160deg, #5c1033 0%, #7a1847 45%, #170d26 100%)"
  ];

  const REEL_BOOKS = [
    { id: "geo",  icon: "🌍", name: "भूगोल (Geography)",        sub: "सभी 28 अध्याय • खण्ड अ, ब व स" },
    { id: "hist", icon: "🏛️", name: "इतिहास (History)",          sub: "सभी 9 अध्याय • बोर्ड पैटर्न" },
    { id: "pol",  icon: "⚖️", name: "राजनीति विज्ञान (Pol.Sci)", sub: "सभी 7 अध्याय • बोर्ड पैटर्न" },
    { id: "hin",  icon: "📖", name: "हिंदी (Hindi)",             sub: "सभी 7 अध्याय • आरोह व वितान" },
    { id: "eng",  icon: "🔤", name: "अंग्रेज़ी (English)",        sub: "सभी 6 अध्याय • Flamingo/Vistas" },
    { id: "comp", icon: "💻", name: "कंप्यूटर कोर्स (A to Z)",   sub: "सभी 12 अध्याय • Windows/Linux" }
  ];

  function getTodayISO() {
    const d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }

  function daysBetweenISO(isoA, isoB) {
    if (!isoA || !isoB) return 999;
    return Math.round((new Date(isoB + "T00:00:00").getTime() - new Date(isoA + "T00:00:00").getTime()) / 86400000);
  }

  function getLevelInfo(xp) {
    let cur = SPARK_LEVELS[0], next = SPARK_LEVELS[1];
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
        streak: 0, bestStreak: 0, shields: 1, xp: 0,
        lastActiveDate: "", todayDate: "",
        todayReels: 0, todayRapid: 0, todayWeakFixed: 0, todayCelebrated: false,
        likedReels: {}, savedReels: [], bookProgress: {},
        weakPool: [], rapidBestScore: 0, rapidGamesPlayed: 0,
        weeklyLog: {}, reelsMusicOn: true, reelsVoiceOn: true
      };
    }
    const sp = state.studySpark;
    const today = getTodayISO();
    if (sp.todayDate !== today) {
      if (sp.lastActiveDate) {
        const gap = daysBetweenISO(sp.lastActiveDate, today);
        if (gap === 2 && sp.streak > 0) {
          if (sp.shields > 0) sp.shields -= 1;
          else sp.streak = 0;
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
    if (!sp.likedReels || typeof sp.likedReels !== "object") sp.likedReels = {};
    if (!Array.isArray(sp.savedReels)) sp.savedReels = [];
    if (!sp.bookProgress || typeof sp.bookProgress !== "object") sp.bookProgress = {};
    if (!Array.isArray(sp.weakPool)) sp.weakPool = [];
    if (!sp.weeklyLog || typeof sp.weeklyLog !== "object") sp.weeklyLog = {};
    if (typeof sp.reelsMusicOn === "undefined") sp.reelsMusicOn = true;
    if (typeof sp.reelsVoiceOn === "undefined") sp.reelsVoiceOn = true;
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
    setTimeout(() => { if (div && div.parentNode) div.remove(); }, 3000);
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
        osc.frequency.exponentialRampToValueAtTime(145, now + 0.13);
      }
      g.gain.setValueAtTime(0.001, now);
      g.gain.exponentialRampToValueAtTime(0.10, now + 0.02);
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

    const hitMinToday = (sp.todayReels >= 5 || sp.todayRapid >= 1 || sp.todayWeakFixed >= 1);
    if (hitMinToday && sp.lastActiveDate !== today) {
      const gap = sp.lastActiveDate ? daysBetweenISO(sp.lastActiveDate, today) : 1;
      sp.streak = (!sp.lastActiveDate || gap <= 2) ? ((sp.streak || 0) + 1) : 1;
      sp.lastActiveDate = today;
      if (sp.streak > (sp.bestStreak || 0)) sp.bestStreak = sp.streak;
      if (sp.streak % 3 === 0 && sp.shields < 3) {
        sp.shields += 1;
        showSparkToast("🔥 " + sp.streak + " दिन की स्ट्रीक! आपको 1 नया 🛡️ बचाव कवच मिला!");
      } else {
        showSparkToast("🔥 आज की पढ़ाई स्ट्रीक जल गई! लगातार दिन: " + sp.streak);
      }
      playSparkTone("win");
    }

    if (!sp.todayCelebrated && sp.todayReels >= 5 && sp.todayRapid >= 1 && sp.todayWeakFixed >= 1) {
      sp.todayCelebrated = true;
      sp.xp += 30;
      sp.weeklyLog[today].xp += 30;
      showSparkToast("🎉 वाह! आज के तीनों छोटे लक्ष्य पूरे! +30 बोनस XP मिले!");
      playSparkTone("win");
    }

    const keys = Object.keys(sp.weeklyLog).sort();
    while (keys.length > 21) delete sp.weeklyLog[keys.shift()];
    if (typeof saveState === "function") saveState();
  }

  // =========================================================================
  // 4. 100% OFFLINE CINEMATIC MOTIVATIONAL MOVIE-STYLE MUSIC ENGINE (0 KB!)
  //    Soft inspiring piano + warm cinematic string pad + Smart Auto-Ducking!
  // =========================================================================
  const _cinematicMusic = {
    ctx: null,
    masterGain: null,
    running: false,
    stepTimer: null,
    duckTimer: null,
    stepIdx: 0,
    // Inspiring movie score progression: Cmaj7 -> Gsus -> Am7 -> Fmaj7 (uplifting & calm!)
    chords: [
      { bass: 130.81, pad: [261.63, 329.63, 392.00], arp: [523.25, 659.25, 783.99, 659.25] }, // C major
      { bass: 98.00,  pad: [246.94, 293.66, 392.00], arp: [493.88, 587.33, 783.99, 587.33] }, // G major
      { bass: 110.00, pad: [261.63, 329.63, 440.00], arp: [523.25, 659.25, 880.00, 659.25] }, // A minor
      { bass: 87.31,  pad: [261.63, 349.23, 440.00], arp: [523.25, 698.46, 880.00, 698.46] }  // F major
    ]
  };

  function isAppSpeakingNow() {
    try {
      if (typeof univSpeakActive !== "undefined" && univSpeakActive) return true;
      if ("speechSynthesis" in window && window.speechSynthesis.speaking) return true;
    } catch (e) {}
    return false;
  }

  function playSoftNote(ctx, dest, freq, type, startTime, dur, peakGain) {
    try {
      const osc = ctx.createOscillator();
      const flt = ctx.createBiquadFilter();
      const g = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, startTime);
      flt.type = "lowpass";
      flt.frequency.setValueAtTime(type === "sine" ? 1400 : 1100, startTime);
      g.gain.setValueAtTime(0.0001, startTime);
      g.gain.linearRampToValueAtTime(peakGain, startTime + Math.min(0.18, dur * 0.25));
      g.gain.exponentialRampToValueAtTime(0.0001, startTime + dur);
      osc.connect(flt);
      flt.connect(g);
      g.connect(dest);
      osc.start(startTime);
      osc.stop(startTime + dur + 0.05);
    } catch (e) {}
  }

  function startCinematicMusic() {
    const sp = ensureSparkState();
    if (!sp.reelsMusicOn) return;
    if (_cinematicMusic.running) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!_cinematicMusic.ctx) {
        _cinematicMusic.ctx = new AC();
        _cinematicMusic.masterGain = _cinematicMusic.ctx.createGain();
        _cinematicMusic.masterGain.gain.setValueAtTime(0.05, _cinematicMusic.ctx.currentTime);
        _cinematicMusic.masterGain.connect(_cinematicMusic.ctx.destination);
      }
      if (_cinematicMusic.ctx.state === "suspended") {
        _cinematicMusic.ctx.resume().catch(() => {});
      }
      _cinematicMusic.running = true;

      const tickBar = () => {
        if (!_cinematicMusic.running || !_cinematicMusic.ctx) return;
        const ctx = _cinematicMusic.ctx;
        const dest = _cinematicMusic.masterGain;
        const now = ctx.currentTime + 0.04;
        const ch = _cinematicMusic.chords[_cinematicMusic.stepIdx % _cinematicMusic.chords.length];
        _cinematicMusic.stepIdx++;

        // Warm cinematic low bass & lush string pad (3.2 seconds)
        playSoftNote(ctx, dest, ch.bass, "sine", now, 3.1, 0.26);
        ch.pad.forEach(f => playSoftNote(ctx, dest, f, "triangle", now, 3.0, 0.075));

        // Gentle inspirational piano-bell arpeggio (4 notes across bar)
        ch.arp.forEach((f, idx) => {
          playSoftNote(ctx, dest, f, "sine", now + idx * 0.78, 1.05, 0.095);
        });
      };

      tickBar();
      _cinematicMusic.stepTimer = setInterval(tickBar, 3150);

      // Smart Auto-Ducking: Whisper-soft during voice narration, gentle swell during silence!
      _cinematicMusic.duckTimer = setInterval(() => {
        if (!_cinematicMusic.running || !_cinematicMusic.ctx || !_cinematicMusic.masterGain) return;
        const target = isAppSpeakingNow() ? 0.032 : 0.16;
        try {
          _cinematicMusic.masterGain.gain.setTargetAtTime(target, _cinematicMusic.ctx.currentTime, 0.16);
        } catch (e) {}
      }, 180);
    } catch (e) {}
  }

  function stopCinematicMusic() {
    _cinematicMusic.running = false;
    if (_cinematicMusic.stepTimer) { clearInterval(_cinematicMusic.stepTimer); _cinematicMusic.stepTimer = null; }
    if (_cinematicMusic.duckTimer) { clearInterval(_cinematicMusic.duckTimer); _cinematicMusic.duckTimer = null; }
    try {
      if (_cinematicMusic.masterGain && _cinematicMusic.ctx) {
        _cinematicMusic.masterGain.gain.setTargetAtTime(0.0001, _cinematicMusic.ctx.currentTime, 0.08);
      }
    } catch (e) {}
  }

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stopCinematicMusic();
  });

  // =========================================================================
  // 5. FULL-SCREEN BOOK-WISE CHAPTER 1 -> LAST TWISTED ANNUAL EXAM REELS ENGINE
  // =========================================================================
  const _fsr = {
    open: false,
    bookId: "geo",
    bookName: "भूगोल",
    bookIcon: "🌍",
    chapters: [],     // List of chapters for selected book
    chapIdx: 0,       // Current chapter index (0 .. chapters.length - 1)
    cards: [],        // Twisted annual-exam question cards + end-of-chapter celebration card
    cardIdx: 0,       // Current card index inside chapter
    answeredMap: {},  // { cardIdx: { pickedIdx, isCorrect } }
    chapCorrect: 0,
    chapTotal: 0,
    speakDebounce: null,
    touchStartY: 0,
    touchStartX: 0,
    wheelLockTs: 0,
    savedMode: false
  };

  function getBookChaptersList(bookId) {
    if (bookId === "comp") {
      const chaps = (window.AASHENEE_COMPUTER_DATA && window.AASHENEE_COMPUTER_DATA.chapters) || [];
      return chaps.map((c, idx) => ({
        uid: "comp_" + c.no,
        chapNo: c.no,
        shortTitle: c.titleHi,
        title: "अध्याय " + c.no + ": " + c.titleHi,
        rawComp: c
      }));
    }
    if (typeof getVarshikCatalog === "function") {
      const all = getVarshikCatalog();
      return all.filter(c => c.subId === bookId);
    }
    return [];
  }

  function buildTwistedChapterReelCards(bookId, chapObj, chapIdx) {
    const cards = [];
    const seed = (chapIdx + 1) * 97 + (Date.now() % 1000) + bookId.charCodeAt(0) * 13;

    if (bookId === "comp") {
      const bank = (window.AASHENEE_COMPUTER_DATA && window.AASHENEE_COMPUTER_DATA.quizBank) || [];
      const chQs = bank.filter(q => q.ch === chapObj.chapNo);
      // 1. Direct MCQ + Blank + TF twists for Computer Chapter
      chQs.forEach((q, i) => {
        cards.push({
          uid: "comp_" + chapObj.chapNo + "_mcq_" + i,
          kind: "सही विकल्प (MCQ)",
          marks: 1,
          isBig: false,
          chap: chapObj.shortTitle,
          q: q.qHi + "\n(" + q.qEn + ")",
          speakQ: "सही विकल्प चुनिए। " + q.qHi,
          opts: q.opts.slice(),
          ansIdx: q.ans,
          ansText: q.opts[q.ans],
          explain: q.expHi + "\n(" + q.expEn + ")"
        });
      });
      // Also convert chapter Q&As into comprehension questions
      const rawCh = chapObj.rawComp;
      if (rawCh && Array.isArray(rawCh.qa)) {
        rawCh.qa.forEach((qa, qi) => {
          const otherAns = (window.AASHENEE_COMPUTER_DATA.chapters || [])
            .filter(c => c.no !== rawCh.no)
            .flatMap(c => (c.qa || []).map(x => x.aHi))
            .slice(0, 3);
          while (otherAns.length < 3) otherAns.push("यह कथन इस कंप्यूटर अध्याय से संबंधित नहीं है।");
          const opts = [qa.aHi, otherAns[0], otherAns[1], otherAns[2]];
          const rot = (qi + chapObj.chapNo) % 4;
          const shOpts = opts.slice(rot).concat(opts.slice(0, rot));
          cards.push({
            uid: "comp_" + chapObj.chapNo + "_qa_" + qi,
            kind: "लघु उत्तरीय (3 अंक)",
            marks: 3,
            isBig: true,
            chap: chapObj.shortTitle,
            q: qa.qHi + "\n(" + qa.qEn + ")",
            speakQ: "महत्वपूर्ण प्रश्न। " + qa.qHi + " नीचे दिए गए चार उत्तरों में से सही उत्तर चुनिए।",
            opts: shOpts,
            ansIdx: shOpts.indexOf(qa.aHi),
            ansText: qa.aHi,
            explain: qa.aHi + "\n(" + qa.aEn + ")"
          });
        });
      }
    } else if (typeof buildAutoVoiceQuestions === "function") {
      // Generates ALL twisted Annual Exam formats for this exact chapter!
      // (सही विकल्प, रिक्त स्थान, सत्य/असत्य, सही जोड़ी, एक शब्द/वाक्य, 2/3/4 अंक बोर्ड प्रश्न)
      const qs = buildAutoVoiceQuestions(bookId, "mix", seed, [chapObj]) || [];
      qs.forEach((q, i) => {
        cards.push({
          uid: bookId + "_c" + chapObj.chapNo + "_q" + i + "_" + String(q.q || "").slice(0, 18),
          kind: q.kind || "बोर्ड प्रश्न",
          marks: q.marks || 1,
          isBig: !!q.isBig,
          chap: q.chap || chapObj.shortTitle,
          q: q.q,
          speakQ: q.speakQ || q.q,
          opts: q.opts || [],
          ansIdx: q.ansIdx,
          ansText: q.ansText || ((q.opts && q.opts[q.ansIdx]) || ""),
          explain: q.deepExplain || q.ansText || ""
        });
      });
    }

    // Add End-of-Chapter Celebration Reel Card at the very end
    cards.push({
      isCelebration: true,
      uid: "celeb_" + bookId + "_" + chapIdx,
      chapNo: chapObj.chapNo,
      chapTitle: chapObj.shortTitle
    });
    return cards;
  }

  function ensureFsReelsDOM() {
    if (!document.getElementById("fsReelsOverlay")) {
      const ov = document.createElement("div");
      ov.id = "fsReelsOverlay";
      document.body.appendChild(ov);
    }
    if (!document.getElementById("fsrChapSheet")) {
      const sh = document.createElement("div");
      sh.id = "fsrChapSheet";
      sh.onclick = function (e) { if (e.target === sh) closeFsrChapterPicker(); };
      document.body.appendChild(sh);
    }
  }

  function scheduleReelAutoSpeak(isAnswerMode, isCorrect) {
    if (_fsr.speakDebounce) { clearTimeout(_fsr.speakDebounce); _fsr.speakDebounce = null; }
    if (typeof stopUniversalSpeech === "function") stopUniversalSpeech();

    const sp = ensureSparkState();
    if (!sp.reelsVoiceOn || !_fsr.open) return;

    const card = _fsr.cards[_fsr.cardIdx];
    if (!card) return;

    _fsr.speakDebounce = setTimeout(() => {
      if (!_fsr.open || typeof speakTextUniversal !== "function") return;
      if (card.isCelebration) {
        const msg = "शानदार! अध्याय " + card.chapNo + " पूरा हो गया। अगला अध्याय शुरू करने के लिए ऊपर स्वाइप करें।";
        speakTextUniversal(msg, "अध्याय पूर्ण", null);
        return;
      }
      if (isAnswerMode) {
        const prefix = isCorrect ? "बिल्कुल सही जवाब!" : "सही उत्तर है: " + card.ansText + "।";
        const expClean = String(card.explain || "").slice(0, 260);
        speakTextUniversal(prefix + "\n" + expClean, isCorrect ? "सही उत्तर" : "सही समझ", null);
      } else {
        speakTextUniversal(card.speakQ || card.q, card.kind || "स्टडी रील", null);
      }
    }, 250);
  }

  function loadChapterIntoFsReels(chapIdx, startCardIdx) {
    const ch = _fsr.chapters[chapIdx];
    if (!ch) return;
    _fsr.chapIdx = chapIdx;
    _fsr.cards = buildTwistedChapterReelCards(_fsr.bookId, ch, chapIdx);
    _fsr.cardIdx = Math.max(0, Math.min(_fsr.cards.length - 1, startCardIdx || 0));
    _fsr.answeredMap = {};
    _fsr.chapCorrect = 0;
    _fsr.chapTotal = Math.max(0, _fsr.cards.length - 1);

    const sp = ensureSparkState();
    sp.bookProgress[_fsr.bookId] = { chapIdx: chapIdx, updatedAt: getTodayISO() };
    if (typeof saveState === "function") saveState();

    renderFullScreenReel("none");
    scheduleReelAutoSpeak(false, false);
  }

  window.launchFullScreenBookReels = function (bookId, explicitChapIdx) {
    ensureFsReelsDOM();
    if (typeof unlockAudioForWebView === "function") unlockAudioForWebView();

    const sp = ensureSparkState();
    if (bookId === "saved") {
      if (!sp.savedReels.length) {
        showSparkToast("🔖 अभी कोई रील सेव नहीं है—किसी भी रील में 🔖 दबाकर सेव करें!");
        return;
      }
      _fsr.savedMode = true;
      _fsr.bookId = "saved";
      _fsr.bookName = "सेव किए गए रील्स";
      _fsr.bookIcon = "🔖";
      _fsr.chapters = [{ chapNo: 1, shortTitle: "मेरी सेव की गई सूची" }];
      _fsr.chapIdx = 0;
      _fsr.cards = sp.savedReels.slice();
      _fsr.cardIdx = 0;
      _fsr.answeredMap = {};
      _fsr.chapCorrect = 0;
      _fsr.chapTotal = _fsr.cards.length;
      _fsr.open = true;
      document.getElementById("fsReelsOverlay").classList.add("open");
      startCinematicMusic();
      renderFullScreenReel("none");
      scheduleReelAutoSpeak(false, false);
      return;
    }

    const bk = REEL_BOOKS.find(b => b.id === bookId) || REEL_BOOKS[0];
    const chaps = getBookChaptersList(bk.id);
    if (!chaps.length) {
      showSparkToast("इस किताब के अध्याय लोड नहीं हो सके।");
      return;
    }

    _fsr.savedMode = false;
    _fsr.bookId = bk.id;
    _fsr.bookName = bk.name.split(" (")[0];
    _fsr.bookIcon = bk.icon;
    _fsr.chapters = chaps;

    let startCh = 0;
    if (typeof explicitChapIdx === "number" && explicitChapIdx >= 0 && explicitChapIdx < chaps.length) {
      startCh = explicitChapIdx;
    } else if (sp.bookProgress[bk.id] && typeof sp.bookProgress[bk.id].chapIdx === "number") {
      startCh = Math.min(chaps.length - 1, Math.max(0, sp.bookProgress[bk.id].chapIdx));
    }

    _fsr.open = true;
    document.getElementById("fsReelsOverlay").classList.add("open");
    startCinematicMusic();
    loadChapterIntoFsReels(startCh, 0);
  };

  window.closeFullScreenReels = function () {
    _fsr.open = false;
    if (_fsr.speakDebounce) { clearTimeout(_fsr.speakDebounce); _fsr.speakDebounce = null; }
    if (typeof stopUniversalSpeech === "function") stopUniversalSpeech();
    stopCinematicMusic();
    const ov = document.getElementById("fsReelsOverlay");
    if (ov) ov.classList.remove("open");
    closeFsrChapterPicker();
    if (typeof renderApp === "function") renderApp();
  };

  window.openFsrChapterPicker = function () {
    if (_fsr.savedMode) return;
    const sh = document.getElementById("fsrChapSheet");
    if (!sh) return;
    sh.innerHTML = `
      <div class="fsr-sheet-box">
        <div class="flex-between">
          <div>
            <div style="font-size:15.5px;font-weight:900;color:#fde047;">${_fsr.bookIcon} ${esc(_fsr.bookName)} — अध्याय चुनें (1 से ${_fsr.chapters.length})</div>
            <div style="font-size:11.5px;color:#94a3b8;">या नीचे से दूसरी किताब बदलें:</div>
          </div>
          <button type="button" class="fsr-close-btn" onclick="closeFsrChapterPicker()">✕</button>
        </div>
        <div class="flex-row mt-12" style="gap:6px;overflow-x:auto;padding-bottom:4px;">
          ${REEL_BOOKS.map(b => `
            <button type="button" class="btn ${b.id === _fsr.bookId ? 'btn-amber' : ''}" style="padding:5px 9px;font-size:11.5px;white-space:nowrap;" onclick="switchFsrBook('${b.id}')">${b.icon} ${esc(b.name.split(' (')[0])}</button>
          `).join("")}
        </div>
        <div class="fsr-sheet-list">
          ${_fsr.chapters.map((c, idx) => `
            <button type="button" class="fsr-chap-row ${idx === _fsr.chapIdx ? 'cur' : ''}" onclick="jumpFsrChapter(${idx})">
              <span><strong>अध्याय ${c.chapNo}:</strong> ${esc(c.shortTitle)}</span>
              <span>${idx === _fsr.chapIdx ? '▶️ चालू' : 'खोलें →'}</span>
            </button>
          `).join("")}
        </div>
      </div>
    `;
    sh.classList.add("open");
  };

  window.closeFsrChapterPicker = function () {
    const sh = document.getElementById("fsrChapSheet");
    if (sh) sh.classList.remove("open");
  };

  window.switchFsrBook = function (newBookId) {
    closeFsrChapterPicker();
    window.launchFullScreenBookReels(newBookId, 0);
  };

  window.jumpFsrChapter = function (idx) {
    closeFsrChapterPicker();
    loadChapterIntoFsReels(idx, 0);
  };

  window.pickFsReelOption = function (optIdx) {
    const card = _fsr.cards[_fsr.cardIdx];
    if (!card || card.isCelebration) return;
    if (_fsr.answeredMap[_fsr.cardIdx]) return; // Already answered

    const isCorrect = (optIdx === card.ansIdx);
    _fsr.answeredMap[_fsr.cardIdx] = { pickedIdx: optIdx, isCorrect: isCorrect };
    if (isCorrect) {
      _fsr.chapCorrect += 1;
      awardSparkActivity(10, "reel");
      playSparkTone("good");
    } else {
      awardSparkActivity(4, "reel");
      playSparkTone("wrong");
      // Save wrong question to Weak Pool for gentle later revision
      const sp = ensureSparkState();
      if (!card.isBig && card.opts && card.opts.length === 4 && !sp.weakPool.some(w => w.id === card.uid)) {
        sp.weakPool.unshift({
          id: card.uid, subLabel: _fsr.bookName,
          q: card.q, opts: card.opts.slice(), ans: card.ansIdx, exp: card.explain
        });
        if (sp.weakPool.length > 30) sp.weakPool.pop();
        if (typeof saveState === "function") saveState();
      }
    }

    renderFullScreenReel("none");
    scheduleReelAutoSpeak(true, isCorrect);
  };

  function advanceFsReel(dir) {
    const card = _fsr.cards[_fsr.cardIdx];
    if (!card) return;

    // ANSWER-FIRST RULE: Must answer (right or wrong) before swiping UP to next reel!
    if (dir > 0 && !card.isCelebration && !_fsr.answeredMap[_fsr.cardIdx]) {
      const slide = document.getElementById("fsrSlideBody");
      if (slide) {
        slide.classList.remove("anim-shake");
        void slide.offsetWidth;
        slide.classList.add("anim-shake");
      }
      showSparkToast("👆 पहले कोई एक विकल्प चुनें (सही या गलत) — फिर ऊपर स्वाइप करें!");
      return;
    }

    if (dir > 0) {
      if (_fsr.cardIdx + 1 < _fsr.cards.length) {
        _fsr.cardIdx += 1;
        renderFullScreenReel("up");
        scheduleReelAutoSpeak(false, false);
      } else if (!_fsr.savedMode) {
        // Move smoothly from Chapter N to Chapter N+1!
        if (_fsr.chapIdx + 1 < _fsr.chapters.length) {
          loadChapterIntoFsReels(_fsr.chapIdx + 1, 0);
          showSparkToast("🚀 अध्याय " + (_fsr.chapIdx + 1) + " शुरू हो गया!");
        } else {
          // Entire book finished -> cycle back to Chapter 1 with celebration!
          showSparkToast("🏆 बधाई! पूरी किताब के सभी अध्याय पूर्ण हुए!");
          loadChapterIntoFsReels(0, 0);
        }
      } else {
        _fsr.cardIdx = 0;
        renderFullScreenReel("up");
        scheduleReelAutoSpeak(false, false);
      }
    } else if (dir < 0) {
      if (_fsr.cardIdx > 0) {
        _fsr.cardIdx -= 1;
        renderFullScreenReel("down");
        scheduleReelAutoSpeak(false, false);
      } else if (!_fsr.savedMode && _fsr.chapIdx > 0) {
        loadChapterIntoFsReels(_fsr.chapIdx - 1, 0);
      } else {
        showSparkToast("यह पहला प्रश्न है");
      }
    }
  }

  window.onFsrTouchStart = function (ev) {
    if (ev && ev.touches && ev.touches.length === 1) {
      _fsr.touchStartY = ev.touches[0].clientY;
      _fsr.touchStartX = ev.touches[0].clientX;
    }
  };

  window.onFsrTouchEnd = function (ev) {
    if (!ev || !ev.changedTouches || !ev.changedTouches.length) return;
    const dy = _fsr.touchStartY - ev.changedTouches[0].clientY;
    const dx = Math.abs(_fsr.touchStartX - ev.changedTouches[0].clientX);
    if (Math.abs(dy) < 52 || Math.abs(dy) < dx * 1.2) return;
    const slide = document.getElementById("fsrSlideBody");
    // Don't hijack internal scroll if card is scrolled mid-way on small screen
    if (slide && slide.scrollHeight > slide.clientHeight + 24) {
      const atBottom = (slide.scrollTop + slide.clientHeight >= slide.scrollHeight - 18);
      const atTop = (slide.scrollTop <= 18);
      if (dy > 0 && !atBottom) return;
      if (dy < 0 && !atTop) return;
    }
    if (dy > 52) advanceFsReel(1);
    else if (dy < -52) advanceFsReel(-1);
  };

  window.onFsrWheel = function (ev) {
    if (!_fsr.open) return;
    const now = Date.now();
    if (now - _fsr.wheelLockTs < 420) return;
    if (Math.abs(ev.deltaY) < 28) return;
    _fsr.wheelLockTs = now;
    if (ev.deltaY > 0) advanceFsReel(1);
    else advanceFsReel(-1);
  };

  window.toggleFsrHeart = function () {
    const card = _fsr.cards[_fsr.cardIdx];
    if (!card || card.isCelebration) return;
    const sp = ensureSparkState();
    if (sp.likedReels[card.uid]) {
      delete sp.likedReels[card.uid];
    } else {
      sp.likedReels[card.uid] = true;
      sp.xp = (sp.xp || 0) + 3;
      playSparkTone("good");
      showSparkToast("❤️ बढ़िया! अच्छे से समझ आया (+3 XP)");
    }
    if (typeof saveState === "function") saveState();
    renderFullScreenReel("none");
  };

  window.toggleFsrSave = function () {
    const card = _fsr.cards[_fsr.cardIdx];
    if (!card || card.isCelebration) return;
    const sp = ensureSparkState();
    const existIdx = sp.savedReels.findIndex(x => x.uid === card.uid);
    if (existIdx !== -1) {
      sp.savedReels.splice(existIdx, 1);
      showSparkToast("🔖 सेव सूची से हटाया गया");
    } else {
      sp.savedReels.unshift(Object.assign({}, card));
      if (sp.savedReels.length > 60) sp.savedReels.pop();
      showSparkToast("🔖 'सेव किए गए' में सुरक्षित हो गया!");
    }
    if (typeof saveState === "function") saveState();
    renderFullScreenReel("none");
  };

  window.toggleFsrVoice = function () {
    const sp = ensureSparkState();
    sp.reelsVoiceOn = !sp.reelsVoiceOn;
    if (typeof saveState === "function") saveState();
    if (!sp.reelsVoiceOn) {
      if (typeof stopUniversalSpeech === "function") stopUniversalSpeech();
      showSparkToast("🔇 ऑटो-आवाज़ बंद");
    } else {
      showSparkToast("🔊 ऑटो-आवाज़ चालू");
      scheduleReelAutoSpeak(!!_fsr.answeredMap[_fsr.cardIdx], _fsr.answeredMap[_fsr.cardIdx] ? _fsr.answeredMap[_fsr.cardIdx].isCorrect : false);
    }
    renderFullScreenReel("none");
  };

  window.toggleFsrMusic = function () {
    const sp = ensureSparkState();
    sp.reelsMusicOn = !sp.reelsMusicOn;
    if (typeof saveState === "function") saveState();
    if (sp.reelsMusicOn) {
      startCinematicMusic();
      showSparkToast("🎵 प्रेरक बैकग्राउंड संगीत चालू");
    } else {
      stopCinematicMusic();
      showSparkToast("🔇 बैकग्राउंड संगीत बंद");
    }
    renderFullScreenReel("none");
  };

  function renderFullScreenReel(animDir) {
    const ov = document.getElementById("fsReelsOverlay");
    if (!ov) return;
    const sp = ensureSparkState();
    const card = _fsr.cards[_fsr.cardIdx];
    if (!card) return;

    const grad = REEL_GRADIENTS[(_fsr.chapIdx * 3 + _fsr.cardIdx) % REEL_GRADIENTS.length];
    const chObj = _fsr.chapters[_fsr.chapIdx] || { chapNo: 1, shortTitle: "" };
    const totalPlayable = Math.max(1, _fsr.chapTotal);
    const pct = card.isCelebration ? 100 : Math.min(100, Math.round(((_fsr.cardIdx + (_fsr.answeredMap[_fsr.cardIdx] ? 1 : 0)) / totalPlayable) * 100));

    const ansState = _fsr.answeredMap[_fsr.cardIdx] || null;
    const isLiked = !!sp.likedReels[card.uid];
    const isSaved = sp.savedReels.some(x => x.uid === card.uid);
    const optTags = ["अ", "ब", "स", "द"];

    let bodyHTML = "";
    if (card.isCelebration) {
      const acc = _fsr.chapTotal ? Math.round((_fsr.chapCorrect / _fsr.chapTotal) * 100) : 100;
      const hasNext = (_fsr.chapIdx + 1 < _fsr.chapters.length);
      const nextCh = hasNext ? _fsr.chapters[_fsr.chapIdx + 1] : null;
      bodyHTML = `
        <div style="flex:1;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding:10px 4px;">
          <div style="font-size:56px;line-height:1;">🎉🏆🔥</div>
          <span class="badge badge-green" style="margin-top:12px;">अध्याय ${card.chapNo} पूरा हुआ!</span>
          <h2 style="font-size:22px;font-weight:900;color:#fde047;margin-top:10px;line-height:1.4;">${esc(card.chapTitle)}</h2>
          <div style="margin-top:14px;padding:14px 18px;border-radius:16px;background:rgba(5,10,24,0.72);border:1.5px solid rgba(52,211,153,0.6);width:100%;">
            <div style="font-size:26px;font-weight:900;color:#6ee7b7;">${_fsr.chapCorrect} / ${_fsr.chapTotal} सही (${acc}%)</div>
            <div style="font-size:13px;color:#e2e8f0;margin-top:6px;">🔥 वर्तमान स्ट्रीक: <strong>${sp.streak || 0} दिन</strong> • कुल XP: <strong>${sp.xp || 0}</strong></div>
          </div>
          <div class="fsr-swipe-cue" style="width:100%;margin-top:22px;">
            ${hasNext ? ("⬆️ अध्याय " + nextCh.chapNo + " (" + esc(nextCh.shortTitle) + ") के लिए ऊपर स्वाइप करें") : "⬆️ पूरी किताब पूर्ण! अध्याय 1 से दोबारा अभ्यास के लिए ऊपर स्वाइप करें"}
          </div>
        </div>
      `;
    } else {
      bodyHTML = `
        <div>
          <div class="fsr-meta-tags">
            <span class="badge badge-amber">${esc(card.kind)} • ${card.marks} अंक</span>
            <span class="badge">प्रश्न ${_fsr.cardIdx + 1} / ${_fsr.chapTotal}</span>
          </div>
          <div class="fsr-q-box">${esc(card.q)}</div>
          <div class="fsr-opts">
            ${(card.opts || []).map((opt, oi) => {
              let cls = "fsr-opt" + (card.isBig ? " big-opt" : "");
              let mark = "";
              if (ansState) {
                if (oi === card.ansIdx) { cls += " ok"; mark = " ✅"; }
                else if (oi === ansState.pickedIdx) { cls += " bad"; mark = " ❌"; }
              }
              return `
                <button type="button" class="${cls}" onclick="pickFsReelOption(${oi})" ${ansState ? 'disabled' : ''}>
                  <strong style="color:#fde047;margin-right:5px;">(${optTags[oi] || (oi + 1)})</strong> ${esc(opt)}${mark}
                </button>
              `;
            }).join("")}
          </div>

          ${ansState ? `
            <div class="fsr-explain">
              <div style="font-weight:900;font-size:14px;color:${ansState.isCorrect ? '#6ee7b7' : '#fca5a5'};margin-bottom:5px;">
                ${ansState.isCorrect ? '✅ बिल्कुल सही! (+10 XP)' : '💡 सही उत्तर समझें (+4 XP): ' + esc(card.ansText)}
              </div>
              <div><strong>📖 क्यों सही है:</strong> ${esc(card.explain)}</div>
            </div>
          ` : ""}
        </div>

        <div>
          ${ansState
            ? `<div class="fsr-swipe-cue">⬆️ अगले प्रश्न के लिए ऊपर स्वाइप करें</div>`
            : `<div class="fsr-lock-cue">👇 सही या गलत — पहले एक विकल्प चुनें, फिर ऊपर स्वाइप करें</div>`
          }
        </div>
      `;
    }

    ov.style.background = grad;
    ov.innerHTML = `
      <div class="fsr-top-bar">
        <button type="button" class="fsr-close-btn" onclick="closeFullScreenReels()" title="बंद करें">✕</button>
        <button type="button" class="fsr-chap-pill" onclick="openFsrChapterPicker()">
          <span>${_fsr.bookIcon} ${esc(_fsr.bookName)} • अध्याय ${chObj.chapNo}/${_fsr.chapters.length} ▾</span>
        </button>
        <span class="sp-pill fire" style="padding:5px 9px;font-size:11.5px;">🔥 ${sp.streak || 0}</span>
      </div>
      <div class="fsr-prog-line"><div class="fsr-prog-fill" style="width:${pct}%"></div></div>

      <div class="fsr-stage" ontouchstart="onFsrTouchStart(event)" ontouchend="onFsrTouchEnd(event)" onwheel="onFsrWheel(event)">
        <div id="fsrSlideBody" class="fsr-slide ${animDir === 'up' ? 'anim-up' : (animDir === 'down' ? 'anim-down' : '')}">
          ${bodyHTML}
        </div>

        ${!card.isCelebration ? `
          <div class="fsr-rail">
            <button type="button" class="fsr-rail-btn ${isLiked ? 'liked' : ''}" onclick="toggleFsrHeart()">
              <div class="fsr-rail-ico">${isLiked ? '❤️' : '🤍'}</div>
              <span class="fsr-rail-lbl">समझ आया</span>
            </button>
            <button type="button" class="fsr-rail-btn ${isSaved ? 'active-on' : ''}" onclick="toggleFsrSave()">
              <div class="fsr-rail-ico">🔖</div>
              <span class="fsr-rail-lbl">${isSaved ? 'सेव है' : 'सेव करें'}</span>
            </button>
            <button type="button" class="fsr-rail-btn ${sp.reelsVoiceOn ? 'active-on' : ''}" onclick="toggleFsrVoice()">
              <div class="fsr-rail-ico">${sp.reelsVoiceOn ? '🔊' : '🔇'}</div>
              <span class="fsr-rail-lbl">${sp.reelsVoiceOn ? 'आवाज़ ON' : 'आवाज़ OFF'}</span>
            </button>
            <button type="button" class="fsr-rail-btn ${sp.reelsMusicOn ? 'active-on' : ''}" onclick="toggleFsrMusic()">
              <div class="fsr-rail-ico">${sp.reelsMusicOn ? '🎵' : '🔕'}</div>
              <span class="fsr-rail-lbl">${sp.reelsMusicOn ? 'संगीत ON' : 'संगीत OFF'}</span>
            </button>
          </div>
        ` : ""}
      </div>
    `;

    if (animDir === "up" || animDir === "down") {
      requestAnimationFrame(() => {
        const s = document.getElementById("fsrSlideBody");
        if (s) s.classList.remove("anim-up", "anim-down");
      });
    }
  }

  // Keyboard Up/Down support for PC / Landscape mode
  if (!window._aasheneeFsrKeyBound) {
    window._aasheneeFsrKeyBound = true;
    window.addEventListener("keydown", (e) => {
      if (!_fsr.open) return;
      if (e.key === "ArrowDown" || e.key === "PageDown") { e.preventDefault(); advanceFsReel(1); }
      else if (e.key === "ArrowUp" || e.key === "PageUp") { e.preventDefault(); advanceFsReel(-1); }
      else if (e.key === "Escape") { window.closeFullScreenReels(); }
    });
  }

  // =========================================================================
  // 6. 60-SECOND RAPID FIRE, WEAK FIXER, WEEKLY CARD & TIMER GUIDE (INTACT!)
  // =========================================================================
  let _cachedRapidPool = null;
  function buildAllRapidQuestions() {
    if (_cachedRapidPool && _cachedRapidPool.length) return _cachedRapidPool;
    const pool = [];
    let qid = 1;
    if (typeof APP_DATA !== "undefined" && Array.isArray(APP_DATA.quiz_bank)) {
      APP_DATA.quiz_bank.forEach(q => {
        if (q && Array.isArray(q.opts) && q.opts.length === 4) {
          const sk = q.sub === "इतिहास" ? "hist" : (q.sub === "राजनीति" ? "pol" : "geo");
          pool.push({ id: "rf_qb_" + (qid++), sub: sk, subLabel: q.sub || "भूगोल", q: q.q, opts: q.opts.slice(), ans: q.ans, exp: "सही उत्तर: " + q.opts[q.ans] });
        }
      });
    }
    if (typeof EXAMS_2026_DATA !== "undefined" && Array.isArray(EXAMS_2026_DATA.papers)) {
      const sn = { geo: "भूगोल", hist: "इतिहास", pol: "राजनीति", hin: "हिंदी", eng: "अंग्रेज़ी" };
      EXAMS_2026_DATA.papers.forEach(p => {
        (p.mcqs || []).forEach(m => {
          if (m && Array.isArray(m.opts) && m.opts.length === 4) {
            pool.push({ id: "rf_ex_" + (qid++), sub: p.subId || "geo", subLabel: sn[p.subId] || "बोर्ड", q: m.q, opts: m.opts.slice(), ans: m.ans, exp: "सही उत्तर: " + m.opts[m.ans] });
          }
        });
      });
    }
    if (window.AASHENEE_COMPUTER_DATA && Array.isArray(window.AASHENEE_COMPUTER_DATA.quizBank)) {
      window.AASHENEE_COMPUTER_DATA.quizBank.forEach(cq => {
        pool.push({ id: "rf_cp_" + (qid++), sub: "comp", subLabel: "कंप्यूटर", q: cq.qHi, opts: cq.opts.slice(), ans: cq.ans, exp: cq.expHi });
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

  let sparkTab = "reels"; // "reels" | "rapid" | "weak" | "weekly" | "timer"
  let rfState = null;
  let rfTimerId = null;
  let weakFixCur = null;
  let weakFixAnswered = false;
  let weakFixPicked = -1;

  function clearRapidTimer() {
    if (rfTimerId) { clearInterval(rfTimerId); rfTimerId = null; }
  }

  window.openStudySparkTab = function (tabName) {
    clearRapidTimer();
    sparkTab = tabName || "reels";
    if (sparkTab === "weak") loadNextWeakFixQuestion();
    if (typeof goRoot === "function") goRoot("study_spark");
  };

  window.setStudySparkTab = function (tabName) {
    clearRapidTimer();
    sparkTab = tabName || "reels";
    if (sparkTab === "weak") loadNextWeakFixQuestion();
    if (typeof renderApp === "function") renderApp();
  };

  window.startRapidFireGame = function (subFilter) {
    clearRapidTimer();
    const all = buildAllRapidQuestions();
    const filtered = (subFilter && subFilter !== "all") ? all.filter(q => q.sub === subFilter) : all;
    const deck = shuffleArr(filtered.length >= 4 ? filtered : all);
    rfState = {
      subFilter: subFilter || "all", deck: deck, idx: 0, secsLeft: 60, lives: 3,
      score: 0, combo: 0, maxCombo: 0, correctCnt: 0, wrongCnt: 0,
      feedback: "", feedbackGood: true, done: false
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
      if (rfState.secsLeft <= 0) finishRapidFireGame("समय पूरा हुआ!");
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
      if (!sp.weakPool.some(w => w.id === q.id)) {
        sp.weakPool.unshift({ id: q.id, subLabel: q.subLabel, q: q.q, opts: q.opts, ans: q.ans, exp: q.exp });
        if (sp.weakPool.length > 30) sp.weakPool.pop();
        if (typeof saveState === "function") saveState();
      }
      if (rfState.lives <= 0) { finishRapidFireGame("तीनों जीवन-रेखा समाप्त हुईं"); return; }
    }
    rfState.idx += 1;
    if (rfState.idx >= rfState.deck.length) { rfState.deck = shuffleArr(rfState.deck); rfState.idx = 0; }
    renderApp();
  };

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
      if (weakFixCur.fromWeak) sp.weakPool = sp.weakPool.filter(w => w.id !== weakFixCur.id);
      awardSparkActivity(20, "weak");
      playSparkTone("good");
      showSparkToast("🎯 शाबाश! अच्छी समझ बनी! +20 XP");
    } else {
      playSparkTone("wrong");
    }
    renderApp();
  };

  window.nextWeakFixCard = function () { loadNextWeakFixQuestion(); renderApp(); };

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
    const likedCnt = Object.keys(sp.likedReels || {}).length;
    return { activeDays, weekReels, weekRapid, weekXp, likedCnt };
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

    const stats = [
      ["🔥 वर्तमान पढ़ाई स्ट्रीक", (sp.streak || 0) + " दिन", "सर्वश्रेष्ठ: " + (sp.bestStreak || 0) + " दिन • 🛡️ " + (sp.shields || 0), "#f97316"],
      ["🎬 इस सप्ताह स्टडी रील्स", String(wk.weekReels), "❤️ समझ आए तथ्य: " + wk.likedCnt, "#38bdf8"],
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

    if (typeof drawFounderSignatureBlockCanvas === "function") {
      drawFounderSignatureBlockCanvas(ctx, W / 2, 976, sealImg, false);
    }

    ctx.textAlign = "center"; ctx.fillStyle = "#94a3b8"; ctx.font = "bold 15px sans-serif";
    ctx.fillText("AASHENEE Study Spark • रोज़ 15 मिनट समझकर पढ़ने से बोर्ड परीक्षा में 95% का सफ़र!", W / 2, H - 56);

    if (typeof shareOrDownloadCanvas === "function") {
      shareOrDownloadCanvas(cv, "AASHENEE_Weekly_Report_" + stu.name.replace(/\s+/g, "_") + ".png",
        "🔥 साप्ताहिक पढ़ाई रिपोर्ट — " + stu.name,
        stu.name + " की साप्ताहिक पढ़ाई स्ट्रीक: " + (sp.streak || 0) + " दिन • स्तर: " + lv.cur.name + "!",
        "spWeeklyMsg", doShare);
    } else {
      const a = document.createElement("a"); a.download = "AASHENEE_Weekly_Report.png"; a.href = cv.toDataURL("image/png"); a.click();
    }
  };

  // 7. Home Dashboard Compact Widget (1-tap direct Full-Screen Reels Launch + 3 Daily Goals)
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
          <button type="button" class="btn btn-amber" style="padding:5px 11px;font-size:12px;" onclick="openStudySparkTab('reels')">🎬 फुल-स्क्रीन रील्स खोलें →</button>
        </div>

        <div class="flex-between" style="margin-bottom:8px;">
          <div style="font-size:13.5px;font-weight:800;color:#fde68a;">🎯 आज के केवल 3 छोटे काम (15 मिनट आसान लक्ष्य)</div>
          <span class="badge ${doneCount === 3 ? 'badge-green' : 'badge-amber'}">${doneCount} / 3 पूर्ण</span>
        </div>

        <div class="sp-tasks-grid">
          <button type="button" class="sp-task-btn ${t1Done ? 'done' : ''}" onclick="openStudySparkTab('reels')">
            <div>
              <div style="font-size:13px;font-weight:800;">🎬 5 स्टडी रील्स समझें</div>
              <div style="font-size:11.5px;color:#94a3b8;">प्रगति: ${Math.min(5, sp.todayReels)} / 5 प्रश्न</div>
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

  // 8. Study Spark Hub View (Book Picker for Full-Screen Reels + Rapid Fire + Weak + Weekly + Timer)
  function viewStudySparkHub() {
    const sp = ensureSparkState();
    const lv = getLevelInfo(sp.xp || 0);
    const nextXpPct = lv.next
      ? Math.min(100, Math.round(((sp.xp - lv.cur.minXp) / (lv.next.minXp - lv.cur.minXp)) * 100))
      : 100;

    let tabBody = "";

    if (sparkTab === "reels") {
      tabBody = `
        <div class="card mb-12" style="border:1.5px solid rgba(251,191,36,0.55);background:linear-gradient(135deg,#181036,#0c1d3d);">
          <div style="font-size:15px;font-weight:900;color:#fde047;">🎬 किताब चुनें — फुल-स्क्रीन स्वाइप-अप स्टडी रील्स तुरंत शुरू होंगी!</div>
          <p style="font-size:12.8px;color:#cbd5e1;margin-top:5px;line-height:1.55;">
            अध्याय 1 से अंतिम अध्याय तक पूरे पाठ के घुमा-फिरा कर प्रश्न (सही विकल्प, खाली स्थान, सत्य/असत्य, सही जोड़ी, एक वाक्य व 2–4 अंक प्रश्न) अपने-आप बोलकर पूछे जाएँगे, साथ में हल्का प्रेरक बैकग्राउंड संगीत चलेगा। उत्तर चुनने के बाद ऊपर स्वाइप करके अगली रील पर जाएँ।
          </p>
        </div>

        <div class="grid-cards">
          ${REEL_BOOKS.map(b => {
            const prog = sp.bookProgress[b.id];
            const resumeCh = (prog && typeof prog.chapIdx === "number") ? (prog.chapIdx + 1) : 1;
            return `
              <button type="button" class="card card-click" style="border:1.5px solid rgba(56,189,248,0.45);" onclick="launchFullScreenBookReels('${b.id}')">
                <div class="flex-between mb-12">
                  <span style="font-size:28px;">${b.icon}</span>
                  <span class="badge badge-amber">अध्याय ${resumeCh} से चालू</span>
                </div>
                <div class="card-title">${esc(b.name)}</div>
                <div class="card-desc">${esc(b.sub)}</div>
                <div style="margin-top:10px;font-size:12.5px;color:#6ee7b7;font-weight:800;">▶️ फुल-स्क्रीन रील्स + ऑटो-आवाज़ शुरू करें</div>
              </button>
            `;
          }).join("")}

          <button type="button" class="card card-click" style="border:1.5px solid rgba(251,191,36,0.55);" onclick="launchFullScreenBookReels('saved')">
            <div class="flex-between mb-12">
              <span style="font-size:28px;">🔖</span>
              <span class="badge badge-green">${sp.savedReels.length} सेव</span>
            </div>
            <div class="card-title">मेरी सेव की गई रील्स</div>
            <div class="card-desc">जिन प्रश्नों को आपने 🔖 सेव किया है, उन्हें फुल-स्क्रीन में दोबारा समझें।</div>
            <div style="margin-top:10px;font-size:12.5px;color:#fde68a;font-weight:800;">▶️ सेव रील्स खोलें</div>
          </button>
        </div>
      `;
    } else if (sparkTab === "rapid") {
      if (!rfState) {
        tabBody = `
          <div class="card" style="text-align:center;border:2px solid rgba(245,158,11,0.6);">
            <div style="font-size:44px;">⚡🎮🔥</div>
            <h2 style="color:#fde047;margin-top:6px;">60-सेकंड रैपिड फ़ायर चैलेंज</h2>
            <p style="font-size:13.5px;color:#cbd5e1;margin-top:6px;line-height:1.6;">
              आपके पास <strong>60 सेकंड</strong> और <strong>3 जीवन-रेखा (❤️❤️❤️)</strong> हैं। लगातार सही जवाब देने पर <strong>2x, 3x और 5x कॉम्बो स्कोर</strong> मिलेगा!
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
          ${rfState.feedback ? `<div style="margin-bottom:10px;padding:8px 12px;border-radius:10px;font-size:13px;font-weight:800;background:${rfState.feedbackGood ? 'rgba(16,185,129,0.18)' : 'rgba(239,68,68,0.18)'};color:${rfState.feedbackGood ? '#6ee7b7' : '#fca5a5'};border:1px solid ${rfState.feedbackGood ? '#10b981' : '#ef4444'};">${esc(rfState.feedback)}</div>` : ""}
          <div class="card">
            <span class="badge badge-amber">${esc(q.subLabel)} • तेज़ जवाब दें</span>
            <div style="font-size:17.5px;font-weight:800;color:#fff;margin:10px 0 14px;line-height:1.45;">${esc(q.q)}</div>
            <div style="display:flex;flex-direction:column;gap:9px;">
              ${q.opts.map((o, oi) => `<button type="button" class="quiz-opt" onclick="answerRapidFire(${oi})"><strong style="color:#fcd34d;margin-right:6px;">${["अ", "ब", "स", "द"][oi]}.</strong> ${esc(o)}</button>`).join("")}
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
            <span class="badge ${q.fromWeak ? 'badge-amber' : 'badge-green'}">${q.fromWeak ? '🛠️ पहले गलत हुआ प्रश्न (' + sp.weakPool.length + ' बाकी)' : '🎯 दैनिक त्वरित समझ प्रश्न'}</span>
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
              <strong>${weakFixPicked === q.ans ? '✅ बिल्कुल सही! आज का सुधार लक्ष्य पूरा!' : '💡 सही उत्तर: ' + esc(q.opts[q.ans])}</strong><br>
              ${esc(q.exp || "")}
            </div>
            <div class="mt-12" style="text-align:right;">
              <button type="button" class="btn btn-amber" onclick="nextWeakFixCard()">अगला प्रश्न समझें →</button>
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
          <div class="qa-item mt-12"><div class="qa-q">कदम 1: फ़ोन की Settings (सेटिंग्स) खोलें</div><div class="qa-a">नीचे स्क्रॉल करके <strong>Digital Wellbeing &amp; parental controls</strong> पर टैप करें।</div></div>
          <div class="qa-item"><div class="qa-q">कदम 2: Dashboard (डैशबोर्ड) खोलें</div><div class="qa-a">सूची में <strong>Instagram</strong> और <strong>Snapchat</strong> खोजें।</div></div>
          <div class="qa-item"><div class="qa-q">कदम 3: App Timer (ऐप टाइमर) सेट करें</div><div class="qa-a">ऐप के सामने रेतघड़ी (⏳) दबाएँ और <strong>0 घंटे 30 मिनट</strong> चुनकर OK दबा दें।</div></div>
          <div class="qa-item"><div class="qa-q">कदम 4: सकारात्मक इनाम नियम</div><div class="qa-a">पहले AASHENEE के <strong>आज के 3 छोटे काम</strong> (15 मिनट) पूरे हों, उसके बाद मनोरंजन—और 7 दिन की स्ट्रीक पूरी होने पर परिवार की ओर से छोटा-सा इनाम!</div></div>
        </div>
      `;
    }

    return `
      <div class="hero-banner" style="border-color:rgba(251,191,36,0.65);background:linear-gradient(135deg,#1f113d,#0c1e3e,#261604);">
        <div class="flex-between">
          <div>
            <span class="badge badge-amber">🎬 फुल-स्क्रीन स्वाइप-अप रील्स • ऑटो-वॉइस • प्रेरक संगीत</span>
            <h1 style="margin-top:6px;">🎬 स्टडी रील्स, स्ट्रीक व 60-सेकंड खेल</h1>
            <p>अपनी किताब चुनें—अध्याय 1 से अंतिम अध्याय तक बोर्ड पैटर्न के सभी सवाल ऑटो-आवाज़ और मधुर प्रेरक संगीत के साथ फुल-स्क्रीन रील्स में समझें।</p>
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
        <button type="button" class="tab-btn ${sparkTab==='reels'?'active':''}" onclick="setStudySparkTab('reels')">🎬 फुल-स्क्रीन रील्स</button>
        <button type="button" class="tab-btn ${sparkTab==='rapid'?'active':''}" onclick="setStudySparkTab('rapid')">⚡ 60s रैपिड खेल</button>
        <button type="button" class="tab-btn ${sparkTab==='weak'?'active':''}" onclick="setStudySparkTab('weak')">🛠️ प्रश्न सुधार (${sp.weakPool.length})</button>
        <button type="button" class="tab-btn ${sparkTab==='weekly'?'active':''}" onclick="setStudySparkTab('weekly')">🏆 साप्ताहिक कार्ड</button>
        <button type="button" class="tab-btn ${sparkTab==='timer'?'active':''}" onclick="setStudySparkTab('timer')">⏳ ऐप टाइमर गाइड</button>
      </div>

      ${tabBody}
    `;
  }

  // 9. Inject Home Widget safely
  const origViewHomeSpark = (typeof window.viewHome === "function") ? window.viewHome : null;
  if (origViewHomeSpark) {
    window.viewHome = function () {
      let htmlOut = origViewHomeSpark();
      const searchMarker = '<div class="search-panel">';
      const pos = htmlOut.indexOf(searchMarker);
      const widget = renderHomeSparkWidget();
      if (pos !== -1) htmlOut = htmlOut.slice(0, pos) + widget + htmlOut.slice(pos);
      else htmlOut = widget + htmlOut;
      return htmlOut;
    };
  }

  // 10. Safely hook into renderApp() router
  const origRenderAppSpark = (typeof window.renderApp === "function") ? window.renderApp : null;
  if (origRenderAppSpark) {
    window.renderApp = function () {
      const cur = (typeof navStack !== "undefined" && navStack.length) ? navStack[navStack.length - 1] : null;
      if (!cur || cur.view !== "study_spark" || sparkTab !== "rapid") clearRapidTimer();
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
