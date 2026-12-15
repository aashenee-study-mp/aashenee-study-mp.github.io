/* ================= AASHENEE PROJECT 2: TEXTBOOK & SCHOOL-ATLAS CARTOGRAPHIC MAP ENGINE ================= */
let _mapStyleTheme = "atlas"; // "atlas" (Authentic Printed Textbook Plate) | "dark"

function toggleMapAtlasTheme() {
  _mapStyleTheme = (_mapStyleTheme === "atlas") ? "dark" : "atlas";
  renderApp();
}

const TEXTBOOK_WORLD_BASE_SVG = `
  <defs>
    <linearGradient id="atlasOceanGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#bce0f5"/>
      <stop offset="50%" stop-color="#d2ecfa"/>
      <stop offset="100%" stop-color="#b5dcf2"/>
    </linearGradient>
    <linearGradient id="atlasLandGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#f5ecd4"/>
      <stop offset="55%" stop-color="#ead9b3"/>
      <stop offset="100%" stop-color="#dfc696"/>
    </linearGradient>
    <filter id="landShadow" x="-2%" y="-2%" width="104%" height="104%">
      <feDropShadow dx="1.2" dy="1.5" stdDeviation="1.4" flood-color="#5b84a6" flood-opacity="0.45"/>
    </filter>
  </defs>

  <!-- Outer Textbook Plate Frame -->
  <rect width="760" height="410" fill="#faf6ec"/>
  <rect x="6" y="6" width="748" height="398" fill="url(#atlasOceanGrad)" stroke="#1e3a5f" stroke-width="2"/>
  <rect x="10" y="10" width="740" height="390" fill="none" stroke="#1e3a5f" stroke-width="0.8"/>

  <!-- Latitude & Longitude Graticule -->
  <g stroke="#6aa3c8" stroke-width="0.65" opacity="0.65">
    <line x1="10" y1="68" x2="750" y2="68" stroke-dasharray="4 3"/>
    <line x1="10" y1="132" x2="750" y2="132" stroke-dasharray="5 3" stroke="#b91c1c" stroke-width="0.85"/>
    <line x1="10" y1="202" x2="750" y2="202" stroke="#b91c1c" stroke-width="1.15"/>
    <line x1="10" y1="272" x2="750" y2="272" stroke-dasharray="5 3" stroke="#b91c1c" stroke-width="0.85"/>
    <line x1="10" y1="336" x2="750" y2="336" stroke-dasharray="4 3"/>
    <line x1="130" y1="10" x2="130" y2="365"/>
    <line x1="255" y1="10" x2="255" y2="365"/>
    <line x1="380" y1="10" x2="380" y2="365" stroke-dasharray="4 3"/>
    <line x1="505" y1="10" x2="505" y2="365"/>
    <line x1="630" y1="10" x2="630" y2="365"/>
  </g>
  <g fill="#7f1d1d" font-size="8.5" font-weight="700">
    <text x="15" y="129">कर्क रेखा 23½°N</text>
    <text x="15" y="199">भूमध्य रेखा 0°</text>
    <text x="15" y="269">मकर रेखा 23½°S</text>
  </g>
  <g fill="#1e3a5f" font-size="8" font-weight="700" text-anchor="middle">
    <text x="130" y="21">120°W</text><text x="255" y="21">60°W</text><text x="380" y="21">0° प्रमुख याम्योत्तर</text><text x="505" y="21">60°E</text><text x="630" y="21">120°E</text>
  </g>

  <!-- Detailed Continents with Textbook Hypsometric Relief -->
  <g fill="url(#atlasLandGrad)" stroke="#5c4730" stroke-width="1.25" filter="url(#landShadow)">
    <!-- North America -->
    <path d="M36,56 L68,46 L108,38 L146,40 L182,48 L210,66 L226,88 L206,108 L184,122 L166,138 L152,154 L162,168 L174,182 L164,190 L146,178 L130,162 L114,146 L94,132 L76,106 L58,86 L34,74 Z"/>
    <!-- Greenland -->
    <path d="M234,24 L276,22 L292,42 L274,62 L248,66 L232,48 Z"/>
    <!-- South America -->
    <path d="M172,194 L198,190 L226,204 L250,224 L258,248 L244,276 L224,308 L208,342 L194,354 L182,340 L178,302 L172,264 L164,230 L160,206 Z"/>
    <!-- Europe -->
    <path d="M328,64 L352,48 L382,40 L414,46 L434,62 L438,84 L418,98 L398,104 L382,114 L366,112 L352,118 L334,114 L330,96 L342,82 Z"/>
    <!-- UK & Ireland -->
    <path d="M318,74 L330,70 L334,88 L320,90 Z"/>
    <!-- Africa -->
    <path d="M332,124 L368,120 L404,124 L430,136 L444,158 L466,176 L454,212 L440,252 L416,298 L394,308 L380,294 L370,254 L356,216 L332,196 L318,166 L322,140 Z"/>
    <!-- Madagascar -->
    <path d="M454,246 L466,244 L462,276 L450,274 Z"/>
    <!-- Asia -->
    <path d="M432,48 L488,36 L556,36 L624,42 L684,54 L708,74 L686,94 L662,106 L644,132 L624,156 L596,174 L576,162 L560,190 L544,202 L530,196 L516,164 L494,156 L472,168 L446,154 L434,130 L436,96 Z"/>
    <!-- Japan -->
    <path d="M656,104 L668,100 L672,126 L656,134 Z"/>
    <!-- Indonesia / SE Asia -->
    <path d="M578,196 L616,202 L614,214 L576,208 Z"/>
    <path d="M624,198 L658,204 L656,216 L622,210 Z"/>
    <!-- Australia -->
    <path d="M598,246 L646,238 L684,256 L690,292 L662,318 L616,314 L592,286 Z"/>
    <!-- New Zealand -->
    <path d="M710,304 L724,298 L726,326 L710,330 Z"/>
  </g>

  <!-- Subtle Green Plains & Brown Highland Tints (Like Real School Atlas) -->
  <g opacity="0.45" pointer-events="none">
    <ellipse cx="145" cy="96" rx="34" ry="20" fill="#a3c987"/>
    <ellipse cx="204" cy="236" rx="24" ry="26" fill="#9bc47d"/>
    <ellipse cx="385" cy="80" rx="34" ry="16" fill="#a3c987"/>
    <ellipse cx="520" cy="76" rx="54" ry="18" fill="#a3c987"/>
    <ellipse cx="565" cy="126" rx="36" ry="18" fill="#c79c63"/>
    <ellipse cx="94" cy="92" rx="14" ry="28" fill="#c79c63"/>
    <ellipse cx="186" cy="264" rx="10" ry="44" fill="#c79c63"/>
  </g>

  <!-- International & Regional Dashed Borders -->
  <g stroke="#7c5c3e" stroke-width="0.8" stroke-dasharray="3 2" fill="none" opacity="0.7">
    <line x1="74" y1="82" x2="188" y2="82"/>
    <line x1="94" y1="126" x2="148" y2="132"/>
    <line x1="436" y1="92" x2="536" y2="96"/>
    <line x1="518" y1="142" x2="564" y2="144"/>
  </g>

  <!-- Major World Rivers (Blue) -->
  <g stroke="#2563eb" stroke-width="1.15" fill="none" opacity="0.8">
    <path d="M184,224 Q206,228 228,222"/>
    <path d="M398,126 Q400,154 396,184"/>
    <path d="M572,126 Q604,132 634,130"/>
    <path d="M524,156 Q544,162 560,164"/>
  </g>

  <!-- Ocean Names (Classic Italic Atlas Blue) -->
  <g fill="#1d4ed8" font-size="11.5" font-weight="800" font-style="italic" text-anchor="middle" opacity="0.78">
    <text x="64" y="232">प्रशांत</text>
    <text x="64" y="246">महासागर</text>
    <text x="276" y="156">अटलांटिक</text>
    <text x="276" y="170">महासागर</text>
    <text x="515" y="246">हिंद महासागर</text>
    <text x="716" y="182">प्रशांत</text>
    <text x="716" y="196">महासागर</text>
  </g>

  <!-- Classic Atlas Compass & Scale -->
  <g transform="translate(722,42)">
    <circle r="17" fill="#faf6ec" stroke="#1e3a5f" stroke-width="1.3"/>
    <polygon points="0,-13 4,0 0,-3 -4,0" fill="#b91c1c"/>
    <polygon points="0,13 4,0 0,3 -4,0" fill="#475569"/>
    <text x="0" y="-14.5" text-anchor="middle" fill="#1e3a5f" font-size="8" font-weight="900">N</text>
  </g>
`;

const TEXTBOOK_INDIA_BASE_SVG = `
  <defs>
    <linearGradient id="indSeaGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#bfe3f7"/>
      <stop offset="100%" stop-color="#9fd0ec"/>
    </linearGradient>
    <linearGradient id="indTerrainGrad" x1="20%" y1="0%" x2="80%" y2="100%">
      <stop offset="0%" stop-color="#d4b483"/>
      <stop offset="28%" stop-color="#cde4b5"/>
      <stop offset="62%" stop-color="#f3e1b6"/>
      <stop offset="100%" stop-color="#e5cb98"/>
    </linearGradient>
    <filter id="indDrop" x="-3%" y="-3%" width="106%" height="106%">
      <feDropShadow dx="1.5" dy="2" stdDeviation="2" flood-color="#4a779d" flood-opacity="0.45"/>
    </filter>
  </defs>

  <!-- Classic Printed Textbook Map Frame -->
  <rect width="580" height="545" fill="#faf6ec"/>
  <rect x="6" y="6" width="568" height="533" fill="url(#indSeaGrad)" stroke="#1e3a5f" stroke-width="2.2"/>
  <rect x="10" y="10" width="560" height="525" fill="none" stroke="#1e3a5f" stroke-width="0.8"/>

  <!-- Latitude / Longitude Grid with Textbook Degree Labels -->
  <g stroke="#5b9bd5" stroke-width="0.7" opacity="0.65">
    <line x1="10" y1="95" x2="570" y2="95"/>
    <line x1="10" y1="175" x2="570" y2="175"/>
    <line x1="10" y1="255" x2="570" y2="255" stroke="#b91c1c" stroke-width="1.25" stroke-dasharray="6 3"/>
    <line x1="10" y1="335" x2="570" y2="335"/>
    <line x1="10" y1="415" x2="570" y2="415"/>
    <line x1="130" y1="10" x2="130" y2="485"/>
    <line x1="215" y1="10" x2="215" y2="485"/>
    <line x1="300" y1="10" x2="300" y2="485" stroke-dasharray="4 3"/>
    <line x1="385" y1="10" x2="385" y2="485"/>
    <line x1="470" y1="10" x2="470" y2="485"/>
  </g>
  <text x="15" y="250" fill="#991b1b" font-size="9.5" font-weight="800">कर्क रेखा (23°30'N)</text>
  <g fill="#1e3a5f" font-size="8" font-weight="700" text-anchor="middle">
    <text x="130" y="21">72°E</text><text x="215" y="21">76°E</text><text x="300" y="21">82°30'E (IST)</text><text x="385" y="21">88°E</text><text x="470" y="21">92°E</text>
  </g>

  <!-- Neighboring Landmasses (Muted Buff) -->
  <path d="M10,10 L196,10 L196,26 L184,50 L172,78 L176,104 L162,130 L138,152 L118,176 L128,200 L112,218 L98,236 L10,236 Z" fill="#e9e2d0" stroke="#94a3b8" stroke-width="1"/>
  <path d="M248,38 L266,52 L264,74 L248,88 L262,106 L284,122 L300,138 L334,154 L366,160 L388,158 L404,148 L414,158 L442,150 L474,132 L500,142 L570,142 L570,10 L222,10 L222,22 Z" fill="#e9e2d0" stroke="#94a3b8" stroke-width="1"/>
  <text x="72" y="135" fill="#64748b" font-size="10" font-weight="700">पाकिस्तान</text>
  <text x="380" y="88" fill="#64748b" font-size="11" font-weight="700">चीन (तिब्बत)</text>
  <text x="330" y="146" fill="#64748b" font-size="9" font-weight="700">नेपाल</text>
  <text x="526" y="216" fill="#64748b" font-size="9.5" font-weight="700">म्यांमार</text>

  <!-- India Main Political & Physical Silhouette -->
  <path d="M196,26 L222,22 L248,38 L266,52 L264,74 L248,88 L262,106 L284,122 L300,138 L334,154 L366,160 L388,158 L404,148 L414,158 L442,150 L474,132 L500,142 L512,162 L494,186 L484,210 L470,226 L458,218 L452,204 L436,210 L424,196 L402,194 L394,218 L398,242 L384,258 L368,268 L354,288 L338,312 L308,338 L286,360 L272,388 L268,424 L254,462 L238,488 L224,496 L210,482 L196,442 L182,398 L168,354 L158,312 L148,284 L132,292 L108,284 L96,262 L114,250 L98,236 L112,218 L128,200 L118,176 L138,152 L162,130 L176,104 L172,78 L184,50 Z" fill="url(#indTerrainGrad)" stroke="#7f1d1d" stroke-width="2" filter="url(#indDrop)"/>

  <!-- Internal State Boundaries (Textbook Dotted Political Lines) -->
  <g stroke="#854d0e" stroke-width="0.85" stroke-dasharray="3 2" fill="none" opacity="0.68">
    <path d="M180,82 L246,86"/>
    <path d="M174,112 L234,116 L246,144"/>
    <path d="M138,152 L214,154 L224,186 L186,216 L142,218"/>
    <path d="M224,152 L276,158 L328,176 L342,216 L284,224 L236,204"/>
    <path d="M196,218 L296,222 L306,264 L268,286 L192,276 L176,244 Z"/>
    <path d="M336,192 L384,194 L388,244 L344,248 Z"/>
    <path d="M306,248 L346,250 L338,308 L296,304 Z"/>
    <path d="M164,284 L268,286 L256,348 L174,352 Z"/>
    <path d="M182,354 L236,352 L234,424 L196,422 Z"/>
    <path d="M236,346 L306,338 L284,394 L236,396 Z"/>
    <path d="M234,396 L276,396 L254,462 L226,462 Z"/>
    <path d="M196,424 L222,424 L224,486 L208,476 Z"/>
  </g>

  <!-- Major Indian Rivers (Blue Cartographic Lines) -->
  <g stroke="#1d4ed8" stroke-width="1.35" fill="none" opacity="0.82">
    <!-- Ganga & Yamuna -->
    <path d="M248,118 Q284,166 334,204 Q374,222 396,246"/>
    <path d="M238,124 Q256,168 308,204"/>
    <!-- Brahmaputra -->
    <path d="M494,154 Q456,174 422,184 L406,216"/>
    <!-- Narmada & Tapi -->
    <path d="M278,256 Q226,264 162,268"/>
    <!-- Godavari & Krishna -->
    <path d="M184,306 Q248,318 304,334"/>
    <path d="M180,344 Q236,354 286,362"/>
  </g>

  <!-- Sri Lanka -->
  <path d="M262,480 Q276,478 280,496 Q276,514 262,512 Q254,498 262,480 Z" fill="#e9e2d0" stroke="#64748b" stroke-width="1.2"/>
  <!-- Lakshadweep & Andaman-Nicobar -->
  <g fill="#2563eb" opacity="0.85">
    <circle cx="136" cy="434" r="2.6"/><circle cx="144" cy="446" r="2.6"/><circle cx="140" cy="460" r="2.2"/>
    <ellipse cx="446" cy="394" rx="4.2" ry="12"/><ellipse cx="450" cy="420" rx="3.6" ry="10"/><ellipse cx="456" cy="446" rx="3.2" ry="8"/>
  </g>

  <!-- Sea & Ocean Labels (Classic Atlas Blue) -->
  <g fill="#1d4ed8" font-size="12.5" font-weight="800" font-style="italic" text-anchor="middle" opacity="0.82">
    <text x="86" y="384">अरब सागर</text>
    <text x="386" y="384">बंगाल की खाड़ी</text>
    <text x="234" y="528">हिंद महासागर</text>
  </g>
  <text x="132" y="474" fill="#1e3a5f" font-size="9" font-weight="700" text-anchor="middle">लक्षद्वीप</text>
  <text x="454" y="470" fill="#1e3a5f" font-size="9" font-weight="700" text-anchor="middle">अंडमान-निकोबार</text>

  <!-- Classic Atlas Compass & Scale Bar -->
  <g transform="translate(534,42)">
    <circle r="19" fill="#faf6ec" stroke="#1e3a5f" stroke-width="1.4"/>
    <polygon points="0,-13 4.5,0 0,-3.5 -4.5,0" fill="#b91c1c"/>
    <polygon points="0,13 4.5,0 0,3.5 -4.5,0" fill="#475569"/>
    <text x="0" y="-15.5" text-anchor="middle" fill="#1e3a5f" font-size="8.5" font-weight="900">उत्तर</text>
  </g>
  <g transform="translate(22,462)">
    <rect x="0" y="0" width="84" height="16" rx="3" fill="rgba(250,246,236,0.9)" stroke="#1e3a5f" stroke-width="0.9"/>
    <rect x="6" y="4" width="36" height="4" fill="#1e3a5f"/><rect x="42" y="4" width="36" height="4" fill="#fff" stroke="#1e3a5f" stroke-width="0.7"/>
    <text x="6" y="14" fill="#1e3a5f" font-size="7" font-weight="800">0</text>
    <text x="42" y="14" fill="#1e3a5f" font-size="7" font-weight="800" text-anchor="middle">250</text>
    <text x="78" y="14" fill="#1e3a5f" font-size="7" font-weight="800" text-anchor="end">500 km</text>
  </g>
`;

function renderWorldMapSVG(opts) {
  const isAtlas = (_mapStyleTheme !== "dark");
  const baseSvg = isAtlas ? TEXTBOOK_WORLD_BASE_SVG : WORLD_CONTINENTS_SVG;
  const labelFill = isAtlas ? "#0f172a" : "#f8fafc";
  const labelStroke = isAtlas ? "#faf6ec" : "#050811";
  const legendBg = isAtlas ? "rgba(250,246,236,0.95)" : "rgba(5,8,17,0.88)";
  const legendStroke = isAtlas ? "#1e3a5f" : "#1e2d4d";
  const legendTxt = isAtlas ? "#0f172a" : "#e2e8f0";

  const zones = (opts.zones || []).map(z =>
    `<ellipse cx="${z.x}" cy="${z.y}" rx="${z.rx}" ry="${z.ry}" fill="${z.color}" opacity="${z.op || 0.36}" stroke="${z.stroke || z.color}" stroke-width="1.3"/>`
  ).join("");
  const routes = (opts.routes || []).map(r =>
    `<path d="${r.d}" fill="none" stroke="${r.color || '#dc2626'}" stroke-width="${r.w || 3}" stroke-dasharray="${r.dash || ''}" stroke-linecap="round"/>`
  ).join("");
  const pins = (opts.pins || []).map(p => {
    const col = p.color || "#dc2626";
    const dx = p.dx || 0;
    const dy = p.dy || -10;
    const anchor = p.anchor || "middle";
    return `
      <g>
        <circle cx="${p.x}" cy="${p.y}" r="8" fill="${col}" opacity="0.26"/>
        <circle cx="${p.x}" cy="${p.y}" r="4.4" fill="${col}" stroke="${isAtlas ? '#ffffff' : '#ffffff'}" stroke-width="1.4"/>
        <text x="${p.x + dx}" y="${p.y + dy}" fill="${labelFill}" font-size="10.5" font-weight="800" text-anchor="${anchor}" paint-order="stroke" stroke="${labelStroke}" stroke-width="3.2">${p.label}</text>
      </g>
    `;
  }).join("");
  const legend = (opts.legend || []).map((l, i) => `
    <g transform="translate(${16 + i * 240}, 392)">
      <circle cx="5" cy="-4" r="5" fill="${l.color}"/>
      <text x="15" y="0" fill="${legendTxt}" font-size="10.5" font-weight="800">${l.text}</text>
    </g>
  `).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 410" style="width:100%;height:auto;display:block;border-radius:10px;">
    ${baseSvg}${zones}${routes}${pins}
    ${legend ? `<rect x="10" y="373" width="740" height="27" rx="5" fill="${legendBg}" stroke="${legendStroke}" stroke-width="1"/>${legend}` : ""}
  </svg>`;
}

function renderIndiaMapSVG(opts) {
  const isAtlas = (_mapStyleTheme !== "dark");
  const baseSvg = isAtlas ? TEXTBOOK_INDIA_BASE_SVG : INDIA_BASE_SVG;
  const labelFill = isAtlas ? "#0f172a" : "#f8fafc";
  const labelStroke = isAtlas ? "#faf6ec" : "#050811";
  const legendBg = isAtlas ? "rgba(250,246,236,0.95)" : "rgba(5,8,17,0.9)";
  const legendStroke = isAtlas ? "#1e3a5f" : "#1e2d4d";
  const legendTxt = isAtlas ? "#0f172a" : "#e2e8f0";

  const zones = (opts.zones || []).map(z =>
    `<ellipse cx="${z.x}" cy="${z.y}" rx="${z.rx}" ry="${z.ry}" fill="${z.color}" opacity="${z.op || 0.36}" stroke="${z.stroke || z.color}" stroke-width="1.3"/>`
  ).join("");
  const routes = (opts.routes || []).map(r =>
    `<path d="${r.d}" fill="none" stroke="${r.color || '#dc2626'}" stroke-width="${r.w || 3.2}" stroke-dasharray="${r.dash || ''}" stroke-linecap="round"/>`
  ).join("");
  const pins = (opts.pins || []).map(p => {
    const col = p.color || "#dc2626";
    const dx = p.dx || 0;
    const dy = p.dy || -10;
    const anchor = p.anchor || "middle";
    return `
      <g>
        <circle cx="${p.x}" cy="${p.y}" r="8.5" fill="${col}" opacity="0.26"/>
        <circle cx="${p.x}" cy="${p.y}" r="4.6" fill="${col}" stroke="#ffffff" stroke-width="1.5"/>
        <text x="${p.x + dx}" y="${p.y + dy}" fill="${labelFill}" font-size="11" font-weight="800" text-anchor="${anchor}" paint-order="stroke" stroke="${labelStroke}" stroke-width="3.4">${p.label}</text>
      </g>
    `;
  }).join("");
  const legend = (opts.legend || []).map((l, i) => `
    <g transform="translate(${16 + (i % 2) * 276}, ${504 + Math.floor(i / 2) * 18})">
      <circle cx="5" cy="-4" r="5" fill="${l.color}"/>
      <text x="15" y="0" fill="${legendTxt}" font-size="10.5" font-weight="800">${l.text}</text>
    </g>
  `).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 580 545" style="width:100%;max-height:470px;height:auto;display:block;margin:0 auto;border-radius:10px;">
    ${baseSvg}${zones}${routes}${pins}
    ${legend ? `<rect x="10" y="487" width="560" height="48" rx="5" fill="${legendBg}" stroke="${legendStroke}" stroke-width="1"/>${legend}` : ""}
  </svg>`;
}

// Interactive Zoom Controls inside Figure Lightbox Modal
let _figZoomLevel = 1;
function adjustFigureModalZoom(delta) {
  if (delta === 0) _figZoomLevel = 1;
  else _figZoomLevel = Math.max(1, Math.min(3.0, Number((_figZoomLevel + delta).toFixed(2))));
  const inner = document.getElementById("figZoomInnerStage");
  const lbl = document.getElementById("figZoomPctLbl");
  if (inner) {
    inner.style.width = Math.round(_figZoomLevel * 100) + "%";
  }
  if (lbl) lbl.textContent = Math.round(_figZoomLevel * 100) + "%";
}

function openFigureZoom(figId) {
  const f = ACTIVE_FIGURE_CACHE[figId];
  if (!f) return;
  _figZoomLevel = 1;
  const box = document.getElementById("figureZoomBox");
  box.innerHTML = `
    <div class="flex-between mb-12" style="border-bottom:1px solid var(--border);padding-bottom:10px;">
      <div>
        <span class="badge badge-amber">${esc(f.badge)}</span>
        <div style="font-size:15.5px;font-weight:800;color:#fff;margin-top:4px;">${esc(f.title)}</div>
      </div>
      <div class="flex-row">
        <button type="button" class="btn" style="padding:5px 9px;font-size:12px;" onclick="adjustFigureModalZoom(-0.35)">➖</button>
        <span id="figZoomPctLbl" style="font-size:12px;font-weight:800;color:#fcd34d;min-width:42px;text-align:center;">100%</span>
        <button type="button" class="btn" style="padding:5px 9px;font-size:12px;" onclick="adjustFigureModalZoom(0.35)">➕ ज़ूम</button>
        <button type="button" class="btn btn-green" style="padding:5px 10px;font-size:12px;" onclick="downloadFigurePNG('${figId}')">⬇️ PNG</button>
        <button type="button" class="btn btn-danger" style="padding:5px 10px;font-size:12px;" onclick="closeFigureZoom()">✕</button>
      </div>
    </div>
    <div style="background:#050a16;border:1px solid var(--border);border-radius:12px;padding:6px;overflow:auto;max-height:70vh;-webkit-overflow-scrolling:touch;">
      <div id="figZoomInnerStage" style="width:100%;transition:width 0.16s ease;">
        ${f.svg}
      </div>
    </div>
    <div style="font-size:12.5px;color:#cbd5e1;margin-top:8px;">📌 ${esc(f.caption)} (अधिक ज़ूम करने के लिए ऊपर ➕ ज़ूम दबाएँ और उँगली से सरकाकर देखें)</div>
  `;
  document.getElementById("figureZoomModal").classList.add("open");
}
