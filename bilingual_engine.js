/* ================= AASHENEE PROJECT 1: UNIVERSAL FULL-APP BIDIRECTIONAL BILINGUAL ENGINE ================= */
function extractVocabEnglish(text) {
  const found = [];
  const seen = new Set();
  if (typeof HI_EN_VOCAB_LIST === "undefined") return "";
  for (let i = 0; i < HI_EN_VOCAB_LIST.length; i++) {
    const hi = HI_EN_VOCAB_LIST[i][0];
    const en = HI_EN_VOCAB_LIST[i][1];
    if (text.includes(hi) && !seen.has(en)) {
      let dup = false;
      for (const prev of found) {
        if (prev.toLowerCase().includes(en.toLowerCase())) { dup = true; break; }
      }
      if (!dup) {
        seen.add(en);
        found.push(en);
        if (found.length >= 5) break;
      }
    }
  }
  return found.join(" • ");
}

function v22NormalizeKey(str) {
  return String(str || "")
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\uFE0E\uFE0F\u200D\u20E3]/gu, "")
    .replace(/\s+/g, " ")
    .trim();
}

// CRITICAL FIX: Strip Hindi question/option prefixes BEFORE detecting whether the body is English or Hindi!
function v22StripLeadingPrefix(str) {
  let s = v22NormalizeKey(str);
  let prefixEn = "";
  let prefixHi = "";

  // Strip numbering prefix like "प्र.1:", "प्रश्न 2:", "Q.3:"
  let m = s.match(/^(?:प्र\.|प्रश्न)\s*(\d+)\s*[:.)\-]\s*(.+)$/);
  if (m) {
    prefixEn += "Q." + m[1] + ": ";
    prefixHi += "प्र." + m[1] + ": ";
    s = m[2].trim();
  } else if ((m = s.match(/^Q\.?\s*(\d+)\s*[:.)\-]\s*(.+)$/i))) {
    prefixEn += "Q." + m[1] + ": ";
    prefixHi += "प्र." + m[1] + ": ";
    s = m[2].trim();
  } else if ((m = s.match(/^\(?([अ-द]|[A-Da-d])\)?\s*[.):]?\s+(.+)$/)) && m[2].length > 1) {
    const mapOpt = { "अ":"(A) ", "ब":"(B) ", "स":"(C) ", "द":"(D) ", "A":"(अ) ", "B":"(ब) ", "C":"(स) ", "D":"(द) " };
    prefixEn += mapOpt[m[1]] || "";
    prefixHi += mapOpt[m[1].toUpperCase()] || "";
    s = m[2].trim();
  } else if ((m = s.match(/^(\d+)\s*[.)]\s+(.+)$/))) {
    prefixEn += m[1] + ". ";
    prefixHi += m[1] + ". ";
    s = m[2].trim();
  }

  // Strip wrapper labels like "सही जोड़ी चुनिए:", "रिक्त स्थान भरें:", "सही उत्तर:"
  const wrappers = [
    [/^सही जोड़ी चुनिए\s*[:\-]\s*(.+)$/, "Match the following: ", "सही जोड़ी चुनिए: "],
    [/^रिक्त स्थान भरें\s*[:\-]\s*(.+)$/, "Fill in the blank: ", "रिक्त स्थान भरें: "],
    [/^सत्य या असत्य\s*[:\-]\s*(.+)$/, "True or False: ", "सत्य या असत्य: "],
    [/^सही विकल्प चुनिए\s*[:\-]\s*(.+)$/, "Choose the correct option: ", "सही विकल्प चुनिए: "]
  ];
  for (let i = 0; i < wrappers.length; i++) {
    const wm = s.match(wrappers[i][0]);
    if (wm) {
      prefixEn += wrappers[i][1];
      prefixHi += wrappers[i][2];
      s = wm[1].trim();
      break;
    }
  }

  return { prefixEn, prefixHi, body: s };
}

function v22DetectBodyLang(rawText) {
  const sp = v22StripLeadingPrefix(rawText);
  const body = sp.body;
  const hiChars = (body.match(/[\u0900-\u097F]/g) || []).length;
  const enChars = (body.match(/[A-Za-z]/g) || []).length;
  if (enChars >= 3 && hiChars <= 2) return "en";
  if (hiChars >= 2) return "hi";
  if (enChars >= 2) return "en";
  return "other";
}

function v22ExtractAcademicTerms(text, lexicon, maxItems) {
  const hits = [];
  const seen = new Set();
  const src = String(text || "");
  const low = src.toLowerCase();
  for (let i = 0; i < lexicon.length; i++) {
    const k = lexicon[i][0];
    const v = lexicon[i][1];
    if (low.includes(k.toLowerCase()) && !seen.has(v.toLowerCase())) {
      let dup = false;
      for (const prev of hits) {
        if (prev.toLowerCase().includes(v.toLowerCase())) { dup = true; break; }
      }
      if (!dup) {
        seen.add(v.toLowerCase());
        hits.push(v);
        if (hits.length >= (maxItems || 6)) break;
      }
    }
  }
  return hits;
}

function v22TranslateHindiClauseToEnglish(clause) {
  const norm = v22NormalizeKey(clause);
  if (!norm || !/[\u0900-\u097F]/.test(norm)) return "";

  if (V22_HI_EN_EXACT[norm]) return V22_HI_EN_EXACT[norm];
  if (typeof HI_EN_EXACT_MAP !== "undefined" && HI_EN_EXACT_MAP[norm]) return HI_EN_EXACT_MAP[norm];

  const sp = v22StripLeadingPrefix(norm);
  if (sp.body !== norm) {
    if (V22_HI_EN_EXACT[sp.body]) return sp.prefixEn + V22_HI_EN_EXACT[sp.body];
    if (typeof HI_EN_EXACT_MAP !== "undefined" && HI_EN_EXACT_MAP[sp.body]) return sp.prefixEn + HI_EN_EXACT_MAP[sp.body];
  }
  const body = sp.body;

  let m;
  if ((m = body.match(/^सही उत्तर\s*[:\-—]\s*(.+)$/))) {
    const inner = v22TranslateHindiClauseToEnglish(m[1]) || m[1];
    return sp.prefixEn + "Correct Answer: " + inner;
  }
  if ((m = body.match(/^सत्य\s*[—\-–:]\s*(.+)$/))) {
    const inner = v22TranslateHindiClauseToEnglish(m[1]);
    return sp.prefixEn + "True — " + (inner || "Correct statement.");
  }
  if ((m = body.match(/^असत्य\s*[—\-–:]\s*(.+)$/))) {
    const inner = v22TranslateHindiClauseToEnglish(m[1]);
    return sp.prefixEn + "False — " + (inner || "Incorrect statement.");
  }
  if ((m = body.match(/^किसे कहते हैं\s*[:\-]?\s*(.+)$/))) {
    const terms = v22ExtractAcademicTerms(m[1], V22_HI_EN_LEXICON, 5);
    if (terms.length) return sp.prefixEn + "What is called: " + terms.join(" — ") + "?";
  }
  if ((m = body.match(/^अध्याय\s*(\d+)\s*[:\-—]?\s*(.*)$/))) {
    const restTerms = v22ExtractAcademicTerms(m[2], V22_HI_EN_LEXICON, 4);
    return "Chapter " + m[1] + (restTerms.length ? (" — " + restTerms.join(", ")) : "");
  }
  if ((m = body.match(/^(.+?)\s*•\s*प्रश्न\s*(\d+)\s*\/\s*(\d+)$/))) {
    const subT = v22ExtractAcademicTerms(m[1], V22_HI_EN_LEXICON, 2).join(" ");
    return (subT || "Subject") + " • Question " + m[2] + " / " + m[3];
  }
  if ((m = body.match(/^प्रश्न\s*(\d+)\s*\/\s*(\d+)$/))) {
    return "Question " + m[1] + " / " + m[2];
  }
  if ((m = body.match(/^(\d+)\s*अंक$/))) {
    return m[1] + (m[1] === "1" ? " Mark" : " Marks");
  }
  if ((m = body.match(/बिल्कुल सही जवाब!\s*\(\+(\d+)\s*अंक\)/))) {
    return "Correct Answer! (+" + m[1] + " Marks)";
  }
  if ((m = body.match(/आपने सही उत्तर चुना\s*\(\+(\d+)\s*अंक\)/))) {
    return "You chose the right answer (+" + m[1] + " Marks)";
  }
  if ((m = body.match(/^नमस्ते,\s*(.+?)!?$/))) {
    return "Hello, " + m[1] + "!";
  }
  if ((m = body.match(/^लक्ष्य\s*:\s*(.+)$/))) {
    return "Goal: " + m[1];
  }
  if ((m = body.match(/^प्री-बोर्ड\s*\((.+?)\)\s*:\s*(\d+)\s*दिन शेष$/))) {
    return "Pre-Board (" + m[1] + "): " + m[2] + " Days Left";
  }
  if ((m = body.match(/^वार्षिक परीक्षा में मात्र\s*(\d+)\s*दिन शेष!?$/))) {
    return "Only " + m[1] + " Days Left for Annual Exam!";
  }

  const terms = v22ExtractAcademicTerms(body, V22_HI_EN_LEXICON, 8);
  const parenEn = (body.match(/\(([A-Za-z][A-Za-z0-9\s,&\-\/]{2,45})\)/g) || [])
    .map(x => x.slice(1, -1).trim());
  const combined = [];
  terms.forEach(t => { if (!combined.some(c => c.toLowerCase().includes(t.toLowerCase()))) combined.push(t); });
  parenEn.forEach(t => { if (!combined.some(c => c.toLowerCase().includes(t.toLowerCase()))) combined.push(t); });

  if (combined.length) {
    let qFrame = "";
    if (body.includes("अंतर") && (body.includes("लिखिए") || body.includes("बताइए") || body.includes("स्पष्ट"))) {
      qFrame = "Difference between: ";
    } else if (body.includes("परिभाषित कीजिए") || body.includes("परिभाषा")) {
      qFrame = "Define: ";
    } else if (body.includes("किसने") && body.endsWith("?")) {
      qFrame = "Who (related to): ";
    } else if (body.includes("कहाँ") && body.endsWith("?")) {
      qFrame = "Where (location of): ";
    } else if ((body.includes("कब") || body.includes("किस वर्ष")) && body.endsWith("?")) {
      qFrame = "When (year of): ";
    } else if (body.includes("क्यों") && body.endsWith("?")) {
      qFrame = "Why: ";
    } else if (body.includes("कौन-सा") || body.includes("कौन-सी") || body.includes("कौन-से")) {
      qFrame = "Which: ";
    } else if (body.includes("क्या है") || body.includes("क्या कहलाता") || body.includes("क्या आशय")) {
      qFrame = "What is: ";
    } else if (body.includes("व्याख्या") || body.includes("वर्णन")) {
      qFrame = "Explain: ";
    } else if (body.includes("उपाय") || body.includes("समाधान")) {
      qFrame = "Measures / Solutions: ";
    } else if (body.includes("कारण")) {
      qFrame = "Causes / Reasons: ";
    } else if (body.includes("विशेषता")) {
      qFrame = "Features of: ";
    } else if (body.includes("___") || body.includes("____")) {
      qFrame = "Fill in the blank: ";
    } else if (body.length > 160) {
      qFrame = "English Key Points: ";
    }
    // Strict Quality Guard: Never emit a lone 1-word partial box (like "Subject" or "UPSC") for a full multi-word Hindi sentence!
    const wordCnt = body.split(/\s+/).length;
    if (!qFrame && wordCnt >= 3 && combined.length <= 1) {
      return "";
    }
    const suffix = (body.endsWith("?") && qFrame) ? "?" : "";
    return sp.prefixEn + qFrame + combined.slice(0, 8).join(" • ") + suffix;
  }

  if (body.split(/\s+/).length <= 2) {
    const leg = extractVocabEnglish(body);
    if (leg) return sp.prefixEn + leg;
  }
  return "";
}

function getEnglishLineForHindi(rawText) {
  const clean = v22NormalizeKey(rawText);
  if (!clean || v22DetectBodyLang(clean) !== "hi") return "";

  if (V22_HI_EN_EXACT[clean]) return V22_HI_EN_EXACT[clean];
  if (typeof HI_EN_EXACT_MAP !== "undefined" && HI_EN_EXACT_MAP[clean]) return HI_EN_EXACT_MAP[clean];

  const lines = String(rawText || "").split(/\n+/).map(x => x.trim()).filter(Boolean);
  if (lines.length > 1) {
    const outLines = [];
    for (let i = 0; i < lines.length && outLines.length < 6; i++) {
      const tr = v22TranslateHindiClauseToEnglish(lines[i]);
      if (tr) outLines.push(tr);
    }
    if (outLines.length) return outLines.join(" | ");
  }

  return v22TranslateHindiClauseToEnglish(clean);
}

function v22TranslateEnglishClauseToHindi(clause) {
  const norm = v22NormalizeKey(clause);
  if (!norm) return "";
  if (v22DetectBodyLang(norm) !== "en") return "";

  if (V22_EN_HI_EXACT[norm]) return V22_EN_HI_EXACT[norm];

  const sp = v22StripLeadingPrefix(norm);
  const body = sp.body;
  if (body !== norm && V22_EN_HI_EXACT[body]) {
    return sp.prefixHi + V22_EN_HI_EXACT[body];
  }

  const noPunct = body.replace(/[.?!]+$/, "").trim();
  if (V22_EN_HI_EXACT[noPunct]) return sp.prefixHi + V22_EN_HI_EXACT[noPunct];
  if (V22_EN_HI_EXACT[noPunct + "."]) return sp.prefixHi + V22_EN_HI_EXACT[noPunct + "."];
  if (V22_EN_HI_EXACT[noPunct + "?"]) return sp.prefixHi + V22_EN_HI_EXACT[noPunct + "?"];

  // Handle twisted blanks or statements where answer was replaced by ________
  if (body.includes("________")) {
    const termsB = v22ExtractAcademicTerms(body, V22_EN_HI_LEXICON, 5);
    return sp.prefixHi + "रिक्त स्थान भरें" + (termsB.length ? " (" + termsB.join(" • ") + ")" : "") + "।";
  }

  const low = body.toLowerCase();
  const terms = v22ExtractAcademicTerms(body, V22_EN_HI_LEXICON, 5);

  if (low.startsWith("true —") || low.startsWith("true -")) {
    return sp.prefixHi + "सत्य — " + (terms.length ? terms.join(" • ") : "यह कथन सही है।");
  }
  if (low.startsWith("false —") || low.startsWith("false -")) {
    return sp.prefixHi + "असत्य — " + (terms.length ? terms.join(" • ") : "यह कथन गलत है।");
  }
  if (low.startsWith("who is the author of") || low.startsWith("who wrote")) {
    return sp.prefixHi + (terms.length ? terms.join(" — ") + " के लेखक/कवि कौन हैं?" : "इसके लेखक कौन हैं?");
  }
  if (low.startsWith("write the central idea")) {
    return sp.prefixHi + (terms.length ? terms.join(" / ") + " का केंद्रीय भाव लिखिए।" : "कविता का केंद्रीय भाव लिखिए।");
  }
  if (low.startsWith("central idea of")) {
    return sp.prefixHi + (terms.length ? terms.join(" — ") + " का केंद्रीय भाव (कविता का मुख्य संदेश)।" : "कविता का मुख्य केंद्रीय भाव।");
  }
  if (low.startsWith("change into passive voice")) {
    return sp.prefixHi + "कर्मवाच्य (Passive Voice) में बदलिए।";
  }
  if (low.startsWith("change into indirect speech")) {
    return sp.prefixHi + "अप्रत्यक्ष कथन (Indirect Speech) में बदलिए।";
  }
  if (low.startsWith("fill in the") || low.includes("___")) {
    return sp.prefixHi + "रिक्त स्थान में सही व्याकरण शब्द भरिए" + (terms.length ? " (" + terms.join(", ") + ")" : "") + "।";
  }
  if (low.startsWith("write an application") || low.startsWith("write a formal letter")) {
    return sp.prefixHi + "औपचारिक पत्र / आवेदन लिखिए" + (terms.length ? " — " + terms.join(", ") : "") + "।";
  }
  if (low.startsWith("draft a notice")) {
    return sp.prefixHi + "विद्यालय के सूचना पटल के लिए नोटिस (सूचना) तैयार कीजिए।";
  }
  if (low.startsWith("design an attractive poster")) {
    return sp.prefixHi + "आकर्षक पोस्टर बनाइए" + (terms.length ? " — " + terms.join(" / ") : "") + "।";
  }

  const legacyHits = [];
  if (typeof EN_HI_PHRASE_LIST !== "undefined") {
    for (let i = 0; i < EN_HI_PHRASE_LIST.length; i++) {
      if (low.includes(EN_HI_PHRASE_LIST[i][0].toLowerCase())) {
        legacyHits.push(EN_HI_PHRASE_LIST[i][1]);
        if (legacyHits.length >= 3) break;
      }
    }
  }
  if (legacyHits.length) return sp.prefixHi + "हिंदी अर्थ: " + legacyHits.join(" • ");
  if (terms.length) return sp.prefixHi + "हिंदी अर्थ: " + terms.join(" • ");
  return "";
}

function getHindiLineForEnglish(rawText) {
  const trimmed = String(rawText || "").trim();
  if (V22_EN_HI_EXACT[trimmed]) return V22_EN_HI_EXACT[trimmed];

  const clean = v22NormalizeKey(rawText);
  if (!clean || v22DetectBodyLang(clean) !== "en") return "";
  if (V22_EN_HI_EXACT[clean]) return V22_EN_HI_EXACT[clean];

  const lines = trimmed.split(/\n+/).map(x => x.trim()).filter(Boolean);
  if (lines.length > 1) {
    const translated = [];
    for (let i = 0; i < lines.length && translated.length < 5; i++) {
      const tr = v22TranslateEnglishClauseToHindi(lines[i]);
      if (tr) translated.push(tr);
    }
    if (translated.length) return translated.join("\n");
  }

  return v22TranslateEnglishClauseToHindi(clean);
}

function isBilingualEnabled() {
  if (!state) return true;
  if (typeof state.bilingualMode === "undefined") state.bilingualMode = true;
  return !!state.bilingualMode;
}

function syncBilingualUI() {
  const on = isBilingualEnabled();
  document.body.classList.toggle("hide-bilingual", !on);
  const btn = document.getElementById("bilingualToggleBtn");
  if (btn) btn.textContent = on ? "🌐 हिं+Eng: ON" : "🌐 हिं+Eng: OFF";
}

function toggleBilingualMode() {
  state.bilingualMode = !isBilingualEnabled();
  saveState();
  syncBilingualUI();
  if (state.bilingualMode) applyBilingualSubtitles();
}

function appendEnglishSub(el, enText, makeStack) {
  if (!el || !enText || el.querySelector(":scope > .bi-en")) return;
  if (makeStack) el.classList.add("has-bi");
  const sp = document.createElement("span");
  sp.className = "bi-en";
  sp.textContent = enText;
  el.appendChild(sp);
}

function appendHindiSub(el, hiText) {
  if (!el || !hiText || el.querySelector(":scope > .eng-hi-sub")) return;
  const sp = document.createElement("span");
  sp.className = "eng-hi-sub";
  sp.textContent = hiText;
  el.appendChild(sp);
}

function processBilingualContainer(container, selectors) {
  if (!container) return;
  container.querySelectorAll(selectors).forEach(el => {
    if (el.querySelector(":scope > .bi-en, :scope > .eng-hi-sub")) return;
    if (el.id === "bilingualToggleBtn" || el.id === "avtLiveTypeBox" || el.id === "speakStatusTxt") return;
    if (el.matches(".qa-a, .data-table td, .book-reader") && el.querySelector("button, input, select, textarea, table")) return;

    const clone = el.cloneNode(true);
    clone.querySelectorAll("button, .mini-speak-btn, .bi-en, .eng-hi-sub, .avt-opt-tag, .badge").forEach(n => n.remove());
    const txt = (clone.textContent || "").trim();
    if (!txt || txt.length > 5500) return;

    const bodyLang = v22DetectBodyLang(txt);

    // Direction 1: English body (even if prefixed with "प्र.1:" or "सही जोड़ी चुनिए:") -> Hindi below!
    if (bodyLang === "en") {
      const hi = getHindiLineForEnglish(txt);
      if (!hi) return;
      appendHindiSub(el, hi);
      return;
    }

    // Direction 2: Hindi body -> English below!
    if (bodyLang === "hi") {
      const en = getEnglishLineForHindi(txt);
      if (!en) return;
      const pureEn = en.trim();
      if (txt.toLowerCase().includes(pureEn.toLowerCase()) && pureEn.length > 5) return;
      const isStackTarget = el.matches("button, .btn, .badge, .link-btn");
      appendEnglishSub(el, pureEn, isStackTarget);
    }
  });
}

function applyBilingualSubtitles() {
  syncBilingualUI();
  if (!isBilingualEnabled()) return;

  // 1. Sidebar nav items
  document.querySelectorAll("#sideNav .nav-item").forEach(btn => {
    if (btn.querySelector(".bi-en")) return;
    const txtSpan = btn.querySelector("span:last-child");
    const raw = (txtSpan ? txtSpan.textContent : btn.textContent || "").trim();
    const en = getEnglishLineForHindi(raw);
    if (!en) return;
    const sp = document.createElement("span");
    sp.className = "bi-en";
    sp.textContent = en;
    if (txtSpan) {
      txtSpan.style.display = "inline-flex";
      txtSpan.style.flexDirection = "column";
      txtSpan.appendChild(sp);
    } else {
      btn.appendChild(sp);
    }
  });

  // 2. Quick tools, nav strip & speaker strip
  processBilingualContainer(document.querySelector(".side-quick-tools"), ".btn");
  processBilingualContainer(document.getElementById("navStrip"), ".btn");
  processBilingualContainer(document.getElementById("universalSpeakerBar"), ".btn");

  // 3. Mobile bottom bar
  document.querySelectorAll("#bottomBar .b-btn").forEach(btn => {
    if (btn.querySelector(".bi-en")) return;
    const raw = (btn.textContent || "").trim();
    const en = getEnglishLineForHindi(raw);
    if (en) appendEnglishSub(btn, en, false);
  });

  // 4. Main view (#appView): FULL APP coverage (headings, paragraphs, card descriptions, Q&As, options, tables, buttons)
  const root = document.getElementById("appView");
  if (!root) return;

  const mainSelectors = [
    "h1", "h2", "h3",
    ".section-title",
    ".card-title",
    ".card-desc",
    ".hero-banner p",
    ".vp-hero p",
    ".pb-hero p",
    ".m95-hero p",
    ".res-hero p",
    ".emg-hero p",
    ".book-para-heading",
    ".book-para-text",
    ".book-reader",
    ".copy-block-title",
    ".copy-text",
    ".ms-meta-lbl",
    ".ms-kpi-lbl",
    ".cd-lbl",
    ".m95-stat-lbl",
    ".data-table th",
    ".data-table td",
    ".avt-q-text",
    ".avt-opt-tag",
    ".avt-lock-banner > span:first-child",
    ".badge",
    ".qa-q",
    ".qa-a",
    ".quiz-opt",
    ".chip-choice",
    ".match-chip-btn",
    ".vp-sec-title",
    ".exam-sec-head",
    ".field-label",
    ".btn",
    ".link-btn"
  ].join(",");

  processBilingualContainer(root, mainSelectors);

  // 5. Flashcard main text box
  root.querySelectorAll(".flashcard-box > div").forEach(div => {
    if (div.querySelector(".bi-en, .eng-hi-sub")) return;
    const txt = (div.textContent || "").trim();
    if (!txt || txt.includes("कार्ड पलटने")) return;
    const lang = v22DetectBodyLang(txt);
    if (lang === "en") {
      const hi = getHindiLineForEnglish(txt);
      if (hi) appendHindiSub(div, hi);
    } else if (lang === "hi") {
      const en = getEnglishLineForHindi(txt);
      if (en) appendEnglishSub(div, en, false);
    }
  });

  // 6. Auto-Voice option cards: BOTH Hindi->English AND English->Hindi!
  root.querySelectorAll(".avt-opt-card > span:last-child").forEach(span => {
    if (span.querySelector(".bi-en, .eng-hi-sub")) return;
    const clone = span.cloneNode(true);
    clone.querySelectorAll(".avt-opt-tag, .bi-en, .eng-hi-sub").forEach(n => n.remove());
    const txt = (clone.textContent || "").trim();
    if (!txt) return;
    const lang = v22DetectBodyLang(txt);
    if (lang === "en") {
      const hi = getHindiLineForEnglish(txt);
      if (hi) appendHindiSub(span, hi);
    } else if (lang === "hi") {
      const en = getEnglishLineForHindi(txt);
      if (en && !(txt.toLowerCase().includes(en.toLowerCase()) && en.length > 5)) {
        appendEnglishSub(span, en, false);
      }
    }
  });
}
