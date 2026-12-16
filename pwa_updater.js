/* ================= AASHENEE PROJECT 1: SILENT AUTO-UPDATER, INSTALLER & BOOTSTRAP (v4.3) ================= */
let _deferredInstallPrompt = null;
let _waitingServiceWorker = null;

function showPwaUpdateBanner() {
  // Silent auto-update enabled: never show green update banner, activate silently instead
  const b = document.getElementById("pwaUpdateBanner");
  if (b) b.classList.remove("show");
  if (_waitingServiceWorker) {
    try {
      _waitingServiceWorker.postMessage({ type: "SKIP_WAITING" });
    } catch (e) {}
  }
}

function applyPendingPwaUpdate() {
  if (_waitingServiceWorker) {
    _waitingServiceWorker.postMessage({ type: "SKIP_WAITING" });
  } else {
    window.location.reload();
  }
}

function triggerPwaInstall() {
  if (_deferredInstallPrompt) {
    _deferredInstallPrompt.prompt();
    _deferredInstallPrompt.userChoice.finally(() => {
      _deferredInstallPrompt = null;
      const btn = document.getElementById("pwaInstallBtn");
      if (btn) btn.style.display = "none";
    });
  } else {
    alert("Chrome के ऊपर दाएँ 3 बिंदु (⋮) दबाएँ और 'Install app' या 'Add to Home screen' चुनें। एक बार जुड़ने के बाद सारे अपडेट अपने-आप आएँगे!");
  }
}

window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  _deferredInstallPrompt = e;
  const btn = document.getElementById("pwaInstallBtn");
  if (btn) btn.style.display = "inline-flex";
});

function initProject1ServiceWorker() {
  if (!("serviceWorker" in navigator)) return;
  if (location.protocol !== "https:" && location.hostname !== "localhost" && location.hostname !== "127.0.0.1") return;

  // Ensure green banner stays hidden
  const banner = document.getElementById("pwaUpdateBanner");
  if (banner) banner.style.display = "none";

  navigator.serviceWorker.register("./sw.js").then((reg) => {
    if (reg.waiting) {
      _waitingServiceWorker = reg.waiting;
      try { reg.waiting.postMessage({ type: "SKIP_WAITING" }); } catch (e) {}
    }
    reg.addEventListener("updatefound", () => {
      const nw = reg.installing;
      if (!nw) return;
      nw.addEventListener("statechange", () => {
        if (nw.state === "installed" && navigator.serviceWorker.controller) {
          _waitingServiceWorker = nw;
          try { nw.postMessage({ type: "SKIP_WAITING" }); } catch (e) {}
        }
      });
    });

    // Silently check for updates when online or when returning to app
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible" && navigator.onLine) {
        reg.update().catch(() => {});
      }
    });
    window.addEventListener("online", () => {
      reg.update().catch(() => {});
    });
  }).catch(() => {});

  let refreshing = false;
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (refreshing) return;
    refreshing = true;
    // Guard against reload loop (only reload if last auto-reload was > 8s ago)
    try {
      const lastTs = parseInt(sessionStorage.getItem("aashenee_sw_reload_ts") || "0", 10);
      if (Date.now() - lastTs < 8000) return;
      sessionStorage.setItem("aashenee_sw_reload_ts", String(Date.now()));
    } catch (e) {}
    window.location.reload();
  });
}

/* ================= PROJECT 1 BOOTSTRAP (ORIGINAL STABLE STARTUP) ================= */
(function bootProject1() {
  applyLayout();
  const langSel = document.getElementById("speakLangModeSel");
  if (langSel) langSel.value = getSpeakLangMode();
  const genSel = document.getElementById("speakGenderSel");
  if (genSel && typeof getSpeakVoiceGender === "function") genSel.value = getSpeakVoiceGender();

  if (state.auth && state.auth.loggedIn) {
    enterMainApp();
  } else {
    showAuthGate();
  }
  startReminderWatcher();
  syncBilingualUI();
  startExamCountdownTicker();
  initProject1ServiceWorker();

  window.addEventListener("resize", () => {
    if (typeof scheduleLayoutRefresh === "function") scheduleLayoutRefresh();
    else applyLayout();
  });
  window.addEventListener("orientationchange", () => {
    if (state && state.layoutMode !== "auto") {
      state.layoutMode = "auto";
      saveState();
    }
    setTimeout(() => applyLayout(), 120);
  });
})();
