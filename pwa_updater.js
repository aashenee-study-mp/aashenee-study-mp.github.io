/* ================= AASHENEE PROJECT 1: PWA AUTO-UPDATER, INSTALLER & BOOTSTRAP ================= */
let _deferredInstallPrompt = null;
let _waitingServiceWorker = null;

function showPwaUpdateBanner() {
  const b = document.getElementById("pwaUpdateBanner");
  if (b) b.classList.add("show");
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

  navigator.serviceWorker.register("./sw.js").then((reg) => {
    if (reg.waiting) {
      _waitingServiceWorker = reg.waiting;
      showPwaUpdateBanner();
    }
    reg.addEventListener("updatefound", () => {
      const nw = reg.installing;
      if (!nw) return;
      nw.addEventListener("statechange", () => {
        if (nw.state === "installed" && navigator.serviceWorker.controller) {
          _waitingServiceWorker = nw;
          showPwaUpdateBanner();
        }
      });
    });
    // Check for updates automatically whenever user returns to app online
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible" && navigator.onLine) {
        reg.update().catch(() => {});
      }
    });
  }).catch(() => {});

  let refreshing = false;
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (refreshing) return;
    refreshing = true;
    window.location.reload();
  });
}

/* ================= PROJECT 1 BOOTSTRAP ================= */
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
