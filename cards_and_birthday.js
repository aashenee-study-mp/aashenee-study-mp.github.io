/* ================= AASHENEE v4: PROFESSIONAL MARKSHEETS, SHAREABLE SCORE CARDS, DSM FOUNDER SEAL & BIRTHDAY CELEBRATION ================= */
const DSM_SEAL_URI = "./dsm_seal.png";
const FOUNDER_FULL_NAME = "DHARMENDRA SINGH MARKO";
const FOUNDER_SIGN_TEXT = "Dharmendra Singh Marko";
const FOUNDER_TITLE_HI = "संस्थापक एवं डेवलपर (Founder & Developer — AASHENEE)";

/* ---------- 1. DEFAULT PROFILE PHOTO = DSM SEAL + AUTO-COMPRESSED STUDENT PHOTO UPLOAD ---------- */
function getUserAvatarSrc() {
  return (state && state.profile && state.profile.photo) ? state.profile.photo : DSM_SEAL_URI;
}

function compressStudentPhotoFile(file, callback) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(ev) {
    const img = new Image();
    img.onload = function() {
      try {
        const size = 320;
        const cv = document.createElement("canvas");
        cv.width = size;
        cv.height = size;
        const ctx = cv.getContext("2d");
        const minSide = Math.min(img.width, img.height);
        const sx = (img.width - minSide) / 2;
        const sy = (img.height - minSide) / 2;
        ctx.fillStyle = "#081226";
        ctx.fillRect(0, 0, size, size);
        ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
        const compressed = cv.toDataURL("image/jpeg", 0.84);
        callback(compressed);
      } catch (e) {
        callback(ev.target.result);
      }
    };
    img.onerror = function() { callback(ev.target.result); };
    img.src = ev.target.result;
  };
  reader.readAsDataURL(file);
}

function handlePhotoUpload(ev) {
  const file = ev.target.files && ev.target.files[0];
  if (!file) return;
  compressStudentPhotoFile(file, function(dataUrl) {
    state.profile.photo = dataUrl;
    saveState();
    updateProfileUI();
    renderApp();
  });
}

function handleOnboardPhoto(ev) {
  const file = ev.target.files && ev.target.files[0];
  if (!file) return;
  compressStudentPhotoFile(file, function(dataUrl) {
    authUI.pendingPhoto = dataUrl;
    const prev = document.getElementById("onboardPhotoPreview");
    if (prev) prev.src = authUI.pendingPhoto;
  });
}

function resetOnboardPhoto() {
  authUI.pendingPhoto = "";
  const prev = document.getElementById("onboardPhotoPreview");
  if (prev) prev.src = DSM_SEAL_URI;
}

/* ---------- 2. STUDENT DETAILS COLLECTOR & SAFE IMAGE LOADER ---------- */
function getStudentCardDetails() {
  const p = (state && state.profile) ? state.profile : {};
  const br = (state && state.boardResult) ? state.boardResult : {};
  const dobRaw = (p.dob || "").trim();
  let dobPretty = "दर्ज नहीं";
  if (dobRaw && /^\d{4}-\d{2}-\d{2}$/.test(dobRaw)) {
    const parts = dobRaw.split("-");
    dobPretty = parts[2] + "/" + parts[1] + "/" + parts[0];
  } else if (dobRaw) {
    dobPretty = dobRaw;
  }
  return {
    name: (p.name && p.name.trim()) ? p.name.trim() : "विद्यार्थी (Student)",
    parentName: (p.parentName && p.parentName.trim()) ? p.parentName.trim() : "दर्ज नहीं",
    dob: dobPretty,
    dobRaw: dobRaw,
    rollNo: (p.rollNo && p.rollNo.trim()) ? p.rollNo.trim() : ((br.rollNo && br.rollNo.trim()) ? br.rollNo.trim() : "अभ्यास क्रमांक"),
    className: (p.className && p.className.trim()) ? p.className.trim() : "कक्षा 12वीं (Arts — MP Board)",
    school: (p.school && p.school.trim()) ? p.school.trim() : "MP Board उच्चतर माध्यमिक विद्यालय",
    address: (p.address && p.address.trim()) ? p.address.trim() : "मध्य प्रदेश, भारत",
    goal: (p.goal && p.goal.trim()) ? p.goal.trim() : "IAS / Collector (UPSC)",
    photo: getUserAvatarSrc(),
    hasCustomPhoto: !!(p.photo && p.photo.length > 20)
  };
}

function loadCardImage(src) {
  return new Promise((resolve) => {
    if (!src) { resolve(null); return; }
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function drawRoundedRectPath(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawWrappedText(ctx, text, x, y, maxWidth, lineHeight, maxLines) {
  const words = String(text || "").split(/\s+/);
  let line = "";
  let lineCount = 0;
  for (let n = 0; n < words.length; n++) {
    const testLine = line ? (line + " " + words[n]) : words[n];
    if (ctx.measureText(testLine).width > maxWidth && line) {
      lineCount++;
      if (lineCount >= (maxLines || 2)) {
        let clipped = line;
        while (ctx.measureText(clipped + "…").width > maxWidth && clipped.length > 3) {
          clipped = clipped.slice(0, -1);
        }
        ctx.fillText(clipped + "…", x, y);
        return y + lineHeight;
      }
      ctx.fillText(line, x, y);
      line = words[n];
      y += lineHeight;
    } else {
      line = testLine;
    }
  }
  if (line) ctx.fillText(line, x, y);
  return y + lineHeight;
}

function drawFounderSignatureBlockCanvas(ctx, centerX, topY, sealImg, isLightPaper) {
  const sealSize = 96;
  if (sealImg) {
    ctx.save();
    ctx.drawImage(sealImg, centerX - sealSize / 2, topY, sealSize, sealSize);
    ctx.restore();
  }
  const sigY = topY + sealSize + 24;
  ctx.textAlign = "center";
  ctx.fillStyle = isLightPaper ? "#0f2c66" : "#fde047";
  ctx.font = "italic bold 25px Georgia, 'Times New Roman', serif";
  ctx.fillText(FOUNDER_SIGN_TEXT, centerX, sigY);

  // Decorative signature flourish line
  ctx.strokeStyle = isLightPaper ? "#b45309" : "#fbbf24";
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(centerX - 135, sigY + 10);
  ctx.lineTo(centerX + 135, sigY + 10);
  ctx.stroke();

  ctx.fillStyle = isLightPaper ? "#0f172a" : "#ffffff";
  ctx.font = "bold 17px sans-serif";
  ctx.fillText(FOUNDER_FULL_NAME, centerX, sigY + 32);

  ctx.fillStyle = isLightPaper ? "#475569" : "#7dd3fc";
  ctx.font = "bold 14px sans-serif";
  ctx.fillText("संस्थापक एवं डेवलपर (Founder & Developer — AASHENEE)", centerX, sigY + 52);
}

function shareOrDownloadCanvas(cv, filename, shareTitle, shareText, statusElId, preferShare) {
  const st = statusElId ? document.getElementById(statusElId) : null;
  const triggerDownload = () => {
    try {
      const a = document.createElement("a");
      a.download = filename;
      a.href = cv.toDataURL("image/png");
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      if (st) st.textContent = "✅ HD फ़ोटो गैलरी/डाउनलोड में सेव हो गई!";
    } catch (e) {
      if (st) st.textContent = "⚠️ डाउनलोड त्रुटि: कृपया स्क्रीनशॉट सेव करें।";
    }
  };

  if (preferShare && navigator.share && cv.toBlob) {
    cv.toBlob(async (blob) => {
      if (!blob) { triggerDownload(); return; }
      try {
        const file = new File([blob], filename, { type: "image/png" });
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          await navigator.share({ title: shareTitle, text: shareText, files: [file] });
          if (st) st.textContent = "✅ कार्ड सफलतापूर्वक शेयर किया गया!";
          return;
        }
      } catch (err) {
        if (err && err.name === "AbortError") {
          if (st) st.textContent = "";
          return;
        }
      }
      triggerDownload();
    }, "image/png");
  } else {
    triggerDownload();
  }
}

/* ---------- 3. UPGRADED PROFESSIONAL MARKSHEET HTML (WITH STUDENT PHOTO, FULL DETAILS & DSM FOUNDER SEAL) ---------- */
function renderFounderSignHTML() {
  return `
    <div class="dsm-sign-box">
      <img src="${DSM_SEAL_URI}" alt="DHARMENDRA SINGH MARKO Seal" class="dsm-seal-img">
      <div class="dsm-script-sig">${FOUNDER_SIGN_TEXT}</div>
      <div class="dsm-sig-line"></div>
      <div class="dsm-sig-name">${FOUNDER_FULL_NAME}</div>
      <div class="dsm-sig-role">${FOUNDER_TITLE_HI}</div>
    </div>
  `;
}

function renderProfessionalMarksheetHTML(ms, extraButtonsHtml, subNoteHtml) {
  const stu = getStudentCardDetails();
  return `
    <div class="ms-sheet">
      <div class="ms-inner-frame">
        <div class="ms-header">
          <img src="${AASHENEE_LOGO_URI}" alt="AASHENEE Logo">
          <div style="font-size:11.5px;color:#fbbf24;font-weight:800;letter-spacing:1.1px;">मध्य प्रदेश बोर्ड • कक्षा 12वीं (कला संकाय)</div>
          <h2 style="font-size:19.5px;font-weight:900;color:#ffffff;margin-top:3px;">डिजिटल मूल्यांकन एवं अभ्यास अंकसूची (मार्कशीट)</h2>
          <div style="font-size:12px;color:#7dd3fc;font-weight:700;margin-top:2px;">AASHENEE • प्रमाणित अभ्यास स्कोर कार्ड</div>
        </div>

        <div class="ms-student-top-card">
          <div class="ms-stu-photo-wrap">
            <img src="${stu.photo}" alt="Student Photo" class="ms-stu-photo">
            ${!stu.hasCustomPhoto ? `<button type="button" class="ms-photo-edit-link" onclick="goRoot('profile')">📷 अपनी फ़ोटो लगाएँ</button>` : ''}
          </div>
          <div class="ms-meta-grid" style="flex:1;margin-bottom:0;">
            <div class="ms-meta-row"><span class="ms-meta-lbl">विद्यार्थी का नाम</span><span class="ms-meta-val">${esc(stu.name)}</span></div>
            <div class="ms-meta-row"><span class="ms-meta-lbl">पिता / माता का नाम</span><span class="ms-meta-val">${esc(stu.parentName)}</span></div>
            <div class="ms-meta-row"><span class="ms-meta-lbl">जन्म तिथि (DOB)</span><span class="ms-meta-val">${esc(stu.dob)}</span></div>
            <div class="ms-meta-row"><span class="ms-meta-lbl">रोल नं. / क्रमांक</span><span class="ms-meta-val" style="color:#fde047;">${esc(stu.rollNo)}</span></div>
            <div class="ms-meta-row"><span class="ms-meta-lbl">विद्यालय</span><span class="ms-meta-val">${esc(stu.school)}</span></div>
            <div class="ms-meta-row"><span class="ms-meta-lbl">गाँव / पता</span><span class="ms-meta-val">${esc(stu.address)}</span></div>
            <div class="ms-meta-row"><span class="ms-meta-lbl">विषय</span><span class="ms-meta-val" style="color:#7dd3fc;">${esc(ms.subjectName)}</span></div>
            <div class="ms-meta-row"><span class="ms-meta-lbl">अंकसूची क्रमांक</span><span class="ms-meta-val" style="color:#fcd34d;">${esc(ms.certNo)}</span></div>
          </div>
        </div>

        <div style="overflow-x:auto;margin-top:12px;">
          <table class="data-table">
            <thead>
              <tr>
                <th style="width:10%;">क्र.</th>
                <th style="width:52%;">प्रश्न-प्रकार / खंड</th>
                <th style="width:19%;text-align:center;">पूर्णांक</th>
                <th style="width:19%;text-align:center;">प्राप्तांक</th>
              </tr>
            </thead>
            <tbody>
              ${ms.rows.map((r, i) => `
                <tr>
                  <td>${i + 1}</td>
                  <td><strong>${esc(r.label)}</strong></td>
                  <td style="text-align:center;">${r.max}</td>
                  <td style="text-align:center;font-weight:800;color:${r.max && (r.got/r.max)>=0.6 ? '#6ee7b7' : '#fde047'};">${r.got}</td>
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
          <div class="ms-kpi"><div class="ms-kpi-val" style="color:#6ee7b7;">${esc(ms.gradeInfo.grade)}</div><div class="ms-kpi-lbl">बोर्ड ग्रेड</div></div>
        </div>

        <div class="ms-stamp-row">
          <div>
            <div style="font-size:12px;color:#94a3b8;">श्रेणी (Division):</div>
            <div style="font-size:14.5px;font-weight:800;color:#ffffff;margin-top:2px;">🏅 ${esc(ms.gradeInfo.division)}</div>
            <div style="font-size:11.5px;color:#94a3b8;margin-top:2px;">दिनांक: ${esc(ms.dateStr)}</div>
          </div>
          <div class="ms-stamp ${ms.gradeInfo.pass ? 'pass' : 'retry'}">
            ${ms.gradeInfo.pass ? '✅' : '📌'} ${esc(ms.gradeInfo.status)}
          </div>
        </div>

        <div class="ms-remark-box">
          <strong>💬 मूल्यांकन टिप्पणी:</strong> ${esc(ms.gradeInfo.remark)}
        </div>

        ${subNoteHtml ? `<div style="font-size:12.2px;color:#6ee7b7;margin-top:8px;">${subNoteHtml}</div>` : ''}

        <div class="ms-sign-row" style="align-items:flex-end;">
          <div class="ms-sign-col" style="padding-bottom:14px;">
            <div style="font-size:13px;font-weight:800;color:#e2e8f0;margin-bottom:6px;">${esc(stu.name)}</div>
            <div class="ms-sign-line">विद्यार्थी हस्ताक्षर (Student)</div>
          </div>
          ${renderFounderSignHTML()}
        </div>

        <div class="flex-row mt-12" style="justify-content:center;padding-top:10px;border-top:1px solid var(--border);">
          <button type="button" class="btn btn-green" onclick="exportVarshikMarksheetHD('${ms.sourceType}', false)">🖼️ HD मार्कशीट सेव करें</button>
          <button type="button" class="btn btn-amber" onclick="exportVarshikMarksheetHD('${ms.sourceType}', true)">📤 कार्ड शेयर करें</button>
          ${extraButtonsHtml || ""}
        </div>
        <div id="vpMarksheetMsg" style="text-align:center;font-size:12.5px;color:#6ee7b7;font-weight:700;margin-top:8px;"></div>
      </div>
    </div>
  `;
}

async function exportVarshikMarksheetHD(sourceType, doShare) {
  const ms = buildVarshikMarksheetData(sourceType) || vpLastMarksheetCache[sourceType];
  if (!ms) return;
  const stu = getStudentCardDetails();
  const st = document.getElementById("vpMarksheetMsg");
  if (st) st.textContent = "⏳ HD प्रोफ़ेशनल मार्कशीट तैयार की जा रही है...";

  const [logoImg, photoImg, sealImg] = await Promise.all([
    loadCardImage(AASHENEE_LOGO_URI),
    loadCardImage(stu.photo),
    loadCardImage(DSM_SEAL_URI)
  ]);

  const W = 1080;
  const rowH = 54;
  const H = Math.max(1540, 1140 + ms.rows.length * rowH);
  const cv = document.createElement("canvas");
  cv.width = W;
  cv.height = H;
  const ctx = cv.getContext("2d");

  // Royal Deep Navy & Gold Parchment Background
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, "#061229");
  bg.addColorStop(0.55, "#0b1733");
  bg.addColorStop(1, "#1c1306");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Subtle Diagonal Watermark
  ctx.save();
  ctx.translate(W / 2, H * 0.56);
  ctx.rotate(-0.34);
  ctx.fillStyle = "rgba(251, 191, 36, 0.045)";
  ctx.font = "900 92px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("AASHENEE OFFICIAL", 0, 0);
  ctx.restore();

  // Double Golden & Cyan Border
  ctx.strokeStyle = "#fbbf24";
  ctx.lineWidth = 9;
  ctx.strokeRect(24, 24, W - 48, H - 48);
  ctx.strokeStyle = "rgba(56, 189, 248, 0.6)";
  ctx.lineWidth = 2.5;
  ctx.strokeRect(40, 40, W - 80, H - 80);

  // Header Logo & Titles
  if (logoImg) ctx.drawImage(logoImg, 72, 66, 98, 98);
  ctx.textAlign = "center";
  ctx.fillStyle = "#fbbf24";
  ctx.font = "bold 22px sans-serif";
  ctx.fillText("★ AASHENEE DIGITAL EDUCATION • MP BOARD CLASS 12TH ARTS ★", W / 2 + 24, 96);

  ctx.fillStyle = "#ffffff";
  ctx.font = "900 36px sans-serif";
  ctx.fillText("डिजिटल मूल्यांकन एवं अभ्यास अंकसूची", W / 2 + 24, 142);

  ctx.fillStyle = "#7dd3fc";
  ctx.font = "bold 20px sans-serif";
  ctx.fillText("अंकसूची क्रमांक: " + ms.certNo + "  |  दिनांक: " + ms.dateStr, W / 2 + 24, 178);

  // Golden Divider
  ctx.fillStyle = "#f59e0b";
  ctx.fillRect(66, 200, W - 132, 4);

  // Student Full Details Card + Passport Photo Box
  ctx.fillStyle = "rgba(15, 23, 42, 0.9)";
  drawRoundedRectPath(ctx, 66, 224, W - 132, 266, 16);
  ctx.fill();
  ctx.strokeStyle = "rgba(56, 189, 248, 0.55)";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Student Passport Photo Frame (Right inside details card)
  const phX = W - 260, phY = 246, phW = 166, phH = 196;
  ctx.fillStyle = "#081226";
  drawRoundedRectPath(ctx, phX, phY, phW, phH, 12);
  ctx.fill();
  ctx.strokeStyle = "#fbbf24";
  ctx.lineWidth = 3;
  ctx.stroke();
  if (photoImg) {
    ctx.save();
    drawRoundedRectPath(ctx, phX + 4, phY + 4, phW - 8, phH - 8, 9);
    ctx.clip();
    const scale = Math.max((phW - 8) / photoImg.width, (phH - 8) / photoImg.height);
    const dw = photoImg.width * scale, dh = photoImg.height * scale;
    ctx.drawImage(photoImg, phX + phW / 2 - dw / 2, phY + phH / 2 - dh / 2, dw, dh);
    ctx.restore();
  }
  ctx.textAlign = "center";
  ctx.fillStyle = "#94a3b8";
  ctx.font = "bold 14px sans-serif";
  ctx.fillText("विद्यार्थी फ़ोटो", phX + phW / 2, phY + phH + 22);

  // Student Details Text Rows (Left of photo)
  const details = [
    ["विद्यार्थी का नाम:", stu.name, "#ffffff"],
    ["पिता / माता का नाम:", stu.parentName, "#e2e8f0"],
    ["जन्म तिथि / रोल नं.:", stu.dob + "  |  रोल नं.: " + stu.rollNo, "#fde047"],
    ["कक्षा व विषय:", stu.className + "  •  " + ms.subjectName, "#7dd3fc"],
    ["विद्यालय का नाम:", stu.school, "#e2e8f0"],
    ["गाँव / पूरा पता:", stu.address, "#cbd5e1"]
  ];
  ctx.textAlign = "left";
  let dy = 264;
  details.forEach(([lbl, val, col]) => {
    ctx.fillStyle = "#94a3b8";
    ctx.font = "bold 18px sans-serif";
    ctx.fillText(lbl, 92, dy);
    ctx.fillStyle = col;
    ctx.font = "bold 19px sans-serif";
    drawWrappedText(ctx, val, 290, dy, 500, 24, 1);
    dy += 39;
  });

  // Marks Table
  let y = 516;
  const tx = 66, tw = W - 132;
  ctx.fillStyle = "#152a52";
  ctx.fillRect(tx, y, tw, 54);
  ctx.strokeStyle = "#38bdf8";
  ctx.lineWidth = 1.5;
  ctx.strokeRect(tx, y, tw, 54);
  ctx.fillStyle = "#7dd3fc";
  ctx.font = "bold 21px sans-serif";
  ctx.textAlign = "left";
  ctx.fillText("क्र.   प्रश्न-प्रकार / परीक्षा खंड", tx + 18, y + 34);
  ctx.textAlign = "center";
  ctx.fillText("पूर्णांक", tx + tw - 220, y + 34);
  ctx.fillText("प्राप्तांक", tx + tw - 85, y + 34);
  y += 54;

  ms.rows.forEach((r, i) => {
    ctx.fillStyle = (i % 2 === 0) ? "rgba(15, 23, 42, 0.72)" : "rgba(11, 20, 40, 0.9)";
    ctx.fillRect(tx, y, tw, rowH);
    ctx.strokeStyle = "#1e2d4d";
    ctx.lineWidth = 1;
    ctx.strokeRect(tx, y, tw, rowH);
    ctx.textAlign = "left";
    ctx.fillStyle = "#f1f5f9";
    ctx.font = "bold 20px sans-serif";
    ctx.fillText((i + 1) + ".   " + r.label, tx + 18, y + 35);
    ctx.textAlign = "center";
    ctx.fillStyle = "#cbd5e1";
    ctx.fillText(String(r.max), tx + tw - 220, y + 35);
    ctx.fillStyle = (r.max && r.got / r.max >= 0.6) ? "#6ee7b7" : "#fde047";
    ctx.font = "900 22px sans-serif";
    ctx.fillText(String(r.got), tx + tw - 85, y + 35);
    y += rowH;
  });

  // Grand Total Row
  ctx.fillStyle = "rgba(251, 191, 36, 0.2)";
  ctx.fillRect(tx, y, tw, 60);
  ctx.strokeStyle = "#fbbf24";
  ctx.lineWidth = 2.5;
  ctx.strokeRect(tx, y, tw, 60);
  ctx.textAlign = "left";
  ctx.fillStyle = "#fde047";
  ctx.font = "900 23px sans-serif";
  ctx.fillText("कुल महायोग (GRAND TOTAL)", tx + 18, y + 38);
  ctx.textAlign = "center";
  ctx.fillStyle = "#ffffff";
  ctx.fillText(String(ms.totalMax), tx + tw - 220, y + 38);
  ctx.fillStyle = "#6ee7b7";
  ctx.font = "900 26px sans-serif";
  ctx.fillText(String(ms.totalGot), tx + tw - 85, y + 38);
  y += 86;

  // 3 KPI Summary Boxes
  const kpis = [
    ["कुल प्राप्तांक", ms.totalGot + " / " + ms.totalMax, "#fde047"],
    ["प्रतिशत (Percentage)", ms.pct + "%", "#38bdf8"],
    ["बोर्ड ग्रेड व श्रेणी", ms.gradeInfo.grade + " • " + ms.gradeInfo.division, "#6ee7b7"]
  ];
  const kw = (tw - 32) / 3;
  kpis.forEach((k, idx) => {
    const kx = tx + idx * (kw + 16);
    ctx.fillStyle = "rgba(8, 16, 36, 0.92)";
    drawRoundedRectPath(ctx, kx, y, kw, 96, 14);
    ctx.fill();
    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.textAlign = "center";
    ctx.fillStyle = "#94a3b8";
    ctx.font = "bold 17px sans-serif";
    ctx.fillText(k[0], kx + kw / 2, y + 32);
    ctx.fillStyle = k[2];
    ctx.font = idx === 2 ? "900 20px sans-serif" : "900 30px sans-serif";
    ctx.fillText(k[1], kx + kw / 2, y + 72);
  });
  y += 120;

  // Status + Remark Box
  ctx.fillStyle = ms.gradeInfo.pass ? "rgba(16, 185, 129, 0.14)" : "rgba(239, 68, 68, 0.14)";
  drawRoundedRectPath(ctx, tx, y, tw, 84, 12);
  ctx.fill();
  ctx.strokeStyle = ms.gradeInfo.pass ? "#10b981" : "#ef4444";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.textAlign = "left";
  ctx.fillStyle = ms.gradeInfo.pass ? "#6ee7b7" : "#fca5a5";
  ctx.font = "900 22px sans-serif";
  ctx.fillText((ms.gradeInfo.pass ? "✅ परिणाम: " : "📌 परिणाम: ") + ms.gradeInfo.status, tx + 20, y + 34);
  ctx.fillStyle = "#e2e8f0";
  ctx.font = "bold 18px sans-serif";
  drawWrappedText(ctx, ms.gradeInfo.remark, tx + 20, y + 64, tw - 40, 22, 1);
  y += 108;

  // Signatures Row (Left: Student Signature | Right: Golden DSM Seal + Founder Digital Signature)
  ctx.textAlign = "center";
  ctx.fillStyle = "#e2e8f0";
  ctx.font = "bold 22px sans-serif";
  ctx.fillText(stu.name, 250, y + 112);
  ctx.strokeStyle = "rgba(148, 163, 184, 0.65)";
  ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(110, y + 124); ctx.lineTo(390, y + 124); ctx.stroke();
  ctx.fillStyle = "#94a3b8";
  ctx.font = "bold 18px sans-serif";
  ctx.fillText("विद्यार्थी हस्ताक्षर (Student)", 250, y + 150);

  drawFounderSignatureBlockCanvas(ctx, W - 280, y, sealImg, false);

  // Bottom Disclaimer Footer
  ctx.textAlign = "center";
  ctx.fillStyle = "#94a3b8";
  ctx.font = "bold 14px sans-serif";
  ctx.fillText("यह डिजिटल स्व-मूल्यांकन अभ्यास अंकसूची है • AASHENEE Educational Portal • Founder: " + FOUNDER_FULL_NAME, W / 2, H - 56);

  shareOrDownloadCanvas(
    cv,
    "AASHENEE_Marksheet_" + stu.name.replace(/\s+/g, "_") + "_" + Date.now() + ".png",
    "AASHENEE मार्कशीट — " + stu.name,
    stu.name + " ने " + ms.subjectName + " अभ्यास टेस्ट में " + ms.totalGot + "/" + ms.totalMax + " (" + ms.pct + "%) अंक प्राप्त किए!",
    "vpMarksheetMsg",
    doShare
  );
}

function downloadVarshikMarksheetPNG(sourceType) {
  exportVarshikMarksheetHD(sourceType, false);
}

/* ---------- 4. UPGRADED 7-SUBJECT CONSOLIDATED MARKSHEET (HTML + HD PNG EXPORT/SHARE) ---------- */
function renderConsolidated7SubjectMarksheetHTML() {
  ensureBoardResultState();
  const br = state.boardResult;
  const stu = getStudentCardDetails();
  const scores = state.consolidatedScores || {};
  let sumObt = 0, sumMax = 0, completedCount = 0;

  const rowsHTML = SEVEN_SUBJECT_META.map((sub, idx) => {
    const rec = scores[sub.id];
    const hasDone = !!(rec && typeof rec.scaledScore === "number");
    if (hasDone) {
      sumObt += rec.scaledScore;
      sumMax += sub.maxMarks;
      completedCount++;
    }
    const gradeTxt = hasDone ? (rec.pct >= 75 ? "Distinction (D)" : rec.pct >= 60 ? "A+" : rec.pct >= 33 ? "Pass" : "Needs Practice") : "बाकी (Pending)";
    return `
      <tr>
        <td>${idx + 1}</td>
        <td><strong>${esc(sub.nameHi)}</strong><span class="bi-en">${esc(sub.nameEn)}</span></td>
        <td>${sub.maxMarks}</td>
        <td style="font-weight:800;color:${hasDone ? "#6ee7b7" : "#94a3b8"};">${hasDone ? (rec.scaledScore + " / " + sub.maxMarks + " (" + rec.pct + "%)") : "टेस्ट बाकी"}</td>
        <td>${esc(gradeTxt)}</td>
        <td><button type="button" class="btn btn-primary" style="padding:4px 9px;font-size:11.5px;" onclick="startQuick7SubPractice('${sub.id}')">${hasDone ? "दोबारा टेस्ट" : "टेस्ट दें"}</button></td>
      </tr>
    `;
  }).join("");

  const grandMax = 550;
  const pctAll = sumMax > 0 ? ((sumObt / sumMax) * 100).toFixed(1) : "0.0";
  const pctNum = parseFloat(pctAll) || 0;
  const divLabel = completedCount === 0 ? "अभ्यास शुरू करें" : (pctNum >= 60 ? "प्रथम श्रेणी (First Division)" : (pctNum >= 45 ? "द्वितीय श्रेणी (Second Division)" : (pctNum >= 33 ? "तृतीय श्रेणी (Third Division)" : "अभ्यास जारी रखें")));
  const stampPass = completedCount === 7 && pctNum >= 33;

  return `
    <div class="cons-ms-card" id="consolidated7MarksheetBox">
      <div class="ms-inner-frame">
        <div class="ms-header">
          <img src="${AASHENEE_LOGO_URI}" alt="AASHENEE">
          <div style="font-size:18px;font-weight:900;color:#fde047;">7 विषयों की संयुक्त अभ्यास मार्कशीट (Consolidated Marksheet)</div>
          <span class="bi-en">Consolidated 7-Subject Practice Marksheet • MP Board Class 12th Arts</span>
          <div style="font-size:12.5px;color:#cbd5e1;margin-top:4px;">पूरे हुए विषय: <strong>${completedCount} / 7</strong> • कुल प्राप्तांक: <strong>${sumObt} / ${sumMax || grandMax}</strong></div>
        </div>

        <div class="ms-student-top-card">
          <div class="ms-stu-photo-wrap">
            <img src="${stu.photo}" alt="Student Photo" class="ms-stu-photo">
          </div>
          <div class="ms-meta-grid" style="flex:1;margin-bottom:0;">
            <div class="ms-meta-row"><span class="ms-meta-lbl">विद्यार्थी का नाम:</span><span class="ms-meta-val">${esc(stu.name)}</span></div>
            <div class="ms-meta-row"><span class="ms-meta-lbl">पिता / माता का नाम:</span><span class="ms-meta-val">${esc(stu.parentName)}</span></div>
            <div class="ms-meta-row"><span class="ms-meta-lbl">जन्म तिथि (DOB):</span><span class="ms-meta-val">${esc(stu.dob)}</span></div>
            <div class="ms-meta-row"><span class="ms-meta-lbl">रोल नंबर:</span><span class="ms-meta-val" style="color:#fde047;">${esc(stu.rollNo)}</span></div>
            <div class="ms-meta-row"><span class="ms-meta-lbl">विद्यालय:</span><span class="ms-meta-val">${esc(stu.school)}</span></div>
            <div class="ms-meta-row"><span class="ms-meta-lbl">गाँव / पता:</span><span class="ms-meta-val">${esc(stu.address)}</span></div>
          </div>
        </div>

        <div style="overflow-x:auto;margin-top:12px;">
          <table class="data-table">
            <thead><tr><th>क्र.</th><th>विषय (7 विषय)</th><th>पूर्णांक</th><th>प्राप्तांक</th><th>स्थिति / ग्रेड</th><th>अभ्यास</th></tr></thead>
            <tbody>${rowsHTML}</tbody>
          </table>
        </div>

        <div class="ms-summary-strip">
          <div class="ms-kpi"><div class="ms-kpi-val">${completedCount} / 7</div><div class="ms-kpi-lbl">विषय पूरे</div></div>
          <div class="ms-kpi"><div class="ms-kpi-val">${sumObt} / ${sumMax || grandMax}</div><div class="ms-kpi-lbl">कुल महायोग</div></div>
          <div class="ms-kpi"><div class="ms-kpi-val">${pctAll}%</div><div class="ms-kpi-lbl">औसत प्रतिशत</div></div>
          <div class="ms-kpi"><div class="ms-kpi-val" style="font-size:14px;">${esc(divLabel)}</div><div class="ms-kpi-lbl">श्रेणी</div></div>
        </div>

        <div class="ms-sign-row" style="align-items:flex-end;">
          <div class="ms-sign-col" style="padding-bottom:14px;">
            <span class="ms-stamp ${stampPass ? "pass" : "retry"}" style="margin-bottom:10px;">${stampPass ? "🏆 सभी 7 विषय पूर्ण" : "📘 संयुक्त प्रगति तालिका"}</span>
            <div class="ms-sign-line">विद्यार्थी हस्ताक्षर (${esc(stu.name)})</div>
          </div>
          ${renderFounderSignHTML()}
        </div>

        <div class="flex-row mt-12" style="justify-content:center;padding-top:10px;border-top:1px solid var(--border);">
          <button type="button" class="btn btn-green" onclick="exportConsolidated7MarksheetHD(false)">🖼️ 7-विषय मार्कशीट सेव (HD PNG)</button>
          <button type="button" class="btn btn-amber" onclick="exportConsolidated7MarksheetHD(true)">📤 शेयर करें</button>
        </div>
        <div id="cons7Msg" style="text-align:center;font-size:12.5px;color:#6ee7b7;font-weight:700;margin-top:6px;"></div>
      </div>
    </div>
  `;
}

async function exportConsolidated7MarksheetHD(doShare) {
  const stu = getStudentCardDetails();
  const scores = state.consolidatedScores || {};
  const st = document.getElementById("cons7Msg");
  if (st) st.textContent = "⏳ 7-विषय संयुक्त HD मार्कशीट तैयार हो रही है...";

  const [logoImg, photoImg, sealImg] = await Promise.all([
    loadCardImage(AASHENEE_LOGO_URI),
    loadCardImage(stu.photo),
    loadCardImage(DSM_SEAL_URI)
  ]);

  const W = 1080, H = 1560;
  const cv = document.createElement("canvas");
  cv.width = W; cv.height = H;
  const ctx = cv.getContext("2d");

  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, "#061229"); bg.addColorStop(0.55, "#0b1733"); bg.addColorStop(1, "#1c1306");
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

  ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 9; ctx.strokeRect(24, 24, W - 48, H - 48);
  ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2.5; ctx.strokeRect(40, 40, W - 80, H - 80);

  if (logoImg) ctx.drawImage(logoImg, 72, 66, 94, 94);
  ctx.textAlign = "center";
  ctx.fillStyle = "#fbbf24"; ctx.font = "bold 22px sans-serif";
  ctx.fillText("★ AASHENEE • MP BOARD CLASS 12TH ARTS ★", W / 2 + 24, 96);
  ctx.fillStyle = "#ffffff"; ctx.font = "900 34px sans-serif";
  ctx.fillText("7 विषयों की संयुक्त अभ्यास मार्कशीट", W / 2 + 24, 140);
  ctx.fillStyle = "#7dd3fc"; ctx.font = "bold 19px sans-serif";
  ctx.fillText("Consolidated 7-Subject Practice Marksheet • दिनांक: " + new Date().toLocaleDateString("hi-IN"), W / 2 + 24, 174);

  // Student Box + Photo
  ctx.fillStyle = "rgba(15, 23, 42, 0.9)";
  drawRoundedRectPath(ctx, 66, 206, W - 132, 244, 16); ctx.fill();
  ctx.strokeStyle = "rgba(56, 189, 248, 0.55)"; ctx.lineWidth = 2; ctx.stroke();

  const phX = W - 252, phY = 224, phW = 158, phH = 186;
  ctx.fillStyle = "#081226"; drawRoundedRectPath(ctx, phX, phY, phW, phH, 12); ctx.fill();
  ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 3; ctx.stroke();
  if (photoImg) {
    ctx.save(); drawRoundedRectPath(ctx, phX + 4, phY + 4, phW - 8, phH - 8, 9); ctx.clip();
    const sc = Math.max((phW - 8) / photoImg.width, (phH - 8) / photoImg.height);
    ctx.drawImage(photoImg, phX + phW/2 - photoImg.width*sc/2, phY + phH/2 - photoImg.height*sc/2, photoImg.width*sc, photoImg.height*sc);
    ctx.restore();
  }

  ctx.textAlign = "left";
  const meta = [
    ["विद्यार्थी का नाम:", stu.name, "#ffffff"],
    ["पिता / माता का नाम:", stu.parentName, "#e2e8f0"],
    ["जन्म तिथि / रोल नं.:", stu.dob + "  |  रोल नं.: " + stu.rollNo, "#fde047"],
    ["विद्यालय का नाम:", stu.school, "#7dd3fc"],
    ["गाँव / पूरा पता:", stu.address, "#cbd5e1"]
  ];
  let my = 248;
  meta.forEach(([l, v, c]) => {
    ctx.fillStyle = "#94a3b8"; ctx.font = "bold 18px sans-serif"; ctx.fillText(l, 90, my);
    ctx.fillStyle = c; ctx.font = "bold 19px sans-serif"; drawWrappedText(ctx, v, 286, my, 505, 24, 1);
    my += 42;
  });

  // 7 Subjects Table
  let y = 478, tx = 66, tw = W - 132;
  ctx.fillStyle = "#152a52"; ctx.fillRect(tx, y, tw, 52);
  ctx.strokeStyle = "#38bdf8"; ctx.strokeRect(tx, y, tw, 52);
  ctx.fillStyle = "#7dd3fc"; ctx.font = "bold 20px sans-serif";
  ctx.textAlign = "left"; ctx.fillText("क्र.   विषय (Subject)", tx + 18, y + 33);
  ctx.textAlign = "center";
  ctx.fillText("पूर्णांक", tx + 540, y + 33);
  ctx.fillText("प्राप्तांक", tx + 685, y + 33);
  ctx.fillText("ग्रेड / स्थिति", tx + 845, y + 33);
  y += 52;

  let sumObt = 0, sumMax = 0, doneCnt = 0;
  SEVEN_SUBJECT_META.forEach((sub, idx) => {
    const rec = scores[sub.id];
    const ok = !!(rec && typeof rec.scaledScore === "number");
    if (ok) { sumObt += rec.scaledScore; sumMax += sub.maxMarks; doneCnt++; }
    const gTxt = ok ? (rec.pct >= 75 ? "Distinction" : rec.pct >= 60 ? "A+" : rec.pct >= 33 ? "Pass" : "Revise") : "बाकी";
    ctx.fillStyle = idx % 2 === 0 ? "rgba(15,23,42,0.75)" : "rgba(11,20,40,0.92)";
    ctx.fillRect(tx, y, tw, 58); ctx.strokeStyle = "#1e2d4d"; ctx.strokeRect(tx, y, tw, 58);
    ctx.textAlign = "left"; ctx.fillStyle = "#fff"; ctx.font = "bold 19px sans-serif";
    ctx.fillText((idx + 1) + ".  " + sub.nameHi, tx + 18, y + 36);
    ctx.textAlign = "center"; ctx.fillStyle = "#cbd5e1"; ctx.fillText(String(sub.maxMarks), tx + 540, y + 36);
    ctx.fillStyle = ok ? "#6ee7b7" : "#94a3b8"; ctx.font = "900 20px sans-serif";
    ctx.fillText(ok ? (rec.scaledScore + " (" + rec.pct + "%)") : "—", tx + 685, y + 36);
    ctx.fillStyle = ok ? "#fde047" : "#94a3b8"; ctx.font = "bold 18px sans-serif";
    ctx.fillText(gTxt, tx + 845, y + 36);
    y += 58;
  });

  const pctAll = sumMax > 0 ? ((sumObt / sumMax) * 100).toFixed(1) : "0.0";
  ctx.fillStyle = "rgba(251, 191, 36, 0.2)"; ctx.fillRect(tx, y, tw, 60);
  ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 2.5; ctx.strokeRect(tx, y, tw, 60);
  ctx.textAlign = "left"; ctx.fillStyle = "#fde047"; ctx.font = "900 22px sans-serif";
  ctx.fillText("कुल महायोग (" + doneCnt + "/7 विषय पूर्ण)", tx + 18, y + 38);
  ctx.textAlign = "center"; ctx.fillStyle = "#fff"; ctx.fillText(String(sumMax || 550), tx + 540, y + 38);
  ctx.fillStyle = "#6ee7b7"; ctx.font = "900 25px sans-serif"; ctx.fillText(String(sumObt), tx + 685, y + 38);
  ctx.fillStyle = "#fde047"; ctx.font = "900 24px sans-serif"; ctx.fillText(pctAll + "%", tx + 845, y + 38);
  y += 100;

  // Signatures with DSM Seal
  ctx.textAlign = "center";
  ctx.fillStyle = "#e2e8f0"; ctx.font = "bold 22px sans-serif"; ctx.fillText(stu.name, 250, y + 112);
  ctx.strokeStyle = "rgba(148,163,184,0.65)"; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(110, y + 124); ctx.lineTo(390, y + 124); ctx.stroke();
  ctx.fillStyle = "#94a3b8"; ctx.font = "bold 18px sans-serif"; ctx.fillText("विद्यार्थी हस्ताक्षर (Student)", 250, y + 150);

  drawFounderSignatureBlockCanvas(ctx, W - 280, y, sealImg, false);

  ctx.textAlign = "center"; ctx.fillStyle = "#94a3b8"; ctx.font = "bold 14px sans-serif";
  ctx.fillText("AASHENEE डिजिटल संयुक्त अभ्यास अंकसूची • Founder & Developer: " + FOUNDER_FULL_NAME, W / 2, H - 56);

  shareOrDownloadCanvas(
    cv,
    "AASHENEE_7Sub_Marksheet_" + stu.name.replace(/\s+/g, "_") + ".png",
    "AASHENEE 7-विषय मार्कशीट — " + stu.name,
    stu.name + " की 7 विषयों की संयुक्त अभ्यास मार्कशीट (" + pctAll + "%) — AASHENEE App!",
    "cons7Msg",
    doShare
  );
}

/* ---------- 5. UPGRADED SHAREABLE ADAPTIVE QUIZ SCORE CARD (WITH PHOTO, FULL DETAILS & DSM SEAL) ---------- */
async function drawScoreCardCanvas() {
  const cv = document.getElementById("scoreCardCanvas");
  if (!cv || !quizSession) return;
  const stu = getStudentCardDetails();
  const [logoImg, photoImg, sealImg] = await Promise.all([
    loadCardImage(AASHENEE_LOGO_URI),
    loadCardImage(stu.photo),
    loadCardImage(DSM_SEAL_URI)
  ]);

  cv.width = 960;
  cv.height = 680;
  const ctx = cv.getContext("2d");
  const W = cv.width, H = cv.height;

  const grad = ctx.createLinearGradient(0, 0, W, H);
  grad.addColorStop(0, "#061126"); grad.addColorStop(0.55, "#0e1d3d"); grad.addColorStop(1, "#221606");
  ctx.fillStyle = grad; ctx.fillRect(0, 0, W, H);

  ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 7; ctx.strokeRect(18, 18, W - 36, H - 36);
  ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2; ctx.strokeRect(30, 30, W - 60, H - 60);

  if (logoImg) ctx.drawImage(logoImg, 54, 48, 72, 72);
  ctx.textAlign = "center";
  ctx.fillStyle = "#38bdf8"; ctx.font = "bold 20px sans-serif";
  ctx.fillText("AASHENEE • MP BOARD CLASS 12TH ARTS", W / 2 + 16, 74);
  ctx.fillStyle = "#fde047"; ctx.font = "900 34px sans-serif";
  ctx.fillText("🏆 ACHIEVEMENT SCORE CARD 🏆", W / 2 + 16, 118);

  // Student Photo + Info Strip
  const phX = 60, phY = 148, phSize = 138;
  ctx.fillStyle = "#081226"; drawRoundedRectPath(ctx, phX, phY, phSize, phSize, 16); ctx.fill();
  ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 3; ctx.stroke();
  if (photoImg) {
    ctx.save(); drawRoundedRectPath(ctx, phX + 4, phY + 4, phSize - 8, phSize - 8, 12); ctx.clip();
    const sc = Math.max((phSize - 8) / photoImg.width, (phSize - 8) / photoImg.height);
    ctx.drawImage(photoImg, phX + phSize/2 - photoImg.width*sc/2, phY + phSize/2 - photoImg.height*sc/2, photoImg.width*sc, photoImg.height*sc);
    ctx.restore();
  }

  ctx.textAlign = "left";
  ctx.fillStyle = "#ffffff"; ctx.font = "900 30px sans-serif"; ctx.fillText(stu.name, 222, 184);
  ctx.fillStyle = "#cbd5e1"; ctx.font = "bold 18px sans-serif";
  drawWrappedText(ctx, "विद्यालय: " + stu.school, 222, 218, 670, 22, 1);
  drawWrappedText(ctx, "पता: " + stu.address + "  |  रोल नं.: " + stu.rollNo, 222, 248, 670, 22, 1);
  ctx.fillStyle = "#7dd3fc"; ctx.font = "bold 17px sans-serif";
  ctx.fillText("लक्ष्य: " + stu.goal + "  |  दिनांक: " + new Date().toLocaleDateString("en-IN"), 222, 278);

  // Score Box
  const pct = Math.round((quizSession.score / quizSession.indices.length) * 100);
  const grade = pct >= 90 ? "A+ (TOPPER)" : pct >= 75 ? "A (EXCELLENT)" : pct >= 60 ? "B (GOOD)" : "PRACTICE MORE";
  ctx.fillStyle = "rgba(56, 189, 248, 0.14)";
  drawRoundedRectPath(ctx, 60, 310, W - 120, 124, 16); ctx.fill();
  ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2; ctx.stroke();

  ctx.textAlign = "center";
  ctx.fillStyle = "#6ee7b7"; ctx.font = "900 48px sans-serif";
  ctx.fillText(quizSession.score + " / " + quizSession.indices.length + "   (" + pct + "%)", W / 2, 372);
  ctx.fillStyle = "#fde047"; ctx.font = "bold 22px sans-serif";
  ctx.fillText("GRADE: " + grade, W / 2, 412);

  // Bottom Signatures with DSM Seal
  ctx.textAlign = "center";
  ctx.fillStyle = "#e2e8f0"; ctx.font = "bold 20px sans-serif"; ctx.fillText(stu.name, 220, 565);
  ctx.strokeStyle = "rgba(148,163,184,0.6)"; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(95, 578); ctx.lineTo(345, 578); ctx.stroke();
  ctx.fillStyle = "#94a3b8"; ctx.font = "bold 16px sans-serif"; ctx.fillText("विद्यार्थी हस्ताक्षर", 220, 602);

  drawFounderSignatureBlockCanvas(ctx, W - 260, 456, sealImg, false);
}

function shareAdaptiveScoreCard() {
  const cv = document.getElementById("scoreCardCanvas");
  if (!cv) return;
  const stu = getStudentCardDetails();
  shareOrDownloadCanvas(
    cv,
    "AASHENEE_ScoreCard_" + stu.name.replace(/\s+/g, "_") + ".png",
    "AASHENEE स्कोर कार्ड — " + stu.name,
    stu.name + " का AASHENEE अभ्यास टेस्ट स्कोर कार्ड!",
    "",
    true
  );
}

/* ---------- 6. UPGRADED MISSION 95% OFFICIAL MERIT MARKSHEET CANVAS (WITH PHOTO, ADDRESS & DSM SEAL) ---------- */
async function drawOfficialMarksheetCard() {
  const cv = document.getElementById("officialMarksheetCanvas");
  if (!cv || !board28Session) return;
  const sc = calcBoard28Scores();
  const stu = getStudentCardDetails();

  const [logoImg, photoImg, sealImg] = await Promise.all([
    loadCardImage(AASHENEE_LOGO_URI),
    loadCardImage(stu.photo),
    loadCardImage(DSM_SEAL_URI)
  ]);

  const ctx = cv.getContext("2d");
  const W = cv.width, H = cv.height;

  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, "#08142b"); bg.addColorStop(0.22, "#0d1f42");
  bg.addColorStop(0.221, "#fefcf5"); bg.addColorStop(1, "#f7f1e1");
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

  ctx.save();
  ctx.translate(W / 2, H * 0.62); ctx.rotate(-0.32);
  ctx.fillStyle = "rgba(180, 130, 30, 0.06)"; ctx.font = "900 84px sans-serif"; ctx.textAlign = "center";
  ctx.fillText("AASHENEE MERIT", 0, 0);
  ctx.restore();

  ctx.strokeStyle = "#b45309"; ctx.lineWidth = 10; ctx.strokeRect(18, 18, W - 36, H - 36);
  ctx.strokeStyle = "#0ea5e9"; ctx.lineWidth = 3; ctx.strokeRect(32, 32, W - 64, H - 64);

  if (logoImg) ctx.drawImage(logoImg, 58, 52, 102, 102);

  ctx.textAlign = "center";
  ctx.fillStyle = "#fcd34d"; ctx.font = "bold 20px sans-serif";
  ctx.fillText("★ AASHENEE DIGITAL EDUCATION • MP BOARD CLASS 12TH ARTS ★", W / 2 + 24, 82);
  ctx.fillStyle = "#ffffff"; ctx.font = "900 35px sans-serif";
  ctx.fillText("MERIT CERTIFICATE & MARKSHEET", W / 2 + 24, 128);
  ctx.fillStyle = "#7dd3fc"; ctx.font = "bold 20px sans-serif";
  ctx.fillText("वार्षिक परीक्षा अभ्यास अंकसूची • प्रमाण-पत्र क्र.: " + board28Session.certId, W / 2 + 24, 166);

  ctx.fillStyle = "#f59e0b"; ctx.fillRect(34, 236, W - 68, 6);

  // Student Details Box + Passport Photo
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(58, 258, W - 116, 224);
  ctx.strokeStyle = "#1e3a5f"; ctx.lineWidth = 2; ctx.strokeRect(58, 258, W - 116, 224);

  const phX = W - 234, phY = 274, phW = 154, phH = 186;
  ctx.fillStyle = "#081226"; ctx.fillRect(phX, phY, phW, phH);
  ctx.strokeStyle = "#b45309"; ctx.lineWidth = 3; ctx.strokeRect(phX, phY, phW, phH);
  if (photoImg) {
    ctx.save(); ctx.beginPath(); ctx.rect(phX + 3, phY + 3, phW - 6, phH - 6); ctx.clip();
    const s = Math.max((phW - 6) / photoImg.width, (phH - 6) / photoImg.height);
    ctx.drawImage(photoImg, phX + phW/2 - photoImg.width*s/2, phY + phH/2 - photoImg.height*s/2, photoImg.width*s, photoImg.height*s);
    ctx.restore();
  }

  ctx.textAlign = "left";
  const rowsMeta = [
    ["विद्यार्थी का नाम:", stu.name, "#0f172a"],
    ["पिता / माता का नाम:", stu.parentName, "#1e293b"],
    ["जन्म तिथि / रोल नं.:", stu.dob + "  |  रोल नं.: " + stu.rollNo, "#0369a1"],
    ["विद्यालय (School):", stu.school, "#0f172a"],
    ["गाँव / पूरा पता:", stu.address, "#334155"],
    ["परीक्षा विषय:", board28Session.subTitle, "#b45309"]
  ];
  let sy = 290;
  rowsMeta.forEach(([l, v, c]) => {
    ctx.fillStyle = "#475569"; ctx.font = "bold 17px sans-serif"; ctx.fillText(l, 78, sy);
    ctx.fillStyle = c; ctx.font = "900 18px sans-serif"; drawWrappedText(ctx, v, 260, sy, 480, 22, 1);
    sy += 34;
  });

  // Statement of Marks Table
  const tblX = 58, tblY = 504, tblW = W - 116;
  const colX = [tblX, tblX + 440, tblX + 585, tblX + 730, tblX + tblW];
  ctx.fillStyle = "#0f2347"; ctx.fillRect(tblX, tblY, tblW, 46);
  ctx.fillStyle = "#fcd34d"; ctx.font = "bold 18px sans-serif";
  ctx.textAlign = "left"; ctx.fillText("प्रश्नों का खण्ड (Board Exam Section)", colX[0] + 16, tblY + 29);
  ctx.textAlign = "center";
  ctx.fillText("पूर्णांक", (colX[1] + colX[2]) / 2, tblY + 29);
  ctx.fillText("प्राप्तांक", (colX[2] + colX[3]) / 2, tblY + 29);
  ctx.fillText("स्थिति", (colX[3] + colX[4]) / 2, tblY + 29);

  const tRows = [
    ["प्र.1 सही विकल्प (MCQs)", board28Session.mcqs.length, sc.mGot],
    ["प्र.2 रिक्त स्थान (Fill in Blanks)", board28Session.blanks.length, sc.bGot],
    ["प्र.3 सत्य / असत्य (True / False)", board28Session.truefalse.length, sc.tfGot],
    ["प्र.4 सही जोड़ी (Match Columns)", board28Session.matchPairs.length, sc.matGot],
    ["प्र.5 एक वाक्य उत्तर (One Word)", board28Session.oneword.length, sc.owGot]
  ];
  tRows.forEach((r, idx) => {
    const ry = tblY + 46 + idx * 50;
    ctx.fillStyle = idx % 2 === 0 ? "#ffffff" : "#f1f5f9";
    ctx.fillRect(tblX, ry, tblW, 50); ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 1; ctx.strokeRect(tblX, ry, tblW, 50);
    ctx.textAlign = "left"; ctx.fillStyle = "#0f172a"; ctx.font = "bold 18px sans-serif"; ctx.fillText(r[0], colX[0] + 16, ry + 32);
    ctx.textAlign = "center"; ctx.fillStyle = "#334155"; ctx.fillText("0" + r[1], (colX[1] + colX[2]) / 2, ry + 32);
    ctx.fillStyle = "#0369a1"; ctx.font = "900 20px sans-serif"; ctx.fillText((r[2] < 10 ? "0" : "") + r[2], (colX[2] + colX[3]) / 2, ry + 32);
    ctx.fillStyle = r[2] === r[1] ? "#059669" : "#d97706"; ctx.font = "bold 16px sans-serif";
    ctx.fillText(r[2] === r[1] ? "★ 100%" : (r[2] >= r[1] * 0.6 ? "PASS" : "REVISE"), (colX[3] + colX[4]) / 2, ry + 32);
  });

  const totY = tblY + 46 + tRows.length * 50;
  ctx.fillStyle = "#081833"; ctx.fillRect(tblX, totY, tblW, 58);
  ctx.strokeStyle = "#f59e0b"; ctx.lineWidth = 2.5; ctx.strokeRect(tblX, totY, tblW, 58);
  ctx.textAlign = "left"; ctx.fillStyle = "#fcd34d"; ctx.font = "900 22px sans-serif"; ctx.fillText("महायोग (GRAND TOTAL)", colX[0] + 16, totY + 37);
  ctx.textAlign = "center"; ctx.fillStyle = "#ffffff"; ctx.fillText(String(sc.totalMax), (colX[1] + colX[2]) / 2, totY + 37);
  ctx.fillStyle = "#6ee7b7"; ctx.font = "900 25px sans-serif"; ctx.fillText(String(sc.totalGot), (colX[2] + colX[3]) / 2, totY + 37);
  ctx.fillStyle = "#fcd34d"; ctx.font = "900 22px sans-serif"; ctx.fillText(sc.pct + "%", (colX[3] + colX[4]) / 2, totY + 37);

  // Result Banner
  const resY = totY + 78;
  ctx.fillStyle = sc.isPerfect ? "#fef3c7" : "#e0f2fe";
  ctx.fillRect(58, resY, W - 116, 108);
  ctx.strokeStyle = sc.isPerfect ? "#d97706" : "#0284c7"; ctx.lineWidth = 2.5; ctx.strokeRect(58, resY, W - 116, 108);
  ctx.textAlign = "left";
  ctx.fillStyle = "#475569"; ctx.font = "bold 17px sans-serif"; ctx.fillText("परीक्षा परिणाम (RESULT STATUS):", 82, resY + 34);
  ctx.fillStyle = sc.isPerfect ? "#b45309" : "#0369a1"; ctx.font = "900 25px sans-serif"; ctx.fillText(sc.division + "  |  Grade: " + sc.grade, 82, resY + 74);

  // Bottom Signatures (Left: Student | Right: Founder Golden DSM Seal + Digital Signature)
  const sigBaseY = resY + 132;
  ctx.textAlign = "center";
  ctx.fillStyle = "#0f172a"; ctx.font = "bold 20px sans-serif"; ctx.fillText(stu.name, 230, sigBaseY + 114);
  ctx.strokeStyle = "#475569"; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(95, sigBaseY + 126); ctx.lineTo(365, sigBaseY + 126); ctx.stroke();
  ctx.fillStyle = "#475569"; ctx.font = "bold 16px sans-serif"; ctx.fillText("विद्यार्थी हस्ताक्षर (Student)", 230, sigBaseY + 150);

  drawFounderSignatureBlockCanvas(ctx, W - 260, sigBaseY, sealImg, true);

  ctx.textAlign = "center"; ctx.fillStyle = "#64748b"; ctx.font = "bold 13.5px sans-serif";
  ctx.fillText("यह डिजिटल स्व-मूल्यांकन अभ्यास प्रमाण-पत्र है • AASHENEE • Founder: " + FOUNDER_FULL_NAME, W / 2, H - 46);
}

/* ---------- 7. GRAND BIRTHDAY CELEBRATION (CONFETTI + MUSIC + VOICE + HD BIRTHDAY CERTIFICATE CARD) ---------- */
let _bdayConfettiRaf = null;
let _bdayParticles = [];

function playBirthdayMelody() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ac = new AudioCtx();
    // Classic Happy Birthday chime notes (Hz, startSec, durSec)
    const notes = [
      [261.63, 0.00, 0.22], [261.63, 0.25, 0.22], [293.66, 0.50, 0.44], [261.63, 0.98, 0.44], [349.23, 1.46, 0.44], [329.63, 1.94, 0.80],
      [261.63, 2.86, 0.22], [261.63, 3.11, 0.22], [293.66, 3.36, 0.44], [261.63, 3.84, 0.44], [392.00, 4.32, 0.44], [349.23, 4.80, 0.85]
    ];
    const t0 = ac.currentTime + 0.05;
    notes.forEach(([freq, start, dur]) => {
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, t0 + start);
      gain.gain.setValueAtTime(0.001, t0 + start);
      gain.gain.exponentialRampToValueAtTime(0.16, t0 + start + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, t0 + start + dur);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(t0 + start);
      osc.stop(t0 + start + dur + 0.02);
    });
  } catch (e) {}
}

function startBirthdayConfetti() {
  stopBirthdayConfetti();
  let cv = document.getElementById("bdayConfettiCanvas");
  if (!cv) {
    cv = document.createElement("canvas");
    cv.id = "bdayConfettiCanvas";
    cv.className = "bday-confetti-canvas";
    document.body.appendChild(cv);
  }
  cv.width = window.innerWidth || 400;
  cv.height = window.innerHeight || 700;
  cv.style.display = "block";
  const ctx = cv.getContext("2d");
  const colors = ["#fbbf24", "#38bdf8", "#34d399", "#f472b6", "#a78bfa", "#ef4444", "#ffffff"];
  _bdayParticles = [];
  for (let i = 0; i < 95; i++) {
    _bdayParticles.push({
      x: Math.random() * cv.width,
      y: Math.random() * cv.height - cv.height,
      vx: (Math.random() - 0.5) * 2.8,
      vy: 2.2 + Math.random() * 3.6,
      sz: 5 + Math.random() * 7,
      rot: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.16,
      col: colors[i % colors.length]
    });
  }
  function tick() {
    ctx.clearRect(0, 0, cv.width, cv.height);
    _bdayParticles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vr;
      if (p.y > cv.height + 18) { p.y = -18; p.x = Math.random() * cv.width; }
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.col;
      ctx.fillRect(-p.sz / 2, -p.sz / 3, p.sz, p.sz * 0.65);
      ctx.restore();
    });
    _bdayConfettiRaf = requestAnimationFrame(tick);
  }
  _bdayConfettiRaf = requestAnimationFrame(tick);
}

function stopBirthdayConfetti() {
  if (_bdayConfettiRaf) { cancelAnimationFrame(_bdayConfettiRaf); _bdayConfettiRaf = null; }
  const cv = document.getElementById("bdayConfettiCanvas");
  if (cv) cv.style.display = "none";
}

function openBirthdayWelcomeCard(forceShow) {
  const modal = document.getElementById("bdayModal");
  if (!modal) return;
  if (!forceShow && bdayShownThisSession) return;
  bdayShownThisSession = true;

  const stu = getStudentCardDetails();
  const card = modal.querySelector(".bday-card");
  if (card) {
    card.innerHTML = `
      <div style="font-size:38px;line-height:1;">🎂🎉✨🎆</div>
      <span class="badge badge-amber" style="margin-top:6px;">🌟 जन्मदिन विशेष सर्टिफिकेट कार्ड • HAPPY BIRTHDAY</span>

      <div class="bday-cert-preview">
        <div class="bday-cert-photo-ring">
          <img src="${stu.photo}" alt="Student Photo">
        </div>
        <h2 style="color:#fde047;font-size:21px;font-weight:900;margin-top:8px;">शुभ जन्मदिन, ${esc(stu.name)}!</h2>
        <div style="font-size:12.5px;color:#7dd3fc;font-weight:700;margin-top:2px;">जन्म तिथि: ${esc(stu.dob)} • ${esc(stu.school)}</div>
        <div style="font-size:11.8px;color:#cbd5e1;margin-top:2px;">📍 ${esc(stu.address)}</div>
        <p style="font-size:13px;color:#e2e8f0;margin-top:10px;line-height:1.6;">
          AASHENEE परिवार की ओर से आपको जन्मदिन की हार्दिक शुभकामनाएँ! नया वर्ष आपके जीवन में उत्तम स्वास्थ्य, गहरी समझ, आत्मविश्वास और बोर्ड परीक्षा में शानदार सफलता लेकर आए।
        </p>
        <div style="margin-top:10px;padding-top:10px;border-top:1px dashed rgba(251,191,36,0.45);display:flex;justify-content:center;">
          ${renderFounderSignHTML()}
        </div>
      </div>

      <div class="flex-row" style="justify-content:center;gap:8px;margin-top:12px;">
        <button type="button" class="btn btn-primary" onclick="playBirthdayMelody()">🎵 संगीत बजाएँ</button>
        <button type="button" class="btn btn-green" onclick="speakBirthdayWish()">🔊 बधाई सुनें</button>
        <button type="button" class="btn btn-amber" onclick="exportBirthdayCertificateHD(false)">⬇️ बर्थडे कार्ड सेव (HD)</button>
        <button type="button" class="btn btn-green" onclick="exportBirthdayCertificateHD(true)">📤 शेयर करें</button>
      </div>
      <div id="bdayCertMsg" style="font-size:12px;color:#6ee7b7;font-weight:700;margin-top:6px;min-height:16px;"></div>
      <div style="margin-top:8px;">
        <button type="button" class="btn" style="padding:5px 14px;font-size:12.5px;" onclick="closeBirthdayModal()">✕ बंद करें और पढ़ाई शुरू करें</button>
      </div>
    `;
  }
  modal.classList.add("open");
  startBirthdayConfetti();
  playBirthdayMelody();
}

function closeBirthdayModal() {
  stopBirthdayConfetti();
  const modal = document.getElementById("bdayModal");
  if (modal) modal.classList.remove("open");
}

async function exportBirthdayCertificateHD(doShare) {
  const stu = getStudentCardDetails();
  const st = document.getElementById("bdayCertMsg");
  if (st) st.textContent = "⏳ शाही HD बर्थडे सर्टिफिकेट कार्ड बन रहा है...";

  const [logoImg, photoImg, sealImg] = await Promise.all([
    loadCardImage(AASHENEE_LOGO_URI),
    loadCardImage(stu.photo),
    loadCardImage(DSM_SEAL_URI)
  ]);

  const W = 1080, H = 1350;
  const cv = document.createElement("canvas");
  cv.width = W; cv.height = H;
  const ctx = cv.getContext("2d");

  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, "#091738"); bg.addColorStop(0.5, "#17143b"); bg.addColorStop(1, "#2b1705");
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

  // Decorative festive stars & confetti sparkles
  const sparkColors = ["#fde047", "#38bdf8", "#34d399", "#f472b6", "#fbbf24"];
  for (let i = 0; i < 65; i++) {
    ctx.fillStyle = sparkColors[i % sparkColors.length];
    ctx.globalAlpha = 0.25 + (i % 5) * 0.1;
    const sx = (i * 173 + 60) % (W - 120) + 60;
    const sy = (i * 211 + 80) % (H - 160) + 80;
    ctx.beginPath(); ctx.arc(sx, sy, 3 + (i % 4) * 2, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;

  // Royal Double Frame
  ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 10; ctx.strokeRect(28, 28, W - 56, H - 56);
  ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 3; ctx.strokeRect(46, 46, W - 92, H - 92);

  if (logoImg) ctx.drawImage(logoImg, W / 2 - 48, 72, 96, 96);

  ctx.textAlign = "center";
  ctx.fillStyle = "#7dd3fc"; ctx.font = "bold 22px sans-serif";
  ctx.fillText("★ AASHENEE OFFICIAL BIRTHDAY CERTIFICATE ★", W / 2, 206);

  ctx.fillStyle = "#fde047"; ctx.font = "900 48px sans-serif";
  ctx.fillText("🎂 शुभ जन्मदिन! 🎂", W / 2, 272);

  // Student Circular Portrait
  const cx = W / 2, cy = 428, r = 118;
  ctx.beginPath(); ctx.arc(cx, cy, r + 8, 0, Math.PI * 2);
  ctx.fillStyle = "#fbbf24"; ctx.fill();
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = "#081226"; ctx.fill();
  if (photoImg) {
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r - 3, 0, Math.PI * 2); ctx.clip();
    const sc = Math.max((r * 2) / photoImg.width, (r * 2) / photoImg.height);
    ctx.drawImage(photoImg, cx - photoImg.width*sc/2, cy - photoImg.height*sc/2, photoImg.width*sc, photoImg.height*sc);
    ctx.restore();
  }

  ctx.fillStyle = "#ffffff"; ctx.font = "900 42px sans-serif";
  ctx.fillText(stu.name, W / 2, 608);

  ctx.fillStyle = "#fcd34d"; ctx.font = "bold 24px sans-serif";
  ctx.fillText("जन्म तिथि (DOB): " + stu.dob + "  •  " + stu.className, W / 2, 654);

  ctx.fillStyle = "#cbd5e1"; ctx.font = "bold 21px sans-serif";
  drawWrappedText(ctx, "विद्यालय: " + stu.school, W / 2, 698, W - 180, 28, 1);
  drawWrappedText(ctx, "पता: " + stu.address, W / 2, 734, W - 180, 28, 1);

  // Blessing Box
  ctx.fillStyle = "rgba(8, 18, 38, 0.82)";
  drawRoundedRectPath(ctx, 90, 772, W - 180, 218, 18); ctx.fill();
  ctx.strokeStyle = "rgba(251, 191, 36, 0.65)"; ctx.lineWidth = 2.5; ctx.stroke();

  ctx.fillStyle = "#fde68a"; ctx.font = "bold 24px sans-serif";
  ctx.fillText("✨ विशेष शुभकामना संदेश ✨", W / 2, 816);
  ctx.fillStyle = "#f1f5f9"; ctx.font = "bold 22px sans-serif";
  drawWrappedText(
    ctx,
    "नया वर्ष आपके जीवन में उत्तम स्वास्थ्य, गहरी समझ, अटूट आत्मविश्वास और बोर्ड परीक्षा व भविष्य के लक्ष्य (" + stu.goal + ") में शानदार सफलता लेकर आए!",
    W / 2, 864, W - 250, 36, 4
  );

  // Founder Seal & Digital Signature Centered at Bottom
  drawFounderSignatureBlockCanvas(ctx, W / 2, 1024, sealImg, false);

  ctx.fillStyle = "#94a3b8"; ctx.font = "bold 15px sans-serif";
  ctx.fillText("AASHENEE Educational App • Celebrated with Pride & Best Wishes", W / 2, H - 62);

  shareOrDownloadCanvas(
    cv,
    "AASHENEE_Birthday_Certificate_" + stu.name.replace(/\s+/g, "_") + ".png",
    "🎂 शुभ जन्मदिन — " + stu.name,
    "🎂 " + stu.name + " को AASHENEE की ओर से जन्मदिन की हार्दिक शुभकामनाएँ!",
    "bdayCertMsg",
    doShare
  );
}
