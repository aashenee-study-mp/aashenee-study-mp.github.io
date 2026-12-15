/* ================= AASHENEE v3: MALE / FEMALE DUAL-LANGUAGE VOICE ENGINE (SLOW CLEAR ENGLISH + NATURAL HINDI) ================= */
function getSpeakLangMode() {
  if (state && state.speakLangMode) return state.speakLangMode;
  return "both";
}

function setSpeakLangMode(mode) {
  if (!state) return;
  state.speakLangMode = mode || "both";
  saveState();
  const sel = document.getElementById("speakLangModeSel");
  if (sel) sel.value = state.speakLangMode;
}

function getSpeakVoiceGender() {
  if (state && (state.voiceGender === "male" || state.voiceGender === "female")) {
    return state.voiceGender;
  }
  return "male"; // Default Male voice (clear & steady)
}

function setSpeakVoiceGender(gender) {
  if (!state) return;
  state.voiceGender = (gender === "female") ? "female" : "male";
  saveState();
  const sel = document.getElementById("speakGenderSel");
  if (sel) sel.value = state.voiceGender;
}

// Smart Male / Female Indian Voice Picker across Android Google TTS, Chrome, Edge & iOS
function pickBestNaturalVoice(langCode) {
  if (!cachedVoices.length) loadSmartVoices();
  if (!cachedVoices.length) return null;

  const targetPrefix = (langCode || "hi-IN").toLowerCase().slice(0, 2);
  let candidates = cachedVoices.filter(v => (v.lang || "").toLowerCase().startsWith(targetPrefix));
  if (!candidates.length) return null;

  const prefGender = getSpeakVoiceGender();

  // Known Indian / Google Android / Microsoft / Apple Male & Female voice identifiers
  const maleHints = [
    "male", "man", "madhur", "hemant", "rishi", "prabhat", "deep", "david", "daniel", "mark", "alex", "ravi", "arjun",
    "hi-in-x-hie", "hi-in-x-hid", "hi-in-x-hif",
    "en-in-x-ene", "en-in-x-end", "en-in-x-enf",
    "en-us-x-iom", "en-us-x-iob", "en-gb-x-gbb", "en-gb-x-gbd"
  ];
  const femaleHints = [
    "female", "woman", "swara", "kalpana", "heera", "neerja", "lekha", "aditi", "kavya", "priya", "samantha", "zira", "susan",
    "hi-in-x-hia", "hi-in-x-hic", "hi-in-x-hii",
    "en-in-x-ena", "en-in-x-enc", "en-in-x-eni",
    "en-us-x-sfg", "en-us-x-tpf", "en-gb-x-gba", "en-gb-x-gbc"
  ];

  const detectVoiceGender = (v) => {
    const key = ((v.name || "") + " " + (v.voiceURI || "")).toLowerCase();
    if (maleHints.some(h => key.includes(h))) return "male";
    if (femaleHints.some(h => key.includes(h))) return "female";
    return "unknown";
  };

  const scoreVoice = (v) => {
    const n = ((v.name || "") + " " + (v.voiceURI || "")).toLowerCase();
    const l = (v.lang || "").toLowerCase();
    const g = detectVoiceGender(v);
    let s = 0;

    // Exact locale match (prefer Indian English en-IN & Hindi hi-IN)
    if (l === (langCode || "hi-IN").toLowerCase()) s += 40;
    else if (targetPrefix === "en" && (l.includes("en-in") || l.includes("en_in"))) s += 38;
    else if (targetPrefix === "en" && (l.includes("en-gb") || l.includes("en-us"))) s += 18;

    // Strongest weight on user's chosen Male / Female preference!
    if (g === prefGender) s += 120;
    else if (g !== "unknown" && g !== prefGender) s -= 90;

    if (n.includes("natural") || n.includes("neural") || n.includes("wavenet")) s += 35;
    if (n.includes("google")) s += 30;
    if (n.includes("local")) s += 12; // Prefer fast offline local voices over laggy network voices
    if (n.includes("espeak") || n.includes("compact")) s -= 40;
    return s;
  };

  candidates.sort((a, b) => scoreVoice(b) - scoreVoice(a));
  return candidates[0];
}

// Apply Gender-Aware Pitch + Slower, Crystal-Clear English Speed (~22% slower than Hindi!)
function applySmartVoiceSettings(utterance, langCode) {
  const toneKey = (state && state.voiceTone && VOICE_TONE_PRESETS[state.voiceTone]) ? state.voiceTone : "natural";
  const preset = VOICE_TONE_PRESETS[toneKey];
  const prefGender = getSpeakVoiceGender();
  const isEng = String(langCode || "").toLowerCase().startsWith("en");

  const bestVoice = pickBestNaturalVoice(langCode);
  if (bestVoice) utterance.voice = bestVoice;
  utterance.lang = bestVoice ? bestVoice.lang : (langCode || "hi-IN");

  // Check if selected voice truly matches preferred gender; if phone only has 1 voice, gently shape pitch
  const vKey = bestVoice ? (((bestVoice.name || "") + " " + (bestVoice.voiceURI || "")).toLowerCase()) : "";
  let pitch = preset.pitch;
  if (prefGender === "male") {
    if (vKey.includes("female") || vKey.includes("hia") || vKey.includes("ena") || vKey.includes("swara") || vKey.includes("neerja")) {
      pitch = Math.max(0.78, pitch - 0.14);
    } else {
      pitch = Math.max(0.86, pitch - 0.04);
    }
  } else {
    if (vKey.includes("male") || vKey.includes("hie") || vKey.includes("ene") || vKey.includes("madhur") || vKey.includes("rishi")) {
      pitch = Math.min(1.22, pitch + 0.14);
    } else {
      pitch = Math.min(1.12, pitch + 0.03);
    }
  }
  utterance.pitch = pitch;

  // CRITICAL FIX: English reads ~22% slower so every word is crystal clear and never rushed!
  let baseRate = univSpeakRate * preset.rateMul;
  if (isEng) {
    baseRate = baseRate * 0.78;
    utterance.rate = Math.max(0.66, Math.min(0.96, baseRate));
  } else {
    utterance.rate = Math.max(0.72, Math.min(1.25, baseRate));
  }
}

// Override Online Audio Fallback so English also plays slower & clearer even in fallback mode!
function playAudioFallbackChunk(chunk, label, endpointIdx) {
  if (!univSpeakActive) return;
  const idx = endpointIdx || 0;
  const isEng = detectSpeechLang(chunk).startsWith("en");
  const langShort = isEng ? "en" : "hi";
  const endpoints = [
    "https://translate.googleapis.com/translate_tts?client=gtx&ie=UTF-8&tl=" + langShort + "&q=" + encodeURIComponent(chunk),
    "https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=" + langShort + "&q=" + encodeURIComponent(chunk)
  ];

  if (idx >= endpoints.length) {
    stopUniversalSpeech();
    const st = document.getElementById("speakStatusTxt");
    if (st) {
      st.style.display = "inline";
      st.style.color = "#fcd34d";
      st.textContent = "🔇 आवाज़ नहीं चली: फ़ोन Settings → Text-to-Speech में Google Speech चालू करें";
    }
    return;
  }

  try {
    if (!univAudioPlayer) univAudioPlayer = new Audio();
    univAudioPlayer.referrerPolicy = "no-referrer";
    univAudioPlayer.volume = 1.0;
    const speedSel = document.getElementById("speakSpeedSel");
    const rate = speedSel ? (parseFloat(speedSel.value) || 0.92) : 0.92;
    univAudioPlayer.src = endpoints[idx];
    univAudioPlayer.playbackRate = isEng ? Math.max(0.72, Math.min(0.92, rate * 0.82)) : Math.max(0.75, Math.min(1.2, rate));
    univAudioPlayer.onplaying = () => { _lastVoiceEngineUsed = "Online Clear Audio"; };
    univAudioPlayer.onended = () => {
      if (univSpeakActive) setTimeout(() => { if (univSpeakActive) speakNextChunk(label); }, 180);
    };
    univAudioPlayer.onerror = () => {
      if (univSpeakActive) playAudioFallbackChunk(chunk, label, idx + 1);
    };
    const p = univAudioPlayer.play();
    if (p && typeof p.catch === "function") {
      p.catch(() => { if (univSpeakActive) playAudioFallbackChunk(chunk, label, idx + 1); });
    }
  } catch (e) {
    if (univSpeakActive) playAudioFallbackChunk(chunk, label, idx + 1);
  }
}

// Split mixed Hindi+English text strictly at language boundaries so Hindi ALWAYS uses hi-IN and English uses en-IN!
function splitIntoSpeechChunks(rawText) {
  const rawLines = String(rawText || "")
    .replace(/[🔊⏹️🔇✅❌⭐🏆🔥🎯📌💡📚🌍🏛️⚖️📖🔤🧪📋🧠🔔🔒🎓⚡🐢🎙️✨🎂🎉🙈👁️🚨📅🌐🆔📋•]/g, " ")
    .split(/\n+/)
    .map(l => l.replace(/\s+/g, " ").trim())
    .filter(Boolean);

  const chunks = [];
  const pushWithLimit = (str) => {
    let s = str.trim();
    while (s.length > 135) {
      let cut = s.lastIndexOf(" ", 135);
      if (cut < 35) cut = 135;
      chunks.push(s.slice(0, cut).trim());
      s = s.slice(cut).trim();
    }
    if (s) chunks.push(s);
  };

  rawLines.forEach(line => {
    const sentences = line.replace(/([।.?!])\s+/g, "$1\n").split("\n").map(x => x.trim()).filter(Boolean);
    sentences.forEach(sent => pushWithLimit(sent));
  });
  return chunks;
}

function extractOrderedDualSpeechText(containerEl) {
  if (!containerEl) return "";
  const mode = getSpeakLangMode();
  const clone = containerEl.cloneNode(true);
  clone.querySelectorAll("button, .hidden-ans, svg, canvas, footer, select, input, textarea, .tabs, .mini-speak-btn").forEach(n => n.remove());

  if (mode === "hi") {
    clone.querySelectorAll(".bi-en, .emg-en-note").forEach(n => n.remove());
  } else if (mode === "en") {
    const enLines = [];
    clone.querySelectorAll(".bi-en, .emg-en-note, .avt-q-text, .qa-q, .qa-a, .book-reader").forEach(node => {
      const t = (node.textContent || "").trim();
      if (t && !/[\u0900-\u097F]{4,}/.test(t)) enLines.push(t);
    });
    if (enLines.length) return enLines.join("\n");
  }

  clone.querySelectorAll(".bi-en, .eng-hi-sub, .emg-en-note").forEach(sub => {
    sub.textContent = "\n" + (sub.textContent || "").trim() + "\n";
  });

  return (clone.innerText || clone.textContent || "").replace(/\n{2,}/g, "\n").trim();
}

function buildDualSpeechPair(primaryText) {
  const clean = String(primaryText || "").trim();
  if (!clean) return "";
  const mode = getSpeakLangMode();
  const lang = (typeof v22DetectBodyLang === "function") ? v22DetectBodyLang(clean) : (/[\u0900-\u097F]/.test(clean) ? "hi" : "en");

  if (lang === "en") {
    const hiSub = (typeof getHindiLineForEnglish === "function") ? getHindiLineForEnglish(clean) : "";
    if (mode === "en") return clean;
    if (mode === "hi") return hiSub || clean;
    return hiSub ? (clean + "\n" + hiSub) : clean;
  } else {
    const enSub = (typeof getEnglishLineForHindi === "function") ? getEnglishLineForHindi(clean) : "";
    if (mode === "hi") return clean;
    if (mode === "en") return enSub || clean;
    return enSub ? (clean + "\n" + enSub) : clean;
  }
}

function speakCurrentSection() {
  const el = document.getElementById("appView");
  if (!el) return;
  const txt = extractOrderedDualSpeechText(el);
  const cur = navStack[navStack.length - 1];
  speakTextUniversal(txt, (cur ? cur.label : "पूरा सेक्शन") + " (दोनों भाषाएँ)", null);
}

function attachSectionSpeakers() {
  const el = document.getElementById("appView");
  if (!el) return;

  el.querySelectorAll(".book-para-block").forEach(block => {
    const head = block.querySelector(".book-para-heading");
    if (!head || head.querySelector(".mini-speak-btn")) return;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "mini-speak-btn";
    btn.textContent = "🔊 सुनें";
    btn.onclick = function(ev) {
      ev.stopPropagation();
      speakTextUniversal(extractOrderedDualSpeechText(block), head.textContent.replace("🔊 सुनें", "").trim(), btn);
    };
    head.appendChild(btn);
  });

  el.querySelectorAll(".qa-item").forEach(item => {
    const qEl = item.querySelector(".qa-q");
    if (!qEl || qEl.querySelector(".mini-speak-btn")) return;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "mini-speak-btn";
    btn.textContent = "🔊 सुनें";
    btn.onclick = function(ev) {
      ev.stopPropagation();
      speakTextUniversal(extractOrderedDualSpeechText(item), "प्रश्न व उत्तर (हिं+Eng)", btn);
    };
    qEl.appendChild(btn);
  });

  el.querySelectorAll(".copy-sheet").forEach(sheet => {
    const h2 = sheet.querySelector("h2, h3");
    if (!h2 || h2.querySelector(".mini-speak-btn")) return;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "mini-speak-btn";
    btn.textContent = "🔊 सुनें";
    btn.onclick = function(ev) {
      ev.stopPropagation();
      speakTextUniversal(extractOrderedDualSpeechText(sheet), "प्रयोगात्मक कार्य", btn);
    };
    h2.appendChild(btn);
  });
}

function speakCurrentAutoVoiceQ() {
  if (!vpAutoVoice || vpAutoVoice.done || !vpAutoVoice.autoSpeak) return;
  const q = vpAutoVoice.questions[vpAutoVoice.idx];
  if (!q) return;
  const dualQ = buildDualSpeechPair(q.q);
  speakTextUniversal(dualQ, "प्रश्न " + (vpAutoVoice.idx + 1) + " (हिं+Eng)", null);
}

function speakCurrentAutoVoiceAllOptions() {
  if (!vpAutoVoice || vpAutoVoice.done) return;
  const q = vpAutoVoice.questions[vpAutoVoice.idx];
  if (!q) return;
  const optLetters = ["विकल्प अ", "विकल्प ब", "विकल्प स", "विकल्प द"];
  const parts = [buildDualSpeechPair(q.q)];
  (q.opts || []).forEach((o, i) => {
    parts.push((optLetters[i] || ("विकल्प " + (i + 1))) + "\n" + buildDualSpeechPair(o));
  });
  speakTextUniversal(parts.join("\n"), "प्रश्न व सभी विकल्प (हिं+Eng)", null);
}

function buildPopupExplainPayload(q, isCorrect) {
  const ansStr = String(q.ansText || q.opts[q.ansIdx] || "").trim();
  const reasonStr = String(q.deepExplain || "").trim();
  const chapLine = q.chap ? (" (पाठ: " + q.chap + ")") : "";
  const statusSpeech = isCorrect ? "बिल्कुल सही जवाब!" : "यह उत्तर गलत था।";
  let displayTxt = "✅ सही उत्तर: " + ansStr;
  let speakLines = [statusSpeech, "सही उत्तर: " + ansStr];

  if (reasonStr && !q.isBig) {
    displayTxt += "\n\n📖 यह क्यों सही है" + chapLine + ":\n" + reasonStr;
    speakLines.push(reasonStr);
  } else if (q.isBig) {
    displayTxt += "\n\n📖 पाठ संदर्भ: " + (q.chap || "मुख्य पाठ्यक्रम") + " — परीक्षा में इन सभी प्रमुख बिंदुओं को स्पष्ट लिखें।";
  }

  let secondLangText = "";
  const ansLang = (typeof v22DetectBodyLang === "function") ? v22DetectBodyLang(ansStr) : "hi";
  if (ansLang === "en") {
    const aHi = (typeof getHindiLineForEnglish === "function") ? getHindiLineForEnglish(ansStr) : "";
    const rHi = (reasonStr && typeof getHindiLineForEnglish === "function") ? getHindiLineForEnglish(reasonStr) : "";
    secondLangText = [aHi, (rHi && rHi !== aHi ? rHi : "")].filter(Boolean).join("\n");
  } else {
    const aEn = (typeof getEnglishLineForHindi === "function") ? getEnglishLineForHindi(ansStr) : "";
    const rEn = (reasonStr && !q.isBig && typeof getEnglishLineForHindi === "function") ? getEnglishLineForHindi(reasonStr) : "";
    secondLangText = [aEn, (rEn && rEn !== aEn ? rEn : "")].filter(Boolean).join("\n");
  }

  if (secondLangText && getSpeakLangMode() === "both") {
    speakLines.push(secondLangText);
  }
  return { displayTxt, speakTxt: speakLines.join("\n"), enHint: secondLangText };
}

function testUniversalVoiceEngine() {
  _nativeSpeechBroken = false;
  unlockAudioForWebView();
  speakTextUniversal(
    "नमस्ते! आश्नी शिक्षा पोर्टल की आवाज़ बिल्कुल साफ़ काम कर रही है।\nHello! The AASHENEE study app English voice is now slow, clear, and easy to understand.",
    "आवाज़ जाँच (हिं + Eng)",
    null
  );
}
