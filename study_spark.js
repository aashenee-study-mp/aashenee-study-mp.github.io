/* ================= AASHENEE v4.9: 3D AI MENTOR FULL-SCREEN REELS STUDIO (ALL 69 CHAPTERS • LIP-SYNC • HAND GESTURES • BILINGUAL HI/EN • MUSIC MIXER) ================= */
(function () {
  // 1. Register Sidebar Menu Item cleanly (right after Home)
  if (typeof MENU_ITEMS !== "undefined" && Array.isArray(MENU_ITEMS)) {
    if (!MENU_ITEMS.some(m => m.id === "study_spark")) {
      MENU_ITEMS.splice(1, 0, {
        id: "study_spark",
        icon: "🎬",
        label: "3डी एआई मेंटर रील्स, स्ट्रीक व खेल"
      });
    } else {
      const it = MENU_ITEMS.find(m => m.id === "study_spark");
      if (it) { it.icon = "🎬"; it.label = "3डी एआई मेंटर रील्स, स्ट्रीक व खेल"; }
    }
  }

  // 2. Inject Scoped Deep-Black Cinema + 3D Mentor Studio CSS
  const oldStyle = document.getElementById("studySparkStyles");
  if (oldStyle) oldStyle.remove();
  const st = document.createElement("style");
  st.id = "studySparkStyles";
  st.textContent = `
    .sp-home-box {
      background: linear-gradient(135deg, #1b1033 0%, #0d1d3d 55%, #1c1406 100%);
      border: 2px solid rgba(251, 191, 36, 0.72);
      border-radius: 16px; padding: 14px; margin-bottom: 14px;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35);
    }
    .sp-streak-strip {
      display: flex; flex-wrap: wrap; gap: 8px;
      align-items: center; justify-content: space-between;
      padding-bottom: 10px; border-bottom: 1px dashed rgba(251, 191, 36, 0.35);
      margin-bottom: 10px;
    }
    .sp-pill {
      display: inline-flex; align-items: center; gap: 5px;
      padding: 4px 10px; border-radius: 999px; font-size: 12px; font-weight: 800;
      background: rgba(15, 23, 42, 0.85); border: 1px solid rgba(56, 189, 248, 0.45); color: #fff;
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
      z-index: 10090; background: linear-gradient(135deg, #065f46, #047857);
      color: #ffffff; border: 2px solid #6ee7b7; border-radius: 14px;
      padding: 9px 15px; font-size: 13px; font-weight: 800;
      box-shadow: 0 10px 28px rgba(0, 0, 0, 0.6); max-width: 92vw; text-align: center;
      pointer-events: none;
    }

    /* ===== FULL-SCREEN DEEP-BLACK 3D AI MENTOR REELS STUDIO ===== */
    #fsReelsOverlay {
      position: fixed; inset: 0; width: 100vw; height: 100vh; height: 100dvh;
      z-index: 9800; background: #000000; display: none; flex-direction: column;
      overflow: hidden; overscroll-behavior: contain; touch-action: none;
      font-family: inherit; color: #ffffff;
    }
    #fsReelsOverlay.open { display: flex; }

    .fsr-seg-bar {
      position: relative; z-index: 12; display: flex; gap: 3px;
      padding: max(6px, env(safe-area-inset-top)) 10px 3px; background: #000000;
    }
    .fsr-seg { flex: 1; height: 3px; border-radius: 3px; background: rgba(255,255,255,0.18); }
    .fsr-seg.done { background: #10b981; }
    .fsr-seg.cur { background: linear-gradient(90deg, #fbbf24, #38bdf8); }

    .fsr-top-bar {
      position: relative; z-index: 12;
      display: flex; align-items: center; justify-content: space-between; gap: 6px;
      padding: 3px 10px 4px; background: #000000;
    }
    .fsr-close-btn {
      width: 34px; height: 34px; border-radius: 50%;
      border: 1.5px solid rgba(255,255,255,0.24);
      background: rgba(15,23,42,0.88); color: #fff; font-size: 15px; font-weight: 900;
      cursor: pointer; display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0;
    }
    .fsr-mini-pill {
      display: inline-flex; align-items: center; gap: 4px;
      padding: 5px 9px; border-radius: 999px; font-size: 11px; font-weight: 800;
      background: rgba(18, 26, 44, 0.92); border: 1px solid rgba(255,255,255,0.2);
      color: #f8fafc; cursor: pointer; font-family: inherit; white-space: nowrap;
    }
    .fsr-mini-pill.gold { border-color: rgba(251,191,36,0.72); color: #fde68a; background: rgba(245,158,11,0.16); }
    .fsr-mini-pill.cyan { border-color: rgba(56,189,248,0.65); color: #bae6fd; background: rgba(14,165,233,0.16); }
    .fsr-chap-pill {
      flex: 1; min-width: 0; display: inline-flex; align-items: center; justify-content: center; gap: 4px;
      padding: 5.5px 9px; border-radius: 999px;
      background: rgba(14,22,40,0.92); border: 1px solid rgba(251,191,36,0.58);
      color: #fde68a; font-size: 11.4px; font-weight: 800; cursor: pointer;
      white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    }

    /* Subject-wise horizontal Reels strip inside Full-Screen Studio */
    .fsr-sub-strip {
      position: relative; z-index: 12; display: flex; gap: 5px;
      padding: 3px 10px 6px; background: #000000;
      overflow-x: auto; -webkit-overflow-scrolling: touch; scrollbar-width: none;
      border-bottom: 1px solid rgba(255,255,255,0.1);
    }
    .fsr-sub-strip::-webkit-scrollbar { display: none; }
    .fsr-sub-chip {
      flex-shrink: 0; padding: 4.5px 9px; border-radius: 999px;
      border: 1.2px solid rgba(255,255,255,0.18); background: rgba(16, 22, 38, 0.9);
      color: #cbd5e1; font-size: 11px; font-weight: 800; cursor: pointer; font-family: inherit;
    }
    .fsr-sub-chip.active {
      background: linear-gradient(135deg, rgba(245,158,11,0.28), rgba(56,189,248,0.26));
      border-color: #fbbf24; color: #ffffff;
    }

    /* ===== UPPER FIXED-CAMERA 3D MENTOR STUDIO (LAYER-OPTIMIZED FOR REDMI 9A) ===== */
    .fsr-studio {
      position: relative; width: 100%; height: 31vh; min-height: 196px; max-height: 256px;
      flex-shrink: 0; overflow: hidden; background: #040712;
      border-bottom: 1px solid rgba(255,255,255,0.14);
      display: flex; align-items: flex-end; justify-content: center;
    }
    .fsr-studio-bg { position: absolute; inset: 0; z-index: 0; transition: background 0.35s ease; }
    .fsr-bg-black { background: radial-gradient(circle at 50% 34%, #1e2a4a 0%, #090e1d 54%, #000000 100%); }
    .fsr-bg-class { background: radial-gradient(circle at 50% 34%, #0f4640 0%, #072027 54%, #02080c 100%); }
    .fsr-bg-lib   { background: radial-gradient(circle at 50% 34%, #452411 0%, #1c100a 54%, #040203 100%); }

    .fsr-rim {
      position: absolute; width: 220px; height: 220px; border-radius: 50%;
      top: 0; left: 50%; transform: translateX(-50%);
      background: radial-gradient(circle, rgba(56,189,248,0.34) 0%, rgba(251,191,36,0.14) 46%, transparent 72%);
      z-index: 1; pointer-events: none;
    }
    .fsr-studio.speaking .fsr-rim { animation: fsrRimPulse 1.0s ease-in-out infinite; }
    @keyframes fsrRimPulse {
      0%, 100% { transform: translateX(-50%) scale(1); opacity: 0.85; }
      50% { transform: translateX(-50%) scale(1.09); opacity: 1; }
    }

    .fsr-avatar-wrap {
      position: relative; z-index: 3; width: 248px; height: 204px;
      display: flex; align-items: flex-end; justify-content: center;
      transform-origin: bottom center;
      filter: drop-shadow(0 8px 14px rgba(0, 0, 0, 0.72));
      animation: fsrBreathe 3.6s ease-in-out infinite;
    }
    .fsr-avatar-wrap svg { width: 248px; height: 204px; display: block; }
    @keyframes fsrBreathe { 0%, 100% { transform: translateY(0) scale(1); } 50% { transform: translateY(-2px) scale(1.01); } }
    .fsr-avatar-wrap.speaking-move { animation: fsrSpeakNod 0.92s ease-in-out infinite; }
    @keyframes fsrSpeakNod {
      0%, 100% { transform: translateY(0) rotate(0deg); }
      35% { transform: translateY(-2px) rotate(1.1deg); }
      70% { transform: translateY(-1px) rotate(-1.1deg); }
    }
    .fsr-avatar-wrap.expr-celebrate { animation: fsrJoyJump 0.5s ease-in-out 2; }
    @keyframes fsrJoyJump { 0%, 100% { transform: translateY(0) scale(1); } 50% { transform: translateY(-6px) scale(1.04); } }
    .fsr-avatar-wrap.expr-empathy { transform: translateY(1px) rotate(-1.6deg); }

    .fsr-hand-point { animation: fsrPointBob 1.1s ease-in-out infinite; transform-origin: 55px 190px; }
    @keyframes fsrPointBob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(5px); } }
    .fsr-hand-explain { animation: fsrExplainWave 1.2s ease-in-out infinite; transform-origin: 55px 190px; }
    @keyframes fsrExplainWave { 0%, 100% { transform: rotate(0deg); } 50% { transform: rotate(7deg); } }
    .fsr-hand-thumb { animation: fsrThumbPop 0.55s ease-in-out 2; transform-origin: 55px 190px; }
    @keyframes fsrThumbPop { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.12) translateY(-4px); } }

    .fsr-mood-badge {
      position: absolute; left: 8px; top: 6px; z-index: 5;
      background: rgba(0,0,0,0.74); border: 1px solid rgba(251,191,36,0.52);
      border-radius: 999px; padding: 2.5px 8px; font-size: 10px; font-weight: 800; color: #fde68a;
    }
    .fsr-studio-tools {
      position: absolute; right: 8px; top: 6px; z-index: 5; display: flex; gap: 5px;
    }
    .fsr-caption-bar {
      position: absolute; left: 8px; bottom: 6px; z-index: 5;
      max-width: calc(100% - 16px);
      background: rgba(0, 0, 0, 0.82); border: 1px solid rgba(56,189,248,0.45);
      border-radius: 10px; padding: 4px 9px; font-size: 11px; font-weight: 700;
      color: #e0f2fe; line-height: 1.35; display: flex; align-items: center; gap: 6px;
    }
    .fsr-live-dot { width: 7px; height: 7px; border-radius: 50%; background: #10b981; flex-shrink: 0; box-shadow: 0 0 8px #10b981; }
    .fsr-live-dot.idle { background: #64748b; box-shadow: none; }
    .fsr-sparkle {
      position: absolute; inset: 0; z-index: 4; pointer-events: none;
      display: none; align-items: center; justify-content: center; font-size: 28px;
    }
    .fsr-sparkle.show { display: flex; animation: fsrBurstFade 1.0s ease-out forwards; }
    @keyframes fsrBurstFade { 0% { transform: scale(0.5); opacity: 1; } 100% { transform: scale(1.42) translateY(-20px); opacity: 0; } }

    /* ===== LOWER SWIPEABLE QUESTION & OPTIONS STAGE ===== */
    .fsr-stage {
      position: relative; z-index: 2; flex: 1; width: 100%; overflow: hidden;
      background: linear-gradient(180deg, #03060f 0%, #000000 100%);
      display: flex; flex-direction: column;
    }
    .fsr-slide {
      position: relative; flex: 1; width: 100%; height: 100%;
      padding: 8px 62px 8px 11px;
      display: flex; flex-direction: column; justify-content: space-between;
      overflow-y: auto; -webkit-overflow-scrolling: touch;
      will-change: transform, opacity;
      transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.2s ease;
    }
    .fsr-slide.dragging { transition: none !important; }
    .fsr-slide.anim-up { transform: translateY(-38px); opacity: 0.18; }
    .fsr-slide.anim-down { transform: translateY(38px); opacity: 0.18; }
    .fsr-slide.anim-shake { animation: fsrShake 0.3s ease; }
    @keyframes fsrShake { 0%, 100% { transform: translateY(0); } 35% { transform: translateY(-9px); } 70% { transform: translateY(4px); } }

    .fsr-glass-card {
      background: rgba(12, 18, 34, 0.78);
      border: 1.5px solid rgba(255, 255, 255, 0.18);
      border-radius: 16px; padding: 11px 11px;
      box-shadow: 0 10px 26px rgba(0, 0, 0, 0.52);
    }
    .fsr-meta-tags { display: flex; flex-wrap: wrap; gap: 5px; align-items: center; margin-bottom: 6px; }
    .fsr-q-box { font-size: 15.6px; font-weight: 900; line-height: 1.46; color: #ffffff; }
    .fsr-q-sub {
      margin-top: 4px; margin-bottom: 9px; padding: 5px 8px; border-radius: 8px;
      background: rgba(56, 189, 248, 0.1); border-left: 2.5px solid #38bdf8;
      font-size: 12px; font-weight: 700; color: #bae6fd; line-height: 1.42;
    }
    .fsr-opts { display: flex; flex-direction: column; gap: 7px; }
    .fsr-opt {
      width: 100%; text-align: left; padding: 8.5px 11px; border-radius: 12px;
      border: 1.5px solid rgba(255,255,255,0.2);
      background: rgba(15, 23, 42, 0.84);
      color: #f8fafc; font-size: 13.2px; font-weight: 700; line-height: 1.38;
      cursor: pointer; font-family: inherit; white-space: pre-line;
    }
    .fsr-opt:active { transform: scale(0.985); }
    .fsr-opt.big-opt { font-size: 12.2px; padding: 7.5px 10px; line-height: 1.38; }
    .fsr-opt.ok { background: linear-gradient(135deg, #065f46, #047857); border-color: #34d399; color: #ecfdf5; }
    .fsr-opt.bad { background: linear-gradient(135deg, #7f1d1d, #991b1b); border-color: #f87171; color: #fef2f2; }
    .fsr-explain {
      margin-top: 8px; padding: 9px 10px; border-radius: 12px;
      background: rgba(5, 10, 24, 0.94); border: 1.5px solid rgba(251, 191, 36, 0.65);
      font-size: 12.4px; line-height: 1.52; color: #fef3c7; white-space: pre-line;
    }
    .fsr-explain.warm-ok { border-color: #34d399; }
    .fsr-vocab-strip {
      margin-top: 6px; padding-top: 6px; border-top: 1px dashed rgba(255,255,255,0.18);
      font-size: 11.4px; color: #7dd3fc; font-weight: 700;
    }

    /* Bottom Swipe Cue + Student Creator Bar */
    .fsr-bottom-area {
      margin-top: 8px; display: flex; flex-direction: column; gap: 6px;
      padding-bottom: max(4px, env(safe-area-inset-bottom));
    }
    .fsr-swipe-cue {
      text-align: center; padding: 6px 10px; border-radius: 999px;
      background: rgba(16, 185, 129, 0.24); border: 1px solid rgba(52, 211, 153, 0.72);
      color: #a7f3d0; font-size: 11.8px; font-weight: 800;
      animation: fsrFloatUp 1.3s ease-in-out infinite;
    }
    .fsr-lock-cue {
      text-align: center; padding: 5.5px 10px; border-radius: 999px;
      background: rgba(14, 22, 40, 0.68); border: 1px dashed rgba(255, 255, 255, 0.22);
      color: #94a3b8; font-size: 11px; font-weight: 700;
    }
    @keyframes fsrFloatUp { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-4px); } }

    .fsr-creator-row {
      display: flex; align-items: center; gap: 9px;
      background: rgba(10, 15, 28, 0.88); border: 1px solid rgba(255,255,255,0.15);
      border-radius: 13px; padding: 5.5px 9px;
    }
    .fsr-creator-av-wrap { position: relative; width: 38px; height: 38px; flex-shrink: 0; cursor: pointer; }
    .fsr-creator-av {
      width: 38px; height: 38px; border-radius: 50%; object-fit: cover;
      border: 2px solid #fbbf24; background: #081226; display: block;
    }
    .fsr-av-cam {
      position: absolute; right: -2px; bottom: -2px; width: 15px; height: 15px;
      border-radius: 50%; background: #0284c7; border: 1.5px solid #fff; color: #fff;
      font-size: 8px; display: flex; align-items: center; justify-content: center;
    }
    .fsr-creator-meta { min-width: 0; flex: 1; }
    .fsr-creator-name {
      font-size: 12.8px; font-weight: 900; color: #ffffff;
      white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
      display: flex; align-items: center; gap: 5px;
    }
    .fsr-music-ticker {
      display: inline-flex; align-items: center; gap: 6px; margin-top: 2px;
      font-size: 10.8px; font-weight: 700; color: #7dd3fc; cursor: pointer;
      max-width: 100%; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    }
    .fsr-eq { display: inline-flex; align-items: flex-end; gap: 2px; height: 10px; }
    .fsr-eq span { width: 2.5px; background: #fbbf24; border-radius: 2px; animation: fsrEqBounce 0.65s ease-in-out infinite; }
    .fsr-eq span:nth-child(2) { animation-delay: 0.16s; background: #38bdf8; }
    .fsr-eq span:nth-child(3) { animation-delay: 0.32s; background: #34d399; }
    .fsr-eq.paused span { animation: none; height: 3px !important; opacity: 0.45; }
    @keyframes fsrEqBounce { 0%, 100% { height: 3px; } 50% { height: 10px; } }

    /* Right Instagram Action Rail */
    .fsr-rail {
      position: absolute; right: 6px; bottom: 12px; z-index: 6;
      display: flex; flex-direction: column; gap: 10px; align-items: center;
    }
    .fsr-rail-btn {
      display: flex; flex-direction: column; align-items: center; gap: 2px;
      background: none; border: none; color: #ffffff; cursor: pointer; font-family: inherit; padding: 0;
    }
    .fsr-rail-ico {
      width: 41px; height: 41px; border-radius: 50%;
      background: rgba(12, 18, 34, 0.86); border: 1.5px solid rgba(255,255,255,0.24);
      display: flex; align-items: center; justify-content: center; font-size: 17.5px;
    }
    .fsr-rail-btn:active .fsr-rail-ico { transform: scale(1.14); }
    .fsr-rail-btn.liked .fsr-rail-ico { background: #e11d48; border-color: #fda4af; }
    .fsr-rail-btn.active-on .fsr-rail-ico { background: rgba(16, 185, 129, 0.82); border-color: #6ee7b7; }
    .fsr-rail-lbl { font-size: 9.2px; font-weight: 800; color: #f1f5f9; text-shadow: 0 1px 4px #000; }

    .fsr-vinyl {
      width: 41px; height: 41px; border-radius: 50%;
      background: radial-gradient(circle, #fbbf24 0%, #fbbf24 22%, #0f172a 26%, #1e293b 52%, #0f172a 76%, #38bdf8 100%);
      border: 2px solid #fbbf24; display: flex; align-items: center; justify-content: center;
      font-size: 13px; animation: fsrSpin 4s linear infinite;
    }
    .fsr-vinyl.paused { animation-play-state: paused; opacity: 0.55; }
    @keyframes fsrSpin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }

    .fsr-heart-burst {
      position: fixed; left: 50%; top: 46%; transform: translate(-50%, -50%) scale(0.3);
      font-size: 82px; z-index: 10040; pointer-events: none; opacity: 0;
      animation: fsrHeartPop 0.7s ease-out forwards;
    }
    @keyframes fsrHeartPop {
      0% { transform: translate(-50%, -50%) scale(0.35); opacity: 0.95; }
      45% { transform: translate(-50%, -58%) scale(1.22); opacity: 1; }
      100% { transform: translate(-50%, -82%) scale(1.38); opacity: 0; }
    }

    /* Bottom Sheets */
    .fsr-sheet-backdrop {
      position: fixed; inset: 0; z-index: 9930;
      background: rgba(0, 0, 0, 0.84); display: none;
      align-items: flex-end; justify-content: center;
    }
    .fsr-sheet-backdrop.open { display: flex; }
    .fsr-sheet-box {
      width: 100%; max-width: 560px; max-height: 78vh;
      background: #0a1122; border-top: 2px solid #fbbf24;
      border-radius: 20px 20px 0 0; padding: 14px;
      display: flex; flex-direction: column; overflow: hidden;
    }
    .fsr-sheet-list {
      overflow-y: auto; margin-top: 10px; display: flex; flex-direction: column; gap: 7px; padding-bottom: 12px;
    }
    .fsr-chap-row {
      width: 100%; text-align: left; padding: 10px 12px; border-radius: 12px;
      border: 1px solid rgba(56,189,248,0.28); background: rgba(15,23,42,0.9);
      color: #f8fafc; font-size: 13px; font-weight: 700; cursor: pointer;
      display: flex; align-items: center; justify-content: space-between; gap: 8px;
    }
    .fsr-chap-row.cur { border-color: #fbbf24; background: rgba(245,158,11,0.18); color: #fde68a; }
    .fsr-mixer-slider { width: 100%; accent-color: #fbbf24; height: 7px; cursor: pointer; }
  `;
  document.head.appendChild(st);

  // 3. Levels, Books, Studio BGs & Non-Repetitive Natural Dialogues
  const SPARK_LEVELS = [
    { minXp: 0,    name: "शुरुआत",        icon: "🌱", badge: "Level 1" },
    { minXp: 150,  name: "तेज़ विद्यार्थी",  icon: "⚡", badge: "Level 2" },
    { minXp: 400,  name: "कक्षा स्टार",     icon: "🌟", badge: "Level 3" },
    { minXp: 800,  name: "ज़िला टॉपर",     icon: "🏅", badge: "Level 4" },
    { minXp: 1500, name: "बोर्ड चैंपियन",   icon: "🏆", badge: "Level 5" }
  ];

  const REEL_BOOKS = [
    { id: "geo",  icon: "🌍", short: "भूगोल",   name: "भूगोल (Geography)",        sub: "सभी 28 अध्याय • खण्ड अ, ब व स" },
    { id: "hist", icon: "🏛️", short: "इतिहास",  name: "इतिहास (History)",          sub: "सभी 9 अध्याय • बोर्ड पैटर्न" },
    { id: "pol",  icon: "⚖️", short: "राजनीति", name: "राजनीति विज्ञान (Pol.Sci)", sub: "सभी 7 अध्याय • बोर्ड पैटर्न" },
    { id: "hin",  icon: "📖", short: "हिंदी",   name: "हिंदी (Hindi)",             sub: "सभी 7 अध्याय • आरोह व वितान" },
    { id: "eng",  icon: "🔤", short: "अंग्रेज़ी", name: "अंग्रेज़ी (English)",        sub: "सभी 6 अध्याय • Flamingo/Vistas" },
    { id: "comp", icon: "💻", short: "कंप्यूटर", name: "कंप्यूटर कोर्स (A to Z)",   sub: "सभी 12 अध्याय • Windows/Linux" }
  ];

  const STUDIO_BGS = [
    { cls: "fsr-bg-black", label: "🎬 ब्लैक" },
    { cls: "fsr-bg-class", label: "🏫 क्लास" },
    { cls: "fsr-bg-lib",   label: "📚 लाइब्रेरी" }
  ];

  const QUESTION_INTROS = [
    "अच्छा, यह वाला सवाल देखते हैं—",
    "एक बढ़िया सवाल सामने आया है—",
    "इसमें अक्सर लोग उलझ जाते हैं, जरा ध्यान से देखो—",
    "चलो इसका सही अंदाज़ा लगाते हैं—",
    "यह बोर्ड पेपर के लिए बहुत ज़रूरी सवाल है—",
    "एक दिलचस्प प्रश्न—",
    "देखते हैं इस पर तुम्हारी क्या समझ है—",
    "बहुत काम का सवाल है, ध्यान से सुनो—",
    "अगला पड़ाव यह रहा—",
    "इसका जवाब बड़ा आसान है, बस ध्यान से पढ़ो—"
  ];

  const PRAISE_LINES = [
    "वाह {name}, एकदम सटीक पकड़ा!",
    "बढ़िया! बिल्कुल सही जवाब है।",
    "शाबाश {name}, बहुत तेज़ सोचा तुमने!",
    "एकदम सही! यह विषय तो तुम्हारा पक्का है।",
    "कमाल कर दिया, बिना अटके सही उत्तर चुना!",
    "जबरदस्त {name}, ऐसे ही समझ के साथ चलो!",
    "सही निशाने पर लगा जवाब, बहुत अच्छे!",
    "बहुत सुंदर, कॉन्सेप्ट बिल्कुल साफ़ है तुम्हारा!",
    "परफेक्ट! अगली रील भी ऐसी ही आसान लगेगी।",
    "वाह, इसमें तो पूरे अंक पक्के समझो!"
  ];

  const GENTLE_LINES = [
    "कोई बात नहीं, इस सवाल में बहुत लोग चूक जाते हैं।",
    "अच्छा प्रयास था {name}! बस छोटा-सा अंतर है, अभी साफ़ हो जाएगा।",
    "कोई दिक्कत नहीं, एक बार समझ लेने से अब यह कभी गलत नहीं होगा।",
    "बिल्कुल तनाव मत लो, सही उत्तर बहुत सरल है।",
    "चलो इसे एकदम आसान शब्दों में समझ लेते हैं।",
    "कोशिश बढ़िया थी, सही उत्तर यहाँ देखो।",
    "इसी बहाने यह पक्का समझ आ गया {name}!",
    "एक नई बात साफ़ हो गई, अब परीक्षा में यह सीधे बनेगा।"
  ];

  const _recentPick = { intro: [], praise: [], gentle: [] };
  function pickFreshLine(pool, key, name) {
    const hist = _recentPick[key];
    let cands = pool.map((_, i) => i).filter(i => !hist.includes(i));
    if (!cands.length) { hist.length = 0; cands = pool.map((_, i) => i); }
    const idx = cands[Math.floor(Math.random() * cands.length)];
    hist.push(idx);
    if (hist.length > Math.min(6, pool.length - 1)) hist.shift();
    return pool[idx].replace(/\{name\}/g, name || "दोस्त");
  }

  // =========================================================================
  // 4. SMART BILINGUAL HI <-> EN HELPER (TRANSLATES QUESTIONS + KEY TERMS!)
  // =========================================================================
  const CORE_TERMS = [
    ["नव-निश्चयवाद", "Neo-Determinism"], ["रुको और जाओ", "Stop and Go"], ["निश्चयवाद", "Determinism"],
    ["संभववाद", "Possibilism"], ["मानव भूगोल", "Human Geography"], ["जनसंख्या घनत्व", "Population Density"],
    ["प्रवास", "Migration"], ["मानव विकास", "Human Development"], ["प्राथमिक क्रिया", "Primary Activity"],
    ["द्वितीयक क्रिया", "Secondary Activity"], ["तृतीयक क्रिया", "Tertiary Activity"], ["स्वेज नहर", "Suez Canal"],
    ["पनामा नहर", "Panama Canal"], ["भूमध्य सागर", "Mediterranean Sea"], ["लाल सागर", "Red Sea"],
    ["जल-संभर", "Watershed"], ["नगरीकरण", "Urbanisation"], ["परिवहन", "Transport"], ["व्यापार", "Trade"],
    ["माध्यिका", "Median"], ["समांतर माध्य", "Arithmetic Mean"], ["बहुलक", "Mode"], ["वृत्त आरेख", "Pie Chart"],
    ["समवृष्टि रेखा", "Isohyet Line"], ["क्षेत्रीय सर्वेक्षण", "Field Survey"], ["हड़प्पा सभ्यता", "Harappan Civilisation"],
    ["मोहनजोदड़ो", "Mohenjodaro"], ["लोथल", "Lothal"], ["साँची स्तूप", "Sanchi Stupa"], ["महाजनपद", "Mahajanapada"],
    ["अशोक", "Ashoka"], ["अभिलेख", "Inscription"], ["भक्ति आंदोलन", "Bhakti Movement"], ["विजयनगर", "Vijayanagara"],
    ["संविधान सभा", "Constituent Assembly"], ["संयुक्त राष्ट्र संघ", "United Nations (UNO)"], ["सुरक्षा परिषद", "Security Council"],
    ["वीटो", "Veto Power"], ["शीत युद्ध", "Cold War"], ["गुटनिरपेक्षता", "Non-Alignment"], ["बर्लिन की दीवार", "Berlin Wall"],
    ["देशी रियासत", "Princely State"], ["एकीकरण", "Integration"], ["आपातकाल", "Emergency"], ["लोकतंत्र", "Democracy"],
    ["अलंकार", "Figure of Speech"], ["विरोधाभास", "Paradox"], ["रेखाचित्र", "Sketch/Memoir"], ["छंद", "Meter"],
    ["रस", "Poetic Sentiment"], ["कंप्यूटर", "Computer"], ["ऑपरेटिंग सिस्टम", "Operating System"], ["मेमोरी", "Memory"],
    ["साइबर सुरक्षा", "Cyber Security"], ["फ़िशिंग", "Phishing"], ["सही विकल्प", "Multiple Choice"],
    ["रिक्त स्थान", "Fill in the Blank"], ["सत्य", "True"], ["असत्य", "False"], ["सही जोड़ी", "Match the Following"],
    ["एक शब्द", "One Word"], ["प्रमुख", "Main/Major"], ["अंतर", "Difference"], ["विशेषता", "Feature"],
    ["सिद्धांत", "Theory/Principle"], ["खोज", "Discovery"], ["मुख्यालय", "Headquarters"], ["राजधानी", "Capital"],
    ["भारत", "India"], ["मध्य प्रदेश", "Madhya Pradesh"], ["विश्व", "World"], ["अर्थ", "Meaning"]
  ];

  function extractBilingualTerms(text) {
    const found = [];
    const src = String(text || "");
    const seen = new Set();
    const globalDict = window.AASHENEE_BILINGUAL_DICT || (typeof BILINGUAL_DICT !== "undefined" ? BILINGUAL_DICT : null);
    for (let i = 0; i < CORE_TERMS.length && found.length < 4; i++) {
      const [hi, en] = CORE_TERMS[i];
      if (src.includes(hi) && !seen.has(hi)) {
        seen.add(hi);
        found.push(hi + " = " + en);
      }
    }
    if (globalDict && typeof globalDict === "object" && found.length < 4) {
      const keys = Object.keys(globalDict);
      for (let i = 0; i < keys.length && found.length < 4; i++) {
        const k = keys[i];
        if (k.length >= 4 && src.includes(k) && !seen.has(k) && typeof globalDict[k] === "string") {
          seen.add(k);
          found.push(k + " = " + globalDict[k]);
        }
      }
    }
    return found;
  }

  function buildSecondaryTranslation(qText, explicitEn, kindLabel) {
    if (explicitEn && explicitEn.trim()) return explicitEn.trim();
    const s = String(qText || "").trim();
    const devCount = (s.match(/[\u0900-\u097F]/g) || []).length;
    const latCount = (s.match(/[A-Za-z]/g) || []).length;

    if (latCount > devCount * 2 && devCount < 8) {
      const terms = extractBilingualTerms(s);
      return "हिंदी समझ: इस अंग्रेज़ी प्रश्न का सही विकल्प नीचे चुनें" + (terms.length ? (" • " + terms.join(" | ")) : "।");
    }

    const terms = extractBilingualTerms(s);
    let prefix = "English Meaning: ";
    if (s.includes("किसने")) prefix += "Who presented / discovered this? ";
    else if (s.includes("कहाँ") || s.includes("किस राज्य") || s.includes("किस ज़िले")) prefix += "Where / Which place is this located? ";
    else if (s.includes("कब") || s.includes("वर्ष")) prefix += "When / In which year did this happen? ";
    else if (s.includes("किसे कहते") || s.includes("परिभाषित") || s.includes("अर्थ")) prefix += "What is the definition / meaning? ";
    else if (s.includes("अंतर")) prefix += "What is the key difference? ";
    else if (s.includes("________") || (kindLabel && kindLabel.includes("रिक्त"))) prefix += "Fill in the blank with the correct term. ";
    else if (kindLabel && kindLabel.includes("सत्य")) prefix += "Identify whether this statement is True or False. ";
    else if (kindLabel && kindLabel.includes("जोड़ी")) prefix += "Match the correct pair from below. ";
    else prefix += "Choose the accurate board answer. ";

    if (terms.length) return prefix + "(" + terms.join(" • ") + ")";
    return prefix + "(" + (kindLabel || "Board Question") + ")";
  }

  // 5. State Helpers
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
      if (xp >= SPARK_LEVELS[i].minXp) { cur = SPARK_LEVELS[i]; next = SPARK_LEVELS[i + 1] || null; }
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
        weeklyLog: {}, reelsMusicOn: true, reelsVoiceOn: true,
        musicVol: 65, musicTrackIdx: 0, musicAutoSwitch: true,
        mentorGender: "female", studioBgIdx: 0, reelLangMode: "both"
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
        } else if (gap > 2) sp.streak = 0;
      }
      sp.todayDate = today;
      sp.todayReels = 0; sp.todayRapid = 0; sp.todayWeakFixed = 0; sp.todayCelebrated = false;
    }
    if (!sp.likedReels || typeof sp.likedReels !== "object") sp.likedReels = {};
    if (!Array.isArray(sp.savedReels)) sp.savedReels = [];
    if (!sp.bookProgress || typeof sp.bookProgress !== "object") sp.bookProgress = {};
    if (!Array.isArray(sp.weakPool)) sp.weakPool = [];
    if (!sp.weeklyLog || typeof sp.weeklyLog !== "object") sp.weeklyLog = {};
    if (typeof sp.reelsMusicOn === "undefined") sp.reelsMusicOn = true;
    if (typeof sp.reelsVoiceOn === "undefined") sp.reelsVoiceOn = true;
    if (typeof sp.musicVol !== "number" || isNaN(sp.musicVol)) sp.musicVol = 65;
    if (typeof sp.musicTrackIdx !== "number" || isNaN(sp.musicTrackIdx)) sp.musicTrackIdx = 0;
    if (typeof sp.musicAutoSwitch === "undefined") sp.musicAutoSwitch = true;
    if (sp.mentorGender !== "male" && sp.mentorGender !== "female") sp.mentorGender = "female";
    if (typeof sp.studioBgIdx !== "number") sp.studioBgIdx = 0;
    if (!["both", "hi", "en"].includes(sp.reelLangMode)) sp.reelLangMode = "both";
    return sp;
  }

  function showSparkToast(msg) {
    const old = document.getElementById("spToastBox");
    if (old) old.remove();
    const div = document.createElement("div");
    div.id = "spToastBox"; div.className = "sp-toast"; div.textContent = msg;
    document.body.appendChild(div);
    setTimeout(() => { if (div && div.parentNode) div.remove(); }, 3000);
  }

  function triggerHeartBurstAnimation() {
    const el = document.createElement("div");
    el.className = "fsr-heart-burst"; el.textContent = "❤️";
    document.body.appendChild(el);
    setTimeout(() => { if (el && el.parentNode) el.remove(); }, 740);
  }

  function playSparkTone(type) {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      const ac = new AC();
      const osc = ac.createOscillator(), g = ac.createGain();
      osc.type = "triangle";
      const now = ac.currentTime;
      if (type === "good") {
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.exponentialRampToValueAtTime(783.99, now + 0.11);
      } else if (type === "win") {
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.setValueAtTime(659.25, now + 0.09);
        osc.frequency.setValueAtTime(783.99, now + 0.18);
      } else {
        osc.frequency.setValueAtTime(329.63, now);
        osc.frequency.exponentialRampToValueAtTime(246.94, now + 0.16);
      }
      g.gain.setValueAtTime(0.001, now);
      g.gain.exponentialRampToValueAtTime(0.11, now + 0.02);
      g.gain.exponentialRampToValueAtTime(0.001, now + (type === "win" ? 0.34 : 0.18));
      osc.connect(g); g.connect(ac.destination);
      osc.start(now); osc.stop(now + 0.36);
    } catch (e) {}
  }

  function awardSparkActivity(xpGain, fieldName) {
    const sp = ensureSparkState();
    const today = getTodayISO();
    if (!sp.weeklyLog[today]) sp.weeklyLog[today] = { reels: 0, rapid: 0, xp: 0 };
    if (xpGain > 0) { sp.xp = (sp.xp || 0) + xpGain; sp.weeklyLog[today].xp += xpGain; }
    if (fieldName === "reel") { sp.todayReels += 1; sp.weeklyLog[today].reels += 1; }
    else if (fieldName === "rapid") { sp.todayRapid += 1; sp.weeklyLog[today].rapid += 1; }
    else if (fieldName === "weak") { sp.todayWeakFixed += 1; }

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
  // 6. LAYER-OPTIMIZED 3D-SHADED MENTOR AVATAR + HAND GESTURES + 7-VISEME LIP-SYNC
  //    (CHROME-SAFE ZERO SVG FILTER ENGINE, UNIQUE IDs, LAYER-ONLY UPDATES!)
  // =========================================================================
  const _mentor = {
    mountedGender: "",
    expression: "welcome",
    handPose: "rest",
    mouth: 0,
    blink: false,
    speaking: false,
    lipTimer: null,
    watchTimer: null,
    lipSeq: [],
    lipPos: 0,
    speechToken: 0
  };

  function getMouthLayerMarkup(viseme, expr) {
    if (viseme === 0) {
      if (expr === "celebrate") {
        return `<path d="M103,131 Q120,147 137,131 Q120,136 103,131 Z" fill="#ffffff" stroke="#8b2c3b" stroke-width="1.8"/>`;
      }
      if (expr === "empathy") {
        return `<path d="M108,135 Q120,140 132,135" fill="none" stroke="#8b2c3b" stroke-width="2.4" stroke-linecap="round"/>`;
      }
      return `<path d="M106,133 Q120,141 134,133" fill="none" stroke="#8b2c3b" stroke-width="2.4" stroke-linecap="round"/>`;
    }
    if (viseme === 1) {
      return `<path d="M107,134 Q120,135.5 133,134" fill="none" stroke="#7a2232" stroke-width="3.2" stroke-linecap="round"/>`;
    }
    if (viseme === 2) {
      return `<path d="M105,130 Q120,151 135,130 Q120,133.5 105,130 Z" fill="#5b1824" stroke="#8b2c3b" stroke-width="1.8"/><path d="M109,131.5 Q120,134.5 131,131.5" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round"/><ellipse cx="120" cy="142" rx="6.5" ry="2.8" fill="#d95b72"/>`;
    }
    if (viseme === 3) {
      return `<ellipse cx="120" cy="136.5" rx="7.2" ry="6.5" fill="#5b1824" stroke="#8b2c3b" stroke-width="1.8"/><ellipse cx="120" cy="140" rx="4" ry="2" fill="#d95b72"/>`;
    }
    if (viseme === 4) {
      return `<path d="M104,132 Q120,143 136,132 Q120,135 104,132 Z" fill="#5b1824" stroke="#8b2c3b" stroke-width="1.7"/><path d="M108,133 Q120,135.5 132,133" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/>`;
    }
    if (viseme === 5) {
      return `<path d="M108,133 Q120,141 132,133 Q120,135 108,133 Z" fill="#5b1824" stroke="#8b2c3b" stroke-width="1.6"/>`;
    }
    return `<path d="M103,130 Q120,149 137,130 Q120,134 103,130 Z" fill="#5b1824" stroke="#8b2c3b" stroke-width="1.8"/><path d="M107,131.5 Q120,135.5 133,131.5" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round"/>`;
  }

  function getEyesLayerMarkup(blink, expr) {
    if (blink) {
      return `<path d="M96,102 Q104,106 112,102" fill="none" stroke="#1e1b18" stroke-width="2.5" stroke-linecap="round"/>
              <path d="M128,102 Q136,106 144,102" fill="none" stroke="#1e1b18" stroke-width="2.5" stroke-linecap="round"/>`;
    }
    const ry = expr === "celebrate" ? "7.6" : (expr === "empathy" ? "6.4" : "6.9");
    const pupilY = expr === "asking" ? "103.2" : "102";
    return `<ellipse cx="104" cy="102" rx="8.6" ry="${ry}" fill="#ffffff"/>
            <circle cx="104.8" cy="${pupilY}" r="4.7" fill="#2c1810"/>
            <circle cx="104.8" cy="${pupilY}" r="2.2" fill="#090707"/>
            <circle cx="106.8" cy="100" r="1.6" fill="#ffffff"/>
            <path d="M95,100 Q104,93 113,100" fill="none" stroke="#1e1b18" stroke-width="2.1" stroke-linecap="round"/>
            <ellipse cx="136" cy="102" rx="8.6" ry="${ry}" fill="#ffffff"/>
            <circle cx="135.2" cy="${pupilY}" r="4.7" fill="#2c1810"/>
            <circle cx="135.2" cy="${pupilY}" r="2.2" fill="#090707"/>
            <circle cx="137.2" cy="100" r="1.6" fill="#ffffff"/>
            <path d="M127,100 Q136,93 145,100" fill="none" stroke="#1e1b18" stroke-width="2.1" stroke-linecap="round"/>`;
  }

  function getHandLayerMarkup(pose) {
    if (pose === "point_down") {
      return `<g class="fsr-hand-point">
        <path d="M36,204 C38,186 48,176 58,176 C66,176 72,182 72,190 L72,196 L64,196 L64,209 C64,213 56,213 56,209 L56,196 L46,196 Z" fill="#edb68d" stroke="#b97b52" stroke-width="1.5"/>
        <circle cx="60" cy="212" r="3" fill="#fbbf24" opacity="0.85"/>
        <text x="16" y="182" fill="#fde68a" font-size="13" font-weight="900">👇</text>
      </g>`;
    }
    if (pose === "thumbs_up") {
      return `<g class="fsr-hand-thumb">
        <rect x="44" y="172" width="22" height="22" rx="6" fill="#edb68d" stroke="#b97b52" stroke-width="1.5"/>
        <path d="M51,172 L51,158 C51,153 59,153 59,158 L59,172 Z" fill="#f3c39d" stroke="#b97b52" stroke-width="1.5"/>
        <line x1="48" y1="179" x2="62" y2="179" stroke="#b97b52" stroke-width="1.1"/>
        <line x1="48" y1="185" x2="62" y2="185" stroke="#b97b52" stroke-width="1.1"/>
      </g>`;
    }
    if (pose === "explain_palm" || pose === "warm_wave") {
      return `<g class="fsr-hand-explain">
        <ellipse cx="55" cy="182" rx="11" ry="13" fill="#edb68d" stroke="#b97b52" stroke-width="1.4"/>
        <rect x="45" y="164" width="4.5" height="14" rx="2.2" fill="#f3c39d" stroke="#b97b52" stroke-width="1"/>
        <rect x="50.5" y="160" width="4.5" height="16" rx="2.2" fill="#f3c39d" stroke="#b97b52" stroke-width="1"/>
        <rect x="56" y="162" width="4.5" height="15" rx="2.2" fill="#f3c39d" stroke="#b97b52" stroke-width="1"/>
        <rect x="61.5" y="166" width="4.2" height="13" rx="2.1" fill="#f3c39d" stroke="#b97b52" stroke-width="1"/>
      </g>`;
    }
    return "";
  }

  function buildMentorBaseSVG(gender) {
    const isF = (gender === "female");
    const backHair = isF
      ? `<path d="M68,94 C64,52 90,26 120,26 C150,26 176,52 172,94 L178,162 C164,174 148,176 142,164 L98,164 C92,176 76,174 62,162 Z" fill="url(#fsr_hair)"/>`
      : `<path d="M76,92 C74,52 94,30 120,30 C146,30 166,52 164,92 Z" fill="url(#fsr_hair)"/>`;

    const frontHair = isF
      ? `<path d="M77,94 C78,56 96,38 120,38 C144,38 162,56 163,94 C156,74 142,60 124,58 C108,58 92,70 77,94 Z" fill="url(#fsr_hair)"/>
         <path d="M98,44 Q120,36 144,47" fill="none" stroke="rgba(255,255,255,0.24)" stroke-width="2.5" stroke-linecap="round"/>`
      : `<path d="M78,90 C78,54 96,34 122,34 C146,34 162,50 162,88 C154,68 144,58 124,56 C104,55 88,66 78,90 Z" fill="url(#fsr_hair)"/>
         <path d="M95,43 Q120,35 146,45" fill="none" stroke="rgba(255,255,255,0.24)" stroke-width="2.5" stroke-linecap="round"/>`;

    const outfit = isF
      ? `<path d="M36,225 C42,184 74,168 120,168 C166,168 198,184 204,225 Z" fill="url(#fsr_bf)"/>
         <path d="M96,170 L120,204 L144,170 Z" fill="#fef3c7"/>
         <path d="M92,170 L114,220 L82,214 Z" fill="#1e3a8a" opacity="0.88"/>
         <path d="M148,170 L126,220 L158,214 Z" fill="#1e3a8a" opacity="0.88"/>
         <circle cx="120" cy="83" r="2.2" fill="#dc2626"/>`
      : `<path d="M32,225 C38,182 72,166 120,166 C168,166 202,182 208,225 Z" fill="url(#fsr_bm)"/>
         <path d="M96,167 L120,208 L144,167 Z" fill="#f8fafc"/>
         <polygon points="116,182 124,182 127,220 120,225 113,220" fill="#d97706"/>
         <path d="M90,168 L114,220 L78,214 Z" fill="#0f172a" opacity="0.88"/>
         <path d="M150,168 L126,220 L162,214 Z" fill="#0f172a" opacity="0.88"/>`;

    const glasses = !isF
      ? `<g stroke="#fbbf24" stroke-width="1.7" fill="rgba(56,189,248,0.1)">
           <rect x="90" y="93" width="27" height="18" rx="5"/>
           <rect x="123" y="93" width="27" height="18" rx="5"/>
           <line x1="117" y1="101" x2="123" y2="101"/>
         </g>`
      : "";

    const beardShadow = !isF
      ? `<path d="M84,126 C86,150 102,162 120,162 C138,162 154,150 156,126 C150,144 136,152 120,152 C104,152 90,144 84,126 Z" fill="rgba(30,20,15,0.16)"/>`
      : "";

    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 248 220">
      <defs>
        <radialGradient id="fsr_skin" cx="46%" cy="38%" r="60%">
          <stop offset="0%" stop-color="#f9d5b6"/>
          <stop offset="68%" stop-color="#e5ae84"/>
          <stop offset="100%" stop-color="#c6875c"/>
        </radialGradient>
        <linearGradient id="fsr_neck" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#c5865b"/>
          <stop offset="100%" stop-color="#e5ae84"/>
        </linearGradient>
        <linearGradient id="fsr_hair" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#302420"/>
          <stop offset="55%" stop-color="#151212"/>
          <stop offset="100%" stop-color="#09090b"/>
        </linearGradient>
        <linearGradient id="fsr_bf" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#2563eb"/>
          <stop offset="100%" stop-color="#172554"/>
        </linearGradient>
        <linearGradient id="fsr_bm" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#334155"/>
          <stop offset="100%" stop-color="#0f172a"/>
        </linearGradient>
      </defs>

      <g>
        ${backHair}
        ${outfit}
        <rect x="105" y="146" width="30" height="30" rx="10" fill="url(#fsr_neck)"/>
        <ellipse cx="81" cy="108" rx="6.5" ry="11" fill="#dba076"/>
        <ellipse cx="159" cy="108" rx="6.5" ry="11" fill="#dba076"/>
        ${isF ? `<circle cx="80" cy="119" r="3" fill="#fbbf24"/><circle cx="160" cy="119" r="3" fill="#fbbf24"/>` : ""}
        <path d="M82,96 C82,62 98,48 120,48 C142,48 158,62 158,96 C158,132 142,158 120,158 C98,158 82,132 82,96 Z" fill="url(#fsr_skin)"/>
        <ellipse cx="110" cy="70" rx="18" ry="8" fill="#ffffff" opacity="0.14"/>
        <ellipse id="m_blushL" cx="96" cy="119" rx="10" ry="6" fill="#f43f5e" opacity="0.16"/>
        <ellipse id="m_blushR" cx="144" cy="119" rx="10" ry="6" fill="#f43f5e" opacity="0.16"/>
        ${beardShadow}
        <path id="m_browL" d="M93,88 Q104,84 114,88" fill="none" stroke="#1e1714" stroke-width="2.6" stroke-linecap="round"/>
        <path id="m_browR" d="M126,88 Q136,84 147,88" fill="none" stroke="#1e1714" stroke-width="2.6" stroke-linecap="round"/>
        <g id="m_eyes">${getEyesLayerMarkup(false, "welcome")}</g>
        ${glasses}
        <path d="M120,104 L117,118 Q120,121 124,118" fill="none" stroke="#b97b52" stroke-width="1.8" stroke-linecap="round"/>
        <g id="m_mouth">${getMouthLayerMarkup(0, "welcome")}</g>
        ${frontHair}
        <g id="m_hand"></g>
      </g>

      <g opacity="0.92">
        <line x1="220" y1="220" x2="196" y2="184" stroke="#64748b" stroke-width="3.5"/>
        <rect x="184" y="162" width="16" height="24" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="1.4"/>
        <line x1="187" y1="170" x2="197" y2="170" stroke="#94a3b8" stroke-width="1"/>
        <line x1="187" y1="175" x2="197" y2="175" stroke="#94a3b8" stroke-width="1"/>
      </g>
    </svg>`;
  }

  function syncMentorLayers(forceRemount) {
    const wrap = document.getElementById("fsrAvatarWrap");
    if (!wrap) return;
    const sp = ensureSparkState();
    if (forceRemount || _mentor.mountedGender !== sp.mentorGender || !document.getElementById("m_mouth")) {
      wrap.innerHTML = buildMentorBaseSVG(sp.mentorGender);
      _mentor.mountedGender = sp.mentorGender;
    }

    let cls = "fsr-avatar-wrap";
    if (_mentor.expression === "celebrate") cls += " expr-celebrate";
    else if (_mentor.expression === "empathy") cls += " expr-empathy";
    else if (_mentor.speaking) cls += " speaking-move";
    wrap.className = cls;

    const mouthEl = document.getElementById("m_mouth");
    if (mouthEl) mouthEl.innerHTML = getMouthLayerMarkup(_mentor.mouth, _mentor.expression);

    const eyesEl = document.getElementById("m_eyes");
    if (eyesEl) eyesEl.innerHTML = getEyesLayerMarkup(_mentor.blink, _mentor.expression);

    const browL = document.getElementById("m_browL");
    const browR = document.getElementById("m_browR");
    if (browL && browR) {
      let dL = "M93,88 Q104,84 114,88", dR = "M126,88 Q136,84 147,88";
      if (_mentor.expression === "asking") { dL = "M93,86 Q104,80 114,85"; dR = "M126,84 Q136,78 147,84"; }
      else if (_mentor.expression === "celebrate") { dL = "M92,83 Q104,76 115,83"; dR = "M125,83 Q136,76 148,83"; }
      else if (_mentor.expression === "empathy") { dL = "M93,89 Q104,85 114,82"; dR = "M126,82 Q136,85 147,89"; }
      browL.setAttribute("d", dL);
      browR.setAttribute("d", dR);
    }

    const bL = document.getElementById("m_blushL");
    const bR = document.getElementById("m_blushR");
    const op = _mentor.expression === "celebrate" ? "0.36" : (_mentor.expression === "empathy" ? "0.24" : "0.15");
    if (bL) bL.setAttribute("opacity", op);
    if (bR) bR.setAttribute("opacity", op);

    const handEl = document.getElementById("m_hand");
    if (handEl) handEl.innerHTML = getHandLayerMarkup(_mentor.handPose);
  }

  if (!window._aasheneeMentorBlinkTimer) {
    window._aasheneeMentorBlinkTimer = setInterval(() => {
      if (!_fsr.open || document.hidden) return;
      _mentor.blink = true;
      const eyesEl = document.getElementById("m_eyes");
      if (eyesEl) eyesEl.innerHTML = getEyesLayerMarkup(true, _mentor.expression);
      setTimeout(() => {
        _mentor.blink = false;
        const e2 = document.getElementById("m_eyes");
        if (e2) e2.innerHTML = getEyesLayerMarkup(false, _mentor.expression);
      }, 145);
    }, 3600);
  }

  // =========================================================================
  // 7. PRECISE 7-VISEME CHUNKED LIP-SYNC + STRICT FEMALE/MALE BILINGUAL VOICE
  // =========================================================================
  function textTo7Visemes(txt) {
    const seq = [];
    const s = String(txt || "");
    for (let i = 0; i < s.length; i++) {
      const ch = s[i];
      if ("पफबभमPBMpbm".includes(ch)) seq.push(1);
      else if ("आाअAaa".includes(ch)) seq.push(2);
      else if ("ओोऔौउुऊूOoUu".includes(ch)) seq.push(3);
      else if ("इिईीएेऐैIiEe".includes(ch)) seq.push(4);
      else if (" ,।.?!—:\n;".includes(ch)) seq.push(0);
      else seq.push(5);
    }
    return seq.length ? seq : [5, 2, 1, 3, 0];
  }

  function stopMentorLipSyncOnly() {
    if (_mentor.lipTimer) { clearInterval(_mentor.lipTimer); _mentor.lipTimer = null; }
    if (_mentor.watchTimer) { clearInterval(_mentor.watchTimer); _mentor.watchTimer = null; }
    _mentor.speaking = false;
    _mentor.mouth = 0;
    const stg = document.getElementById("fsrStudioBox");
    if (stg) stg.classList.remove("speaking");
    const dot = document.getElementById("fsrLiveDot");
    if (dot) dot.classList.add("idle");
    syncMentorLayers(false);
  }

  function stopMentorAllSpeech() {
    _mentor.speechToken++;
    stopMentorLipSyncOnly();
    if (typeof stopUniversalSpeech === "function") stopUniversalSpeech();
    try { if ("speechSynthesis" in window) window.speechSynthesis.cancel(); } catch (e) {}
  }

  function startMentorLipSyncForChunk(chunkText) {
    if (_mentor.lipTimer) { clearInterval(_mentor.lipTimer); _mentor.lipTimer = null; }
    _mentor.speaking = true;
    _mentor.lipSeq = textTo7Visemes(chunkText);
    _mentor.lipPos = 0;
    const stg = document.getElementById("fsrStudioBox");
    if (stg) stg.classList.add("speaking");
    const dot = document.getElementById("fsrLiveDot");
    if (dot) dot.classList.remove("idle");

    _mentor.lipTimer = setInterval(() => {
      if (!_mentor.speaking || !_fsr.open) { stopMentorLipSyncOnly(); return; }
      _mentor.mouth = _mentor.lipSeq[_mentor.lipPos % _mentor.lipSeq.length];
      _mentor.lipPos++;
      const mEl = document.getElementById("m_mouth");
      if (mEl) mEl.innerHTML = getMouthLayerMarkup(_mentor.mouth, _mentor.expression);
    }, 82);
  }

  function pickStrictGenderVoice(langCode, gender) {
    if (!("speechSynthesis" in window)) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    if (!voices.length) return null;
    const wantEn = langCode.startsWith("en");
    const langPool = voices.filter(v => {
      const l = (v.lang || "").toLowerCase();
      return wantEn ? (l.startsWith("en-in") || l.startsWith("en")) : l.startsWith("hi");
    });
    const pool = langPool.length ? langPool : voices;

    const maleHints = ["male", "madhur", "hemant", "rishi", "prabhat", "hie", "hid", "hif", "ene", "end", "man"];
    const femHints = ["female", "swara", "kalpana", "lekha", "neerja", "hia", "hic", "hii", "ena", "enc", "woman"];
    const hints = (gender === "male") ? maleHints : femHints;

    const exact = pool.find(v => hints.some(h => ((v.name || "") + " " + (v.voiceURI || "")).toLowerCase().includes(h)));
    if (exact) return exact;
    if (gender === "male" && pool.length > 1) return pool[1];
    return pool[0];
  }

  function detectChunkLang(txt) {
    const dev = (txt.match(/[\u0900-\u097F]/g) || []).length;
    const lat = (txt.match(/[A-Za-z]/g) || []).length;
    return (lat > dev * 2 && dev < 6) ? "en-IN" : "hi-IN";
  }

  function speakMentorChunks(segments, captionPreview) {
    stopMentorAllSpeech();
    const cap = document.getElementById("fsrCaptionTxt");
    if (cap) cap.textContent = captionPreview || "";

    const sp = ensureSparkState();
    if (!sp.reelsVoiceOn || !_fsr.open) return;

    const chunks = [];
    (segments || []).forEach(seg => {
      const clean = String(seg || "")
        .replace(/[🌍🏛️⚖️📖🔤💻🔥✨🌟🏆✅❌💡❤️🔖🔊🎵👇🎯🚀]/g, " ")
        .replace(/\s+/g, " ").trim();
      if (!clean) return;
      clean.split(/(?<=[।.?!])\s+|\n+/).forEach(part => {
        const p = part.trim();
        if (p.length > 1) chunks.push(p);
      });
    });
    if (!chunks.length) return;

    const myToken = _mentor.speechToken;
    let idx = 0;

    function runNextChunk() {
      if (myToken !== _mentor.speechToken || !_fsr.open) { stopMentorLipSyncOnly(); return; }
      if (idx >= chunks.length) { stopMentorLipSyncOnly(); return; }

      const txt = chunks[idx++];
      const lang = detectChunkLang(txt);
      const isMale = (sp.mentorGender === "male");

      if ("speechSynthesis" in window) {
        try {
          const u = new SpeechSynthesisUtterance(txt);
          const v = pickStrictGenderVoice(lang, sp.mentorGender);
          if (v) u.voice = v;
          u.lang = lang;
          u.rate = lang === "en-IN" ? (isMale ? 0.84 : 0.88) : (isMale ? 0.90 : 0.97);
          u.pitch = isMale ? 0.78 : 1.12;

          let started = false;
          let finished = false;
          const finishChunk = () => {
            if (finished || myToken !== _mentor.speechToken) return;
            finished = true;
            if (_mentor.watchTimer) { clearInterval(_mentor.watchTimer); _mentor.watchTimer = null; }
            _mentor.mouth = 0;
            const mEl = document.getElementById("m_mouth");
            if (mEl) mEl.innerHTML = getMouthLayerMarkup(0, _mentor.expression);
            setTimeout(runNextChunk, 110);
          };

          u.onstart = () => {
            if (myToken !== _mentor.speechToken) return;
            started = true;
            startMentorLipSyncForChunk(txt);
          };
          u.onend = finishChunk;
          u.onerror = finishChunk;

          window.speechSynthesis.speak(u);
          setTimeout(() => {
            if (!started && !finished && myToken === _mentor.speechToken && _fsr.open) {
              started = true;
              startMentorLipSyncForChunk(txt);
            }
          }, 160);

          const startTs = Date.now();
          const maxChunkMs = Math.max(2200, Math.min(14000, txt.length * 95));
          if (_mentor.watchTimer) clearInterval(_mentor.watchTimer);
          _mentor.watchTimer = setInterval(() => {
            if (myToken !== _mentor.speechToken || !_fsr.open) {
              clearInterval(_mentor.watchTimer); _mentor.watchTimer = null;
              stopMentorLipSyncOnly(); return;
            }
            const elapsed = Date.now() - startTs;
            if (started && elapsed > 450 && !window.speechSynthesis.speaking && !window.speechSynthesis.pending) {
              finishChunk();
            } else if (elapsed > maxChunkMs) {
              try { window.speechSynthesis.cancel(); } catch (e) {}
              finishChunk();
            }
          }, 50);
          return;
        } catch (e) {}
      }

      if (typeof speakTextUniversal === "function") {
        startMentorLipSyncForChunk(txt);
        speakTextUniversal(txt, "मेंटर", null);
        setTimeout(() => { if (myToken === _mentor.speechToken) stopMentorLipSyncOnly(); }, Math.max(2200, txt.length * 75));
      }
    }

    runNextChunk();
  }

  // =========================================================================
  // 8. PRO MULTI-TRACK MOTIVATIONAL MUSIC ENGINE (0-100% SLIDER + AI MP3 READY)
  // =========================================================================
  const BUILTIN_TRACKS = [
    {
      id: "builtin_1", type: "synth", name: "लक्ष्य की उड़ान (जोशीला पियानो व बीट)", mood: "ऊर्जावान",
      barMs: 2050, kick: true,
      chords: [
        { bass: 130.81, pad: [261.63, 329.63, 392.00], arp: [523.25, 659.25, 783.99, 1046.50, 783.99, 659.25] },
        { bass: 98.00,  pad: [246.94, 293.66, 392.00], arp: [493.88, 587.33, 783.99, 987.77, 783.99, 587.33] },
        { bass: 110.00, pad: [261.63, 329.63, 440.00], arp: [523.25, 659.25, 880.00, 1046.50, 880.00, 659.25] },
        { bass: 87.31,  pad: [261.63, 349.23, 440.00], arp: [523.25, 698.46, 880.00, 1046.50, 880.00, 698.46] }
      ]
    },
    {
      id: "builtin_2", type: "synth", name: "विजय पथ (सिनेमैटिक फ़िल्मी जोश)", mood: "दमदार",
      barMs: 1850, kick: true,
      chords: [
        { bass: 146.83, pad: [293.66, 349.23, 440.00], arp: [587.33, 698.46, 880.00, 1174.66, 880.00, 698.46] },
        { bass: 116.54, pad: [233.08, 293.66, 349.23], arp: [466.16, 587.33, 698.46, 932.33, 698.46, 587.33] },
        { bass: 174.61, pad: [261.63, 349.23, 440.00], arp: [523.25, 698.46, 880.00, 1046.50, 880.00, 698.46] },
        { bass: 130.81, pad: [261.63, 329.63, 392.00], arp: [523.25, 659.25, 783.99, 1046.50, 783.99, 659.25] }
      ]
    },
    {
      id: "builtin_3", type: "synth", name: "एकाग्रता लय (मधुर पियानो व स्ट्रिंग्स)", mood: "शांत फोकस",
      barMs: 2500, kick: false,
      chords: [
        { bass: 164.81, pad: [246.94, 329.63, 392.00], arp: [493.88, 659.25, 783.99, 659.25] },
        { bass: 130.81, pad: [261.63, 329.63, 392.00], arp: [523.25, 659.25, 783.99, 659.25] },
        { bass: 196.00, pad: [246.94, 293.66, 392.00], arp: [587.33, 783.99, 987.77, 783.99] },
        { bass: 146.83, pad: [220.00, 293.66, 369.99], arp: [587.33, 739.99, 880.00, 739.99] }
      ]
    }
  ];

  const _musicEngine = {
    tracks: BUILTIN_TRACKS.slice(), playlistLoaded: false,
    ctx: null, masterGain: null, mp3El: null, running: false,
    stepTimer: null, duckTimer: null, barIdx: 0, reelsSinceSwitch: 0
  };

  function loadExternalMusicPlaylist() {
    if (_musicEngine.playlistLoaded) return;
    _musicEngine.playlistLoaded = true;
    try {
      fetch("./music_playlist.json", { cache: "no-cache" })
        .then(r => (r && r.ok) ? r.json() : null)
        .then(data => {
          if (data && Array.isArray(data.tracks) && data.tracks.length) {
            const custom = data.tracks.filter(t => t && t.file).map((t, i) => ({
              id: t.id || ("ai_mp3_" + (i + 1)), type: "mp3",
              name: t.name || ("AI प्रेरक धुन " + (i + 1)), mood: t.mood || "AI म्यूज़िक", file: t.file
            }));
            if (custom.length) _musicEngine.tracks = custom.concat(BUILTIN_TRACKS);
          }
        }).catch(() => {});
    } catch (e) {}
  }
  loadExternalMusicPlaylist();

  function getActiveTrack() {
    const sp = ensureSparkState();
    const list = _musicEngine.tracks;
    if (!list.length) return BUILTIN_TRACKS[0];
    sp.musicTrackIdx = ((sp.musicTrackIdx % list.length) + list.length) % list.length;
    return list[sp.musicTrackIdx];
  }

  function isAppSpeakingNow() {
    if (_mentor.speaking) return true;
    try {
      if (typeof univSpeakActive !== "undefined" && univSpeakActive) return true;
      if ("speechSynthesis" in window && window.speechSynthesis.speaking) return true;
    } catch (e) {}
    return false;
  }

  function computeEffectiveVol() {
    const sp = ensureSparkState();
    const userRatio = Math.max(0, Math.min(1, (Number(sp.musicVol) || 0) / 100));
    return isAppSpeakingNow() ? (userRatio * 0.30) : userRatio;
  }

  function playSynthTone(ctx, dest, freq, type, startTime, dur, peakGain) {
    try {
      const osc = ctx.createOscillator(), flt = ctx.createBiquadFilter(), g = ctx.createGain();
      osc.type = type; osc.frequency.setValueAtTime(freq, startTime);
      flt.type = "lowpass"; flt.frequency.setValueAtTime(type === "sine" ? 2050 : 1400, startTime);
      g.gain.setValueAtTime(0.0001, startTime);
      g.gain.linearRampToValueAtTime(peakGain, startTime + Math.min(0.07, dur * 0.2));
      g.gain.exponentialRampToValueAtTime(0.0001, startTime + dur);
      osc.connect(flt); flt.connect(g); g.connect(dest);
      osc.start(startTime); osc.stop(startTime + dur + 0.04);
    } catch (e) {}
  }

  function playSoftKick(ctx, dest, startTime) {
    try {
      const osc = ctx.createOscillator(), g = ctx.createGain();
      osc.type = "sine"; osc.frequency.setValueAtTime(125, startTime);
      osc.frequency.exponentialRampToValueAtTime(42, startTime + 0.14);
      g.gain.setValueAtTime(0.001, startTime);
      g.gain.linearRampToValueAtTime(0.42, startTime + 0.01);
      g.gain.exponentialRampToValueAtTime(0.001, startTime + 0.22);
      osc.connect(g); g.connect(dest); osc.start(startTime); osc.stop(startTime + 0.24);
    } catch (e) {}
  }

  function stopReelsMusic() {
    _musicEngine.running = false;
    if (_musicEngine.stepTimer) { clearInterval(_musicEngine.stepTimer); _musicEngine.stepTimer = null; }
    if (_musicEngine.duckTimer) { clearInterval(_musicEngine.duckTimer); _musicEngine.duckTimer = null; }
    try { if (_musicEngine.mp3El) _musicEngine.mp3El.pause(); } catch (e) {}
    try { if (_musicEngine.masterGain && _musicEngine.ctx) _musicEngine.masterGain.gain.setTargetAtTime(0.0001, _musicEngine.ctx.currentTime, 0.06); } catch (e) {}
  }

  function startSynthTrack(track) {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!_musicEngine.ctx) {
        _musicEngine.ctx = new AC();
        _musicEngine.masterGain = _musicEngine.ctx.createGain();
        _musicEngine.masterGain.gain.setValueAtTime(0.001, _musicEngine.ctx.currentTime);
        _musicEngine.masterGain.connect(_musicEngine.ctx.destination);
      }
      if (_musicEngine.ctx.state === "suspended") _musicEngine.ctx.resume().catch(() => {});

      const tickBar = () => {
        if (!_musicEngine.running || !_musicEngine.ctx) return;
        const ctx = _musicEngine.ctx, dest = _musicEngine.masterGain, now = ctx.currentTime + 0.03;
        const ch = track.chords[_musicEngine.barIdx % track.chords.length];
        _musicEngine.barIdx++;
        const barSec = track.barMs / 1000;
        playSynthTone(ctx, dest, ch.bass, "sine", now, barSec * 0.96, 0.40);
        ch.pad.forEach(f => playSynthTone(ctx, dest, f, "triangle", now, barSec * 0.94, 0.13));
        if (track.kick) { playSoftKick(ctx, dest, now); playSoftKick(ctx, dest, now + barSec * 0.5); }
        const gap = barSec / ch.arp.length;
        ch.arp.forEach((f, i) => playSynthTone(ctx, dest, f, "sine", now + i * gap, gap * 1.35, 0.21));
      };
      tickBar();
      _musicEngine.stepTimer = setInterval(tickBar, track.barMs);
    } catch (e) {}
  }

  function startReelsMusic() {
    const sp = ensureSparkState();
    if (!sp.reelsMusicOn || Number(sp.musicVol) <= 0) { stopReelsMusic(); return; }
    stopReelsMusic();
    _musicEngine.running = true;

    const track = getActiveTrack();
    if (track.type === "mp3" && track.file) {
      try {
        if (!_musicEngine.mp3El) _musicEngine.mp3El = new Audio();
        const a = _musicEngine.mp3El;
        a.loop = false; a.src = track.file; a.volume = Math.max(0, Math.min(1, computeEffectiveVol()));
        a.onended = () => {
          if (_musicEngine.running && ensureSparkState().musicAutoSwitch) window.cycleReelsMusicTrack(1, true);
          else if (_musicEngine.running) { a.currentTime = 0; a.play().catch(() => {}); }
        };
        a.onerror = () => { if (_musicEngine.running) startSynthTrack(BUILTIN_TRACKS[0]); };
        const pr = a.play();
        if (pr && typeof pr.catch === "function") pr.catch(() => { if (_musicEngine.running) startSynthTrack(BUILTIN_TRACKS[0]); });
      } catch (e) { startSynthTrack(BUILTIN_TRACKS[0]); }
    } else {
      startSynthTrack(track);
    }

    _musicEngine.duckTimer = setInterval(() => {
      if (!_musicEngine.running) return;
      const eff = computeEffectiveVol();
      if (_musicEngine.mp3El && !_musicEngine.mp3El.paused) _musicEngine.mp3El.volume = Math.max(0, Math.min(1, eff));
      if (_musicEngine.masterGain && _musicEngine.ctx) {
        try { _musicEngine.masterGain.gain.setTargetAtTime(Math.max(0.0001, eff * 0.68), _musicEngine.ctx.currentTime, 0.12); } catch (e) {}
      }
    }, 140);
  }

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) { stopReelsMusic(); stopMentorAllSpeech(); }
  });

  // =========================================================================
  // 9. FULL-SCREEN 69-CHAPTER 3D AI MENTOR REELS ENGINE
  // =========================================================================
  const _fsr = {
    open: false,
    bookId: "geo",
    bookName: "भूगोल",
    bookIcon: "🌍",
    chapters: [],
    chapIdx: 0,
    cards: [],
    cardIdx: 0,
    answeredMap: {},
    chapCorrect: 0,
    chapTotal: 0,
    speakDebounce: null,
    touchStartY: 0,
    touchStartX: 0,
    touchDragging: false,
    wheelLockTs: 0,
    savedMode: false
  };

  function getBookChaptersList(bookId) {
    if (bookId === "comp") {
      const chaps = (window.AASHENEE_COMPUTER_DATA && window.AASHENEE_COMPUTER_DATA.chapters) || [];
      return chaps.map(c => ({
        uid: "comp_" + c.no, chapNo: c.no, shortTitle: c.titleHi,
        title: "अध्याय " + c.no + ": " + c.titleHi, rawComp: c
      }));
    }
    if (typeof getVarshikCatalog === "function") {
      return getVarshikCatalog().filter(c => c.subId === bookId);
    }
    return [];
  }

  function buildTwistedChapterReelCards(bookId, chapObj, chapIdx) {
    const cards = [];
    const seed = (chapIdx + 1) * 97 + (Date.now() % 1000) + bookId.charCodeAt(0) * 13;

    if (bookId === "comp") {
      const bank = (window.AASHENEE_COMPUTER_DATA && window.AASHENEE_COMPUTER_DATA.quizBank) || [];
      bank.filter(q => q.ch === chapObj.chapNo).forEach((q, i) => {
        cards.push({
          uid: "comp_" + chapObj.chapNo + "_mcq_" + i,
          kind: "सही विकल्प (MCQ)", marks: 1, isBig: false, chap: chapObj.shortTitle,
          q: q.qHi, qEn: q.qEn,
          opts: q.opts.slice(), ansIdx: q.ans, ansText: q.opts[q.ans],
          explain: q.expHi, explainEn: q.expEn || "",
          vocab: extractBilingualTerms(q.qHi + " " + q.expHi)
        });
      });
      const rawCh = chapObj.rawComp;
      if (rawCh && Array.isArray(rawCh.qa)) {
        rawCh.qa.forEach((qa, qi) => {
          const otherAns = (window.AASHENEE_COMPUTER_DATA.chapters || [])
            .filter(c => c.no !== rawCh.no).flatMap(c => (c.qa || []).map(x => x.aHi)).slice(0, 3);
          while (otherAns.length < 3) otherAns.push("यह कथन इस कंप्यूटर अध्याय से संबंधित नहीं है।");
          const opts = [qa.aHi, otherAns[0], otherAns[1], otherAns[2]];
          const rot = (qi + chapObj.chapNo) % 4;
          const shOpts = opts.slice(rot).concat(opts.slice(0, rot));
          cards.push({
            uid: "comp_" + chapObj.chapNo + "_qa_" + qi,
            kind: "लघु उत्तरीय (3 अंक)", marks: 3, isBig: true, chap: chapObj.shortTitle,
            q: qa.qHi, qEn: qa.qEn,
            opts: shOpts, ansIdx: shOpts.indexOf(qa.aHi), ansText: qa.aHi,
            explain: qa.aHi, explainEn: qa.aEn || "",
            vocab: extractBilingualTerms(qa.qHi + " " + qa.aHi)
          });
        });
      }
    } else if (typeof buildAutoVoiceQuestions === "function") {
      const qs = buildAutoVoiceQuestions(bookId, "mix", seed, [chapObj]) || [];
      qs.forEach((q, i) => {
        const subTrans = buildSecondaryTranslation(q.q, "", q.kind);
        cards.push({
          uid: bookId + "_c" + chapObj.chapNo + "_q" + i + "_" + String(q.q || "").slice(0, 18),
          kind: q.kind || "बोर्ड प्रश्न", marks: q.marks || 1, isBig: !!q.isBig,
          chap: q.chap || chapObj.shortTitle, q: q.q, qEn: subTrans,
          opts: q.opts || [], ansIdx: q.ansIdx,
          ansText: q.ansText || ((q.opts && q.opts[q.ansIdx]) || ""),
          explain: q.deepExplain || q.ansText || "",
          explainEn: "",
          vocab: extractBilingualTerms(q.q + " " + (q.ansText || "") + " " + (q.deepExplain || ""))
        });
      });
    }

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
      ov.innerHTML = `
        <div class="fsr-seg-bar" id="fsrSegBar"></div>
        <div class="fsr-top-bar" id="fsrTopBar"></div>
        <div class="fsr-sub-strip" id="fsrSubStrip"></div>
        <div class="fsr-studio" id="fsrStudioBox">
          <div class="fsr-studio-bg fsr-bg-black" id="fsrStudioBg"></div>
          <div class="fsr-rim"></div>
          <div class="fsr-mood-badge" id="fsrMoodBadge">✨ ध्यान से सुनें</div>
          <div class="fsr-studio-tools">
            <button type="button" class="fsr-mini-pill gold" id="fsrGenderBtn" onclick="cycleFsrMentorGender()">👩‍🏫 आश्नी मैम</button>
            <button type="button" class="fsr-mini-pill cyan" id="fsrLangBtn" onclick="cycleFsrLangMode()">🌐 हिं+Eng</button>
            <button type="button" class="fsr-mini-pill" id="fsrBgBtn" onclick="cycleFsrStudioBg()">🎬 ब्लैक</button>
          </div>
          <div class="fsr-sparkle" id="fsrSparkle">✨ 🌟 🏆 ✨</div>
          <div class="fsr-avatar-wrap" id="fsrAvatarWrap"></div>
          <div class="fsr-caption-bar">
            <span class="fsr-live-dot idle" id="fsrLiveDot"></span>
            <span id="fsrCaptionTxt">तैयार हो रहा है...</span>
          </div>
        </div>
        <div class="fsr-stage" ontouchstart="onFsrTouchStart(event)" ontouchmove="onFsrTouchMove(event)" ontouchend="onFsrTouchEnd(event)" onwheel="onFsrWheel(event)">
          <div id="fsrSlideBody" class="fsr-slide"></div>
          <div id="fsrRightRail" class="fsr-rail"></div>
        </div>
      `;
      document.body.appendChild(ov);
    }
    if (!document.getElementById("fsrChapSheet")) {
      const sh = document.createElement("div");
      sh.id = "fsrChapSheet"; sh.className = "fsr-sheet-backdrop";
      sh.onclick = function (e) { if (e.target === sh) closeFsrChapterPicker(); };
      document.body.appendChild(sh);
    }
    if (!document.getElementById("fsrMusicSheet")) {
      const ms = document.createElement("div");
      ms.id = "fsrMusicSheet"; ms.className = "fsr-sheet-backdrop";
      ms.onclick = function (e) { if (e.target === ms) closeFsrMusicMixer(); };
      document.body.appendChild(ms);
    }
    if (!document.getElementById("fsrQuickPhotoInput")) {
      const inp = document.createElement("input");
      inp.type = "file"; inp.accept = "image/*"; inp.id = "fsrQuickPhotoInput"; inp.style.display = "none";
      inp.onchange = function (ev) { handleFsrQuickPhotoChange(ev); };
      document.body.appendChild(inp);
    }
  }

  window.triggerFsrProfilePhotoPick = function () {
    ensureFsReelsDOM();
    const inp = document.getElementById("fsrQuickPhotoInput");
    if (inp) inp.click();
  };

  function handleFsrQuickPhotoChange(ev) {
    const file = ev && ev.target && ev.target.files && ev.target.files[0];
    if (!file) return;
    const applyUrl = function (dataUrl) {
      if (!state.profile) state.profile = {};
      state.profile.photo = dataUrl;
      if (typeof saveState === "function") saveState();
      if (typeof updateProfileUI === "function") updateProfileUI();
      showSparkToast("✨ आपकी फ़ोटो हर रील और प्रोफ़ाइल पर सेट हो गई!");
      if (_fsr.open) renderFullScreenReel("none");
    };
    if (typeof compressStudentPhotoFile === "function") compressStudentPhotoFile(file, applyUrl);
    else {
      const reader = new FileReader();
      reader.onload = function (e) { applyUrl(e.target.result); };
      reader.readAsDataURL(file);
    }
    ev.target.value = "";
  }

  function getReelStudentMeta() {
    const p = (state && state.profile) ? state.profile : {};
    const name = (p.name && p.name.trim()) ? p.name.trim() : "विद्यार्थी";
    const avatar = (typeof getUserAvatarSrc === "function") ? getUserAvatarSrc() : (p.photo || "./dsm_seal.png");
    return { name, avatar };
  }

  function scheduleMentorNarration(isAnswerMode, ansState) {
    if (_fsr.speakDebounce) { clearTimeout(_fsr.speakDebounce); _fsr.speakDebounce = null; }
    stopMentorAllSpeech();

    const sp = ensureSparkState();
    if (!_fsr.open) return;
    const card = _fsr.cards[_fsr.cardIdx];
    if (!card) return;
    const stu = getReelStudentMeta();
    const stuFirst = (stu.name && stu.name !== "विद्यार्थी (Student)") ? stu.name.split(" ")[0] : "दोस्त";

    _fsr.speakDebounce = setTimeout(() => {
      if (!_fsr.open) return;
      if (card.isCelebration) {
        _mentor.expression = "celebrate";
        _mentor.handPose = "thumbs_up";
        syncMentorLayers(false);
        const msg = "वाह " + stuFirst + ", अध्याय " + card.chapNo + " पूरा हो गया। अगले अध्याय के लिए ऊपर स्वाइप करें।";
        speakMentorChunks([msg], msg);
        return;
      }

      if (isAnswerMode && ansState) {
        _mentor.expression = ansState.isCorrect ? "celebrate" : "empathy";
        _mentor.handPose = ansState.isCorrect ? "thumbs_up" : "explain_palm";
        syncMentorLayers(false);

        const segs = [];
        segs.push(ansState.reaction);
        if (!ansState.isCorrect) segs.push("सही उत्तर है: " + card.ansText + "।");
        const expText = String(card.explain || "").slice(0, 260);
        if (expText) segs.push("इसका मतलब यह होता है कि " + expText);
        if (sp.reelLangMode === "both" && card.explainEn) {
          segs.push(String(card.explainEn).slice(0, 160));
        } else if (sp.reelLangMode === "en" && card.explainEn) {
          speakMentorChunks([card.explainEn], card.explainEn);
          return;
        }
        speakMentorChunks(segs, ansState.reaction);
      } else {
        _mentor.expression = "asking";
        _mentor.handPose = "point_down";
        syncMentorLayers(false);

        const intro = pickFreshLine(QUESTION_INTROS, "intro", stuFirst);
        const segs = [];
        if (sp.reelLangMode === "en") {
          segs.push(card.qEn || card.q);
        } else if (sp.reelLangMode === "hi") {
          segs.push(intro + " " + card.q);
        } else {
          segs.push(intro + " " + card.q);
          if (card.qEn && !card.qEn.startsWith("हिंदी समझ:") && card.qEn.length <= 130) {
            segs.push(card.qEn.replace(/^English Meaning:\s*/i, ""));
          }
        }
        speakMentorChunks(segs, intro + " " + String(card.q || "").slice(0, 46) + "...");
      }
    }, 220);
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

    _mentor.expression = "asking";
    _mentor.handPose = "point_down";
    renderFullScreenReel("none");
    scheduleMentorNarration(false, null);
  }

  window.launchFullScreenBookReels = function (bookId, explicitChapIdx) {
    ensureFsReelsDOM();
    if (typeof unlockAudioForWebView === "function") unlockAudioForWebView();
    if ("speechSynthesis" in window) window.speechSynthesis.getVoices();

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
      _fsr.chapters = [{ chapNo: 1, shortTitle: "मेरी सेव सूची" }];
      _fsr.chapIdx = 0;
      _fsr.cards = sp.savedReels.slice();
      _fsr.cardIdx = 0;
      _fsr.answeredMap = {};
      _fsr.chapCorrect = 0;
      _fsr.chapTotal = _fsr.cards.length;
      _fsr.open = true;
      document.getElementById("fsReelsOverlay").classList.add("open");
      startReelsMusic();
      renderFullScreenReel("none");
      scheduleMentorNarration(false, null);
      return;
    }

    const bk = REEL_BOOKS.find(b => b.id === bookId) || REEL_BOOKS[0];
    const chaps = getBookChaptersList(bk.id);
    if (!chaps.length) { showSparkToast("इस किताब के अध्याय लोड नहीं हो सके।"); return; }

    _fsr.savedMode = false;
    _fsr.bookId = bk.id;
    _fsr.bookName = bk.short;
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
    startReelsMusic();
    loadChapterIntoFsReels(startCh, 0);
  };

  window.closeFullScreenReels = function () {
    _fsr.open = false;
    if (_fsr.speakDebounce) { clearTimeout(_fsr.speakDebounce); _fsr.speakDebounce = null; }
    stopMentorAllSpeech();
    stopReelsMusic();
    const ov = document.getElementById("fsReelsOverlay");
    if (ov) ov.classList.remove("open");
    closeFsrChapterPicker();
    closeFsrMusicMixer();
    if (typeof renderApp === "function") renderApp();
  };

  window.cycleFsrMentorGender = function () {
    const sp = ensureSparkState();
    sp.mentorGender = (sp.mentorGender === "female") ? "male" : "female";
    if (typeof setSpeakVoiceGender === "function") {
      try { setSpeakVoiceGender(sp.mentorGender); } catch (e) {}
    }
    if (typeof saveState === "function") saveState();
    syncMentorLayers(true);
    updateStudioTopButtons();
    showSparkToast(sp.mentorGender === "female" ? "👩‍🏫 आश्नी मैम (महिला आवाज़)" : "👨‍🏫 आर्यन सर (पुरुष आवाज़)");
    const curAns = _fsr.answeredMap[_fsr.cardIdx];
    scheduleMentorNarration(!!curAns, curAns || null);
  };

  window.cycleFsrStudioBg = function () {
    const sp = ensureSparkState();
    sp.studioBgIdx = (sp.studioBgIdx + 1) % STUDIO_BGS.length;
    if (typeof saveState === "function") saveState();
    updateStudioTopButtons();
  };

  window.cycleFsrLangMode = function () {
    const sp = ensureSparkState();
    const order = ["both", "hi", "en"];
    sp.reelLangMode = order[(order.indexOf(sp.reelLangMode) + 1) % order.length];
    if (typeof saveState === "function") saveState();
    updateStudioTopButtons();
    const lbl = sp.reelLangMode === "both" ? "🌐 हिंदी + English दोनों भाषाएँ चालू" : (sp.reelLangMode === "hi" ? "🇮🇳 केवल हिंदी मोड" : "🔤 केवल English मोड");
    showSparkToast(lbl);
    renderFullScreenReel("none");
    const curAns = _fsr.answeredMap[_fsr.cardIdx];
    scheduleMentorNarration(!!curAns, curAns || null);
  };

  function updateStudioTopButtons() {
    const sp = ensureSparkState();
    const gBtn = document.getElementById("fsrGenderBtn");
    if (gBtn) gBtn.textContent = sp.mentorGender === "female" ? "👩‍🏫 आश्नी मैम" : "👨‍🏫 आर्यन सर";

    const lBtn = document.getElementById("fsrLangBtn");
    if (lBtn) lBtn.textContent = sp.reelLangMode === "both" ? "🌐 हिं+Eng" : (sp.reelLangMode === "hi" ? "🇮🇳 हिंदी" : "🔤 Eng");

    const bg = STUDIO_BGS[sp.studioBgIdx % STUDIO_BGS.length];
    const bBtn = document.getElementById("fsrBgBtn");
    if (bBtn) bBtn.textContent = bg.label;
    const bgLayer = document.getElementById("fsrStudioBg");
    if (bgLayer) bgLayer.className = "fsr-studio-bg " + bg.cls;
  }

  window.openFsrMusicMixer = function () {
    ensureFsReelsDOM();
    const ms = document.getElementById("fsrMusicSheet");
    if (!ms) return;
    const sp = ensureSparkState();
    const activeTr = getActiveTrack();
    ms.innerHTML = `
      <div class="fsr-sheet-box">
        <div class="flex-between">
          <div>
            <div style="font-size:15.5px;font-weight:900;color:#fde047;">🎵 प्रेरक म्यूज़िक मिक्सर व आवाज़ सेटिंग</div>
            <div style="font-size:11.5px;color:#94a3b8;">अभी चल रहा है: <strong style="color:#7dd3fc;">${esc(activeTr.name)}</strong></div>
          </div>
          <button type="button" class="fsr-close-btn" onclick="closeFsrMusicMixer()">✕</button>
        </div>

        <div style="margin-top:10px;padding:11px;border-radius:14px;background:rgba(15,23,42,0.88);border:1px solid rgba(251,191,36,0.35);">
          <div class="flex-between" style="margin-bottom:7px;">
            <span style="font-size:12.8px;font-weight:800;color:#fff;">🔊 संगीत की आवाज़ (0% – 100%)</span>
            <strong id="fsrVolPctTxt" style="font-size:14.5px;color:#fde047;">${sp.reelsMusicOn ? Math.round(sp.musicVol) : 0}%</strong>
          </div>
          <input type="range" min="0" max="100" step="5" value="${sp.reelsMusicOn ? Math.round(sp.musicVol) : 0}" class="fsr-mixer-slider" oninput="setReelsMusicVolume(this.value)">
          <div class="flex-between mt-12" style="gap:6px;flex-wrap:wrap;">
            <button type="button" class="btn ${sp.reelsMusicOn ? 'btn-danger' : 'btn-green'}" style="padding:5.5px 10px;font-size:11.8px;" onclick="toggleFsrMusicFromMixer()">
              ${sp.reelsMusicOn ? '🔇 संगीत बंद' : '▶️ संगीत चालू'}
            </button>
            <button type="button" class="btn" style="padding:5.5px 9px;font-size:11.8px;" onclick="cycleReelsMusicTrack(-1, false)">⏮️ पिछली</button>
            <button type="button" class="btn btn-amber" style="padding:5.5px 9px;font-size:11.8px;" onclick="cycleReelsMusicTrack(1, false)">⏭️ अगली धुन</button>
            <button type="button" class="btn ${sp.musicAutoSwitch ? 'btn-primary' : ''}" style="padding:5.5px 9px;font-size:11.2px;" onclick="toggleMusicAutoSwitch()">
              ${sp.musicAutoSwitch ? '🔀 ऑटो ON' : '🔁 स्थिर'}
            </button>
          </div>
        </div>

        <div style="margin-top:10px;padding:9px 11px;border-radius:12px;background:rgba(14,165,233,0.12);border:1px solid rgba(56,189,248,0.4);font-size:11.5px;color:#bae6fd;line-height:1.5;">
          <strong>🎙️ सबसे साफ़ मुफ़्त महिला व पुरुष हिंदी आवाज़ के लिए:</strong> फ़ोन की <em>Settings → Text-to-Speech → Google Speech Services → Hindi (India)</em> में जाकर मुफ़्त महिला व पुरुष वॉइस पैक डाउनलोड कर लें।
        </div>

        <div style="font-size:12px;font-weight:800;color:#7dd3fc;margin-top:10px;">🎶 उपलब्ध प्रेरक धुनें (${_musicEngine.tracks.length} ट्रैक):</div>
        <div class="fsr-sheet-list">
          ${_musicEngine.tracks.map((tr, idx) => `
            <button type="button" class="fsr-chap-row ${idx === sp.musicTrackIdx ? 'cur' : ''}" onclick="selectReelsMusicTrack(${idx})">
              <span>${tr.type === 'mp3' ? '🎧' : '🎹'} ${esc(tr.name)}</span>
              <span class="badge ${idx === sp.musicTrackIdx ? 'badge-amber' : ''}">${idx === sp.musicTrackIdx ? '▶️ चालू' : esc(tr.mood)}</span>
            </button>
          `).join("")}
        </div>
      </div>
    `;
    ms.classList.add("open");
  };

  window.closeFsrMusicMixer = function () { const ms = document.getElementById("fsrMusicSheet"); if (ms) ms.classList.remove("open"); };

  window.setReelsMusicVolume = function (val) {
    const sp = ensureSparkState();
    const num = Math.max(0, Math.min(100, parseInt(val, 10) || 0));
    sp.musicVol = num; sp.reelsMusicOn = (num > 0);
    if (typeof saveState === "function") saveState();
    const lbl = document.getElementById("fsrVolPctTxt");
    if (lbl) lbl.textContent = num + "%";
    if (num === 0) stopReelsMusic();
    else if (!_musicEngine.running && _fsr.open) startReelsMusic();
    if (_fsr.open) renderFullScreenReel("none");
  };

  window.toggleFsrMusicFromMixer = function () {
    const sp = ensureSparkState();
    sp.reelsMusicOn = !sp.reelsMusicOn;
    if (sp.reelsMusicOn && sp.musicVol <= 0) sp.musicVol = 65;
    if (typeof saveState === "function") saveState();
    if (sp.reelsMusicOn) startReelsMusic(); else stopReelsMusic();
    openFsrMusicMixer();
    if (_fsr.open) renderFullScreenReel("none");
  };

  window.toggleMusicAutoSwitch = function () {
    const sp = ensureSparkState();
    sp.musicAutoSwitch = !sp.musicAutoSwitch;
    if (typeof saveState === "function") saveState();
    openFsrMusicMixer();
  };

  window.selectReelsMusicTrack = function (idx) {
    const sp = ensureSparkState();
    sp.musicTrackIdx = idx; sp.reelsMusicOn = true;
    if (sp.musicVol <= 0) sp.musicVol = 65;
    if (typeof saveState === "function") saveState();
    startReelsMusic();
    showSparkToast("🎵 " + getActiveTrack().name);
    openFsrMusicMixer();
    if (_fsr.open) renderFullScreenReel("none");
  };

  window.cycleReelsMusicTrack = function (dir, silent) {
    const sp = ensureSparkState();
    const len = _musicEngine.tracks.length || 1;
    sp.musicTrackIdx = ((sp.musicTrackIdx + (dir || 1)) % len + len) % len;
    sp.reelsMusicOn = true;
    if (sp.musicVol <= 0) sp.musicVol = 65;
    if (typeof saveState === "function") saveState();
    startReelsMusic();
    if (!silent) showSparkToast("🎵 " + getActiveTrack().name);
    const ms = document.getElementById("fsrMusicSheet");
    if (ms && ms.classList.contains("open")) openFsrMusicMixer();
    if (_fsr.open) renderFullScreenReel("none");
  };

  window.openFsrChapterPicker = function () {
    if (_fsr.savedMode) return;
    const sh = document.getElementById("fsrChapSheet");
    if (!sh) return;
    sh.innerHTML = `
      <div class="fsr-sheet-box">
        <div class="flex-between">
          <div>
            <div style="font-size:15.5px;font-weight:900;color:#fde047;">${_fsr.bookIcon} ${esc(_fsr.bookName)} — अध्याय 1 से ${_fsr.chapters.length}</div>
            <div style="font-size:11.5px;color:#94a3b8;">किसी भी अध्याय पर टैप करके तुरंत शुरू करें:</div>
          </div>
          <button type="button" class="fsr-close-btn" onclick="closeFsrChapterPicker()">✕</button>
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

  window.closeFsrChapterPicker = function () { const sh = document.getElementById("fsrChapSheet"); if (sh) sh.classList.remove("open"); };
  window.switchFsrBook = function (newBookId) { closeFsrChapterPicker(); window.launchFullScreenBookReels(newBookId); };
  window.jumpFsrChapter = function (idx) { closeFsrChapterPicker(); loadChapterIntoFsReels(idx, 0); };

  window.pickFsReelOption = function (optIdx) {
    const card = _fsr.cards[_fsr.cardIdx];
    if (!card || card.isCelebration || _fsr.answeredMap[_fsr.cardIdx]) return;

    const stu = getReelStudentMeta();
    const stuFirst = (stu.name && stu.name !== "विद्यार्थी (Student)") ? stu.name.split(" ")[0] : "दोस्त";
    const isCorrect = (optIdx === card.ansIdx);
    const reaction = isCorrect
      ? pickFreshLine(PRAISE_LINES, "praise", stuFirst)
      : pickFreshLine(GENTLE_LINES, "gentle", stuFirst);

    const ansState = { pickedIdx: optIdx, isCorrect: isCorrect, reaction: reaction };
    _fsr.answeredMap[_fsr.cardIdx] = ansState;

    if (isCorrect) {
      _fsr.chapCorrect += 1;
      awardSparkActivity(10, "reel");
      playSparkTone("good");
      const spk = document.getElementById("fsrSparkle");
      if (spk) { spk.classList.remove("show"); void spk.offsetWidth; spk.classList.add("show"); }
    } else {
      awardSparkActivity(4, "reel");
      playSparkTone("wrong");
      const sp = ensureSparkState();
      if (!card.isBig && card.opts && card.opts.length === 4 && !sp.weakPool.some(w => w.id === card.uid)) {
        sp.weakPool.unshift({ id: card.uid, subLabel: _fsr.bookName, q: card.q, opts: card.opts.slice(), ans: card.ansIdx, exp: card.explain });
        if (sp.weakPool.length > 30) sp.weakPool.pop();
        if (typeof saveState === "function") saveState();
      }
    }

    renderFullScreenReel("none");
    scheduleMentorNarration(true, ansState);
  };

  function advanceFsReel(dir) {
    const card = _fsr.cards[_fsr.cardIdx];
    if (!card) return;

    if (dir > 0 && !card.isCelebration && !_fsr.answeredMap[_fsr.cardIdx]) {
      const slide = document.getElementById("fsrSlideBody");
      if (slide) { slide.classList.remove("anim-shake"); void slide.offsetWidth; slide.classList.add("anim-shake"); }
      showSparkToast("👆 पहले कोई एक विकल्प चुनें (सही या गलत) — फिर ऊपर स्वाइप करें!");
      return;
    }

    const sp = ensureSparkState();
    if (dir > 0 && sp.reelsMusicOn && sp.musicAutoSwitch && _musicEngine.tracks.length > 1) {
      _musicEngine.reelsSinceSwitch += 1;
      if (_musicEngine.reelsSinceSwitch >= 4) {
        _musicEngine.reelsSinceSwitch = 0;
        window.cycleReelsMusicTrack(1, true);
      }
    }

    if (dir > 0) {
      if (_fsr.cardIdx + 1 < _fsr.cards.length) {
        _fsr.cardIdx += 1;
        renderFullScreenReel("up");
        scheduleMentorNarration(false, null);
      } else if (!_fsr.savedMode) {
        if (_fsr.chapIdx + 1 < _fsr.chapters.length) {
          loadChapterIntoFsReels(_fsr.chapIdx + 1, 0);
          showSparkToast("🚀 अध्याय " + (_fsr.chapIdx + 1) + " शुरू हो गया!");
        } else {
          showSparkToast("🏆 बधाई! इस किताब के सभी अध्याय पूरे हुए!");
          loadChapterIntoFsReels(0, 0);
        }
      } else {
        _fsr.cardIdx = 0;
        renderFullScreenReel("up");
        scheduleMentorNarration(false, null);
      }
    } else if (dir < 0) {
      if (_fsr.cardIdx > 0) {
        _fsr.cardIdx -= 1;
        renderFullScreenReel("down");
        scheduleMentorNarration(false, null);
      } else if (!_fsr.savedMode && _fsr.chapIdx > 0) {
        loadChapterIntoFsReels(_fsr.chapIdx - 1, 0);
      } else {
        showSparkToast("यह पहला प्रश्न है");
      }
    }
  }

  window.onFsrTouchStart = function (ev) {
    if (ev && ev.touches && ev.touches.length === 1) {
      _fsr.touchStartY = ev.touches[0].clientY; _fsr.touchStartX = ev.touches[0].clientX; _fsr.touchDragging = true;
    }
  };
  window.onFsrTouchMove = function (ev) {
    if (!_fsr.touchDragging || !ev || !ev.touches || ev.touches.length !== 1) return;
    const slide = document.getElementById("fsrSlideBody");
    if (!slide) return;
    const dy = ev.touches[0].clientY - _fsr.touchStartY;
    const dx = Math.abs(ev.touches[0].clientX - _fsr.touchStartX);
    if (Math.abs(dy) < 12 || Math.abs(dy) < dx) return;
    if (slide.scrollHeight > slide.clientHeight + 20) {
      const atBot = (slide.scrollTop + slide.clientHeight >= slide.scrollHeight - 16);
      const atTop = (slide.scrollTop <= 16);
      if (dy < 0 && !atBot) return;
      if (dy > 0 && !atTop) return;
    }
    slide.classList.add("dragging");
    slide.style.transform = "translate3d(0," + Math.max(-88, Math.min(88, dy * 0.42)).toFixed(1) + "px,0)";
  };
  window.onFsrTouchEnd = function (ev) {
    _fsr.touchDragging = false;
    const slide = document.getElementById("fsrSlideBody");
    if (slide) { slide.classList.remove("dragging"); slide.style.transform = ""; }
    if (!ev || !ev.changedTouches || !ev.changedTouches.length) return;
    const dy = _fsr.touchStartY - ev.changedTouches[0].clientY;
    const dx = Math.abs(_fsr.touchStartX - ev.changedTouches[0].clientX);
    if (Math.abs(dy) < 50 || Math.abs(dy) < dx * 1.15) return;
    if (slide && slide.scrollHeight > slide.clientHeight + 22) {
      const atBot = (slide.scrollTop + slide.clientHeight >= slide.scrollHeight - 16);
      const atTop = (slide.scrollTop <= 16);
      if (dy > 0 && !atBot) return;
      if (dy < 0 && !atTop) return;
    }
    if (dy > 50) advanceFsReel(1);
    else if (dy < -50) advanceFsReel(-1);
  };
  window.onFsrWheel = function (ev) {
    if (!_fsr.open) return;
    const now = Date.now();
    if (now - _fsr.wheelLockTs < 420 || Math.abs(ev.deltaY) < 28) return;
    _fsr.wheelLockTs = now;
    if (ev.deltaY > 0) advanceFsReel(1);
    else advanceFsReel(-1);
  };

  window.toggleFsrHeart = function () {
    const card = _fsr.cards[_fsr.cardIdx];
    if (!card || card.isCelebration) return;
    const sp = ensureSparkState();
    if (sp.likedReels[card.uid]) delete sp.likedReels[card.uid];
    else {
      sp.likedReels[card.uid] = true; sp.xp = (sp.xp || 0) + 3;
      playSparkTone("good"); triggerHeartBurstAnimation();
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
    if (existIdx !== -1) { sp.savedReels.splice(existIdx, 1); showSparkToast("🔖 सेव सूची से हटाया गया"); }
    else {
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
    if (!sp.reelsVoiceOn) { stopMentorAllSpeech(); showSparkToast("🔇 मेंटर आवाज़ बंद"); }
    else {
      showSparkToast("🔊 मेंटर आवाज़ चालू");
      const curAns = _fsr.answeredMap[_fsr.cardIdx];
      scheduleMentorNarration(!!curAns, curAns || null);
    }
    renderFullScreenReel("none");
  };

  function renderFullScreenReel(animDir) {
    ensureFsReelsDOM();
    const sp = ensureSparkState();
    const lv = getLevelInfo(sp.xp || 0);
    const stu = getReelStudentMeta();
    const activeTr = getActiveTrack();
    const card = _fsr.cards[_fsr.cardIdx];
    if (!card) return;

    const chObj = _fsr.chapters[_fsr.chapIdx] || { chapNo: 1, shortTitle: "" };
    const ansState = _fsr.answeredMap[_fsr.cardIdx] || null;
    const isLiked = !!sp.likedReels[card.uid];
    const isSaved = sp.savedReels.some(x => x.uid === card.uid);
    const musicActive = !!(sp.reelsMusicOn && Number(sp.musicVol) > 0);
    const optTags = ["अ", "ब", "स", "द"];

    const totalCards = Math.max(1, _fsr.cards.length);
    const segCount = Math.min(12, totalCards);
    const activeSeg = Math.min(segCount - 1, Math.floor((_fsr.cardIdx / totalCards) * segCount));
    let segsHtml = "";
    for (let s = 0; s < segCount; s++) {
      segsHtml += `<div class="fsr-seg ${s < activeSeg ? 'done' : (s === activeSeg ? 'cur' : '')}"></div>`;
    }
    const segBar = document.getElementById("fsrSegBar");
    if (segBar) segBar.innerHTML = segsHtml;

    const topBar = document.getElementById("fsrTopBar");
    if (topBar) {
      topBar.innerHTML = `
        <button type="button" class="fsr-close-btn" onclick="closeFullScreenReels()" title="बंद करें">✕</button>
        <button type="button" class="fsr-chap-pill" onclick="openFsrChapterPicker()">
          <span>${_fsr.bookIcon} ${esc(_fsr.bookName)} • अध्याय ${chObj.chapNo}/${_fsr.chapters.length} ▾</span>
        </button>
        <span class="sp-pill fire" style="padding:4.5px 8px;font-size:11px;">🔥 ${sp.streak || 0}</span>
      `;
    }

    const subStrip = document.getElementById("fsrSubStrip");
    if (subStrip) {
      subStrip.innerHTML = REEL_BOOKS.map(b =>
        `<button type="button" class="fsr-sub-chip ${(!_fsr.savedMode && _fsr.bookId === b.id) ? 'active' : ''}" onclick="switchFsrBook('${b.id}')">${b.icon} ${esc(b.short)}</button>`
      ).join("") + `<button type="button" class="fsr-sub-chip ${_fsr.savedMode ? 'active' : ''}" onclick="launchFullScreenBookReels('saved')">🔖 सेव (${sp.savedReels.length})</button>`;
    }

    updateStudioTopButtons();
    const moodEl = document.getElementById("fsrMoodBadge");
    if (moodEl) {
      if (card.isCelebration) moodEl.textContent = "🏆 अध्याय पूर्ण!";
      else if (ansState) moodEl.textContent = ansState.isCorrect ? "🏆 गज़ब शाबाशी!" : "💛 प्यार से समझें";
      else moodEl.textContent = "🎙️ मेंटर पूछ रहे हैं";
    }
    syncMentorLayers(false);

    let bodyHTML = "";
    if (card.isCelebration) {
      const acc = _fsr.chapTotal ? Math.round((_fsr.chapCorrect / _fsr.chapTotal) * 100) : 100;
      const hasNext = (_fsr.chapIdx + 1 < _fsr.chapters.length);
      const nextCh = hasNext ? _fsr.chapters[_fsr.chapIdx + 1] : null;
      bodyHTML = `
        <div style="flex:1;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding:8px 4px;">
          <img src="${stu.avatar}" alt="${esc(stu.name)}" onclick="triggerFsrProfilePhotoPick()" style="width:72px;height:72px;border-radius:50%;object-fit:cover;border:3px solid #fbbf24;background:#081226;margin-bottom:8px;">
          <div style="font-size:17px;font-weight:900;color:#ffffff;">🌟 शानदार, ${esc(stu.name)}!</div>
          <span class="badge badge-green" style="margin-top:5px;">अध्याय ${card.chapNo} पूर्ण • ${lv.cur.icon} ${esc(lv.cur.name)}</span>
          <h2 style="font-size:18.5px;font-weight:900;color:#fde047;margin-top:8px;line-height:1.4;">${esc(card.chapTitle)}</h2>
          <div class="fsr-glass-card" style="width:100%;margin-top:10px;">
            <div style="font-size:24px;font-weight:900;color:#6ee7b7;">${_fsr.chapCorrect} / ${_fsr.chapTotal} सही (${acc}%)</div>
            <div style="font-size:12.5px;color:#e2e8f0;margin-top:5px;">🔥 स्ट्रीक: <strong>${sp.streak || 0} दिन</strong> • कुल XP: <strong>${sp.xp || 0}</strong></div>
          </div>
          <div class="fsr-swipe-cue" style="width:100%;margin-top:14px;">
            ${hasNext ? ("⬆️ अध्याय " + nextCh.chapNo + " (" + esc(nextCh.shortTitle) + ") के लिए ऊपर स्वाइप करें") : "⬆️ पूरी किताब पूर्ण! अध्याय 1 से दोबारा अभ्यास के लिए ऊपर स्वाइप करें"}
          </div>
        </div>
      `;
    } else {
      const showSubLang = (sp.reelLangMode === "both" && card.qEn);
      const mainQText = (sp.reelLangMode === "en" && card.qEn && !card.qEn.startsWith("हिंदी समझ:")) ? card.qEn : card.q;
      const vocabText = (card.vocab && card.vocab.length) ? ("🌐 मुख्य शब्द: " + card.vocab.join(" • ")) : "";

      bodyHTML = `
        <div class="fsr-glass-card">
          <div class="fsr-meta-tags">
            <span class="badge badge-amber">${esc(card.kind)} • ${card.marks} अंक</span>
            <span class="badge">प्रश्न ${_fsr.cardIdx + 1} / ${_fsr.chapTotal}</span>
          </div>
          <div class="fsr-q-box">${esc(mainQText)}</div>
          ${showSubLang ? `<div class="fsr-q-sub">${esc(card.qEn)}</div>` : `<div style="height:8px;"></div>`}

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
            <div class="fsr-explain ${ansState.isCorrect ? 'warm-ok' : ''}">
              <div style="font-weight:900;font-size:13.2px;color:${ansState.isCorrect ? '#6ee7b7' : '#fde68a'};margin-bottom:4px;">
                ${ansState.isCorrect ? ('🎉 ' + esc(ansState.reaction) + ' (+10 XP)') : ('💛 ' + esc(ansState.reaction) + ' (+4 XP)')}
              </div>
              <div><strong>📖 इसका मतलब यह होता है कि:</strong> ${esc(card.explain)}</div>
              ${(sp.reelLangMode !== "hi" && card.explainEn) ? `<div style="margin-top:4px;color:#bae6fd;"><strong>English:</strong> ${esc(card.explainEn)}</div>` : ""}
              ${vocabText ? `<div class="fsr-vocab-strip">${esc(vocabText)}</div>` : ""}
            </div>
          ` : ""}
        </div>

        <div class="fsr-bottom-area">
          ${ansState
            ? `<div class="fsr-swipe-cue">⬆️ अगले प्रश्न के लिए ऊपर स्वाइप करें</div>`
            : `<div class="fsr-lock-cue">👇 सही या गलत — पहले एक विकल्प चुनें, फिर ऊपर स्वाइप करें</div>`
          }
          <div class="fsr-creator-row">
            <div class="fsr-creator-av-wrap" onclick="triggerFsrProfilePhotoPick()" title="अपनी फ़ोटो लगाएँ या बदलें">
              <img src="${stu.avatar}" alt="${esc(stu.name)}" class="fsr-creator-av">
              <span class="fsr-av-cam">📷</span>
            </div>
            <div class="fsr-creator-meta">
              <div class="fsr-creator-name">
                <span>${esc(stu.name)}</span>
                <span style="font-size:10px;padding:1.5px 6px;border-radius:999px;background:rgba(251,191,36,0.22);color:#fde68a;border:1px solid rgba(251,191,36,0.45);">${lv.cur.icon} ${esc(lv.cur.name)}</span>
              </div>
              <div class="fsr-music-ticker" onclick="openFsrMusicMixer()">
                <span class="fsr-eq ${musicActive ? '' : 'paused'}"><span></span><span></span><span></span></span>
                <span>${musicActive ? ('🎵 ' + esc(activeTr.name) + ' • ' + Math.round(sp.musicVol) + '%') : '🔇 संगीत बंद — टैप कर चालू करें'}</span>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    const slideEl = document.getElementById("fsrSlideBody");
    if (slideEl) {
      slideEl.className = "fsr-slide" + (animDir === "up" ? " anim-up" : (animDir === "down" ? " anim-down" : ""));
      slideEl.innerHTML = bodyHTML;
      slideEl.scrollTop = 0;
      if (animDir === "up" || animDir === "down") {
        requestAnimationFrame(() => slideEl.classList.remove("anim-up", "anim-down"));
      }
    }

    const railEl = document.getElementById("fsrRightRail");
    if (railEl) {
      railEl.innerHTML = card.isCelebration ? "" : `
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
        <button type="button" class="fsr-rail-btn" onclick="openFsrMusicMixer()" title="म्यूज़िक मिक्सर व आवाज़ स्लाइडर">
          <div class="fsr-vinyl ${musicActive ? '' : 'paused'}">🎵</div>
          <span class="fsr-rail-lbl">${musicActive ? (Math.round(sp.musicVol) + '% मिक्सर') : 'संगीत OFF'}</span>
        </button>
      `;
    }
  }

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
  // 10. 60-SECOND RAPID FIRE, WEAK FIXER, WEEKLY CARD & TIMER GUIDE (INTACT!)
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

  let sparkTab = "reels";
  let rfState = null, rfTimerId = null;
  let weakFixCur = null, weakFixAnswered = false, weakFixPicked = -1;

  function clearRapidTimer() { if (rfTimerId) { clearInterval(rfTimerId); rfTimerId = null; } }

  window.openStudySparkTab = function (tabName) {
    clearRapidTimer(); sparkTab = tabName || "reels";
    if (sparkTab === "weak") loadNextWeakFixQuestion();
    if (typeof goRoot === "function") goRoot("study_spark");
  };
  window.setStudySparkTab = function (tabName) {
    clearRapidTimer(); sparkTab = tabName || "reels";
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
    sparkTab = "rapid"; renderApp();

    rfTimerId = setInterval(() => {
      if (!rfState || rfState.done) { clearRapidTimer(); return; }
      rfState.secsLeft -= 1;
      const tEl = document.getElementById("spRfTimerNum");
      if (tEl) { tEl.textContent = rfState.secsLeft + "s"; if (rfState.secsLeft <= 10) tEl.classList.add("urgent"); }
      if (rfState.secsLeft <= 0) finishRapidFireGame("समय पूरा हुआ!");
    }, 1000);
  };

  function finishRapidFireGame(reason) {
    clearRapidTimer();
    if (!rfState || rfState.done) return;
    rfState.done = true; rfState.endReason = reason || "खेल पूर्ण!";
    const sp = ensureSparkState();
    sp.rapidGamesPlayed = (sp.rapidGamesPlayed || 0) + 1;
    if (rfState.score > (sp.rapidBestScore || 0)) { sp.rapidBestScore = rfState.score; rfState.isNewRecord = true; }
    const earnedXp = Math.max(15, Math.min(80, Math.round(rfState.score / 2) + 15));
    rfState.earnedXp = earnedXp;
    awardSparkActivity(earnedXp, "rapid");
    playSparkTone("win"); renderApp();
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
      rfState.score += pts; rfState.correctCnt += 1;
      rfState.feedback = "✅ सही! +" + pts + " अंक" + (mult > 1 ? " (" + mult + "x कॉम्बो! 🔥)" : "");
      rfState.feedbackGood = true; playSparkTone("good");
    } else {
      rfState.combo = 0; rfState.lives -= 1; rfState.wrongCnt += 1;
      rfState.feedback = "❌ गलत! सही उत्तर: " + q.opts[q.ans];
      rfState.feedbackGood = false; playSparkTone("wrong");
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
    weakFixAnswered = false; weakFixPicked = -1;
    if (sp.weakPool && sp.weakPool.length) weakFixCur = Object.assign({ fromWeak: true }, sp.weakPool[0]);
    else {
      const all = buildAllRapidQuestions();
      const pick = all[Math.floor(Math.random() * all.length)];
      weakFixCur = pick ? Object.assign({ fromWeak: false }, pick) : null;
    }
  }

  window.answerWeakFix = function (optIdx) {
    if (!weakFixCur || weakFixAnswered) return;
    weakFixAnswered = true; weakFixPicked = optIdx;
    const sp = ensureSparkState();
    if (optIdx === weakFixCur.ans) {
      if (weakFixCur.fromWeak) sp.weakPool = sp.weakPool.filter(w => w.id !== weakFixCur.id);
      awardSparkActivity(20, "weak"); playSparkTone("good");
      showSparkToast("🎯 शाबाश! अच्छी समझ बनी! +20 XP");
    } else playSparkTone("wrong");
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
        activeDays += 1; weekReels += (rec.reels || 0); weekRapid += (rec.rapid || 0); weekXp += (rec.xp || 0);
      }
    }
    return { activeDays, weekReels, weekRapid, weekXp, likedCnt: Object.keys(sp.likedReels || {}).length };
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
    const cv = document.createElement("canvas"); cv.width = W; cv.height = H;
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

    ctx.fillStyle = "#ffffff"; ctx.font = "900 38px sans-serif"; ctx.fillText(stu.name, W / 2, 474);
    ctx.fillStyle = "#fcd34d"; ctx.font = "bold 24px sans-serif";
    ctx.fillText(lv.cur.icon + " " + lv.cur.name + " (" + lv.cur.badge + ")  •  कुल XP: " + (sp.xp || 0), W / 2, 516);
    ctx.fillStyle = "#cbd5e1"; ctx.font = "bold 19px sans-serif"; ctx.fillText(stu.school, W / 2, 550);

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

    if (typeof drawFounderSignatureBlockCanvas === "function") drawFounderSignatureBlockCanvas(ctx, W / 2, 976, sealImg, false);
    ctx.textAlign = "center"; ctx.fillStyle = "#94a3b8"; ctx.font = "bold 15px sans-serif";
    ctx.fillText("AASHENEE 3D Mentor Reels • रोज़ 15 मिनट समझकर पढ़ने से बोर्ड परीक्षा में 95% का सफ़र!", W / 2, H - 56);

    if (typeof shareOrDownloadCanvas === "function") {
      shareOrDownloadCanvas(cv, "AASHENEE_Weekly_Report_" + stu.name.replace(/\s+/g, "_") + ".png",
        "🔥 साप्ताहिक पढ़ाई रिपोर्ट — " + stu.name,
        stu.name + " की साप्ताहिक पढ़ाई स्ट्रीक: " + (sp.streak || 0) + " दिन • स्तर: " + lv.cur.name + "!",
        "spWeeklyMsg", doShare);
    } else {
      const a = document.createElement("a"); a.download = "AASHENEE_Weekly_Report.png"; a.href = cv.toDataURL("image/png"); a.click();
    }
  };

  // 11. Home Widget & Hub View
  function renderHomeSparkWidget() {
    const sp = ensureSparkState();
    const lv = getLevelInfo(sp.xp || 0);
    const t1Done = sp.todayReels >= 5, t2Done = sp.todayRapid >= 1, t3Done = sp.todayWeakFixed >= 1;
    const doneCount = (t1Done ? 1 : 0) + (t2Done ? 1 : 0) + (t3Done ? 1 : 0);

    return `
      <div class="sp-home-box">
        <div class="sp-streak-strip">
          <div class="flex-row" style="gap:6px;flex-wrap:wrap;">
            <span class="sp-pill fire">🔥 ${sp.streak || 0} दिन स्ट्रीक</span>
            <span class="sp-pill">🛡️ ${sp.shields || 0} कवच</span>
            <span class="sp-pill lvl">${lv.cur.icon} ${esc(lv.cur.name)} (${sp.xp || 0} XP)</span>
          </div>
          <button type="button" class="btn btn-amber" style="padding:5px 11px;font-size:12px;" onclick="openStudySparkTab('reels')">🎬 3डी मेंटर रील्स खोलें →</button>
        </div>

        <div class="flex-between" style="margin-bottom:8px;">
          <div style="font-size:13.5px;font-weight:800;color:#fde68a;">🎯 आज के केवल 3 छोटे काम (15 मिनट आसान लक्ष्य)</div>
          <span class="badge ${doneCount === 3 ? 'badge-green' : 'badge-amber'}">${doneCount} / 3 पूर्ण</span>
        </div>

        <div class="sp-tasks-grid">
          <button type="button" class="sp-task-btn ${t1Done ? 'done' : ''}" onclick="openStudySparkTab('reels')">
            <div>
              <div style="font-size:13px;font-weight:800;">🎬 5 मेंटर रील्स समझें</div>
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

  function viewStudySparkHub() {
    const sp = ensureSparkState();
    const lv = getLevelInfo(sp.xp || 0);
    const stu = getReelStudentMeta();
    const nextXpPct = lv.next ? Math.min(100, Math.round(((sp.xp - lv.cur.minXp) / (lv.next.minXp - lv.cur.minXp)) * 100)) : 100;

    let tabBody = "";
    if (sparkTab === "reels") {
      tabBody = `
        <div class="card mb-12" style="border:1.5px solid rgba(251,191,36,0.6);background:linear-gradient(135deg,#181036,#0c1d3d);">
          <div class="flex-between" style="gap:10px;flex-wrap:wrap;">
            <div class="flex-row" style="gap:10px;">
              <img src="${stu.avatar}" alt="${esc(stu.name)}" onclick="triggerFsrProfilePhotoPick()" style="width:52px;height:52px;border-radius:50%;object-fit:cover;border:2.5px solid #fbbf24;cursor:pointer;background:#081226;">
              <div>
                <div style="font-size:15px;font-weight:900;color:#fde047;">🎬 ${esc(stu.name)} का 3डी एआई मेंटर रील्स स्टूडियो</div>
                <div style="font-size:12px;color:#cbd5e1;margin-top:2px;">सभी 69 अध्याय (अध्याय 1 से अंत तक) • सटीक लिप-सिंक • हाथ के इशारे • महिला/पुरुष आवाज़ • हिंदी+English दोनों में!</div>
              </div>
            </div>
            <button type="button" class="btn btn-primary" style="padding:6px 11px;font-size:12px;" onclick="triggerFsrProfilePhotoPick()">📷 फ़ोटो लगाएँ/बदलें</button>
          </div>
        </div>

        <div class="grid-cards">
          ${REEL_BOOKS.map(b => {
            const prog = sp.bookProgress[b.id];
            const resumeCh = (prog && typeof prog.chapIdx === "number") ? (prog.chapIdx + 1) : 1;
            return `
              <button type="button" class="card card-click" style="border:1.5px solid rgba(56,189,248,0.48);" onclick="launchFullScreenBookReels('${b.id}')">
                <div class="flex-between mb-12">
                  <span style="font-size:28px;">${b.icon}</span>
                  <span class="badge badge-amber">अध्याय ${resumeCh} से चालू</span>
                </div>
                <div class="card-title">${esc(b.name)}</div>
                <div class="card-desc">${esc(b.sub)}</div>
                <div style="margin-top:10px;font-size:12.5px;color:#6ee7b7;font-weight:800;">▶️ 3डी मेंटर रील्स + लिप-सिंक शुरू करें</div>
              </button>
            `;
          }).join("")}

          <button type="button" class="card card-click" style="border:1.5px solid rgba(251,191,36,0.55);" onclick="launchFullScreenBookReels('saved')">
            <div class="flex-between mb-12">
              <span style="font-size:28px;">🔖</span>
              <span class="badge badge-green">${sp.savedReels.length} सेव</span>
            </div>
            <div class="card-title">मेरी सेव की गई रील्स</div>
            <div class="card-desc">जिन प्रश्नों को आपने 🔖 सेव किया है, उन्हें 3डी मेंटर के साथ दोबारा समझें।</div>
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
            <span class="badge badge-amber">🎬 3डी एआई मेंटर रील्स • सभी 69 अध्याय • हिंदी + English</span>
            <h1 style="margin-top:6px;">🎬 3डी एआई मेंटर रील्स, स्ट्रीक व खेल</h1>
            <p>जीवंत 3डी मेंटर (आश्नी मैम / आर्यन सर), तुरंत रुकने वाला लिप-सिंक, हाथ के इशारे, 6 विषयों के पूरे 69 अध्याय और 0–100% म्यूज़िक मिक्सर।</p>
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
        <button type="button" class="tab-btn ${sparkTab==='reels'?'active':''}" onclick="setStudySparkTab('reels')">🎬 3डी मेंटर रील्स</button>
        <button type="button" class="tab-btn ${sparkTab==='rapid'?'active':''}" onclick="setStudySparkTab('rapid')">⚡ 60s रैपिड खेल</button>
        <button type="button" class="tab-btn ${sparkTab==='weak'?'active':''}" onclick="setStudySparkTab('weak')">🛠️ प्रश्न सुधार (${sp.weakPool.length})</button>
        <button type="button" class="tab-btn ${sparkTab==='weekly'?'active':''}" onclick="setStudySparkTab('weekly')">🏆 साप्ताहिक कार्ड</button>
        <button type="button" class="tab-btn ${sparkTab==='timer'?'active':''}" onclick="setStudySparkTab('timer')">⏳ ऐप टाइमर गाइड</button>
      </div>

      ${tabBody}
    `;
  }

  // 12. Inject Home Widget safely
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

  // 13. Safely hook into renderApp() router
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
