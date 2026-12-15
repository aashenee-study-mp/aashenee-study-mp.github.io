/* ================= AASHENEE PROJECT 2: AUTO-DPI, FULL-SCREEN & LANDSCAPE SIDEBAR MANAGER ================= */
function applyProject1AutoLayoutAndDPI() {
  const w = window.innerWidth || document.documentElement.clientWidth || 360;
  const h = window.innerHeight || document.documentElement.clientHeight || 640;
  const dpr = window.devicePixelRatio || 1;
  const isLandscape = w > h;
  const mode = (state && state.layoutMode) ? state.layoutMode : "auto";

  let scale = 1.0;
  if (w <= 360) scale = 0.90;
  else if (w <= 395) scale = 0.94;
  else if (w >= 1440) scale = 1.04;
  document.documentElement.style.setProperty("--auto-scale", String(scale));

  document.body.classList.remove("force-mobile", "force-pc", "auto-landscape-pc", "mode-portrait-mobile");

  if (mode === "mobile") {
    document.body.classList.add("force-mobile", "mode-portrait-mobile");
  } else if (mode === "pc") {
    document.body.classList.add("force-pc");
  } else {
    if (isLandscape && w >= 560) {
      document.body.classList.add("auto-landscape-pc");
    } else if (w >= 920) {
      document.body.classList.add("auto-landscape-pc");
    } else {
      document.body.classList.add("mode-portrait-mobile");
    }
  }

  const lbtn = document.getElementById("layoutBtn");
  if (lbtn) {
    const isPCNow = document.body.classList.contains("auto-landscape-pc") || document.body.classList.contains("force-pc");
    const sub = lbtn.querySelector(".bi-en");
    if (sub) {
      lbtn.childNodes[0].textContent = isPCNow ? "📱 Mobile मोड" : "💻 PC मोड";
      sub.textContent = isPCNow ? "Mobile Mode" : "PC Mode";
    } else {
      lbtn.textContent = isPCNow ? "📱 Mobile मोड" : "💻 PC मोड";
    }
  }
}

function toggleVoiceAdvancedRow() {
  const row = document.getElementById("voiceAdvRow");
  if (!row) return;
  row.classList.toggle("open");
}

function applyLayout() {
  applyProject1AutoLayoutAndDPI();
}
