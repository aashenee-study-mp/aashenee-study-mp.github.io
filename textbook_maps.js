/* ================= AASHENEE v4.3: AUTHENTIC BOOK-COLOR CARTOGRAPHIC ENGINE & 20x SMOOTH ZOOM ================= */
let _mapStyleTheme = "atlas"; // "atlas" (Authentic Printed Book Color) | "dark"

function toggleMapAtlasTheme() {
  _mapStyleTheme = (_mapStyleTheme === "atlas") ? "dark" : "atlas";
  renderApp();
}

const TEXTBOOK_WORLD_BASE_SVG = `
  <defs>
    <linearGradient id="atlasOceanGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#c6e3f2"/>
      <stop offset="50%" stop-color="#daeffa"/>
      <stop offset="100%" stop-color="#bedff0"/>
    </linearGradient>
    <linearGradient id="atlasLandGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#f7efda"/>
      <stop offset="55%" stop-color="#ecddb8"/>
      <stop offset="100%" stop-color="#e0c99b"/>
    </linearGradient>
    <filter id="landShadow" x="-2%" y="-2%" width="104%" height="104%">
      <feDropShadow dx="1.2" dy="1.5" stdDeviation="1.4" flood-color="#5b84a6" flood-opacity="0.45"/>
    </filter>
  </defs>

  <!-- Outer Textbook Plate Frame -->
  <rect width="760" height="410" fill="#faf5e8"/>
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
    <path d="M36,56 L68,46 L108,38 L146,40 L182,48 L210,66 L226,88 L206,108 L184,122 L166,138 L152,154 L162,168 L174,182 L164,190 L146,178 L130,162 L114,146 L94,132 L76,106 L58,86 L34,74 Z"/>
    <path d="M234,24 L276,22 L292,42 L274,62 L248,66 L232,48 Z"/>
    <path d="M172,194 L198,190 L226,204 L250,224 L258,248 L244,276 L224,308 L208,342 L194,354 L182,340 L178,302 L172,264 L164,230 L160,206 Z"/>
    <path d="M328,64 L352,48 L382,40 L414,46 L434,62 L438,84 L418,98 L398,104 L382,114 L366,112 L352,118 L334,114 L330,96 L342,82 Z"/>
    <path d="M318,74 L330,70 L334,88 L320,90 Z"/>
    <path d="M332,124 L368,120 L404,124 L430,136 L444,158 L466,176 L454,212 L440,252 L416,298 L394,308 L380,294 L370,254 L356,216 L332,196 L318,166 L322,140 Z"/>
    <path d="M454,246 L466,244 L462,276 L450,274 Z"/>
    <path d="M432,48 L488,36 L556,36 L624,42 L684,54 L708,74 L686,94 L662,106 L644,132 L624,156 L596,174 L576,162 L560,190 L544,202 L530,196 L516,164 L494,156 L472,168 L446,154 L434,130 L436,96 Z"/>
    <path d="M656,104 L668,100 L672,126 L656,134 Z"/>
    <path d="M578,196 L616,202 L614,214 L576,208 Z"/>
    <path d="M624,198 L658,204 L656,216 L622,210 Z"/>
    <path d="M598,246 L646,238 L684,256 L690,292 L662,318 L616,314 L592,286 Z"/>
    <path d="M710,304 L724,298 L726,326 L710,330 Z"/>
  </g>

  <g opacity="0.45" pointer-events="none">
    <ellipse cx="145" cy="96" rx="34" ry="20" fill="#a3c987"/>
    <ellipse cx="204" cy="236" rx="24" ry="26" fill="#9bc47d"/>
    <ellipse cx="385" cy="80" rx="34" ry="16" fill="#a3c987"/>
    <ellipse cx="520" cy="76" rx="54" ry="18" fill="#a3c987"/>
    <ellipse cx="565" cy="126" rx="36" ry="18" fill="#c79c63"/>
    <ellipse cx="94" cy="92" rx="14" ry="28" fill="#c79c63"/>
    <ellipse cx="186" cy="264" rx="10" ry="44" fill="#c79c63"/>
  </g>

  <g stroke="#7c5c3e" stroke-width="0.8" stroke-dasharray="3 2" fill="none" opacity="0.7">
    <line x1="74" y1="82" x2="188" y2="82"/>
    <line x1="94" y1="126" x2="148" y2="132"/>
    <line x1="436" y1="92" x2="536" y2="96"/>
    <line x1="518" y1="142" x2="564" y2="144"/>
  </g>

  <g stroke="#2563eb" stroke-width="1.15" fill="none" opacity="0.8">
    <path d="M184,224 Q206,228 228,222"/>
    <path d="M398,126 Q400,154 396,184"/>
    <path d="M572,126 Q604,132 634,130"/>
    <path d="M524,156 Q544,162 560,164"/>
  </g>

  <g fill="#1d4ed8" font-size="11.5" font-weight="800" font-style="italic" text-anchor="middle" opacity="0.78">
    <text x="64" y="232">प्रशांत</text>
    <text x="64" y="246">महासागर</text>
    <text x="276" y="156">अटलांटिक</text>
    <text x="276" y="170">महासागर</text>
    <text x="515" y="246">हिंद महासागर</text>
    <text x="716" y="182">प्रशांत</text>
    <text x="716" y="196">महासागर</text>
  </g>

  <g transform="translate(722,42)">
    <circle r="17" fill="#faf5e8" stroke="#1e3a5f" stroke-width="1.3"/>
    <polygon points="0,-13 4,0 0,-3 -4,0" fill="#b91c1c"/>
    <polygon points="0,13 4,0 0,3 -4,0" fill="#475569"/>
    <text x="0" y="-14.5" text-anchor="middle" fill="#1e3a5f" font-size="8" font-weight="900">N</text>
  </g>
`;

const TEXTBOOK_INDIA_BASE_SVG = `
  <defs>
    <linearGradient id="indSeaGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#c3e4f6"/>
      <stop offset="100%" stop-color="#a5d2ec"/>
    </linearGradient>
    <linearGradient id="indTerrainGrad" x1="20%" y1="0%" x2="80%" y2="100%">
      <stop offset="0%" stop-color="#d8ba8b"/>
      <stop offset="28%" stop-color="#d2e6bc"/>
      <stop offset="62%" stop-color="#f5e5be"/>
      <stop offset="100%" stop-color="#e8d09f"/>
    </linearGradient>
    <filter id="indDrop" x="-3%" y="-3%" width="106%" height="106%">
      <feDropShadow dx="1.5" dy="2" stdDeviation="2" flood-color="#4a779d" flood-opacity="0.45"/>
    </filter>
  </defs>

  <rect width="580" height="545" fill="#faf5e8"/>
  <rect x="6" y="6" width="568" height="533" fill="url(#indSeaGrad)" stroke="#1e3a5f" stroke-width="2.2"/>
  <rect x="10" y="10" width="560" height="525" fill="none" stroke="#1e3a5f" stroke-width="0.8"/>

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

  <path d="M10,10 L196,10 L196,26 L184,50 L172,78 L176,104 L162,130 L138,152 L118,176 L128,200 L112,218 L98,236 L10,236 Z" fill="#ebe4d2" stroke="#94a3b8" stroke-width="1"/>
  <path d="M248,38 L266,52 L264,74 L248,88 L262,106 L284,122 L300,138 L334,154 L366,160 L388,158 L404,148 L414,158 L442,150 L474,132 L500,142 L570,142 L570,10 L222,10 L222,22 Z" fill="#ebe4d2" stroke="#94a3b8" stroke-width="1"/>
  <text x="72" y="135" fill="#64748b" font-size="10" font-weight="700">पाकिस्तान</text>
  <text x="380" y="88" fill="#64748b" font-size="11" font-weight="700">चीन (तिब्बत)</text>
  <text x="330" y="146" fill="#64748b" font-size="9" font-weight="700">नेपाल</text>
  <text x="526" y="216" fill="#64748b" font-size="9.5" font-weight="700">म्यांमार</text>

  <path d="M196,26 L222,22 L248,38 L266,52 L264,74 L248,88 L262,106 L284,122 L300,138 L334,154 L366,160 L388,158 L404,148 L414,158 L442,150 L474,132 L500,142 L512,162 L494,186 L484,210 L470,226 L458,218 L452,204 L436,210 L424,196 L402,194 L394,218 L398,242 L384,258 L368,268 L354,288 L338,312 L308,338 L286,360 L272,388 L268,424 L254,462 L238,488 L224,496 L210,482 L196,442 L182,398 L168,354 L158,312 L148,284 L132,292 L108,284 L96,262 L114,250 L98,236 L112,218 L128,200 L118,176 L138,152 L162,130 L176,104 L172,78 L184,50 Z" fill="url(#indTerrainGrad)" stroke="#7f1d1d" stroke-width="2" filter="url(#indDrop)"/>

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

  <g stroke="#1d4ed8" stroke-width="1.35" fill="none" opacity="0.82">
    <path d="M248,118 Q284,166 334,204 Q374,222 396,246"/>
    <path d="M238,124 Q256,168 308,204"/>
    <path d="M494,154 Q456,174 422,184 L406,216"/>
    <path d="M278,256 Q226,264 162,268"/>
    <path d="M184,306 Q248,318 304,334"/>
    <path d="M180,344 Q236,354 286,362"/>
  </g>

  <path d="M262,480 Q276,478 280,496 Q276,514 262,512 Q254,498 262,480 Z" fill="#ebe4d2" stroke="#64748b" stroke-width="1.2"/>
  <g fill="#2563eb" opacity="0.85">
    <circle cx="136" cy="434" r="2.6"/><circle cx="144" cy="446" r="2.6"/><circle cx="140" cy="460" r="2.2"/>
    <ellipse cx="446" cy="394" rx="4.2" ry="12"/><ellipse cx="450" cy="420" rx="3.6" ry="10"/><ellipse cx="456" cy="446" rx="3.2" ry="8"/>
  </g>

  <g fill="#1d4ed8" font-size="12.5" font-weight="800" font-style="italic" text-anchor="middle" opacity="0.82">
    <text x="86" y="384">अरब सागर</text>
    <text x="386" y="384">बंगाल की खाड़ी</text>
    <text x="234" y="528">हिंद महासागर</text>
  </g>
  <text x="132" y="474" fill="#1e3a5f" font-size="9" font-weight="700" text-anchor="middle">लक्षद्वीप</text>
  <text x="454" y="470" fill="#1e3a5f" font-size="9" font-weight="700" text-anchor="middle">अंडमान-निकोबार</text>

  <g transform="translate(534,42)">
    <circle r="19" fill="#faf5e8" stroke="#1e3a5f" stroke-width="1.4"/>
    <polygon points="0,-13 4.5,0 0,-3.5 -4.5,0" fill="#b91c1c"/>
    <polygon points="0,13 4.5,0 0,3.5 -4.5,0" fill="#475569"/>
    <text x="0" y="-15.5" text-anchor="middle" fill="#1e3a5f" font-size="8.5" font-weight="900">उत्तर</text>
  </g>
  <g transform="translate(22,462)">
    <rect x="0" y="0" width="84" height="16" rx="3" fill="rgba(250,245,232,0.92)" stroke="#1e3a5f" stroke-width="0.9"/>
    <rect x="6" y="4" width="36" height="4" fill="#1e3a5f"/><rect x="42" y="4" width="36" height="4" fill="#fff" stroke="#1e3a5f" stroke-width="0.7"/>
    <text x="6" y="14" fill="#1e3a5f" font-size="7" font-weight="800">0</text>
    <text x="42" y="14" fill="#1e3a5f" font-size="7" font-weight="800" text-anchor="middle">250</text>
    <text x="78" y="14" fill="#1e3a5f" font-size="7" font-weight="800" text-anchor="end">500 km</text>
  </g>
`;

/* =====================================================================================
   AUTHENTIC PRINTED TEXTBOOK PLATES: FIG 11-12 & FIG 11-13 (ISOHYET INTERPOLATION MAPS)
   Exact textbook paper tone, dark-ink cartography & razor-sharp vector data at 20x zoom!
   ===================================================================================== */
const INDIA_TEXTBOOK_RAINFALL_BASE = `
  <rect width="620" height="720" fill="#f6f0dc"/>
  <rect x="10" y="10" width="600" height="700" fill="#f9f4e4" stroke="#2c261f" stroke-width="2"/>
  <rect x="14" y="14" width="592" height="692" fill="none" stroke="#52483c" stroke-width="0.7"/>
  <!-- Subtle Textbook Sea Water Wash -->
  <path d="M14,280 L145,280 L165,330 L215,585 L270,635 L485,635 L606,330 L606,706 L14,706 Z" fill="#e6eff2" opacity="0.55"/>
  <!-- Tropic of Cancer (कर्क रेखा) -->
  <path d="M14,322 Q310,336 606,304" fill="none" stroke="#5c4b3a" stroke-width="0.9" stroke-dasharray="6 4"/>
  <text x="536" y="302" fill="#3b3228" font-size="10.5" font-weight="700">कर्क रेखा</text>
  <!-- Neighboring Borders (Textbook Dashed Line) -->
  <g stroke="#5c5347" stroke-width="1" stroke-dasharray="5 2 1.5 2" fill="none">
    <path d="M14,256 L108,266"/>
    <path d="M294,162 Q358,196 416,204"/>
    <path d="M416,204 L452,202"/>
    <path d="M438,242 L442,276 L466,286 L482,258"/>
    <path d="M542,226 L532,292 L508,334"/>
  </g>
  <!-- India Main Coastline & Political Outline (Printed Book Ink) -->
  <path d="M176,42 L206,34 L242,48 L272,62 L286,86 L268,104 L288,128 L302,156 L336,174 L378,194 L406,198 L422,188 L434,202 L462,194 L498,170 L534,178 L552,204 L536,232 L522,262 L506,294 L492,282 L486,260 L468,268 L454,248 L432,244 L424,274 L434,304 L416,326 L396,344 L378,374 L354,408 L314,442 L292,474 L278,512 L274,552 L254,598 L236,632 L218,640 L200,620 L184,568 L168,512 L152,456 L140,404 L130,368 L112,378 L84,368 L68,342 L90,328 L72,312 L88,288 L108,264 L96,236 L120,206 L148,176 L166,144 L160,112 L170,74 Z" fill="#f3ebd3" stroke="#231f1b" stroke-width="1.6"/>
  <!-- Sri Lanka -->
  <path d="M264,616 Q282,614 288,638 Q282,664 264,662 Q254,644 264,616 Z" fill="#efe6cc" stroke="#3c352d" stroke-width="1.2"/>
  <text x="271" y="644" fill="#2c261f" font-size="9.5" font-weight="700" text-anchor="middle">श्रीलंका</text>
  <!-- Lakshadweep & Andaman-Nicobar -->
  <g fill="#423a31" stroke="#2c261f" stroke-width="0.6">
    <circle cx="116" cy="548" r="2.2"/><circle cx="126" cy="564" r="2.2"/><circle cx="122" cy="582" r="2"/><circle cx="130" cy="596" r="1.8"/>
    <ellipse cx="478" cy="488" rx="3.5" ry="11"/><ellipse cx="481" cy="516" rx="3.2" ry="12"/><ellipse cx="484" cy="546" rx="2.8" ry="10"/><ellipse cx="490" cy="584" rx="2.8" ry="9"/><ellipse cx="496" cy="608" rx="3" ry="8"/>
  </g>
  <!-- Classic Textbook Geographic Labels -->
  <g fill="#2e2822" font-weight="700">
    <text x="58" y="182" font-size="13">पाकिस्तान</text>
    <text x="412" y="130" font-size="13">चीन</text>
    <text x="360" y="166" font-size="11">तिब्बत</text>
    <text x="366" y="216" font-size="10">नेपाल</text>
    <text x="448" y="212" font-size="9.5">भूटान</text>
    <text x="446" y="274" font-size="10">बांग्लादेश</text>
    <text x="536" y="346" font-size="11.5">म्यांमार (बर्मा)</text>
    <text x="72" y="454" font-size="13" font-style="italic" fill="#1e496b">अरब सागर</text>
    <text x="364" y="454" font-size="13" font-style="italic" fill="#1e496b">बंगाल की खाड़ी</text>
    <text x="196" y="688" font-size="14" font-weight="800" fill="#1e496b">हिन्द महासागर</text>
    <text x="94" y="566" font-size="9.5" transform="rotate(66 94,566)">लक्षद्वीप (भारत)</text>
    <text x="454" y="520" font-size="9.5" transform="rotate(86 454,520)">अंडमान और निकोबार द्वीप समूह (भारत)</text>
  </g>
  <!-- Textbook Scale Bar (पैमाना 100 0 100 200 300 400 km) -->
  <g transform="translate(362,642)">
    <text x="68" y="-8" fill="#231f1b" font-size="11" font-weight="800" text-anchor="middle">पैमाना</text>
    <rect x="0" y="0" width="136" height="8" fill="#faf5e8" stroke="#231f1b" stroke-width="1.1"/>
    <rect x="0" y="0" width="27" height="4" fill="#231f1b"/>
    <rect x="27" y="4" width="27" height="4" fill="#231f1b"/>
    <rect x="54" y="0" width="27" height="4" fill="#231f1b"/>
    <rect x="81" y="4" width="27" height="4" fill="#231f1b"/>
    <rect x="108" y="0" width="28" height="4" fill="#231f1b"/>
    <g fill="#231f1b" font-size="8.5" font-weight="700" text-anchor="middle">
      <text x="0" y="-2">100</text><text x="27" y="-2">0</text><text x="54" y="-2">100</text>
      <text x="81" y="-2">200</text><text x="108" y="-2">300</text><text x="136" y="-2">400 km</text>
    </g>
  </g>
`;

const RAINFALL_STATIONS_11_12 = [
  [184, 96, "658"], [214, 90, "92"], [238, 108, "637"],
  [218, 158, "1542"], [206, 174, "905"], [242, 174, "2149"], [212, 194, "660"],
  [172, 214, "306"], [246, 224, "1052"], [286, 218, "1176"],
  [202, 232, "597"], [236, 240, "708"], [262, 238, "1015"],
  [144, 244, "366"], [132, 266, "314"], [320, 248, "1259"], [272, 268, "980"], [334, 274, "1259"],
  [164, 286, "638"], [204, 284, "1089"], [312, 290, "1184"], [366, 296, "1469"],
  [448, 234, "2317"], [492, 232, "1847"], [478, 254, "10640"],
  [92, 316, "140"], [138, 326, "782"], [174, 344, "908"], [210, 344, "1260"],
  [244, 314, "1430"], [296, 314, "1259"], [276, 336, "1383"], [350, 334, "1439"],
  [136, 366, "1071"], [234, 366, "1242"], [282, 368, "1358"], [322, 366, "1634"], [364, 360, "1586"],
  [168, 384, "725"], [204, 384, "800"], [342, 386, "1539"], [392, 380, "1144"],
  [142, 404, "2029"], [228, 408, "645"], [324, 412, "1148"],
  [150, 434, "661"], [214, 434, "192"], [266, 424, "1570"],
  [166, 456, "677"], [224, 466, "772"], [284, 474, "1095"],
  [152, 476, "3305"], [184, 502, "637"], [210, 522, "583"], [246, 526, "1057"],
  [168, 540, "3397"], [216, 548, "889"],
  [192, 574, "1376"], [218, 582, "869"], [252, 578, "1351"],
  [186, 596, "3046"], [218, 604, "893"], [248, 602, "928"],
  [208, 626, "1812"], [494, 554, "2994"]
];

function renderTextbookRainfallMap11_12SVG() {
  const dots = RAINFALL_STATIONS_11_12.map(([x, y, val]) => `
    <g>
      <circle cx="${x}" cy="${y}" r="2.1" fill="#1e293b"/>
      <text x="${x + 3.2}" y="${y - 2.5}" fill="#1f1b16" font-size="8.6" font-weight="700" paint-order="stroke" stroke="#f6f0dc" stroke-width="2.2">${val}</text>
    </g>
  `).join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" data-book-plate="1" viewBox="0 0 620 720" style="width:100%;max-height:560px;height:auto;display:block;margin:0 auto;border-radius:10px;">
    ${INDIA_TEXTBOOK_RAINFALL_BASE}
    <!-- Top Right Classic Textbook Title Box -->
    <g transform="translate(362,36)">
      <rect x="0" y="0" width="224" height="72" rx="4" fill="#faf5e8" stroke="#52483c" stroke-width="1"/>
      <text x="112" y="20" fill="#1c1917" font-size="14" font-weight="800" text-anchor="middle">भारत</text>
      <text x="112" y="40" fill="#292524" font-size="12" font-weight="700" text-anchor="middle">औसत वार्षिक वर्षा (मि.मी. में)</text>
      <text x="112" y="58" fill="#44403c" font-size="11.5" font-weight="700" text-anchor="middle">महत्वपूर्ण जलवायु केन्द्रों पर</text>
    </g>
    ${dots}
    <text x="310" y="705" fill="#1c1917" font-size="12.5" font-weight="800" text-anchor="middle">चित्र 11-12: भारत के प्रमुख मौसम विभाग स्टेशनों पर औसत वार्षिक वर्षा (20x ज़ूम करके हर अंक साफ़ देखें)</text>
  </svg>`;
}

function renderTextbookIsohyetMap11_13SVG() {
  const keyDots = [
    [184, 96, "658"], [214, 90, "92"], [218, 158, "1542"], [172, 214, "306"], [132, 266, "314"],
    [202, 232, "597"], [246, 224, "1052"], [320, 248, "1259"], [478, 254, "10640"], [92, 316, "140"],
    [138, 326, "782"], [210, 344, "1260"], [282, 368, "1358"], [364, 360, "1586"],
    [142, 404, "2029"], [214, 434, "192"], [152, 476, "3305"], [246, 526, "1057"],
    [168, 540, "3397"], [186, 596, "3046"], [208, 626, "1812"], [494, 554, "2994"]
  ].map(([x, y, val]) => `
    <g>
      <circle cx="${x}" cy="${y}" r="1.9" fill="#334155"/>
      <text x="${x + 2.8}" y="${y - 2}" fill="#44403c" font-size="7.6" font-weight="700">${val}</text>
    </g>
  `).join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" data-book-plate="1" viewBox="0 0 620 720" style="width:100%;max-height:560px;height:auto;display:block;margin:0 auto;border-radius:10px;">
    ${INDIA_TEXTBOOK_RAINFALL_BASE}
    <!-- Authentic Book-Color Soft Rainfall Shade Bands (High/Medium/Low) -->
    <g opacity="0.28" pointer-events="none">
      <!-- Western Desert Dry Zone (<400mm) -->
      <path d="M106,204 Q158,214 156,282 Q122,318 82,316 L108,264 L96,236 Z" fill="#e6c48a"/>
      <!-- High Rainfall Western Ghats (>2000mm) -->
      <path d="M138,392 Q168,424 176,506 Q192,584 212,626 L196,612 L168,512 L144,424 Z" fill="#3b82f6"/>
      <!-- High Rainfall Northeast (>2000mm) -->
      <path d="M432,198 Q494,178 544,204 L518,274 Q468,264 432,244 Z" fill="#2563eb"/>
      <!-- Medium-High Eastern & Central Belt (1000-1500mm) -->
      <path d="M236,196 Q348,224 416,282 Q396,356 322,424 Q248,392 224,306 Z" fill="#60a5fa"/>
    </g>

    <!-- Smooth Vector Isohyet Curves (समवृष्टि रेखाएँ — Crystal Clear at 20x Zoom) -->
    <g fill="none" stroke-linecap="round">
      <!-- 200 mm (Thar & Ladakh) -->
      <path d="M114,224 Q138,256 116,298 Q98,314 78,318" stroke="#9a3412" stroke-width="1.35"/>
      <path d="M204,70 Q226,88 214,116" stroke="#9a3412" stroke-width="1.2"/>
      <!-- 400 mm -->
      <path d="M150,192 Q178,242 152,296 Q128,334 94,352" stroke="#b45309" stroke-width="1.45"/>
      <!-- 600 mm -->
      <path d="M174,158 Q210,224 186,288 Q158,348 134,376" stroke="#15803d" stroke-width="1.5"/>
      <path d="M178,424 Q226,410 242,464 Q236,528 198,556 Q172,512 178,424 Z" stroke="#15803d" stroke-width="1.35"/>
      <!-- 800 mm -->
      <path d="M198,136 Q244,218 216,298 Q186,374 166,436 Q168,518 228,596" stroke="#0369a1" stroke-width="1.55"/>
      <!-- 1000 mm -->
      <path d="M226,128 Q276,204 268,286 Q244,358 266,424 Q298,464 268,536 Q252,588 224,626" stroke="#1d4ed8" stroke-width="1.65"/>
      <!-- 1500 mm -->
      <path d="M262,158 Q334,208 386,266 Q384,344 334,398 Q304,354 328,286" stroke="#1e40af" stroke-width="1.7"/>
      <path d="M144,386 Q172,448 188,534 Q202,598 222,634" stroke="#1e40af" stroke-width="1.65"/>
      <!-- 2000 mm (West Coast & Northeast) -->
      <path d="M138,402 Q162,462 178,548 Q192,602 208,628" stroke="#312e81" stroke-width="1.8"/>
      <path d="M438,204 Q492,192 536,214 Q514,258 468,256 Z" stroke="#312e81" stroke-width="1.75"/>
      <!-- 3000 mm (Konkan-Malabar Coast) -->
      <path d="M148,462 Q166,524 184,598" stroke="#4c1d95" stroke-width="1.95"/>
    </g>

    <!-- Crisp Textbook Isohyet Labels (मि.मी.) -->
    <g fill="#1e293b" font-size="8.6" font-weight="800" paint-order="stroke" stroke="#f6f0dc" stroke-width="2.4">
      <text x="64" y="294" fill="#9a3412">200 मि.मी.</text>
      <text x="48" y="334" fill="#b45309">400 मि.मी.</text>
      <text x="58" y="366" fill="#15803d">600 मि.मी.</text>
      <text x="206" y="454" fill="#15803d">600 मि.मी.</text>
      <text x="228" y="256" fill="#0369a1">800 मि.मी.</text>
      <text x="278" y="302" fill="#1d4ed8">1000 मि.मी.</text>
      <text x="336" y="324" fill="#1e40af">1500 मि.मी.</text>
      <text x="444" y="226" fill="#312e81">2000+ मि.मी.</text>
      <text x="66" y="422" fill="#1e40af">1500 मि.मी.</text>
      <text x="68" y="488" fill="#312e81">2000 मि.मी.</text>
      <text x="72" y="528" fill="#4c1d95">3000 मि.मी.</text>
    </g>

    ${keyDots}

    <!-- Top Right Classic Textbook Title Box -->
    <g transform="translate(362,36)">
      <rect x="0" y="0" width="224" height="62" rx="4" fill="#faf5e8" stroke="#52483c" stroke-width="1"/>
      <text x="112" y="22" fill="#1c1917" font-size="14" font-weight="800" text-anchor="middle">भारत</text>
      <text x="112" y="44" fill="#292524" font-size="12.5" font-weight="700" text-anchor="middle">समवृष्टि रेखाओं का अंतर्वेशन</text>
    </g>

    <!-- Bottom Legend Strip -->
    <g transform="translate(22,642)">
      <rect x="0" y="0" width="206" height="44" rx="4" fill="#faf5e8" stroke="#52483c" stroke-width="0.9"/>
      <text x="8" y="15" fill="#1c1917" font-size="8.5" font-weight="800">समवृष्टि रेखाएँ (Isohyets):</text>
      <line x1="8" y1="25" x2="26" y2="25" stroke="#b45309" stroke-width="1.8"/><text x="30" y="28" fill="#44403c" font-size="8">200–400 (शुष्क)</text>
      <line x1="106" y1="25" x2="124" y2="25" stroke="#1d4ed8" stroke-width="1.8"/><text x="128" y="28" fill="#44403c" font-size="8">800–1500 (मध्यम)</text>
      <line x1="8" y1="38" x2="26" y2="38" stroke="#4c1d95" stroke-width="2"/><text x="30" y="41" fill="#44403c" font-size="8">2000–3000+ मि.मी. (अधिक वर्षा)</text>
    </g>

    <text x="310" y="705" fill="#1c1917" font-size="12" font-weight="800" text-anchor="middle">चित्र 11-13: समवृष्टि रेखाओं का अंतर्वेशन — 20x ज़ूम करके रेखाएँ व आंकड़े स्पष्ट देखें</text>
  </svg>`;
}

/* =====================================================================================
   AUTHENTIC BOOK-COLOR AUTO-THEMER FOR ALL 35 TEXTBOOK DRAWINGS & PRACTICAL DIAGRAMS
   Converts dark-background SVG diagrams into authentic printed book cream-paper plates!
   ===================================================================================== */
function applyBookPaperColorTheme(svgStr) {
  if (!svgStr || _mapStyleTheme === "dark") return svgStr;
  if (svgStr.includes('data-book-plate="1"') || svgStr.includes("atlasOceanGrad") || svgStr.includes("indSeaGrad")) {
    return svgStr;
  }

  let s = String(svgStr);

  // 1. Replace canvas outer dark background with authentic printed textbook cream paper
  s = s.replace(/fill="#061022"/gi, 'fill="#faf4e4"');
  s = s.replace(/background:#061022/gi, 'background:#faf4e4');

  // 2. Replace dark inner card/panel fills with warm textbook paper tints
  const boxFillMap = [
    [/fill="#0f1d38"/gi, 'fill="#f3ead4"'],
    [/fill="#0f1b33"/gi, 'fill="#f3ead4"'],
    [/fill="#0e1b33"/gi, 'fill="#f3ead4"'],
    [/fill="#0e1930"/gi, 'fill="#f3ead4"'],
    [/fill="#0d1b33"/gi, 'fill="#f3ead4"'],
    [/fill="#0f2342"/gi, 'fill="#f0e6ce"'],
    [/fill="#132b52"/gi, 'fill="#e6dec6"'],
    [/fill="#15223e"/gi, 'fill="#e6dec6"'],
    [/fill="#0c1b36"/gi, 'fill="#f3ead4"'],
    [/fill="#091326"/gi, 'fill="#faf4e4"'],
    [/fill="#0f172a"/gi, 'fill="#f5eedb"'],
    [/fill="#172542"/gi, 'fill="#eae0c8"'],
    [/fill="#10223d"/gi, 'fill="#e7eef6"'],
    [/fill="#18172e"/gi, 'fill="#efeae2"'],
    [/fill="#0d221c"/gi, 'fill="#e4f1e6"'],
    [/fill="#0d2420"/gi, 'fill="#e4f1e6"'],
    [/fill="#0d2620"/gi, 'fill="#e4f1e6"'],
    [/fill="#0d2922"/gi, 'fill="#e4f1e6"'],
    [/fill="#064e3b"/gi, 'fill="#d1e7d8"'],
    [/fill="#1b1224"/gi, 'fill="#f8e6e6"'],
    [/fill="#2a1414"/gi, 'fill="#f8e3e3"'],
    [/fill="#1b1838"/gi, 'fill="#ede8f7"'],
    [/fill="#2c243b"/gi, 'fill="#e6dfd1"'],
    [/fill="#0a2540"/gi, 'fill="#dfeef8"'],
    [/fill="#1b2a4a"/gi, 'fill="#e7eef6"'],
    [/fill="#1e293b"/gi, 'fill="#ded5c0"'],
    [/fill="#1e3a5f"/gi, 'fill="#d8e4ef"']
  ];
  for (let i = 0; i < boxFillMap.length; i++) {
    s = s.replace(boxFillMap[i][0], boxFillMap[i][1]);
  }

  // 3. Replace bright pastel text/ink fills with high-contrast printed-book ink tones
  const inkFillMap = [
    [/fill="#fcd34d"/gi, 'fill="#92400e"'],
    [/fill="#fde68a"/gi, 'fill="#92400e"'],
    [/fill="#7dd3fc"/gi, 'fill="#0c4a6e"'],
    [/fill="#6ee7b7"/gi, 'fill="#065f46"'],
    [/fill="#a7f3d0"/gi, 'fill="#065f46"'],
    [/fill="#34d399"/gi, 'fill="#047857"'],
    [/fill="#ddd6fe"/gi, 'fill="#5b21b6"'],
    [/fill="#fca5a5"/gi, 'fill="#991b1b"'],
    [/fill="#fecaca"/gi, 'fill="#991b1b"'],
    [/fill="#f87171"/gi, 'fill="#991b1b"'],
    [/fill="#f9a8d4"/gi, 'fill="#9d174d"'],
    [/fill="#e2e8f0"/gi, 'fill="#1e293b"'],
    [/fill="#cbd5e1"/gi, 'fill="#334155"'],
    [/fill="#94a3b8"/gi, 'fill="#475569"']
  ];
  for (let i = 0; i < inkFillMap.length; i++) {
    s = s.replace(inkFillMap[i][0], inkFillMap[i][1]);
  }

  // 4. Replace dark-mode grid/border strokes with crisp book-ink strokes
  s = s.replace(/stroke="#1e2d4d"/gi, 'stroke="#c5b89e"');
  s = s.replace(/stroke="#334155"/gi, 'stroke="#8c7d66"');
  s = s.replace(/stroke="#94a3b8"/gi, 'stroke="#475569"');
  s = s.replace(/stroke="#cbd5e1"/gi, 'stroke="#334155"');
  s = s.replace(/stroke="#061022"/gi, 'stroke="#faf4e4"');
  s = s.replace(/stroke="rgba\(148,163,184,0\.18\)"/gi, 'stroke="rgba(71,85,105,0.22)"');

  // 5. Smartly convert white text on paper boxes to crisp dark ink, while preserving white text on dark/colored shapes
  const keepWhiteWords = ["रुको", "तृतीयक:", "द्वितीयक:", "प्राथमिक:", "भूमध्य सागर", "लाल सागर", "अटलांटिक महासागर", "प्रशांत महासागर", "झील", "स्वच्छ संचित जल", "बहुभुज", "अंड (", "25% (90°)"];
  s = s.replace(/<text([^>]*?)fill="#fff(?:fff)?"([^>]*?)>([^<]*)<\/text>/gi, function (match, pre, post, inner) {
    for (let k = 0; k < keepWhiteWords.length; k++) {
      if (inner.indexOf(keepWhiteWords[k]) !== -1) return match;
    }
    return '<text' + pre + 'fill="#1e293b"' + post + '>' + inner + '</text>';
  });

  // Add subtle classic textbook outer border inside SVG
  s = s.replace(/(<svg[^>]*>)/i, '$1');
  return s;
}

/* Override World & India Map Renderers with Authentic Textbook Atlas Plate */
function renderWorldMapSVG(opts) {
  const isAtlas = (_mapStyleTheme !== "dark");
  const baseSvg = isAtlas ? TEXTBOOK_WORLD_BASE_SVG : WORLD_CONTINENTS_SVG;
  const labelFill = isAtlas ? "#0f172a" : "#f8fafc";
  const labelStroke = isAtlas ? "#faf5e8" : "#050811";
  const legendBg = isAtlas ? "rgba(250,245,232,0.96)" : "rgba(5,8,17,0.88)";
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
        <circle cx="${p.x}" cy="${p.y}" r="4.4" fill="${col}" stroke="#ffffff" stroke-width="1.4"/>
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
  return `<svg xmlns="http://www.w3.org/2000/svg" data-book-plate="1" viewBox="0 0 760 410" style="width:100%;height:auto;display:block;border-radius:10px;">
    ${baseSvg}${zones}${routes}${pins}
    ${legend ? `<rect x="10" y="373" width="740" height="27" rx="5" fill="${legendBg}" stroke="${legendStroke}" stroke-width="1"/>${legend}` : ""}
  </svg>`;
}

function renderIndiaMapSVG(opts) {
  const isAtlas = (_mapStyleTheme !== "dark");
  const baseSvg = isAtlas ? TEXTBOOK_INDIA_BASE_SVG : INDIA_BASE_SVG;
  const labelFill = isAtlas ? "#0f172a" : "#f8fafc";
  const labelStroke = isAtlas ? "#faf5e8" : "#050811";
  const legendBg = isAtlas ? "rgba(250,245,232,0.96)" : "rgba(5,8,17,0.9)";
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
  return `<svg xmlns="http://www.w3.org/2000/svg" data-book-plate="1" viewBox="0 0 580 545" style="width:100%;max-height:470px;height:auto;display:block;margin:0 auto;border-radius:10px;">
    ${baseSvg}${zones}${routes}${pins}
    ${legend ? `<rect x="10" y="487" width="560" height="48" rx="5" fill="${legendBg}" stroke="${legendStroke}" stroke-width="1"/>${legend}` : ""}
  </svg>`;
}

/* Wrap getChapterFigures to add Authentic Textbook Rainfall & Isohyet Plates (Fig 11-12 & 11-13) into geo_c_3 & Master Atlas */
const _origGetChapterFigures = (typeof getChapterFigures === "function") ? getChapterFigures : null;
function getChapterFigures(chapId) {
  const baseList = _origGetChapterFigures ? _origGetChapterFigures(chapId) : [];
  if (chapId === "geo_c_3") {
    return baseList.concat([
      {
        id: "fig_c3_11_12",
        cat: "भारत मानचित्र",
        badge: "चित्र 11-12 • असली पुस्तक मानचित्र (20x ज़ूम)",
        title: "भारत: औसत वार्षिक वर्षा (मि.मी. में) महत्वपूर्ण जलवायु केन्द्रों पर",
        caption: "असली पाठ्यपुस्तक शैली में भारत के मौसम विभाग स्टेशनों पर औसत वार्षिक वर्षा के आंकड़े (मि.मी.) — 20x तक ज़ूम करके हर अंक बिल्कुल साफ़ देखें।",
        svg: renderTextbookRainfallMap11_12SVG
      },
      {
        id: "fig_c3_11_13",
        cat: "भारत मानचित्र",
        badge: "चित्र 11-13 • समवृष्टि अंतर्वेशन (20x ज़ूम)",
        title: "भारत: समवृष्टि रेखाओं का अंतर्वेशन (Interpolation of Isohyets)",
        caption: "200 मि.मी. से 3000+ मि.मी. तक की समवृष्टि रेखाएँ (Isohyets) व असली पुस्तक रंग-आभा (Shades) सहित — 20x ज़ूम समर्थित।",
        svg: renderTextbookIsohyetMap11_13SVG
      }
    ]);
  }
  return baseList;
}

/* Wrap renderFigureCardHTML & getPracticalDrawingSVG so ALL drawings automatically get Book-Paper Color Theme */
const _origGetPracticalDrawingSVG = (typeof getPracticalDrawingSVG === "function") ? getPracticalDrawingSVG : null;
if (_origGetPracticalDrawingSVG) {
  getPracticalDrawingSVG = function (expId) {
    return applyBookPaperColorTheme(_origGetPracticalDrawingSVG(expId));
  };
}

function renderFigureCardHTML(fig) {
  const rawSvg = typeof fig.svg === "function" ? fig.svg() : fig.svg;
  const themedSvg = applyBookPaperColorTheme(rawSvg);
  ACTIVE_FIGURE_CACHE[fig.id] = { title: fig.title, caption: fig.caption, badge: fig.badge, svg: themedSvg };
  return `
    <div class="fig-card">
      <div class="flex-between mb-12">
        <span class="badge badge-amber">${esc(fig.badge)}</span>
        <div class="flex-row">
          <button type="button" class="btn" style="padding:5px 10px;font-size:12px;" onclick="openFigureZoom('${fig.id}')">🔍 20x ज़ूम देखें</button>
          <button type="button" class="btn btn-primary" style="padding:5px 10px;font-size:12px;" onclick="downloadFigurePNG('${fig.id}')">⬇️ HD PNG</button>
        </div>
      </div>
      <div class="fig-title">${esc(fig.title)}</div>
      <div class="fig-stage" style="${_mapStyleTheme !== 'dark' ? 'background:#faf5e8;border:1px solid #d6c9ad;' : ''}" onclick="openFigureZoom('${fig.id}')" title="20x तक ज़ूम देखने के लिए टैप करें">
        ${themedSvg}
      </div>
      <div class="fig-caption">📌 ${esc(fig.caption)}</div>
    </div>
  `;
}

/* Upgrade PNG Export to crisp 2400px High-Res with matching Book-Paper background */
function downloadFigurePNG(figId) {
  const f = ACTIVE_FIGURE_CACHE[figId];
  if (!f) return;
  const svgBlob = new Blob([f.svg], { type: "image/svg+xml;charset=utf-8" });
  const url = URL.createObjectURL(svgBlob);
  const img = new Image();
  img.onload = function () {
    const cv = document.createElement("canvas");
    const targetW = 2000;
    cv.width = targetW;
    cv.height = Math.round(targetW * ((img.height || 700) / (img.width || 1000))) || 1400;
    const ctx = cv.getContext("2d");
    ctx.fillStyle = (_mapStyleTheme !== "dark") ? "#faf5e8" : "#061022";
    ctx.fillRect(0, 0, cv.width, cv.height);
    ctx.drawImage(img, 0, 0, cv.width, cv.height);
    URL.revokeObjectURL(url);
    const link = document.createElement("a");
    link.download = `AASHENEE_${figId}_HD.png`;
    link.href = cv.toDataURL("image/png");
    link.click();
  };
  img.src = url;
}

/* Update Atlas Header Badge to reflect 20x Zoom + Book Color Drawings */
const _origViewAtlas = (typeof viewAtlas === "function") ? viewAtlas : null;
if (_origViewAtlas) {
  viewAtlas = function () {
    return _origViewAtlas()
      .replace("2x ज़ूम व PNG डाउनलोड", "20x स्मूथ ज़ूम • असली पुस्तक रंग (सभी चित्र व नक्शे)")
      .replace("📖 पुस्तक एटलस मोड", "📖 पुस्तक रंग मोड")
      .replace("🌙 डार्क मैप मोड", "🌙 डार्क रंग मोड");
  };
}

/* =====================================================================================
   TRUE 1x TO 20x GPU-ACCELERATED PINCH-ZOOM & PAN ENGINE (LIGHTWEIGHT FOR REDMI 9A)
   Supports: 2-finger pinch, 1-finger drag/pan, double-tap, slider, + / - & 1x/5x/10x/20x
   ===================================================================================== */
const _pzState = {
  scale: 1,
  min: 1,
  max: 20,
  tx: 0,
  ty: 0,
  dragging: false,
  startX: 0,
  startY: 0,
  pinching: false,
  pinchDist: 0,
  pinchScaleStart: 1,
  lastTapTs: 0
};

function _pzClampAndRender() {
  const vp = document.getElementById("pzViewport");
  const stage = document.getElementById("pzStage");
  if (!vp || !stage) return;

  _pzState.scale = Math.max(_pzState.min, Math.min(_pzState.max, _pzState.scale));
  if (_pzState.scale <= 1.01) {
    _pzState.scale = 1;
    _pzState.tx = 0;
    _pzState.ty = 0;
  } else {
    const vw = vp.clientWidth || 320;
    const vh = vp.clientHeight || 420;
    const maxX = Math.max(0, (vw * _pzState.scale - vw) / 2 + 80);
    const maxY = Math.max(0, (vh * _pzState.scale - vh) / 2 + 120);
    _pzState.tx = Math.max(-maxX, Math.min(maxX, _pzState.tx));
    _pzState.ty = Math.max(-maxY, Math.min(maxY, _pzState.ty));
  }

  stage.style.transform = `translate3d(${_pzState.tx.toFixed(1)}px, ${_pzState.ty.toFixed(1)}px, 0) scale(${_pzState.scale.toFixed(3)})`;

  const lbl = document.getElementById("figZoomPctLbl");
  if (lbl) lbl.textContent = _pzState.scale.toFixed(_pzState.scale >= 10 ? 0 : 1) + "x";
  const slider = document.getElementById("pzSlider");
  if (slider) slider.value = String(_pzState.scale);
}

function setFigureZoomLevel(newScale) {
  const oldScale = _pzState.scale || 1;
  const target = Math.max(_pzState.min, Math.min(_pzState.max, Number(newScale) || 1));
  if (target <= 1) {
    _pzState.scale = 1;
    _pzState.tx = 0;
    _pzState.ty = 0;
  } else {
    const ratio = target / oldScale;
    _pzState.tx *= ratio;
    _pzState.ty *= ratio;
    _pzState.scale = target;
  }
  _pzClampAndRender();
}

function adjustFigureModalZoom(delta) {
  if (delta === 0) {
    setFigureZoomLevel(1);
    return;
  }
  // Smart step: finer at low zoom, faster at high zoom (up to 20x!)
  const cur = _pzState.scale;
  const step = cur < 3 ? 0.5 : (cur < 8 ? 1.5 : 3.0);
  setFigureZoomLevel(delta > 0 ? cur + step : cur - step);
}

function _bindPanZoomEvents() {
  const vp = document.getElementById("pzViewport");
  if (!vp) return;

  const getTouchDist = (t1, t2) => Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);

  vp.addEventListener("touchstart", (e) => {
    if (e.touches.length === 2) {
      e.preventDefault();
      _pzState.pinching = true;
      _pzState.dragging = false;
      _pzState.pinchDist = getTouchDist(e.touches[0], e.touches[1]);
      _pzState.pinchScaleStart = _pzState.scale;
    } else if (e.touches.length === 1) {
      const now = Date.now();
      if (now - _pzState.lastTapTs < 280) {
        e.preventDefault();
        setFigureZoomLevel(_pzState.scale < 2 ? 4 : (_pzState.scale < 8 ? 10 : 1));
        _pzState.lastTapTs = 0;
        return;
      }
      _pzState.lastTapTs = now;
      if (_pzState.scale > 1) {
        _pzState.dragging = true;
        _pzState.startX = e.touches[0].clientX - _pzState.tx;
        _pzState.startY = e.touches[0].clientY - _pzState.ty;
      }
    }
  }, { passive: false });

  vp.addEventListener("touchmove", (e) => {
    if (_pzState.pinching && e.touches.length === 2) {
      e.preventDefault();
      const d = getTouchDist(e.touches[0], e.touches[1]);
      if (_pzState.pinchDist > 0) {
        setFigureZoomLevel(_pzState.pinchScaleStart * (d / _pzState.pinchDist));
      }
    } else if (_pzState.dragging && e.touches.length === 1 && _pzState.scale > 1) {
      e.preventDefault();
      _pzState.tx = e.touches[0].clientX - _pzState.startX;
      _pzState.ty = e.touches[0].clientY - _pzState.startY;
      _pzClampAndRender();
    }
  }, { passive: false });

  vp.addEventListener("touchend", (e) => {
    if (e.touches.length < 2) _pzState.pinching = false;
    if (e.touches.length === 0) _pzState.dragging = false;
  });

  // Mouse drag & wheel support for PC / Landscape mode
  vp.addEventListener("mousedown", (e) => {
    if (_pzState.scale <= 1) return;
    _pzState.dragging = true;
    _pzState.startX = e.clientX - _pzState.tx;
    _pzState.startY = e.clientY - _pzState.ty;
    vp.style.cursor = "grabbing";
  });
  if (!window._aasheneePzGlobalBound) {
    window._aasheneePzGlobalBound = true;
    window.addEventListener("mousemove", (e) => {
      if (!_pzState.dragging) return;
      _pzState.tx = e.clientX - _pzState.startX;
      _pzState.ty = e.clientY - _pzState.startY;
      _pzClampAndRender();
    });
    window.addEventListener("mouseup", () => {
      if (_pzState.dragging) {
        _pzState.dragging = false;
        const v = document.getElementById("pzViewport");
        if (v) v.style.cursor = "grab";
      }
    });
  }
  vp.addEventListener("wheel", (e) => {
    e.preventDefault();
    adjustFigureModalZoom(e.deltaY < 0 ? 1 : -1);
  }, { passive: false });
}

function _renderZoomModalShell(title, badge, caption, innerHtml, downloadBtnHtml) {
  _pzState.scale = 1;
  _pzState.tx = 0;
  _pzState.ty = 0;
  _pzState.dragging = false;
  _pzState.pinching = false;

  const isLight = (_mapStyleTheme !== "dark");
  const box = document.getElementById("figureZoomBox");
  box.innerHTML = `
    <div class="flex-between mb-12" style="border-bottom:1px solid var(--border);padding-bottom:8px;gap:8px;flex-wrap:wrap;">
      <div style="min-width:0;flex:1;">
        ${badge ? `<span class="badge badge-amber">${esc(badge)}</span>` : ""}
        <div style="font-size:15px;font-weight:800;color:#fff;margin-top:3px;">${esc(title)}</div>
      </div>
      <div class="flex-row" style="gap:6px;">
        ${downloadBtnHtml || ""}
        <button type="button" class="btn btn-danger" style="padding:5px 11px;font-size:12.5px;" onclick="closeFigureZoom()">✕ बंद</button>
      </div>
    </div>

    <!-- 20x Zoom Control Toolbar -->
    <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:8px;background:#0b1326;border:1px solid var(--border);border-radius:10px;padding:7px 9px;">
      <button type="button" class="btn" style="padding:4px 9px;font-size:12.5px;" onclick="adjustFigureModalZoom(-1)">➖</button>
      <input id="pzSlider" type="range" min="1" max="20" step="0.25" value="1" oninput="setFigureZoomLevel(this.value)" style="flex:1;min-width:90px;accent-color:#f59e0b;cursor:pointer;">
      <button type="button" class="btn" style="padding:4px 9px;font-size:12.5px;" onclick="adjustFigureModalZoom(1)">➕</button>
      <span id="figZoomPctLbl" style="font-size:12.5px;font-weight:900;color:#fcd34d;min-width:38px;text-align:center;">1.0x</span>
      <button type="button" class="btn" style="padding:3px 7px;font-size:11px;" onclick="setFigureZoomLevel(1)">1x</button>
      <button type="button" class="btn" style="padding:3px 7px;font-size:11px;" onclick="setFigureZoomLevel(5)">5x</button>
      <button type="button" class="btn" style="padding:3px 7px;font-size:11px;" onclick="setFigureZoomLevel(10)">10x</button>
      <button type="button" class="btn btn-amber" style="padding:3px 7px;font-size:11px;" onclick="setFigureZoomLevel(20)">20x</button>
    </div>

    <!-- GPU Pinch/Pan Viewport -->
    <div id="pzViewport" style="position:relative;width:100%;height:62vh;min-height:290px;overflow:hidden;border-radius:12px;border:1px solid var(--border);background:${isLight ? '#faf5e8' : '#050a16'};touch-action:none;cursor:grab;display:flex;align-items:center;justify-content:center;">
      <div id="pzStage" style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;transform-origin:center center;will-change:transform;">
        ${innerHtml}
      </div>
    </div>

    <div style="font-size:12px;color:#cbd5e1;margin-top:8px;">
      📌 ${esc(caption || "दो उँगलियों से पिंच करें, स्लाइडर से 20x तक ज़ूम करें और एक उँगली से सरकाकर हर बारीक अंक व रेखा साफ़ देखें।")}
    </div>
  `;

  document.getElementById("figureZoomModal").classList.add("open");
  _bindPanZoomEvents();
  _pzClampAndRender();
}

function openFigureZoom(figId) {
  const f = ACTIVE_FIGURE_CACHE[figId];
  if (!f) return;
  const inner = `<div style="width:100%;max-height:100%;display:flex;align-items:center;justify-content:center;">${f.svg}</div>`;
  const dlBtn = `<button type="button" class="btn btn-green" style="padding:5px 10px;font-size:12px;" onclick="downloadFigurePNG('${figId}')">⬇️ HD PNG</button>`;
  _renderZoomModalShell(f.title, f.badge, f.caption, inner, dlBtn);
}

function openCustomPhotoZoom(chapId, idx) {
  const photos = (state.chapterPhotos && state.chapterPhotos[chapId]) || [];
  const ph = photos[idx];
  if (!ph) return;
  const inner = `<img src="${ph.dataUrl}" alt="${esc(ph.caption)}" style="max-width:100%;max-height:100%;object-fit:contain;pointer-events:none;user-select:none;">`;
  _renderZoomModalShell("📷 " + ph.caption, "किताब का जोड़ा गया चित्र • 20x ज़ूम", "दो उँगलियों या स्लाइडर से 20x तक ज़ूम करके देखें।", inner, "");
}
