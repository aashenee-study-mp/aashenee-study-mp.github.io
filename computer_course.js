/* ================= AASHENEE v4.5: A-TO-Z COMPUTER COURSE ENGINE, AUTO-VOICE TEST & HD CERTIFICATE ================= */
(function () {
  const COMP_DATA = window.AASHENEE_COMPUTER_DATA || { chapters: [], quizBank: [], diagrams: {} };

  if (typeof MENU_ITEMS !== "undefined" && Array.isArray(MENU_ITEMS)) {
    if (!MENU_ITEMS.some(m => m.id === "computer_course")) {
      const insertAt = Math.min(4, MENU_ITEMS.length);
      MENU_ITEMS.splice(insertAt, 0, {
        id: "computer_course",
        icon: "💻",
        label: "कंप्यूटर कोर्स (A to Z • टेस्ट व मार्कशीट)"
      });
    }
  }

  function ensureCompState() {
    if (!state.computerCourse || typeof state.computerCourse !== "object") {
      state.computerCourse = { doneChapters: {}, testHistory: [], bestPct: 0 };
    }
    if (!state.computerCourse.doneChapters) state.computerCourse.doneChapters = {};
    if (!Array.isArray(state.computerCourse.testHistory)) state.computerCourse.testHistory = [];
    return state.computerCourse;
  }

  let compTestSession = null;
  let compChapterTab = "lesson";
  let compLastMarksheet = null;

  function registerCompDiagram(ch) {
    const svgStr = (COMP_DATA.diagrams && COMP_DATA.diagrams[ch.figId]) || "";
    if (!svgStr) return "";
    const themed = (typeof window.applyBookPaperColorTheme === "function") ? window.applyBookPaperColorTheme(svgStr) : svgStr;
    if (typeof ACTIVE_FIGURE_CACHE !== "undefined") {
      ACTIVE_FIGURE_CACHE[ch.figId] = {
        title: ch.figTitle,
        caption: ch.figCaption,
        badge: "💻 कंप्यूटर सचित्र आरेख • अध्याय " + ch.no,
        svg: themed
      };
    }
    return themed;
  }

  function renderCompDiagramCard(ch) {
    const svgStr = registerCompDiagram(ch);
    if (!svgStr) return "";
    return `
      <div class="fig-card">
        <div class="flex-between mb-12">
          <span class="badge badge-amber">💻 सचित्र आरेख • अध्याय ${ch.no} (20x ज़ूम)</span>
          <div class="flex-row">
            <button type="button" class="btn" style="padding:5px 10px;font-size:12px;" onclick="openFigureZoom('${ch.figId}')">🔍 20x ज़ूम देखें</button>
            <button type="button" class="btn btn-primary" style="padding:5px 10px;font-size:12px;" onclick="downloadFigurePNG('${ch.figId}')">⬇️ HD PNG</button>
          </div>
        </div>
        <div class="fig-title">${esc(ch.figTitle)}</div>
        <div class="fig-stage" style="background:#faf4e4;border:1px solid #d6c9ad;" onclick="openFigureZoom('${ch.figId}')" title="20x ज़ूम देखने के लिए टैप करें">
          ${svgStr}
        </div>
        <div class="fig-caption">📌 ${esc(ch.figCaption)}</div>
      </div>
    `;
  }

  function viewComputerCourseHub() {
    const cs = ensureCompState();
    const chaps = COMP_DATA.chapters || [];
    const doneCnt = chaps.filter(c => cs.doneChapters[c.id]).length;
    const pct = chaps.length ? Math.round((doneCnt / chaps.length) * 100) : 0;

    return `
      <div class="hero-banner" style="border-color:rgba(56,189,248,0.65);background:linear-gradient(135deg,#08203e,#0c1b36,#181430);">
        <div class="flex-between">
          <div>
            <span class="badge badge-green">💻 नया संपूर्ण कोर्स • हिंदी + English दोनों भाषाओं में • 100% ऑफ़लाइन</span>
            <h1 style="margin-top:6px;">💻 A से Z संपूर्ण कंप्यूटर कोर्स (12 अध्याय • चित्र • वॉइस टेस्ट • मार्कशीट)</h1>
            <p>बेसिक से एडवांस तक—हार्डवेयर के अंदरूनी पुर्जे, Windows बनाम Linux का पूरा अंतर, MS Office, A–Z शॉर्टकट, इंटरनेट, साइबर सुरक्षा, कोडिंग व MP CPCT करियर।</p>
          </div>
        </div>
        <div style="margin-top:12px;">
          <div class="flex-between" style="font-size:13px;">
            <span>📘 कंप्यूटर कोर्स प्रगति</span>
            <strong>${doneCnt} / ${chaps.length} अध्याय पूर्ण (${pct}%) • सर्वश्रेष्ठ टेस्ट: ${cs.bestPct || 0}%</strong>
          </div>
          <div class="progress-bar-wrap"><div class="progress-bar-fill" style="width:${pct}%"></div></div>
        </div>
        <div class="flex-row mt-12" style="gap:8px;">
          <button type="button" class="btn btn-amber" onclick="startComputerVoiceTest('all', 0)">🎙️ संपूर्ण कंप्यूटर ऑटो-वॉइस टेस्ट (20 प्रश्न + मार्कशीट)</button>
          <button type="button" class="btn btn-green" onclick="startComputerVoiceTest('os', 0)">🐧 Windows बनाम Linux विशेष टेस्ट</button>
          <button type="button" class="btn btn-primary" onclick="startComputerVoiceTest('office', 0)">📊 MS Office व शॉर्टकट टेस्ट</button>
        </div>
      </div>

      ${cs.testHistory.length ? `
        <div class="card mb-12" style="border-color:rgba(245,158,11,0.45);">
          <div class="card-title" style="color:#fcd34d;">🏆 आपके पिछले कंप्यूटर टेस्ट स्कोर</div>
          <div class="mt-12">
            ${cs.testHistory.slice(0, 6).map(h => `<span class="chip">📅 ${esc(h.date)} • ${esc(h.title)}: <strong>${h.got}/${h.max} (${h.pct}%)</strong></span>`).join("")}
          </div>
        </div>
      ` : ""}

      <div class="section-title">📚 सभी 12 अध्याय (A से Z क्रमानुसार पढ़ें — हर अध्याय में चित्र व हिंदी+English)</div>
      <div class="grid-cards">
        ${chaps.map((ch, idx) => {
          const isDone = !!cs.doneChapters[ch.id];
          return `
            <button type="button" class="card card-click" onclick="openComputerChapter(${idx})">
              <div class="flex-between mb-12">
                <span class="badge badge-amber">अध्याय ${ch.no}</span>
                ${isDone ? '<span class="badge badge-green">✅ पूर्ण</span>' : '<span class="badge">पढ़ने हेतु तैयार</span>'}
              </div>
              <span class="card-icon">${ch.icon}</span>
              <div class="card-title">${esc(ch.titleHi)}</div>
              <div style="font-size:12px;color:#7dd3fc;font-weight:700;margin-top:3px;">${esc(ch.titleEn)}</div>
              <div style="margin-top:8px;font-size:11.8px;color:#6ee7b7;font-weight:700;">🗺️ 20x ज़ूम चित्र + तुलना सारणी + वॉइस टेस्ट ➜</div>
            </button>
          `;
        }).join("")}
      </div>
    `;
  }

  function viewComputerChapter(chapIdx) {
    const chaps = COMP_DATA.chapters || [];
    const ch = chaps[chapIdx];
    if (!ch) return viewComputerCourseHub();
    const cs = ensureCompState();
    const isDone = !!cs.doneChapters[ch.id];

    let bodyHtml = "";
    if (compChapterTab === "lesson") {
      bodyHtml = `
        <div class="book-reader">
          ${ch.paragraphs.map((p, idx) => `
            <div class="book-para-block">
              <div class="book-para-heading">${esc(p.headHi)} <span style="font-size:12px;color:#7dd3fc;font-weight:600;">(${esc(p.headEn)})</span></div>
              <div class="book-para-text" style="white-space:pre-line;">${esc(p.textHi)}</div>
              <div style="margin-top:8px;padding:9px 11px;border-radius:8px;background:rgba(56,189,248,0.09);border-left:3px solid #38bdf8;font-size:13.2px;color:#bae6fd;line-height:1.6;">
                <strong>English:</strong> ${esc(p.textEn)}
              </div>
            </div>
            ${idx === 0 ? renderCompDiagramCard(ch) : ""}
          `).join("")}
        </div>
      `;
    } else if (compChapterTab === "diagram") {
      bodyHtml = `
        <div class="mb-12" style="font-size:13px;color:var(--muted);">💡 चित्र पर टैप करके उसे <strong>20x तक ज़ूम</strong> करके हर पुर्जा, पोर्ट व लेबल बिल्कुल साफ़ देखें:</div>
        ${renderCompDiagramCard(ch)}
      `;
    } else if (compChapterTab === "table") {
      bodyHtml = `
        <div class="card">
          <div class="card-title" style="color:#fcd34d;">⚖️ ${esc(ch.table.title)}</div>
          <div style="overflow-x:auto;margin-top:10px;">
            <table class="data-table">
              <thead><tr>${ch.table.headers.map(h => `<th>${esc(h)}</th>`).join("")}</tr></thead>
              <tbody>
                ${ch.table.rows.map(r => `<tr>${r.map(cell => `<td>${esc(cell)}</td>`).join("")}</tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      `;
    } else if (compChapterTab === "qa") {
      bodyHtml = ch.qa.map((item, i) => `
        <div class="qa-item">
          <div class="qa-q">${i + 1}. ${esc(item.qHi)}</div>
          <div style="font-size:12.5px;color:#7dd3fc;margin:4px 0 8px;"><strong>Q:</strong> ${esc(item.qEn)}</div>
          <div class="qa-a"><strong>उत्तर:</strong> ${esc(item.aHi)}</div>
          <div style="margin-top:6px;font-size:12.8px;color:#a7f3d0;"><strong>Answer:</strong> ${esc(item.aEn)}</div>
        </div>
      `).join("");
    }

    const prevBtn = chapIdx > 0 ? `<button type="button" class="btn" onclick="switchComputerChapter(${chapIdx - 1})">⬅️ पिछला अध्याय</button>` : "";
    const nextBtn = chapIdx < chaps.length - 1 ? `<button type="button" class="btn btn-primary" onclick="switchComputerChapter(${chapIdx + 1})">अगला अध्याय ➡️</button>` : "";

    return `
      <div class="hero-banner">
        <div class="flex-between">
          <div>
            <span class="badge badge-amber">${esc(ch.badge)}</span>
            <h1 style="margin-top:6px;">${ch.icon} ${esc(ch.titleHi)}</h1>
            <p style="color:#7dd3fc;font-weight:700;">${esc(ch.titleEn)}</p>
          </div>
          <div class="flex-row">
            <button type="button" class="btn ${isDone ? 'btn-green' : ''}" onclick="toggleComputerChapterDone('${ch.id}')">
              ${isDone ? "✅ पूर्ण हो गया" : "⬜ पूर्ण चिह्नित करें"}
            </button>
            <button type="button" class="btn btn-amber" onclick="startComputerVoiceTest('chapter', ${ch.no})">🎙️ अध्याय ${ch.no} वॉइस टेस्ट</button>
          </div>
        </div>
      </div>

      <div class="tabs">
        <button type="button" class="tab-btn ${compChapterTab==='lesson'?'active':''}" onclick="setComputerChapterTab('lesson')">📖 पूरा पाठ (हिं+Eng)</button>
        <button type="button" class="tab-btn ${compChapterTab==='diagram'?'active':''}" onclick="setComputerChapterTab('diagram')">🗺️ सचित्र आरेख (20x ज़ूम)</button>
        <button type="button" class="tab-btn ${compChapterTab==='table'?'active':''}" onclick="setComputerChapterTab('table')">⚖️ तुलना / चार्ट सारणी</button>
        <button type="button" class="tab-btn ${compChapterTab==='qa'?'active':''}" onclick="setComputerChapterTab('qa')">✍️ प्रश्न-उत्तर (${ch.qa.length})</button>
      </div>

      ${bodyHtml}

      <div class="flex-between mt-12" style="padding-top:12px;border-top:1px solid var(--border);">
        <div>${prevBtn}</div>
        <div>${nextBtn}</div>
      </div>
    `;
  }

  function shuffleList(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  window.startComputerVoiceTest = function (mode, chapNo) {
    if (typeof stopUniversalSpeech === "function") stopUniversalSpeech();
    const allQ = COMP_DATA.quizBank || [];
    let pool = [];
    let testTitle = "संपूर्ण कंप्यूटर कोर्स ऑटो-वॉइस टेस्ट";

    if (mode === "chapter" && chapNo) {
      pool = allQ.filter(q => q.ch === Number(chapNo));
      const chObj = (COMP_DATA.chapters || []).find(c => c.no === Number(chapNo));
      testTitle = "अध्याय " + chapNo + ": " + (chObj ? chObj.titleHi : "कंप्यूटर टेस्ट");
    } else if (mode === "os") {
      pool = allQ.filter(q => q.ch === 5 || q.ch === 6);
      testTitle = "Windows बनाम Linux व टर्मिनल विशेष टेस्ट";
    } else if (mode === "office") {
      pool = allQ.filter(q => q.ch === 7 || q.ch === 8);
      testTitle = "MS Office एवं A–Z कीबोर्ड शॉर्टकट टेस्ट";
    } else {
      pool = shuffleList(allQ).slice(0, 20);
      testTitle = "संपूर्ण A-to-Z कंप्यूटर ऑटो-वॉइस महा-टेस्ट";
    }

    if (!pool.length) return;
    compTestSession = {
      mode: mode,
      chapNo: chapNo || 0,
      title: testTitle,
      questions: shuffleList(pool),
      idx: 0,
      answered: false,
      pickedIdx: -1,
      autoSpeak: true,
      done: false,
      answers: []
    };

    pushView({ view: "computer_test", label: "🎙️ " + testTitle });
    setTimeout(() => speakComputerCurrentQ(), 260);
  };

  window.speakComputerCurrentQ = function () {
    if (!compTestSession || compTestSession.done) return;
    const q = compTestSession.questions[compTestSession.idx];
    if (!q || typeof speakTextUniversal !== "function") return;
    const langMode = (typeof getSpeakLangMode === "function") ? getSpeakLangMode() : "both";
    const textToSpeak = langMode === "hi"
      ? q.qHi
      : (langMode === "en" ? q.qEn : (q.qHi + "\n" + q.qEn));
    speakTextUniversal(textToSpeak, "कंप्यूटर प्रश्न " + (compTestSession.idx + 1), null);
  };

  window.speakComputerOptions = function () {
    if (!compTestSession || compTestSession.done) return;
    const q = compTestSession.questions[compTestSession.idx];
    if (!q || typeof speakTextUniversal !== "function") return;
    const tags = ["विकल्प अ", "विकल्प ब", "विकल्प स", "विकल्प द"];
    const lines = [q.qHi].concat(q.opts.map((o, i) => tags[i] + ": " + o));
    speakTextUniversal(lines.join("\n"), "प्रश्न व सभी विकल्प", null);
  };

  window.toggleComputerAutoSpeak = function () {
    if (!compTestSession) return;
    compTestSession.autoSpeak = !compTestSession.autoSpeak;
    if (!compTestSession.autoSpeak && typeof stopUniversalSpeech === "function") stopUniversalSpeech();
    renderApp();
  };

  window.pickComputerTestOption = function (optIdx) {
    if (!compTestSession || compTestSession.answered || compTestSession.done) return;
    const q = compTestSession.questions[compTestSession.idx];
    const isCorrect = (optIdx === q.ans);
    compTestSession.answered = true;
    compTestSession.pickedIdx = optIdx;
    compTestSession.answers.push({ qObj: q, pickedIdx: optIdx, isCorrect: isCorrect });
    renderApp();

    if (compTestSession.autoSpeak && typeof speakTextUniversal === "function") {
      const statusTxt = isCorrect ? "बिल्कुल सही जवाब!" : "यह उत्तर गलत था। सही उत्तर है: " + q.opts[q.ans];
      speakTextUniversal(statusTxt + "\n" + q.expHi, isCorrect ? "सही उत्तर" : "सही व्याख्या", null);
    }
  };

  window.nextComputerTestQuestion = function () {
    if (!compTestSession) return;
    if (typeof stopUniversalSpeech === "function") stopUniversalSpeech();
    if (compTestSession.idx + 1 < compTestSession.questions.length) {
      compTestSession.idx++;
      compTestSession.answered = false;
      compTestSession.pickedIdx = -1;
      renderApp();
      if (compTestSession.autoSpeak) {
        setTimeout(() => speakComputerCurrentQ(), 240);
      }
    } else {
      compTestSession.done = true;
      const got = compTestSession.answers.filter(a => a.isCorrect).length;
      const max = compTestSession.questions.length;
      const pct = max ? Math.round((got / max) * 100) : 0;
      const cs = ensureCompState();
      if (pct > (cs.bestPct || 0)) cs.bestPct = pct;
      cs.testHistory.unshift({
        date: new Date().toLocaleDateString("hi-IN"),
        title: compTestSession.title,
        got: got,
        max: max,
        pct: pct
      });
      if (cs.testHistory.length > 15) cs.testHistory.pop();
      if (typeof saveState === "function") saveState();
      renderApp();
    }
  };

  function buildComputerMarksheetData() {
    if (!compTestSession) return null;
    const byCat = {};
    compTestSession.answers.forEach(a => {
      const cat = a.qObj.cat || "कंप्यूटर ज्ञान";
      if (!byCat[cat]) byCat[cat] = { label: cat, max: 0, got: 0 };
      byCat[cat].max += 1;
      if (a.isCorrect) byCat[cat].got += 1;
    });
    const rows = Object.values(byCat);
    const totalMax = compTestSession.questions.length;
    const totalGot = compTestSession.answers.filter(a => a.isCorrect).length;
    const pct = totalMax ? Math.round((totalGot / totalMax) * 100) : 0;
    const pass = pct >= 40;
    const grade = pct >= 90 ? "A+ (Distinction)" : (pct >= 75 ? "A (Excellent)" : (pct >= 60 ? "B (Good)" : (pct >= 40 ? "C (Pass)" : "D (Revise)")));
    const division = pct >= 75 ? "विशेष योग्यता सहित प्रथम श्रेणी" : (pct >= 60 ? "प्रथम श्रेणी (First Division)" : (pct >= 40 ? "उत्तीर्ण (Pass)" : "पुनः अभ्यास आवश्यक"));
    const remark = pct >= 85
      ? "शानदार प्रदर्शन! आपकी कंप्यूटर समझ और व्यावहारिक ज्ञान उत्कृष्ट स्तर का है।"
      : (pct >= 60 ? "बहुत अच्छा प्रयास! गलत हुए बिंदुओं को अध्याय से दोहराकर 95%+ प्राप्त करें।" : "अध्यायों के सचित्र आरेख और तुलना सारणी ध्यान से पढ़कर दोबारा टेस्ट दें।");
    const ms = {
      certNo: "AASH-COMP-" + String(Date.now()).slice(-6),
      dateStr: new Date().toLocaleDateString("hi-IN"),
      subjectName: compTestSession.title,
      rows: rows,
      totalGot: totalGot,
      totalMax: totalMax,
      pct: pct,
      gradeInfo: { grade, division, pass, status: pass ? "उत्तीर्ण (QUALIFIED)" : "पुनः अभ्यास (RETRY)", remark }
    };
    compLastMarksheet = ms;
    return ms;
  }

  function viewComputerTest() {
    if (!compTestSession) return viewComputerCourseHub();
    const s = compTestSession;

    if (s.done) {
      const ms = buildComputerMarksheetData();
      const stu = (typeof getStudentCardDetails === "function") ? getStudentCardDetails() : {
        name: (state.profile && state.profile.name) || "विद्यार्थी",
        parentName: (state.profile && state.profile.parentName) || "दर्ज नहीं",
        dob: (state.profile && state.profile.dob) || "दर्ज नहीं",
        school: (state.profile && state.profile.school) || "उच्चतर माध्यमिक विद्यालय",
        address: (state.profile && state.profile.address) || "मध्य प्रदेश, भारत",
        photo: (typeof getUserAvatarSrc === "function") ? getUserAvatarSrc() : "./dsm_seal.png",
        rollNo: (state.profile && state.profile.rollNo) || "COMP-01"
      };
      const wrongList = s.answers.filter(a => !a.isCorrect);

      return `
        <div class="ms-sheet">
          <div class="ms-inner-frame">
            <div class="ms-header">
              <img src="${typeof AASHENEE_LOGO_URI !== 'undefined' ? AASHENEE_LOGO_URI : './icon-192.png'}" alt="AASHENEE">
              <div style="font-size:11.5px;color:#fbbf24;font-weight:800;letter-spacing:1.1px;">AASHENEE DIGITAL COMPUTER EDUCATION • A-TO-Z COURSE</div>
              <h2 style="font-size:19.5px;font-weight:900;color:#ffffff;margin-top:3px;">💻 कंप्यूटर दक्षता अंकसूची एवं प्रमाण-पत्र (Marksheet &amp; Certificate)</h2>
              <div style="font-size:12px;color:#7dd3fc;font-weight:700;margin-top:2px;">प्रमाण-पत्र क्र.: ${esc(ms.certNo)} • दिनांक: ${esc(ms.dateStr)}</div>
            </div>

            <div class="ms-student-top-card">
              <div class="ms-stu-photo-wrap">
                <img src="${stu.photo}" alt="Student Photo" class="ms-stu-photo">
              </div>
              <div class="ms-meta-grid" style="flex:1;margin-bottom:0;">
                <div class="ms-meta-row"><span class="ms-meta-lbl">विद्यार्थी का नाम</span><span class="ms-meta-val">${esc(stu.name)}</span></div>
                <div class="ms-meta-row"><span class="ms-meta-lbl">पिता / माता का नाम</span><span class="ms-meta-val">${esc(stu.parentName)}</span></div>
                <div class="ms-meta-row"><span class="ms-meta-lbl">विद्यालय</span><span class="ms-meta-val">${esc(stu.school)}</span></div>
                <div class="ms-meta-row"><span class="ms-meta-lbl">पता</span><span class="ms-meta-val">${esc(stu.address)}</span></div>
                <div class="ms-meta-row"><span class="ms-meta-lbl">परीक्षा खंड</span><span class="ms-meta-val" style="color:#7dd3fc;">${esc(ms.subjectName)}</span></div>
                <div class="ms-meta-row"><span class="ms-meta-lbl">ग्रेड व स्थिति</span><span class="ms-meta-val" style="color:#6ee7b7;">${esc(ms.gradeInfo.grade)}</span></div>
              </div>
            </div>

            <div style="overflow-x:auto;margin-top:12px;">
              <table class="data-table">
                <thead>
                  <tr><th>क्र.</th><th>कंप्यूटर अध्याय / विषय खंड</th><th style="text-align:center;">पूर्णांक</th><th style="text-align:center;">प्राप्तांक</th></tr>
                </thead>
                <tbody>
                  ${ms.rows.map((r, i) => `
                    <tr>
                      <td>${i + 1}</td>
                      <td><strong>${esc(r.label)}</strong></td>
                      <td style="text-align:center;">${r.max}</td>
                      <td style="text-align:center;font-weight:800;color:${r.got/r.max>=0.6 ? '#6ee7b7' : '#fde047'};">${r.got}</td>
                    </tr>
                  `).join("")}
                  <tr style="background:rgba(251,191,36,0.14);">
                    <td colspan="2"><strong style="color:#fde047;">कुल महायोग (GRAND TOTAL)</strong></td>
                    <td style="text-align:center;"><strong style="color:#fff;">${ms.totalMax}</strong></td>
                    <td style="text-align:center;"><strong style="color:#fde047;font-size:15px;">${ms.totalGot}</strong></td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div class="ms-summary-strip">
              <div class="ms-kpi"><div class="ms-kpi-val">${ms.totalGot}/${ms.totalMax}</div><div class="ms-kpi-lbl">कुल प्राप्तांक</div></div>
              <div class="ms-kpi"><div class="ms-kpi-val">${ms.pct}%</div><div class="ms-kpi-lbl">प्रतिशत</div></div>
              <div class="ms-kpi"><div class="ms-kpi-val" style="color:#6ee7b7;font-size:15px;">${esc(ms.gradeInfo.grade)}</div><div class="ms-kpi-lbl">ग्रेड</div></div>
            </div>

            <div class="ms-stamp-row">
              <div>
                <div style="font-size:12px;color:#94a3b8;">श्रेणी (Division):</div>
                <div style="font-size:14.5px;font-weight:800;color:#ffffff;margin-top:2px;">🏅 ${esc(ms.gradeInfo.division)}</div>
              </div>
              <div class="ms-stamp ${ms.gradeInfo.pass ? 'pass' : 'retry'}">
                ${ms.gradeInfo.pass ? '✅' : '📌'} ${esc(ms.gradeInfo.status)}
              </div>
            </div>

            <div class="ms-remark-box"><strong>💬 मूल्यांकन टिप्पणी:</strong> ${esc(ms.gradeInfo.remark)}</div>

            <div class="ms-sign-row" style="align-items:flex-end;">
              <div class="ms-sign-col" style="padding-bottom:14px;">
                <div style="font-size:13px;font-weight:800;color:#e2e8f0;margin-bottom:6px;">${esc(stu.name)}</div>
                <div class="ms-sign-line">विद्यार्थी हस्ताक्षर (Student)</div>
              </div>
              ${typeof renderFounderSignHTML === "function" ? renderFounderSignHTML() : ""}
            </div>

            <div class="flex-row mt-12" style="justify-content:center;padding-top:10px;border-top:1px solid var(--border);">
              <button type="button" class="btn btn-green" onclick="exportComputerMarksheetHD(false)">🖼️ HD कंप्यूटर मार्कशीट सेव करें</button>
              <button type="button" class="btn btn-amber" onclick="exportComputerMarksheetHD(true)">📤 कार्ड शेयर करें</button>
              <button type="button" class="btn btn-primary" onclick="startComputerVoiceTest('${s.mode}', ${s.chapNo})">🔄 दोबारा टेस्ट दें</button>
              <button type="button" class="btn" onclick="goRoot('computer_course')">💻 कंप्यूटर कोर्स होम</button>
            </div>
            <div id="compMsMsg" style="text-align:center;font-size:12.5px;color:#6ee7b7;font-weight:700;margin-top:8px;"></div>
          </div>
        </div>

        ${wrongList.length ? `
          <div class="section-title">📌 गलत हुए प्रश्नों की सही व्याख्या (${wrongList.length})</div>
          ${wrongList.map((w, i) => `
            <div class="vp-q-card res-bad">
              <div class="qa-q">(${i + 1}) ${esc(w.qObj.qHi)}</div>
              <div style="font-size:12px;color:#7dd3fc;margin-top:3px;">${esc(w.qObj.qEn)}</div>
              <div style="font-size:12.5px;color:#fca5a5;margin:6px 0;">❌ आपने चुना था: ${esc(w.qObj.opts[w.pickedIdx] || "")}</div>
              <div class="qa-a">✅ सही उत्तर: ${esc(w.qObj.opts[w.qObj.ans])}<br>${esc(w.qObj.expHi)}<br><span style="color:#bae6fd;">${esc(w.qObj.expEn)}</span></div>
            </div>
          `).join("")}
        ` : ""}
      `;
    }

    const q = s.questions[s.idx];
    const tags = ["अ", "ब", "स", "द"];
    const scoreSoFar = s.answers.filter(a => a.isCorrect).length;

    return `
      <div class="card mb-12" style="border-color:rgba(56,189,248,0.6);">
        <div class="flex-between">
          <div>
            <span class="badge badge-amber">💻 ${esc(q.cat)} • प्रश्न ${s.idx + 1} / ${s.questions.length}</span>
            <span class="badge badge-green" style="margin-left:6px;">स्कोर: ${scoreSoFar}</span>
          </div>
          <div class="flex-row" style="gap:6px;">
            <button type="button" class="btn btn-primary" style="padding:5px 9px;font-size:12px;" onclick="speakComputerCurrentQ()">🔊 प्रश्न सुनें</button>
            <button type="button" class="btn" style="padding:5px 9px;font-size:12px;" onclick="speakComputerOptions()">🔊 विकल्प सुनें</button>
            <button type="button" class="btn ${s.autoSpeak ? 'btn-green' : ''}" style="padding:5px 9px;font-size:12px;" onclick="toggleComputerAutoSpeak()">${s.autoSpeak ? '🎙️ वॉइस ON' : '🔇 वॉइस OFF'}</button>
          </div>
        </div>
        <div class="progress-bar-wrap mt-12"><div class="progress-bar-fill" style="width:${Math.round(((s.idx + (s.answered ? 1 : 0)) / s.questions.length) * 100)}%"></div></div>
      </div>

      <div class="card">
        <div class="avt-q-text" style="font-size:18px;font-weight:800;color:#fff;line-height:1.5;">
          प्र.${s.idx + 1}: ${esc(q.qHi)}
        </div>
        <div style="font-size:13.5px;color:#7dd3fc;font-weight:700;margin:6px 0 14px;">
          Q.${s.idx + 1}: ${esc(q.qEn)}
        </div>

        <div style="display:flex;flex-direction:column;gap:10px;">
          ${q.opts.map((opt, oi) => {
            let cls = "quiz-opt";
            let statusBadge = "";
            if (s.answered) {
              if (oi === q.ans) {
                cls += " correct";
                statusBadge = ' <span style="float:right;color:#6ee7b7;font-weight:800;">✅ सही उत्तर</span>';
              } else if (oi === s.pickedIdx) {
                cls += " wrong";
                statusBadge = ' <span style="float:right;color:#fca5a5;font-weight:800;">❌ आपका चुनाव</span>';
              }
            }
            return `
              <button type="button" class="${cls}" onclick="pickComputerTestOption(${oi})" ${s.answered ? 'disabled' : ''}>
                <strong style="color:#fcd34d;margin-right:6px;">(${tags[oi]})</strong> ${esc(opt)}${statusBadge}
              </button>
            `;
          }).join("")}
        </div>

        ${s.answered ? `
          <div class="mt-12" style="padding:12px 14px;border-radius:12px;background:${s.pickedIdx === q.ans ? 'rgba(16,185,129,0.14)' : 'rgba(239,68,68,0.14)'};border:1.5px solid ${s.pickedIdx === q.ans ? '#10b981' : '#ef4444'};">
            <div style="font-weight:900;font-size:14.5px;color:${s.pickedIdx === q.ans ? '#6ee7b7' : '#fca5a5'};">
              ${s.pickedIdx === q.ans ? '🎉 बिल्कुल सही जवाब! (+1 अंक)' : '❌ यह उत्तर गलत था — सही उत्तर: ' + esc(q.opts[q.ans])}
            </div>
            <div style="font-size:13.5px;color:#f1f5f9;margin-top:6px;line-height:1.55;">
              <strong>📖 स्पष्टीकरण:</strong> ${esc(q.expHi)}
            </div>
            <div style="font-size:12.5px;color:#bae6fd;margin-top:4px;">
              <strong>Explanation:</strong> ${esc(q.expEn)}
            </div>
            <div style="margin-top:12px;text-align:right;">
              <button type="button" class="btn btn-amber" style="padding:9px 18px;font-size:14px;" onclick="nextComputerTestQuestion()">
                ${s.idx + 1 < s.questions.length ? 'अगला प्रश्न →' : '🏆 प्रोफ़ेशनल कंप्यूटर मार्कशीट देखें'}
              </button>
            </div>
          </div>
        ` : `
          <div style="margin-top:12px;font-size:12px;color:#94a3b8;">💡 सही विकल्प पर टैप करें — टैप करते ही तुरंत हरा/लाल परिणाम और कारण दिखेगा।</div>
        `}
      </div>
    `;
  }

  window.exportComputerMarksheetHD = async function (doShare) {
    const ms = compLastMarksheet || buildComputerMarksheetData();
    if (!ms) return;
    const stu = (typeof getStudentCardDetails === "function") ? getStudentCardDetails() : {
      name: "विद्यार्थी", parentName: "दर्ज नहीं", dob: "दर्ज नहीं", rollNo: "COMP-01",
      className: "कंप्यूटर कोर्स (A to Z)", school: "MP Board उच्चतर माध्यमिक विद्यालय",
      address: "मध्य प्रदेश, भारत", photo: "./dsm_seal.png"
    };
    const st = document.getElementById("compMsMsg");
    if (st) st.textContent = "⏳ HD कंप्यूटर मार्कशीट और सर्टिफिकेट तैयार हो रहा है...";

    const loadImg = (typeof loadCardImage === "function") ? loadCardImage : (src => new Promise(res => {
      const im = new Image(); im.crossOrigin = "anonymous";
      im.onload = () => res(im); im.onerror = () => res(null); im.src = src;
    }));

    const [logoImg, photoImg, sealImg] = await Promise.all([
      loadImg(typeof AASHENEE_LOGO_URI !== "undefined" ? AASHENEE_LOGO_URI : "./icon-192.png"),
      loadImg(stu.photo),
      loadImg(typeof DSM_SEAL_URI !== "undefined" ? DSM_SEAL_URI : "./dsm_seal.png")
    ]);

    const W = 1080;
    const rowH = 54;
    const H = Math.max(1520, 1140 + ms.rows.length * rowH);
    const cv = document.createElement("canvas");
    cv.width = W; cv.height = H;
    const ctx = cv.getContext("2d");

    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, "#05142d"); bg.addColorStop(0.55, "#0a1c3d"); bg.addColorStop(1, "#1e1505");
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

    ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 9; ctx.strokeRect(24, 24, W - 48, H - 48);
    ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2.5; ctx.strokeRect(40, 40, W - 80, H - 80);

    if (logoImg) ctx.drawImage(logoImg, 72, 66, 96, 96);
    ctx.textAlign = "center";
    ctx.fillStyle = "#fbbf24"; ctx.font = "bold 22px sans-serif";
    ctx.fillText("★ AASHENEE DIGITAL COMPUTER EDUCATION • A-TO-Z COURSE ★", W / 2 + 24, 96);
    ctx.fillStyle = "#ffffff"; ctx.font = "900 35px sans-serif";
    ctx.fillText("कंप्यूटर दक्षता अंकसूची एवं प्रमाण-पत्र", W / 2 + 24, 142);
    ctx.fillStyle = "#7dd3fc"; ctx.font = "bold 20px sans-serif";
    ctx.fillText("प्रमाण-पत्र क्र.: " + ms.certNo + "  |  दिनांक: " + ms.dateStr, W / 2 + 24, 178);

    ctx.fillStyle = "#f59e0b"; ctx.fillRect(66, 200, W - 132, 4);

    ctx.fillStyle = "rgba(15,23,42,0.9)";
    if (typeof drawRoundedRectPath === "function") {
      drawRoundedRectPath(ctx, 66, 224, W - 132, 250, 16); ctx.fill();
      ctx.strokeStyle = "rgba(56,189,248,0.55)"; ctx.lineWidth = 2; ctx.stroke();
    } else {
      ctx.fillRect(66, 224, W - 132, 250);
    }

    const phX = W - 256, phY = 244, phW = 162, phH = 190;
    ctx.fillStyle = "#081226"; ctx.fillRect(phX, phY, phW, phH);
    ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 3; ctx.strokeRect(phX, phY, phW, phH);
    if (photoImg) {
      ctx.save(); ctx.beginPath(); ctx.rect(phX + 4, phY + 4, phW - 8, phH - 8); ctx.clip();
      const sc = Math.max((phW - 8) / photoImg.width, (phH - 8) / photoImg.height);
      ctx.drawImage(photoImg, phX + phW / 2 - photoImg.width * sc / 2, phY + phH / 2 - photoImg.height * sc / 2, photoImg.width * sc, photoImg.height * sc);
      ctx.restore();
    }

    ctx.textAlign = "left";
    const meta = [
      ["विद्यार्थी का नाम:", stu.name, "#ffffff"],
      ["पिता / माता का नाम:", stu.parentName, "#e2e8f0"],
      ["विद्यालय का नाम:", stu.school, "#7dd3fc"],
      ["गाँव / पूरा पता:", stu.address, "#cbd5e1"],
      ["कोर्स / टेस्ट:", ms.subjectName, "#fde047"]
    ];
    let dy = 266;
    meta.forEach(([l, v, c]) => {
      ctx.fillStyle = "#94a3b8"; ctx.font = "bold 18px sans-serif"; ctx.fillText(l, 90, dy);
      ctx.fillStyle = c; ctx.font = "bold 19px sans-serif";
      if (typeof drawWrappedText === "function") drawWrappedText(ctx, v, 286, dy, 500, 24, 1);
      else ctx.fillText(String(v).slice(0, 38), 286, dy);
      dy += 42;
    });

    let y = 502, tx = 66, tw = W - 132;
    ctx.fillStyle = "#152a52"; ctx.fillRect(tx, y, tw, 52);
    ctx.strokeStyle = "#38bdf8"; ctx.strokeRect(tx, y, tw, 52);
    ctx.fillStyle = "#7dd3fc"; ctx.font = "bold 20px sans-serif";
    ctx.textAlign = "left"; ctx.fillText("क्र.   कंप्यूटर विषय खंड", tx + 18, y + 34);
    ctx.textAlign = "center";
    ctx.fillText("पूर्णांक", tx + tw - 220, y + 34);
    ctx.fillText("प्राप्तांक", tx + tw - 85, y + 34);
    y += 52;

    ms.rows.forEach((r, i) => {
      ctx.fillStyle = i % 2 === 0 ? "rgba(15,23,42,0.75)" : "rgba(11,20,40,0.92)";
      ctx.fillRect(tx, y, tw, rowH); ctx.strokeStyle = "#1e2d4d"; ctx.strokeRect(tx, y, tw, rowH);
      ctx.textAlign = "left"; ctx.fillStyle = "#f1f5f9"; ctx.font = "bold 20px sans-serif";
      ctx.fillText((i + 1) + ".   " + r.label, tx + 18, y + 35);
      ctx.textAlign = "center"; ctx.fillStyle = "#cbd5e1"; ctx.fillText(String(r.max), tx + tw - 220, y + 35);
      ctx.fillStyle = (r.got / r.max >= 0.6) ? "#6ee7b7" : "#fde047"; ctx.font = "900 22px sans-serif";
      ctx.fillText(String(r.got), tx + tw - 85, y + 35);
      y += rowH;
    });

    ctx.fillStyle = "rgba(251,191,36,0.2)"; ctx.fillRect(tx, y, tw, 58);
    ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 2.5; ctx.strokeRect(tx, y, tw, 58);
    ctx.textAlign = "left"; ctx.fillStyle = "#fde047"; ctx.font = "900 22px sans-serif";
    ctx.fillText("कुल महायोग (GRAND TOTAL)", tx + 18, y + 37);
    ctx.textAlign = "center"; ctx.fillStyle = "#fff"; ctx.fillText(String(ms.totalMax), tx + tw - 220, y + 37);
    ctx.fillStyle = "#6ee7b7"; ctx.font = "900 25px sans-serif"; ctx.fillText(String(ms.totalGot), tx + tw - 85, y + 37);
    y += 84;

    const kw = (tw - 32) / 3;
    [["कुल प्राप्तांक", ms.totalGot + " / " + ms.totalMax, "#fde047"],
     ["प्रतिशत", ms.pct + "%", "#38bdf8"],
     ["ग्रेड", ms.gradeInfo.grade, "#6ee7b7"]].forEach((k, idx) => {
      const kx = tx + idx * (kw + 16);
      ctx.fillStyle = "rgba(8,16,36,0.92)"; ctx.fillRect(kx, y, kw, 90);
      ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 1.6; ctx.strokeRect(kx, y, kw, 90);
      ctx.textAlign = "center"; ctx.fillStyle = "#94a3b8"; ctx.font = "bold 17px sans-serif"; ctx.fillText(k[0], kx + kw / 2, y + 30);
      ctx.fillStyle = k[2]; ctx.font = idx === 2 ? "900 20px sans-serif" : "900 29px sans-serif"; ctx.fillText(k[1], kx + kw / 2, y + 68);
    });
    y += 116;

    ctx.textAlign = "center"; ctx.fillStyle = "#e2e8f0"; ctx.font = "bold 22px sans-serif";
    ctx.fillText(stu.name, 250, y + 112);
    ctx.strokeStyle = "rgba(148,163,184,0.65)"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(110, y + 124); ctx.lineTo(390, y + 124); ctx.stroke();
    ctx.fillStyle = "#94a3b8"; ctx.font = "bold 18px sans-serif"; ctx.fillText("विद्यार्थी हस्ताक्षर (Student)", 250, y + 150);

    if (typeof drawFounderSignatureBlockCanvas === "function") {
      drawFounderSignatureBlockCanvas(ctx, W - 280, y, sealImg, false);
    }

    ctx.textAlign = "center"; ctx.fillStyle = "#94a3b8"; ctx.font = "bold 14px sans-serif";
    ctx.fillText("AASHENEE Digital Computer Course Certificate • Founder & Developer: DHARMENDRA SINGH MARKO", W / 2, H - 54);

    if (typeof shareOrDownloadCanvas === "function") {
      shareOrDownloadCanvas(
        cv,
        "AASHENEE_Computer_Marksheet_" + stu.name.replace(/\s+/g, "_") + ".png",
        "AASHENEE कंप्यूटर मार्कशीट — " + stu.name,
        stu.name + " ने AASHENEE कंप्यूटर कोर्स टेस्ट में " + ms.totalGot + "/" + ms.totalMax + " (" + ms.pct + "%) अंक प्राप्त किए!",
        "compMsMsg",
        doShare
      );
    } else {
      const a = document.createElement("a");
      a.download = "AASHENEE_Computer_Marksheet.png";
      a.href = cv.toDataURL("image/png");
      a.click();
    }
  };

  window.openComputerChapter = function (idx) {
    const ch = (COMP_DATA.chapters || [])[idx];
    if (!ch) return;
    compChapterTab = "lesson";
    pushView({ view: "computer_chapter", chapIdx: idx, label: "कंप्यूटर अध्याय " + ch.no + ": " + ch.titleHi });
  };

  window.switchComputerChapter = function (newIdx) {
    const ch = (COMP_DATA.chapters || [])[newIdx];
    if (!ch) return;
    compChapterTab = "lesson";
    navStack[navStack.length - 1] = { view: "computer_chapter", chapIdx: newIdx, label: "कंप्यूटर अध्याय " + ch.no + ": " + ch.titleHi };
    renderApp();
    window.scrollTo(0, 0);
  };

  window.setComputerChapterTab = function (t) {
    compChapterTab = t;
    renderApp();
  };

  window.toggleComputerChapterDone = function (chapId) {
    const cs = ensureCompState();
    cs.doneChapters[chapId] = !cs.doneChapters[chapId];
    if (typeof saveState === "function") saveState();
    renderApp();
  };

  const origViewHome = (typeof window.viewHome === "function") ? window.viewHome : null;
  if (origViewHome) {
    window.viewHome = function () {
      let htmlOut = origViewHome();
      const marker = '<div class="grid-cards">';
      const pos = htmlOut.indexOf(marker);
      if (pos !== -1 && htmlOut.indexOf("goRoot('computer_course')") === -1) {
        const compCard = `
      <button class="card card-click" style="border:2px solid #38bdf8;background:linear-gradient(135deg,#072347,#121c3b);" onclick="goRoot('computer_course')">
        <span class="card-icon">💻</span>
        <span class="badge badge-green" style="margin-bottom:6px;">नया • A से Z • Windows vs Linux • मार्कशीट</span>
        <div class="card-title">संपूर्ण कंप्यूटर कोर्स (12 अध्याय + चित्र + वॉइस टेस्ट)</div>
        <div class="card-desc">हिंदी व अंग्रेज़ी दोनों में—हार्डवेयर, Windows बनाम Linux, MS Office, शॉर्टकट, साइबर सुरक्षा, कोडिंग, 20x ज़ूम चित्र व HD मार्कशीट!</div>
      </button>`;
        htmlOut = htmlOut.slice(0, pos + marker.length) + compCard + htmlOut.slice(pos + marker.length);
      }
      return htmlOut;
    };
  }

  const origRenderApp = (typeof window.renderApp === "function") ? window.renderApp : null;
  if (origRenderApp) {
    window.renderApp = function () {
      const cur = (typeof navStack !== "undefined" && navStack.length) ? navStack[navStack.length - 1] : null;
      if (cur && (cur.view === "computer_course" || cur.view === "computer_chapter" || cur.view === "computer_test")) {
        if (typeof renderChrome === "function") renderChrome();
        if (typeof stopVpTimer === "function") stopVpTimer();
        if (typeof clearVpAutoTimers === "function") clearVpAutoTimers();
        if (typeof stopUniversalSpeech === "function") stopUniversalSpeech();

        let content = "";
        if (cur.view === "computer_course") content = viewComputerCourseHub();
        else if (cur.view === "computer_chapter") content = viewComputerChapter(cur.chapIdx);
        else if (cur.view === "computer_test") content = viewComputerTest();

        const el = document.getElementById("appView");
        if (el) {
          el.innerHTML = content + `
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
        document.body.classList.toggle("in-active-test", cur.view === "computer_test" && !!(compTestSession && !compTestSession.done));
        if (typeof attachSectionSpeakers === "function") attachSectionSpeakers();
        if (typeof applyBilingualSubtitles === "function") applyBilingualSubtitles();
        return;
      }
      return origRenderApp();
    };
  }
})();
