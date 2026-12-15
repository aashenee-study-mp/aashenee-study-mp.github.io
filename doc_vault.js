(function () {
  const DB_NAME = 'AasheneeDocVaultDB';
  const STORE_NAME = 'documents';
  const PIN_KEY = 'aashenee_doc_vault_pin';

  const DOC_TEMPLATES = [
    { id: 'aadhaar', name: 'आधार कार्ड', icon: '🪪', ratio: 85.6 / 54, type: 'card', dual: true, sizeLabel: '85.6 × 54 mm' },
    { id: 'pan', name: 'पैन कार्ड', icon: '💳', ratio: 85.6 / 54, type: 'card', dual: true, sizeLabel: '85.6 × 54 mm' },
    { id: 'school_id', name: 'स्कूल आईडी कार्ड', icon: '🎓', ratio: 85.6 / 54, type: 'card', dual: true, sizeLabel: '85.6 × 54 mm' },
    { id: 'samagra', name: 'समग्र / वोटर / आयुष्मान कार्ड', icon: '🆔', ratio: 85.6 / 54, type: 'card', dual: true, sizeLabel: '85.6 × 54 mm' },
    { id: 'marksheet', name: 'मार्कशीट (10वीं / 12वीं)', icon: '📜', ratio: 210 / 297, type: 'a4', dual: true, sizeLabel: 'A4 (210 × 297 mm)' },
    { id: 'caste', name: 'जाति प्रमाण पत्र', icon: '📄', ratio: 210 / 297, type: 'a4', dual: false, sizeLabel: 'A4 (210 × 297 mm)' },
    { id: 'domicile_income', name: 'निवास / आय प्रमाण पत्र', icon: '🏠', ratio: 210 / 297, type: 'a4', dual: false, sizeLabel: 'A4 (210 × 297 mm)' },
    { id: 'ladli', name: 'लाड़ली लक्ष्मी प्रमाण पत्र', icon: '🌸', ratio: 210 / 297, type: 'a4', dual: false, sizeLabel: 'A4 (210 × 297 mm)' },
    { id: 'scholarship', name: 'छात्रवृत्ति (स्कॉलरशिप) फ़ॉर्म', icon: '📝', ratio: 210 / 297, type: 'a4', dual: true, sizeLabel: 'A4 (210 × 297 mm)' },
    { id: 'birth_tc', name: 'जन्म प्रमाण पत्र / टीसी', icon: '📋', ratio: 210 / 297, type: 'a4', dual: false, sizeLabel: 'A4 (210 × 297 mm)' },
    { id: 'passbook', name: 'बैंक पासबुक / परिवार आईडी', icon: '🏦', ratio: 1.5, type: 'landscape', dual: true, sizeLabel: 'आड़ा कार्ड (3:2)' },
    { id: 'photo', name: 'पासपोर्ट फ़ोटो', icon: '🖼️', ratio: 35 / 45, type: 'photo', dual: false, sizeLabel: '35 × 45 mm' },
    { id: 'other', name: 'अन्य दस्तावेज़', icon: '📁', ratio: 0, type: 'auto', dual: true, sizeLabel: 'असली आकार' }
  ];

  function openDB() {
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME, { keyPath: 'id' });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function getAllDocs() {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => reject(req.error);
    });
  }

  async function saveDoc(doc) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).put(doc);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  async function deleteDoc(id) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete(id);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  function processImage(file, targetRatio, rotateDeg, enhance) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          const rad = (rotateDeg * Math.PI) / 180;
          const swapped = rotateDeg % 180 !== 0;
          const srcW = swapped ? img.height : img.width;
          const srcH = swapped ? img.width : img.height;

          const tmp = document.createElement('canvas');
          tmp.width = srcW;
          tmp.height = srcH;
          const tctx = tmp.getContext('2d');
          tctx.translate(srcW / 2, srcH / 2);
          tctx.rotate(rad);
          tctx.drawImage(img, -img.width / 2, -img.height / 2);

          let cropW = srcW, cropH = srcH, sx = 0, sy = 0;
          if (targetRatio && targetRatio > 0) {
            const curRatio = srcW / srcH;
            if (curRatio > targetRatio) {
              cropW = srcH * targetRatio;
              sx = (srcW - cropW) / 2;
            } else {
              cropH = srcW / targetRatio;
              sy = (srcH - cropH) / 2;
            }
          }

          const maxDim = 1200;
          let outW = cropW, outH = cropH;
          if (outW > maxDim || outH > maxDim) {
            if (outW >= outH) {
              outH = Math.round((outH * maxDim) / outW);
              outW = maxDim;
            } else {
              outW = Math.round((outW * maxDim) / outH);
              outH = maxDim;
            }
          }

          const out = document.createElement('canvas');
          out.width = outW;
          out.height = outH;
          const ctx = out.getContext('2d');
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, outW, outH);
          if (enhance) {
            ctx.filter = 'contrast(1.18) brightness(1.06) saturate(1.05)';
          }
          ctx.drawImage(tmp, sx, sy, cropW, cropH, 0, 0, outW, outH);
          resolve(out.toDataURL('image/jpeg', 0.85));
        };
        img.onerror = reject;
        img.src = e.target.result;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  function createPrintA4Blob(doc) {
    return new Promise((resolve) => {
      const a4W = 1240;
      const a4H = 1754;
      const canvas = document.createElement('canvas');
      canvas.width = a4W;
      canvas.height = a4H;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, a4W, a4H);

      const loadImg = (src) =>
        new Promise((res) => {
          if (!src) return res(null);
          const im = new Image();
          im.onload = () => res(im);
          im.onerror = () => res(null);
          im.src = src;
        });

      Promise.all([loadImg(doc.front), loadImg(doc.back)]).then(([fImg, bImg]) => {
        if (doc.type === 'card') {
          const cardW = 505;
          const cardH = 319;
          const x = Math.round((a4W - cardW) / 2);
          if (fImg) {
            ctx.drawImage(fImg, x, 140, cardW, cardH);
            ctx.strokeStyle = '#cccccc';
            ctx.strokeRect(x, 140, cardW, cardH);
          }
          if (bImg) {
            ctx.drawImage(bImg, x, 540, cardW, cardH);
            ctx.strokeStyle = '#cccccc';
            ctx.strokeRect(x, 540, cardW, cardH);
          }
        } else {
          const pad = 60;
          if (fImg && !bImg) {
            const scale = Math.min((a4W - pad * 2) / fImg.width, (a4H - pad * 2) / fImg.height);
            const w = fImg.width * scale;
            const h = fImg.height * scale;
            ctx.drawImage(fImg, (a4W - w) / 2, (a4H - h) / 2, w, h);
          } else {
            const halfH = (a4H - pad * 3) / 2;
            if (fImg) {
              const s1 = Math.min((a4W - pad * 2) / fImg.width, halfH / fImg.height);
              ctx.drawImage(fImg, (a4W - fImg.width * s1) / 2, pad, fImg.width * s1, fImg.height * s1);
            }
            if (bImg) {
              const s2 = Math.min((a4W - pad * 2) / bImg.width, halfH / bImg.height);
              ctx.drawImage(bImg, (a4W - bImg.width * s2) / 2, pad * 2 + halfH, bImg.width * s2, bImg.height * s2);
            }
          }
        }
        canvas.toBlob((blob) => resolve(blob), 'image/jpeg', 0.9);
      });
    });
  }

  const style = document.createElement('style');
  style.textContent = `
    #dv-fab {
      position: fixed; bottom: 18px; right: 16px; z-index: 9998;
      background: linear-gradient(135deg, #0f766e, #115e59); color: #fff;
      border: none; border-radius: 50px; padding: 11px 16px;
      font-size: 14px; font-weight: 700; box-shadow: 0 4px 14px rgba(0,0,0,0.3);
      cursor: pointer; display: flex; align-items: center; gap: 6px;
    }
    #dv-modal {
      position: fixed; inset: 0; z-index: 10000; background: #f8fafc;
      display: none; flex-direction: column; overflow: hidden; font-family: sans-serif; color: #0f172a;
    }
    .dv-header {
      background: #0f766e; color: #fff; padding: 12px 14px;
      display: flex; justify-content: space-between; align-items: center;
    }
    .dv-header h2 { margin: 0; font-size: 17px; }
    .dv-btn {
      border: none; border-radius: 8px; padding: 8px 12px; font-size: 13px;
      font-weight: 600; cursor: pointer;
    }
    .dv-body { flex: 1; overflow-y: auto; padding: 12px; }
    .dv-notice {
      background: #ecfdf5; border: 1px solid #a7f3d0; color: #065f46;
      padding: 10px 12px; border-radius: 10px; font-size: 12.5px; line-height: 1.45; margin-bottom: 12px;
    }
    .dv-add-btn {
      width: 100%; background: #0f766e; color: #fff; padding: 13px;
      border: none; border-radius: 12px; font-size: 15px; font-weight: 700;
      margin-bottom: 14px; cursor: pointer;
    }
    .dv-grid { display: grid; grid-template-columns: 1fr; gap: 12px; }
    .dv-card {
      background: #fff; border: 1px solid #e2e8f0; border-radius: 12px;
      padding: 12px; box-shadow: 0 2px 6px rgba(0,0,0,0.05);
    }
    .dv-card-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; }
    .dv-card-title { font-weight: 700; font-size: 15px; }
    .dv-card-size { font-size: 11px; color: #64748b; background: #f1f5f9; padding: 2px 7px; border-radius: 6px; }
    .dv-img-wrap {
      width: 100%; background: #f1f5f9; border-radius: 8px; overflow: hidden;
      display: flex; justify-content: center; align-items: center; margin-bottom: 8px;
    }
    .dv-img-wrap img { max-width: 100%; max-height: 280px; object-fit: contain; display: block; }
    .dv-actions { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 8px; }
    .dv-wa-row { display: flex; gap: 6px; margin-top: 6px; }
    .dv-wa-row input {
      flex: 1; padding: 8px 10px; border: 1px solid #cbd5e1; border-radius: 8px; font-size: 13px;
    }
    .dv-form {
      background: #fff; border: 1px solid #cbd5e1; border-radius: 12px;
      padding: 12px; margin-bottom: 14px; display: none;
    }
    .dv-form label { display: block; font-size: 13px; font-weight: 600; margin: 8px 0 4px; }
    .dv-form select, .dv-form input[type="text"], .dv-form input[type="file"] {
      width: 100%; padding: 8px; border: 1px solid #cbd5e1; border-radius: 8px; box-sizing: border-box;
    }
  `;
  document.head.appendChild(style);

  const fab = document.createElement('button');
  fab.id = 'dv-fab';
  fab.innerHTML = '📁 दस्तावेज़';
  document.body.appendChild(fab);

  const modal = document.createElement('div');
  modal.id = 'dv-modal';
  modal.innerHTML = `
    <div class="dv-header">
      <h2>📁 मेरे डिजिटल दस्तावेज़</h2>
      <div style="display:flex;gap:6px;">
        <button id="dv-pin-btn" class="dv-btn" style="background:#134e4a;color:#fff;">🔒 पिन लॉक</button>
        <button id="dv-close-btn" class="dv-btn" style="background:#ef4444;color:#fff;">✕ बंद</button>
      </div>
    </div>
    <div class="dv-body">
      <div class="dv-notice">
        <strong>🔒 100% सुरक्षित व ऑफ़लाइन:</strong> यह सुविधा केवल आपके दस्तावेज़ों को आपके ही फ़ोन में डिजिटल रूप से रखने और फ़ोटोकॉपी/शेयर करने के लिए है। आपका कोई भी डेटा किसी सर्वर या डेवलपर के पास नहीं जाता।
      </div>
      <button id="dv-toggle-add" class="dv-add-btn">📷 नया दस्तावेज़ जोड़ें</button>
      <div id="dv-add-form" class="dv-form">
        <label>1. दस्तावेज़ चुनें (असली आकार अपने-आप सेट होगा):</label>
        <select id="dv-tpl-select">
          ${DOC_TEMPLATES.map((t) => `<option value="${t.id}">${t.icon} ${t.name} (${t.sizeLabel})</option>`).join('')}
        </select>
        <label>2. कस्टम नाम (वैकल्पिक):</label>
        <input type="text" id="dv-custom-name" placeholder="जैसे: कक्षा 12वीं मार्कशीट">
        <label>3. आगे की फ़ोटो (Front) खींचें या चुनें:</label>
        <input type="file" id="dv-front-file" accept="image/*">
        <label>4. पीछे की फ़ोटो (Back - यदि हो):</label>
        <input type="file" id="dv-back-file" accept="image/*">
        <div style="display:flex;gap:8px;align-items:center;margin-top:10px;flex-wrap:wrap;">
          <label style="margin:0;display:flex;align-items:center;gap:4px;">
            <input type="checkbox" id="dv-enhance" checked> साफ़ स्कैन (ऑटो-सुधार)
          </label>
          <select id="dv-rotate" style="width:auto;padding:5px;">
            <option value="0">सीधा (0°)</option>
            <option value="90">घुमाएँ 90°</option>
            <option value="180">घुमाएँ 180°</option>
            <option value="270">घुमाएँ 270°</option>
          </select>
        </div>
        <div style="display:flex;gap:8px;margin-top:12px;">
          <button id="dv-save-doc" class="dv-btn" style="flex:1;background:#16a34a;color:#fff;">✓ सेव करें</button>
          <button id="dv-cancel-doc" class="dv-btn" style="background:#e2e8f0;color:#0f172a;">रद्द करें</button>
        </div>
      </div>
      <div id="dv-list" class="dv-grid"></div>
    </div>
  `;
  document.body.appendChild(modal);

  const listEl = modal.querySelector('#dv-list');
  const formEl = modal.querySelector('#dv-add-form');

  async function renderDocs() {
    const docs = await getAllDocs();
    if (!docs.length) {
      listEl.innerHTML = `<div style="text-align:center;color:#64748b;padding:24px 10px;font-size:14px;">अभी कोई दस्तावेज़ नहीं जोड़ा गया है। ऊपर <strong>📷 नया दस्तावेज़ जोड़ें</strong> दबाकर अपना पहला दस्तावेज़ सेव करें।</div>`;
      return;
    }
    listEl.innerHTML = '';
    docs.sort((a, b) => b.createdAt - a.createdAt).forEach((doc) => {
      let showingBack = false;
      const card = document.createElement('div');
      card.className = 'dv-card';
      card.innerHTML = `
        <div class="dv-card-top">
          <div class="dv-card-title">${doc.icon} ${doc.name}</div>
          <div class="dv-card-size">${doc.sizeLabel}</div>
        </div>
        <div class="dv-img-wrap"><img src="${doc.front}" alt="${doc.name}"></div>
        <div class="dv-actions">
          ${doc.back ? `<button class="dv-btn dv-flip" style="background:#0284c7;color:#fff;">🔄 पीछे देखें</button>` : ''}
          <button class="dv-btn dv-share" style="background:#16a34a;color:#fff;">📤 सीधा शेयर</button>
          <button class="dv-btn dv-dl" style="background:#475569;color:#fff;">⬇️ प्रिंट A4 सेव</button>
          <button class="dv-btn dv-del" style="background:#fee2e2;color:#b91c1c;">🗑️ हटाएँ</button>
        </div>
        <div class="dv-wa-row">
          <input type="tel" maxlength="10" placeholder="दुकानदार का 10 अंकों का नंबर (सेव नहीं होगा)">
          <button class="dv-btn dv-wa-send" style="background:#25D366;color:#fff;">WhatsApp</button>
        </div>
      `;

      const imgEl = card.querySelector('img');
      const flipBtn = card.querySelector('.dv-flip');
      if (flipBtn) {
        flipBtn.onclick = () => {
          showingBack = !showingBack;
          imgEl.src = showingBack ? doc.back : doc.front;
          flipBtn.textContent = showingBack ? '🔄 आगे देखें' : '🔄 पीछे देखें';
        };
      }

      card.querySelector('.dv-dl').onclick = async () => {
        const blob = await createPrintA4Blob(doc);
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${doc.id}_print_A4.jpg`;
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 3000);
      };

      card.querySelector('.dv-share').onclick = async () => {
        const blob = await createPrintA4Blob(doc);
        const file = new File([blob], `${doc.id}_print_A4.jpg`, { type: 'image/jpeg' });
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          navigator.share({ files: [file], title: doc.name }).catch(() => {});
        } else {
          card.querySelector('.dv-dl').click();
          alert('फ़ोटो फ़ोन में सेव हो गई है—अब आप इसे सीधे WhatsApp से भेज सकते हैं।');
        }
      };

      card.querySelector('.dv-wa-send').onclick = async () => {
        const inp = card.querySelector('input');
        const num = inp.value.replace(/\D/g, '');
        if (num.length !== 10) {
          alert('कृपया सही 10 अंकों का मोबाइल नंबर डालें।');
          return;
        }
        const blob = await createPrintA4Blob(doc);
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${doc.id}_print_A4.jpg`;
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 3000);
        inp.value = '';
        window.open(`https://wa.me/91${num}`, '_blank');
      };

      card.querySelector('.dv-del').onclick = async () => {
        if (confirm(`क्या आप "${doc.name}" को हटाना चाहते हैं?`)) {
          await deleteDoc(doc.id);
          renderDocs();
        }
      };

      listEl.appendChild(card);
    });
  }

  fab.onclick = () => {
    const savedPin = localStorage.getItem(PIN_KEY);
    if (savedPin) {
      const entered = prompt('🔒 दस्तावेज़ खोलने के लिए 4 अंकों का पिन डालें:');
      if (entered !== savedPin) {
        if (entered !== null) alert('गलत पिन!');
        return;
      }
    }
    modal.style.display = 'flex';
    renderDocs();
  };

  modal.querySelector('#dv-close-btn').onclick = () => {
    modal.style.display = 'none';
  };

  modal.querySelector('#dv-pin-btn').onclick = () => {
    const cur = localStorage.getItem(PIN_KEY);
    if (cur) {
      if (confirm('पिन लॉक अभी चालू है। क्या आप इसे बंद करना चाहते हैं?')) {
        localStorage.removeItem(PIN_KEY);
        alert('पिन लॉक बंद कर दिया गया है।');
      }
    } else {
      const np = prompt('नया 4 अंकों का पिन सेट करें (जैसे 1234):');
      if (np && /^\d{4}$/.test(np)) {
        localStorage.setItem(PIN_KEY, np);
        alert('4 अंकों का पिन लॉक चालू हो गया है।');
      } else if (np !== null) {
        alert('कृपया ठीक 4 अंक (0-9) ही डालें।');
      }
    }
  };

  modal.querySelector('#dv-toggle-add').onclick = () => {
    formEl.style.display = formEl.style.display === 'block' ? 'none' : 'block';
  };

  modal.querySelector('#dv-cancel-doc').onclick = () => {
    formEl.style.display = 'none';
  };

  modal.querySelector('#dv-save-doc').onclick = async () => {
    const tplId = modal.querySelector('#dv-tpl-select').value;
    const tpl = DOC_TEMPLATES.find((t) => t.id === tplId) || DOC_TEMPLATES[0];
    const customName = modal.querySelector('#dv-custom-name').value.trim();
    const frontFile = modal.querySelector('#dv-front-file').files[0];
    const backFile = modal.querySelector('#dv-back-file').files[0];
    const rotateDeg = parseInt(modal.querySelector('#dv-rotate').value, 10) || 0;
    const enhance = modal.querySelector('#dv-enhance').checked;

    if (!frontFile) {
      alert('कृपया कम से कम आगे (Front) की फ़ोटो चुनें।');
      return;
    }

    const saveBtn = modal.querySelector('#dv-save-doc');
    saveBtn.textContent = 'सेव हो रहा है...';
    saveBtn.disabled = true;

    try {
      const frontData = await processImage(frontFile, tpl.ratio, rotateDeg, enhance);
      const backData = backFile ? await processImage(backFile, tpl.ratio, rotateDeg, enhance) : null;

      await saveDoc({
        id: `${tpl.id}_${Date.now()}`,
        tplId: tpl.id,
        name: customName || tpl.name,
        icon: tpl.icon,
        type: tpl.type,
        sizeLabel: tpl.sizeLabel,
        front: frontData,
        back: backData,
        createdAt: Date.now()
      });

      modal.querySelector('#dv-custom-name').value = '';
      modal.querySelector('#dv-front-file').value = '';
      modal.querySelector('#dv-back-file').value = '';
      formEl.style.display = 'none';
      renderDocs();
    } catch (err) {
      alert('फ़ोटो सेव करने में दिक्कत आई, कृपया दोबारा कोशिश करें।');
    } finally {
      saveBtn.textContent = '✓ सेव करें';
      saveBtn.disabled = false;
    }
  };
})();
