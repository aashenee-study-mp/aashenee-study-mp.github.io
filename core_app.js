/* AASHENEE Project 1 — Core Application Engine */
const AASHENEE_LOGO_URI = "data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20128%20128%22%20width%3D%22128%22%20height%3D%22128%22%3E%0A%20%20%3Cdefs%3E%0A%20%20%20%20%3CradialGradient%20id%3D%22aBg%22%20cx%3D%2250%25%22%20cy%3D%2235%25%22%20r%3D%2265%25%22%3E%0A%20%20%20%20%20%20%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23112952%22/%3E%0A%20%20%20%20%20%20%3Cstop%20offset%3D%2265%25%22%20stop-color%3D%22%23071126%22/%3E%0A%20%20%20%20%20%20%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23040814%22/%3E%0A%20%20%20%20%3C/radialGradient%3E%0A%20%20%20%20%3ClinearGradient%20id%3D%22aRing%22%20x1%3D%220%25%22%20y1%3D%220%25%22%20x2%3D%22100%25%22%20y2%3D%22100%25%22%3E%0A%20%20%20%20%20%20%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%2338bdf8%22/%3E%0A%20%20%20%20%20%20%3Cstop%20offset%3D%2250%25%22%20stop-color%3D%22%2360a5fa%22/%3E%0A%20%20%20%20%20%20%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23f59e0b%22/%3E%0A%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3ClinearGradient%20id%3D%22aGold%22%20x1%3D%220%25%22%20y1%3D%220%25%22%20x2%3D%22100%25%22%20y2%3D%22100%25%22%3E%0A%20%20%20%20%20%20%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23fde047%22/%3E%0A%20%20%20%20%20%20%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23f59e0b%22/%3E%0A%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3ClinearGradient%20id%3D%22aLetter%22%20x1%3D%2250%25%22%20y1%3D%220%25%22%20x2%3D%2250%25%22%20y2%3D%22100%25%22%3E%0A%20%20%20%20%20%20%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23ffffff%22/%3E%0A%20%20%20%20%20%20%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%237dd3fc%22/%3E%0A%20%20%20%20%3C/linearGradient%3E%0A%20%20%3C/defs%3E%0A%20%20%3Crect%20x%3D%224%22%20y%3D%224%22%20width%3D%22120%22%20height%3D%22120%22%20rx%3D%2228%22%20fill%3D%22url%28%23aBg%29%22%20stroke%3D%22url%28%23aRing%29%22%20stroke-width%3D%224.5%22/%3E%0A%20%20%3Ccircle%20cx%3D%2264%22%20cy%3D%2264%22%20r%3D%2249%22%20fill%3D%22none%22%20stroke%3D%22rgba%2856%2C189%2C248%2C0.22%29%22%20stroke-width%3D%221.5%22%20stroke-dasharray%3D%225%204%22/%3E%0A%20%20%3C%21--%20Apex%20Spark%20Star%20--%3E%0A%20%20%3Cpath%20d%3D%22M64%2014%20L67%2022%20L75%2025%20L67%2028%20L64%2036%20L61%2028%20L53%2025%20L61%2022%20Z%22%20fill%3D%22url%28%23aGold%29%22/%3E%0A%20%20%3C%21--%20Stylized%20Geometric%20%27A%27%20--%3E%0A%20%20%3Cpath%20d%3D%22M64%2034%20L34%2092%20L46%2092%20L53%2077%20L75%2077%20L82%2092%20L94%2092%20L64%2034%20Z%20M57.5%2067%20L64%2052%20L70.5%2067%20Z%22%20fill%3D%22url%28%23aLetter%29%22/%3E%0A%20%20%3C%21--%20Open%20Knowledge%20Book%20Curve%20at%20Base%20--%3E%0A%20%20%3Cpath%20d%3D%22M30%2098%20Q47%2092%2064%20101%20Q81%2092%2098%2098%20L95%20106%20Q80%20100%2064%20108%20Q48%20100%2033%20106%20Z%22%20fill%3D%22url%28%23aGold%29%22/%3E%0A%3C/svg%3E";
/* APP_DATA assembled from data/geo_data.js + data/other_subjects_data.js */

/* ================= STATE, MULTI-USER ACCOUNTS & SAFE STORAGE ================= */
const STORAGE_KEY = "aashene_v11_state";
const ACCOUNTS_KEY = "aashene_v11_accounts";
const FIREBASE_CFG_KEY = "aashene_v11_firebase_cfg";
const GOOGLE_CID_KEY = "aashene_v11_google_client_id";
const SAVED_GMAILS_KEY = "aashene_v11_saved_gmails";

const MEM_STORE = {};
function safeGet(key) {
  try { return localStorage.getItem(key); } catch (e) { return MEM_STORE[key] || null; }
}
function safeSet(key, val) {
  MEM_STORE[key] = val;
  try { localStorage.setItem(key, val); } catch (e) {}
}
function safeRemove(key) {
  delete MEM_STORE[key];
  try { localStorage.removeItem(key); } catch (e) {}
}

const APP_CREATOR_NAME = "DHARMENDRA SINGH MARKO";
const DEFAULT_PROFILE = {
  name: "विद्यार्थी (Student)",
  parentName: "",
  dob: "",
  phone: "",
  email: "student@aashenee.app",
  rollNo: "",
  className: "कक्षा 12वीं (Arts — MP Board)",
  school: "MP Board उच्चतर माध्यमिक विद्यालय",
  address: "मध्य प्रदेश, भारत",
  goal: "IAS / Collector (UPSC)",
  photo: "", // Empty => Defaults automatically to Official AASHENEE Logo!
  loginMethod: "default",
  termsAccepted: true,
  isDefaultOwner: true
};

const DEFAULT_STATE = {
  auth: {
    loggedIn: false,
    accountId: "",
    method: ""
  },
  profile: JSON.parse(JSON.stringify(DEFAULT_PROFILE)),
  completedChapters: {},
  chapterNotes: {},
  chapterPhotos: {},
  practicalDone: {},
  examTestHistory: [],
  varshik: { planDays: 30, revDone: {}, dayTestDone: {}, fullPaperHistory: [], twistSeed: 1 },
  mission95: {
    streak: 0,
    lastDailyDate: "",
    xp: 0,
    dailyHabits: {},
    weekScores: {},
    subStats: { geo:{c:0,t:0}, hist:{c:0,t:0}, pol:{c:0,t:0}, hin:{c:0,t:0}, eng:{c:0,t:0} },
    weakIds: [],
    history: []
  },
  baDocsDone: {},
  reminders: null,
  board28History: [],
  focusHistory: [],
  voiceMotivation: true,
  voiceTone: "natural",
  voiceGender: "male",
  appLock: { enabled: false, pin: "" },
  dailySubjectPlan: { enabled: false, slots: [] },
  privacyHidePersonal: false,
  cloudSync: { url: "", lastSync: "", version: "14.0", syncedItems: [] },
  roadmapDone: {},
  selectedGoal: "IAS / Collector (UPSC)",
  wrongQuizIndices: [],
  quizHistory: [],
  fontSize: 16,
  layoutMode: "auto"
};

let state = loadState();
let navStack = [{ view: "home", label: "होम डैशबोर्ड" }];
let activeChapterTab = "para";
let quizSession = null;
let flashIdx = 0;
let flashFlipped = false;

/* Auth UI temporary session state */
let authUI = {
  step: "login", // "login" | "onboarding"
  tab: "google", // "google" | "phone"
  showFirebasePanel: false,
  termsChecked: true,
  pendingMethod: "",
  pendingEmail: "",
  pendingPhone: "",
  pendingName: "",
  pendingPhoto: "",
  pendingAccountId: "",
  otpSent: false,
  generatedOtp: "",
  otpTimer: 0,
  otpInterval: null,
  firebaseConfirmation: null,
  statusMsg: "",
  statusType: "info",
  chooserErr: ""
};

function loadState() {
  try {
    const raw = safeGet(STORAGE_KEY);
    if (!raw) return JSON.parse(JSON.stringify(DEFAULT_STATE));
    const parsed = JSON.parse(raw);
    return Object.assign(JSON.parse(JSON.stringify(DEFAULT_STATE)), parsed, {
      auth: Object.assign({}, DEFAULT_STATE.auth, parsed.auth || {}),
      profile: Object.assign({}, DEFAULT_PROFILE, parsed.profile || {}),
      mission95: Object.assign(JSON.parse(JSON.stringify(DEFAULT_STATE.mission95)), parsed.mission95 || {}),
      varshik: Object.assign(JSON.parse(JSON.stringify(DEFAULT_STATE.varshik)), parsed.varshik || {})
    });
  } catch (e) {
    return JSON.parse(JSON.stringify(DEFAULT_STATE));
  }
}

function saveState() {
  try {
    safeSet(STORAGE_KEY, JSON.stringify(state));
    if (state.auth.loggedIn && state.auth.accountId) {
      const accs = loadAccounts();
      accs[state.auth.accountId] = {
        profile: state.profile,
        completedChapters: state.completedChapters,
        chapterNotes: state.chapterNotes,
        chapterPhotos: state.chapterPhotos || {},
        practicalDone: state.practicalDone || {},
        examTestHistory: state.examTestHistory || [],
        varshik: state.varshik || DEFAULT_STATE.varshik,
        mission95: state.mission95 || DEFAULT_STATE.mission95,
        baDocsDone: state.baDocsDone || {},
        reminders: state.reminders || null,
        board28History: state.board28History || [],
        focusHistory: state.focusHistory || [],
        roadmapDone: state.roadmapDone,
        selectedGoal: state.selectedGoal,
        wrongQuizIndices: state.wrongQuizIndices,
        quizHistory: state.quizHistory
      };
      safeSet(ACCOUNTS_KEY, JSON.stringify(accs));
      if (state.profile.email && state.profile.email.includes("@")) {
        rememberGmailAccount({
          email: state.profile.email,
          name: state.profile.name || state.profile.email.split("@")[0],
          photo: state.profile.photo || "",
          accountId: state.auth.accountId
        });
      }
    }
  } catch (e) {}
}

function loadAccounts() {
  try {
    return JSON.parse(safeGet(ACCOUNTS_KEY) || "{}");
  } catch (e) { return {}; }
}

function loadSavedGmails() {
  let list = [];
  try {
    list = JSON.parse(safeGet(SAVED_GMAILS_KEY) || "[]");
  } catch (e) { list = []; }
  if (!Array.isArray(list)) list = [];

  // Always include any Gmail accounts found in saved multi-user accounts
  const accs = loadAccounts();
  Object.keys(accs).forEach(k => {
    const p = accs[k] && accs[k].profile;
    if (p && p.email && p.email.includes("@")) {
      const em = p.email.toLowerCase();
      if (!list.some(x => x.email.toLowerCase() === em)) {
        list.push({ email: em, name: p.name || em.split("@")[0], photo: p.photo || "", accountId: k });
      }
    }
  });

  // Always ensure default owner विद्यार्थी account is selectable with 1 tap
  if (!list.some(x => x.accountId === "owner_aashene_marko")) {
    list.unshift({
      email: DEFAULT_PROFILE.email,
      name: DEFAULT_PROFILE.name + " (Default)",
      photo: "",
      accountId: "owner_aashene_marko",
      isOwner: true
    });
  }
  return list;
}

function rememberGmailAccount(entry) {
  if (!entry || !entry.email) return;
  const em = entry.email.trim().toLowerCase();
  let list = [];
  try { list = JSON.parse(safeGet(SAVED_GMAILS_KEY) || "[]"); } catch (e) { list = []; }
  if (!Array.isArray(list)) list = [];
  list = list.filter(x => (x.email || "").toLowerCase() !== em);
  list.unshift({
    email: em,
    name: entry.name || em.split("@")[0],
    photo: entry.photo || "",
    accountId: entry.accountId || ("gmail_" + em),
    isOwner: !!entry.isOwner
  });
  if (list.length > 12) list = list.slice(0, 12);
  safeSet(SAVED_GMAILS_KEY, JSON.stringify(list));
}

function getFirebaseConfig() {
  try {
    const raw = safeGet(FIREBASE_CFG_KEY);
    if (!raw) return null;
    const obj = JSON.parse(raw);
    return (obj && obj.apiKey && obj.authDomain) ? obj : null;
  } catch (e) { return null; }
}

function getGoogleClientId() {
  return (safeGet(GOOGLE_CID_KEY) || "").trim();
}

function saveLiveAuthSettings() {
  const cidEl = document.getElementById("googleClientIdInput");
  const fbEl = document.getElementById("fbConfigTextarea");
  const cid = cidEl ? cidEl.value.trim() : "";
  const rawFb = fbEl ? fbEl.value.trim() : "";

  if (cid) safeSet(GOOGLE_CID_KEY, cid);
  else safeRemove(GOOGLE_CID_KEY);

  if (rawFb) {
    try {
      const obj = JSON.parse(rawFb);
      if (!obj.apiKey || !obj.authDomain) {
        setAuthStatus("⚠️ Firebase JSON में कम से कम apiKey और authDomain होना चाहिए।", "err");
        return;
      }
      safeSet(FIREBASE_CFG_KEY, JSON.stringify(obj));
    } catch (e) {
      setAuthStatus("⚠️ Firebase JSON फ़ॉर्मेट गलत है।", "err");
      return;
    }
  } else {
    safeRemove(FIREBASE_CFG_KEY);
  }
  setAuthStatus("✅ Live Google / Firebase सेटिंग सेव हो गई! HTTPS वेबसाइट पर असली Google Account Chooser व SMS OTP चलेगा।", "ok");
}

function clearLiveAuthSettings() {
  safeRemove(GOOGLE_CID_KEY);
  safeRemove(FIREBASE_CFG_KEY);
  setAuthStatus("Live सेटिंग हटा दी गई। अब ऑफ़लाइन/लोकल मोड सक्रिय है।", "info");
}

function esc(str) {
  return String(str == null ? "" : str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/* Safe navigation helpers (zero inline string interpolation bugs) */
function openGeoPart(partId) {
  const part = APP_DATA.geo[partId];
  if (!part) return;
  pushView({ view: "geo_part", partId: part.id, label: part.title });
}
function openOtherSub(subId) {
  const sub = APP_DATA.other_subjects.find(s => s.id === subId);
  if (!sub) return;
  pushView({ view: "other_sub", subId: sub.id, label: sub.name });
}
function openOtherChap(subId, chapIdx) {
  const sub = APP_DATA.other_subjects.find(s => s.id === subId);
  if (!sub || !sub.chapters[chapIdx]) return;
  pushView({ view: "other_chap", subId: sub.id, chapIdx: chapIdx, label: sub.chapters[chapIdx].title });
}
function openRoadmapDay(dayIdx) {
  const d = APP_DATA.roadmap_days[dayIdx];
  if (!d) return;
  pushView({ view: "roadmap_day", dayIdx: dayIdx, label: "Day " + d.day + ": " + d.title });
}
const VVI_SUBS = ["सभी", "भूगोल (खण्ड अ)", "भूगोल (खण्ड ब)", "इतिहास", "राजनीति विज्ञान", "हिंदी", "अंग्रेजी"];
function setVviFilter(idx) {
  vviFilter = VVI_SUBS[idx] || "सभी";
  renderApp();
}
function selectRoadmapGoal(idx) {
  const keys = Object.keys(APP_DATA.roadmap_goals);
  const g = keys[idx];
  if (!g) return;
  state.selectedGoal = g;
  state.profile.goal = g;
  saveState();
  renderApp();
}
const POPULAR_SEARCHES = ["नव-निश्चयवाद", "स्वेज नहर", "प्रवास", "इंदिरा गांधी नहर", "झाबुआ", "मानव विकास", "कोलखोज", "गैरीसन", "हड़प्पा", "पंचशील", "Central Idea", "GIS"];
function doPopularSearch(idx) {
  if (POPULAR_SEARCHES[idx]) doSearchTerm(POPULAR_SEARCHES[idx]);
}

/* ================= LEGAL / TERMS & COPYRIGHT-FREE POLICY ================= */
function getLegalHTML() {
  return `
    <div class="qa-item" style="border-color:rgba(251,191,36,0.6);">
      <div class="qa-q" style="color:#fcd34d;">1. निर्माता, स्वामित्व एवं सर्वाधिकार घोषणा (Creator &amp; Ownership)</div>
      <div class="qa-a">• <strong>AASHENEE</strong> शैक्षणिक वेब-ऐप (PWA) के संपूर्ण सॉफ्टवेयर कोड, यूज़र इंटरफ़ेस डिज़ाइन, कस्टम ब्रांड लोगो और मौलिक अध्ययन संरचना के एकमात्र निर्माता एवं डेवलपर <strong>DHARMENDRA SINGH MARKO</strong> हैं।
• © 2026 <strong>DHARMENDRA SINGH MARKO</strong> — सर्वाधिकार सुरक्षित (All Rights Reserved)।
• निर्माता की लिखित अनुमति के बिना इस ऐप के कोड, ब्रांड नाम या मौलिक सामग्री की व्यावसायिक नकल, पुनर्विक्रय या अनधिकृत वितरण वर्जित है।</div>
    </div>

    <div class="qa-item">
      <div class="qa-q" style="color:#6ee7b7;">2. 100% मौलिक एवं कॉपीराइट-मुक्त शैक्षणिक नीति (Copyright-Free Originality)</div>
      <div class="qa-a">• इस ऐप के सभी अध्याय सार, परिभाषाएँ, द्विभाषी अनुवाद, मानचित्र आरेख और अभ्यास टेस्ट केवल सामान्य शैक्षणिक सहायता हेतु सरल भाषा में स्वतंत्र रूप से तैयार किए गए हैं।
• इसमें किसी भी निजी प्रकाशक (Private Publisher), तृतीय-पक्ष गाइड बुक, पेड कोचिंग सामग्री या कॉपीराइटेड फोटो की नकल (Copy-Paste) का प्रयोग नहीं किया गया है।
• यदि किसी को किसी सामग्री पर कोई वैध आपत्ति हो, तो वे निर्माता <strong>DHARMENDRA SINGH MARKO</strong> से संपर्क कर सकते हैं; जाँच के बाद आवश्यक सुधार तुरंत किया जाएगा।</div>
    </div>

    <div class="qa-item">
      <div class="qa-q" style="color:#7dd3fc;">3. स्वतंत्र शैक्षणिक पोर्टल अस्वीकरण (Non-Government &amp; MPBSE Disclaimer)</div>
      <div class="qa-a">• <strong>AASHENEE</strong> विद्यार्थियों की स्व-अध्ययन सहायता के लिए बनाया गया एक स्वतंत्र डिजिटल शिक्षा प्लेटफ़ॉर्म है। यह मध्य प्रदेश माध्यमिक शिक्षा मंडल (MPBSE) या किसी भी सरकारी विभाग का आधिकारिक ऐप नहीं है।
• परीक्षा तिथियों, समय-सारणी, ब्लूप्रिंट, छात्रवृत्ति या बोर्ड रिजल्ट की अंतिम और आधिकारिक पुष्टि हेतु सदैव मध्य प्रदेश बोर्ड की आधिकारिक वेबसाइट (mpbse.nic.in / mpresults.nic.in) को ही अंतिम माना जाए।
• ऐप में बनने वाली अभ्यास मार्कशीट और स्कोर कार्ड केवल स्व-मूल्यांकन (Self-Practice) के लिए हैं; इनका कोई सरकारी या कानूनी प्रमाण-पत्र मूल्य नहीं है।</div>
    </div>

    <div class="qa-item">
      <div class="qa-q" style="color:#ddd6fe;">4. उपयोग की शर्तें एवं दायित्व सीमा (Terms of Use &amp; Liability Limit)</div>
      <div class="qa-a">• यह ऐप पूर्णतः शैक्षणिक, रिवीज़न और परीक्षा अभ्यास के उद्देश्य से प्रदान किया जाता है।
• उपयोगकर्ता ऐप का उपयोग अपनी स्वयं की सहमति और जिम्मेदारी से करते हैं। किसी भी तकनीकी अवरोध, इंटरनेट त्रुटि, डिवाइस संगतता या परीक्षा परिणाम के लिए निर्माता <strong>DHARMENDRA SINGH MARKO</strong> कानूनी रूप से उत्तरदायी नहीं होंगे।
• ऐप के किसी भी भाग का दुरुपयोग, हैकिंग प्रयास या भ्रामक उपयोग पूर्णतः प्रतिबंधित है।</div>
    </div>

    <div class="qa-item">
      <div class="qa-q" style="color:#a7f3d0;">5. गोपनीयता एवं लोकल-फ़र्स्ट डेटा सुरक्षा नीति (Privacy Policy)</div>
      <div class="qa-a">• विद्यार्थी द्वारा दर्ज की गई प्रोफ़ाइल जानकारी, फ़ोटो, नोट्स, रोल नंबर, टेस्ट स्कोर और निजी परिवार संपर्क नंबर केवल उपयोगकर्ता के अपने फ़ोन/ब्राउज़र (LocalStorage) में सुरक्षित रहते हैं।
• हम उपयोगकर्ताओं का कोई भी व्यक्तिगत डेटा किसी बाहरी विज्ञापन नेटवर्क या तीसरे पक्ष को नहीं बेचते या साझा करते।
• आप जब चाहें 'प्रोफ़ाइल व सेटिंग्स' में जाकर अपना सारा स्थानीय डेटा एक क्लिक में मिटा सकते हैं।</div>
    </div>

    <div class="qa-item">
      <div class="qa-q" style="color:#fca5a5;">6. आपातकालीन संपर्क नंबर (112/100/108 आदि) उपयोग शर्त</div>
      <div class="qa-a">• ऐप में दिए गए 112, 100, 108, 101, 1098, 1090, 181, 1930 आदि नंबर भारत सरकार व राज्य सरकार की सार्वजनिक आपातकालीन सेवाएँ हैं।
• इनका उपयोग केवल वास्तविक आपात स्थिति में ही करें। फ़र्ज़ी कॉल करना कानूनन अपराध है और इसके किसी भी दुरुपयोग की संपूर्ण जिम्मेदारी कॉल करने वाले व्यक्ति की होगी।</div>
    </div>

    <div class="qa-item">
      <div class="qa-q" style="color:#fde68a;">7. भविष्य की सेवा शर्तें एवं बदलाव अधिकार (Updates &amp; Modifications)</div>
      <div class="qa-a">• निर्माता <strong>DHARMENDRA SINGH MARKO</strong> को समय-समय पर विद्यार्थियों के हित में ऐप के फ़ीचर, नियम एवं शर्तों को अपडेट करने का पूर्ण अधिकार सुरक्षित है।
• ऐप का निरंतर उपयोग करने का अर्थ अद्यतन नियम एवं शर्तों की स्वीकृति माना जाएगा।</div>
    </div>
  `;
}

function openTermsModal() {
  document.getElementById("termsModalBody").innerHTML = getLegalHTML();
  document.getElementById("termsModal").classList.add("open");
}
function closeTermsModal() {
  document.getElementById("termsModal").classList.remove("open");
}
function acceptTermsFromModal() {
  authUI.termsChecked = true;
  const cb = document.getElementById("authTermsCb");
  if (cb) cb.checked = true;
  closeTermsModal();
}

/* ================= LIVE GOOGLE IDENTITY SERVICES (GIS) + FIREBASE LOADERS ================= */
let fbLoaded = false;
function loadFirebaseSDK() {
  return new Promise((resolve, reject) => {
    if (fbLoaded && window.firebase && window.firebase.auth) { resolve(window.firebase); return; }
    if (location.protocol === "file:" || location.protocol === "content:") {
      reject(new Error("OFFLINE_LOCAL_FILE"));
      return;
    }
    const s1 = document.createElement("script");
    s1.src = "https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js";
    s1.onload = () => {
      const s2 = document.createElement("script");
      s2.src = "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth-compat.js";
      s2.onload = () => {
        try {
          const cfg = getFirebaseConfig();
          if (!window.firebase.apps.length) window.firebase.initializeApp(cfg);
          fbLoaded = true;
          resolve(window.firebase);
        } catch (err) { reject(err); }
      };
      s2.onerror = () => reject(new Error("SDK_LOAD_FAILED"));
      document.head.appendChild(s2);
    };
    s1.onerror = () => reject(new Error("SDK_LOAD_FAILED"));
    document.head.appendChild(s1);
  });
}

let gisLoaded = false;
function loadGoogleGIS() {
  return new Promise((resolve, reject) => {
    if (gisLoaded && window.google && window.google.accounts) { resolve(window.google); return; }
    if (location.protocol === "file:" || location.protocol === "content:") {
      reject(new Error("OFFLINE_LOCAL_FILE"));
      return;
    }
    const s = document.createElement("script");
    s.src = "https://accounts.google.com/gsi/client";
    s.async = true;
    s.onload = () => { gisLoaded = true; resolve(window.google); };
    s.onerror = () => reject(new Error("GIS_LOAD_FAILED"));
    document.head.appendChild(s);
  });
}

/* ================= GOOGLE ACCOUNT CHOOSER MODAL (1-TAP SELECT + TYPE GMAIL) ================= */
function openGoogleChooser() {
  authUI.chooserErr = "";
  renderGoogleChooserModal();
  document.getElementById("googleChooserModal").classList.add("open");
}

function closeGoogleChooser() {
  document.getElementById("googleChooserModal").classList.remove("open");
}

function renderGoogleChooserModal() {
  const box = document.getElementById("googleChooserBox");
  const saved = loadSavedGmails();
  const isHostedHttp = (location.protocol === "https:" || location.hostname === "localhost");
  const hasLiveGoogle = isHostedHttp && (!!getGoogleClientId() || !!getFirebaseConfig());

  box.innerHTML = `
    <div class="flex-between mb-12" style="border-bottom:1px solid var(--border);padding-bottom:10px;">
      <div class="flex-row" style="gap:8px;">
        <svg width="22" height="22" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>
        <div>
          <div style="font-size:16px;font-weight:800;color:#fff;">Google खाता चुनें</div>
          <div style="font-size:11.5px;color:#94a3b8;">AASHENEE में प्रवेश करने हेतु 1-टच करें</div>
        </div>
      </div>
      <button class="btn" style="padding:4px 9px;" onclick="closeGoogleChooser()">✕</button>
    </div>

    ${hasLiveGoogle ? `
      <button class="google-btn mb-12" onclick="triggerLiveGooglePopup()">
        <span>🔵 आधिकारिक Google सिस्टम खाते खोलें (Live)</span>
      </button>
    ` : ""}

    <div style="font-size:12.5px;font-weight:700;color:#7dd3fc;">👆 इस डिवाइस पर सेव Gmail खाते (1-टच ऑटो लॉगिन):</div>
    <div class="g-acc-list">
      ${saved.map((acc, idx) => {
        const avContent = acc.photo
          ? `<img src="${acc.photo}" alt="Avatar">`
          : (acc.isOwner ? `<img src="${AASHENEE_LOGO_URI}" alt="AASHENEE">` : esc((acc.name || acc.email || "G").slice(0, 1).toUpperCase()));
        return `
          <button type="button" class="g-acc-row" onclick="selectSavedGmail(${idx})">
            <div class="g-acc-av">${avContent}</div>
            <div class="g-acc-info">
              <div class="g-acc-name">${esc(acc.name)}</div>
              <div class="g-acc-email">${esc(acc.email)}</div>
            </div>
            <span style="color:#38bdf8;font-weight:800;font-size:16px;">➜</span>
          </button>
        `;
      }).join("")}
    </div>

    <div class="g-divider">या दूसरा Gmail लिखकर लॉगिन करें</div>

    <form autocomplete="on" onsubmit="event.preventDefault(); submitTypedGmail();">
      <label class="field-label" for="chooserGmailInput">अपना Gmail पता लिखें (ब्राउज़र सुझाव से 1-टच में चुनें):</label>
      <div class="flex-row">
        <input class="input-field" id="chooserGmailInput" name="email" type="email" autocomplete="email username" style="flex:1;" placeholder="apnanaam@gmail.com">
        <button type="button" class="btn" style="padding:9px 10px;font-size:12px;" onclick="appendGmailSuffix()" title="@gmail.com जोड़ें">@gmail.com</button>
      </div>
      ${authUI.chooserErr ? `<div class="status-box show status-err" style="margin-top:8px;">${esc(authUI.chooserErr)}</div>` : ""}
      <button type="submit" class="btn btn-green mt-12" style="width:100%;justify-content:center;padding:11px;">
        ✅ इस Gmail से तुरंत लॉगिन करें
      </button>
    </form>

    <div style="margin-top:12px;padding:9px 11px;border-radius:10px;background:rgba(56,189,248,0.08);border:1px solid rgba(56,189,248,0.22);font-size:11.5px;color:#94a3b8;line-height:1.5;">
      💡 <strong>जानकारी:</strong> जब आप अपना Gmail एक बार यहाँ लिखकर लॉगिन कर लेंगे, तो अगली बार वह ऊपर की सूची में सेव हो जाएगा और 1-टच में खुलेगा। फोन के निजी Android Gmail खाते अपने आप दिखाने के लिए ऐप को HTTPS वेबसाइट + Google OAuth Client ID से जोड़ना होता है।
    </div>
  `;
}

function appendGmailSuffix() {
  const inp = document.getElementById("chooserGmailInput");
  if (!inp) return;
  let val = inp.value.trim();
  if (!val) { inp.focus(); return; }
  if (!val.includes("@")) {
    inp.value = val + "@gmail.com";
  } else if (val.endsWith("@")) {
    inp.value = val + "gmail.com";
  }
  inp.focus();
}

function selectSavedGmail(idx) {
  const list = loadSavedGmails();
  const acc = list[idx];
  if (!acc) return;
  closeGoogleChooser();
  if (acc.isOwner || acc.accountId === "owner_aashene_marko") {
    loginDefaultAashene();
    return;
  }
  proceedAfterAuth({
    accountId: acc.accountId || ("gmail_" + acc.email.toLowerCase()),
    method: "Google Account (1-Touch)",
    email: acc.email.toLowerCase(),
    name: acc.name || "",
    photo: acc.photo || ""
  });
}

function submitTypedGmail() {
  const inp = document.getElementById("chooserGmailInput");
  let raw = (inp ? inp.value : "").trim();
  if (!raw) {
    authUI.chooserErr = "कृपया अपना Gmail पता लिखें (जैसे: rahul123@gmail.com)";
    renderGoogleChooserModal();
    const retry = document.getElementById("chooserGmailInput");
    if (retry) retry.focus();
    return;
  }
  // Auto-complete @gmail.com if user only typed username without @
  if (!raw.includes("@") && /^[A-Za-z0-9._-]+$/.test(raw)) {
    raw = raw + "@gmail.com";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(raw)) {
    authUI.chooserErr = "सही Gmail पता लिखें (उदाहरण: student@gmail.com)";
    renderGoogleChooserModal();
    return;
  }
  const email = raw.toLowerCase();
  rememberGmailAccount({ email, name: email.split("@")[0], photo: "", accountId: "gmail_" + email });
  closeGoogleChooser();
  proceedAfterAuth({
    accountId: "gmail_" + email,
    method: "Google (Gmail)",
    email: email,
    name: "",
    photo: ""
  });
}

async function triggerLiveGooglePopup() {
  const isHostedHttp = (location.protocol === "https:" || location.hostname === "localhost");
  if (!isHostedHttp) {
    openGoogleChooser();
    return;
  }
  const fbCfg = getFirebaseConfig();
  const gCid = getGoogleClientId();

  // Option A: Firebase Auth Google Popup
  if (fbCfg) {
    setAuthStatus("🔵 आधिकारिक Google अकाउंट पॉपअप खोला जा रहा है...", "info");
    try {
      const fb = await loadFirebaseSDK();
      const provider = new fb.auth.GoogleAuthProvider();
      provider.setCustomParameters({ prompt: "select_account" });
      const result = await fb.auth().signInWithPopup(provider);
      const user = result.user;
      closeGoogleChooser();
      rememberGmailAccount({
        email: user.email || "",
        name: user.displayName || "",
        photo: user.photoURL || "",
        accountId: "google_" + (user.email || user.uid)
      });
      proceedAfterAuth({
        accountId: "google_" + (user.email || user.uid),
        method: "Google (Verified Live)",
        email: user.email || "",
        name: user.displayName || "",
        photo: user.photoURL || ""
      });
      return;
    } catch (err) {
      setAuthStatus("Live Google पॉपअप त्रुटि: " + (err.message || "रद्द हुआ") + " — आप नीचे खाता चुनकर या लिखकर लॉगिन कर सकते हैं।", "err");
      openGoogleChooser();
      return;
    }
  }

  // Option B: Direct Google Identity Services (OAuth Client ID)
  if (gCid) {
    setAuthStatus("🔵 आधिकारिक Google खाता सूची खोली जा रही है...", "info");
    try {
      const g = await loadGoogleGIS();
      const tokenClient = g.accounts.oauth2.initTokenClient({
        client_id: gCid,
        scope: "openid email profile",
        prompt: "select_account",
        callback: async (resp) => {
          if (resp && resp.access_token) {
            try {
              const r = await fetch("https://www.googleapis.com/oauth2/v3/userinfo", {
                headers: { Authorization: "Bearer " + resp.access_token }
              });
              const u = await r.json();
              closeGoogleChooser();
              rememberGmailAccount({
                email: u.email || "",
                name: u.name || "",
                photo: u.picture || "",
                accountId: "google_" + (u.email || u.sub)
              });
              proceedAfterAuth({
                accountId: "google_" + (u.email || u.sub),
                method: "Google (Official OAuth)",
                email: u.email || "",
                name: u.name || "",
                photo: u.picture || ""
              });
            } catch (e2) {
              setAuthStatus("Google प्रोफ़ाइल लोड करने में त्रुटि हुई।", "err");
            }
          }
        }
      });
      tokenClient.requestAccessToken();
      return;
    } catch (err) {
      setAuthStatus("Google GIS लोड नहीं हुआ। लोकल खाता चयन खोला जा रहा है।", "err");
      openGoogleChooser();
    }
  }
}

/* ================= AUTH & STUDENT ONBOARDING LOGIC ================= */
function setAuthStatus(msg, type) {
  authUI.statusMsg = msg;
  authUI.statusType = type || "info";
  renderAuthScreen();
}

function closeOtpBanner() {
  document.getElementById("otpSmsBanner").classList.remove("show");
}

function showOtpBanner(phone, code) {
  const el = document.getElementById("otpSmsBanner");
  document.getElementById("otpSmsText").innerHTML = `मोबाइल <strong>+91 ${esc(phone)}</strong> के लिए आपका ऑटो-जनरेटेड OTP कोड है: <strong style="font-size:18px;color:#fcd34d;letter-spacing:2px;">${esc(code)}</strong><br><span style="font-size:11.5px;color:#94a3b8;">(यह ऑफ़लाइन लोकल मोड OTP है। असली SMS हेतु Live Firebase सेटअप करें।)</span>`;
  el.classList.add("show");
}

function ensureTermsAccepted() {
  const cb = document.getElementById("authTermsCb");
  authUI.termsChecked = cb ? cb.checked : authUI.termsChecked;
  if (!authUI.termsChecked) {
    setAuthStatus("⚠️ आगे बढ़ने से पहले कृपया नियम एवं शर्तें (Terms & Conditions) के बॉक्स पर टिक करें।", "err");
    return false;
  }
  return true;
}

async function handleGoogleLogin() {
  if (!ensureTermsAccepted()) return;

  // 1. If user already typed an email in the quick-input box on the screen, login directly!
  const emailInput = document.getElementById("offlineGoogleEmail");
  let typedVal = emailInput ? emailInput.value.trim() : "";
  if (typedVal) {
    if (!typedVal.includes("@") && /^[A-Za-z0-9._-]+$/.test(typedVal)) {
      typedVal = typedVal + "@gmail.com";
    }
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(typedVal)) {
      const em = typedVal.toLowerCase();
      rememberGmailAccount({ email: em, name: em.split("@")[0], photo: "", accountId: "gmail_" + em });
      proceedAfterAuth({
        accountId: "gmail_" + em,
        method: "Google (Gmail)",
        email: em,
        name: "",
        photo: ""
      });
      return;
    } else {
      setAuthStatus("⚠️ कृपया सही Gmail पता लिखें (जैसे: student@gmail.com) या बॉक्स खाली रखकर Google बटन दबाएं।", "err");
      return;
    }
  }

  // 2. If hosted on HTTPS with Live Google Client ID or Firebase Config -> Launch REAL Google Account Chooser!
  const isHostedHttp = (location.protocol === "https:" || location.hostname === "localhost");
  if (isHostedHttp && (getFirebaseConfig() || getGoogleClientId())) {
    await triggerLiveGooglePopup();
    return;
  }

  // 3. Otherwise IMMEDIATELY open the Google Account Chooser Popup (1-Touch Saved Accounts + Type Gmail)!
  openGoogleChooser();
}

async function handleSendOtp() {
  if (!ensureTermsAccepted()) return;
  const phEl = document.getElementById("authPhoneInput");
  const phone = (phEl ? phEl.value : authUI.pendingPhone).replace(/\D/g, "");
  if (!/^[6-9]\d{9}$/.test(phone)) {
    setAuthStatus("⚠️ कृपया सही 10 अंकों का भारतीय मोबाइल नंबर डालें (6, 7, 8 या 9 से शुरू)।", "err");
    return;
  }
  authUI.pendingPhone = phone;

  const cfg = getFirebaseConfig();
  const isHostedHttp = (location.protocol === "https:" || location.hostname === "localhost");

  if (cfg && isHostedHttp) {
    setAuthStatus("📱 Firebase SMS गेटवे से +91 " + phone + " पर असली OTP भेजा जा रहा है...", "info");
    try {
      const fb = await loadFirebaseSDK();
      if (!window.aasheneRecaptcha) {
        window.aasheneRecaptcha = new fb.auth.RecaptchaVerifier("recaptcha-container", { size: "invisible" });
      }
      const confirmation = await fb.auth().signInWithPhoneNumber("+91" + phone, window.aasheneRecaptcha);
      authUI.firebaseConfirmation = confirmation;
      authUI.otpSent = true;
      startOtpCountdown();
      setAuthStatus("✅ आपके मोबाइल नंबर +91 " + phone + " पर असली SMS OTP भेज दिया गया है!", "ok");
      return;
    } catch (err) {
      setAuthStatus("Live SMS OTP त्रुटि: " + (err.message || "Firebase Phone Auth जाँचें") + "। लोकल ऑटो-OTP मोड चलाया जा रहा है।", "err");
    }
  }

  // Offline / Local Auto-OTP Generator
  const code = String(Math.floor(100000 + Math.random() * 900000));
  authUI.generatedOtp = code;
  authUI.firebaseConfirmation = null;
  authUI.otpSent = true;
  startOtpCountdown();
  showOtpBanner(phone, code);
  setAuthStatus("✅ ऑफ़लाइन लोकल ऑटो-OTP तैयार है! ऊपर स्क्रीन पर आया 6 अंकों का कोड नीचे डालकर सत्यापित करें।", "ok");
}

function startOtpCountdown() {
  if (authUI.otpInterval) clearInterval(authUI.otpInterval);
  authUI.otpTimer = 60;
  authUI.otpInterval = setInterval(() => {
    authUI.otpTimer--;
    const btn = document.getElementById("resendOtpBtn");
    if (btn) {
      if (authUI.otpTimer > 0) {
        btn.disabled = true;
        btn.textContent = "पुनः OTP भेजें (" + authUI.otpTimer + "s)";
      } else {
        btn.disabled = false;
        btn.textContent = "🔄 नया OTP भेजें";
      }
    }
    if (authUI.otpTimer <= 0) clearInterval(authUI.otpInterval);
  }, 1000);
}

async function handleVerifyOtp() {
  const otpEl = document.getElementById("authOtpInput");
  const entered = (otpEl ? otpEl.value : "").replace(/\D/g, "");
  if (entered.length !== 6) {
    setAuthStatus("⚠️ कृपया 6 अंकों का पूरा OTP कोड डालें।", "err");
    return;
  }

  if (authUI.firebaseConfirmation) {
    setAuthStatus("🔐 OTP सत्यापित किया जा रहा है...", "info");
    try {
      await authUI.firebaseConfirmation.confirm(entered);
      closeOtpBanner();
      proceedAfterAuth({
        accountId: "phone_" + authUI.pendingPhone,
        method: "Mobile OTP (Live SMS Verified)",
        phone: authUI.pendingPhone,
        email: "",
        name: "",
        photo: ""
      });
      return;
    } catch (err) {
      setAuthStatus("❌ गलत OTP कोड! कृपया मोबाइल SMS में आया सही 6 अंकों का कोड डालें।", "err");
      return;
    }
  }

  if (entered !== authUI.generatedOtp) {
    setAuthStatus("❌ OTP मेल नहीं खाया! कृपया ऊपर आए 6 अंकों के कोड को सही से लिखें।", "err");
    return;
  }
  closeOtpBanner();
  proceedAfterAuth({
    accountId: "phone_" + authUI.pendingPhone,
    method: "Mobile OTP (Local Verified)",
    phone: authUI.pendingPhone,
    email: "",
    name: "",
    photo: ""
  });
}

function loginDefaultAashene() {
  if (!ensureTermsAccepted()) return;
  const accs = loadAccounts();
  const existing = accs["owner_aashene_marko"];
  state.auth = { loggedIn: true, accountId: "owner_aashene_marko", method: "AASHENEE Official Default" };
  if (existing) {
    state.profile = Object.assign({}, DEFAULT_PROFILE, existing.profile);
    state.completedChapters = existing.completedChapters || {};
    state.chapterNotes = existing.chapterNotes || {};
    state.chapterPhotos = existing.chapterPhotos || {};
    state.practicalDone = existing.practicalDone || {};
    state.examTestHistory = existing.examTestHistory || [];
    state.mission95 = Object.assign(JSON.parse(JSON.stringify(DEFAULT_STATE.mission95)), existing.mission95 || {});
    state.baDocsDone = existing.baDocsDone || {};
    state.reminders = existing.reminders || null;
    state.board28History = existing.board28History || [];
    state.focusHistory = existing.focusHistory || [];
    state.roadmapDone = existing.roadmapDone || {};
    state.selectedGoal = existing.selectedGoal || state.profile.goal;
    state.wrongQuizIndices = existing.wrongQuizIndices || [];
    state.quizHistory = existing.quizHistory || [];
  } else {
    state.profile = JSON.parse(JSON.stringify(DEFAULT_PROFILE));
  }
  saveState();
  enterMainApp();
}

function proceedAfterAuth(info) {
  const accs = loadAccounts();
  const existing = accs[info.accountId];
  if (existing && existing.profile && existing.profile.name) {
    state.auth = { loggedIn: true, accountId: info.accountId, method: info.method };
    state.profile = Object.assign({}, DEFAULT_PROFILE, existing.profile, { isDefaultOwner: false });
    state.completedChapters = existing.completedChapters || {};
    state.chapterNotes = existing.chapterNotes || {};
    state.chapterPhotos = existing.chapterPhotos || {};
    state.practicalDone = existing.practicalDone || {};
    state.examTestHistory = existing.examTestHistory || [];
    state.mission95 = Object.assign(JSON.parse(JSON.stringify(DEFAULT_STATE.mission95)), existing.mission95 || {});
    state.baDocsDone = existing.baDocsDone || {};
    state.reminders = existing.reminders || null;
    state.board28History = existing.board28History || [];
    state.focusHistory = existing.focusHistory || [];
    state.roadmapDone = existing.roadmapDone || {};
    state.selectedGoal = existing.selectedGoal || state.profile.goal;
    state.wrongQuizIndices = existing.wrongQuizIndices || [];
    state.quizHistory = existing.quizHistory || [];
    saveState();
    enterMainApp();
  } else {
    authUI.step = "onboarding";
    authUI.pendingMethod = info.method;
    authUI.pendingEmail = info.email || "";
    authUI.pendingPhone = info.phone || "";
    authUI.pendingName = info.name || "";
    authUI.pendingPhoto = info.photo || "";
    authUI.pendingAccountId = info.accountId;
    authUI.statusMsg = "";
    renderAuthScreen();
  }
}

function handleOnboardPhoto(ev) {
  const file = ev.target.files && ev.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(e) {
    authUI.pendingPhoto = e.target.result;
    const prev = document.getElementById("onboardPhotoPreview");
    if (prev) prev.src = authUI.pendingPhoto;
  };
  reader.readAsDataURL(file);
}

function resetOnboardPhoto() {
  authUI.pendingPhoto = "";
  const prev = document.getElementById("onboardPhotoPreview");
  if (prev) prev.src = AASHENEE_LOGO_URI;
}

function submitOnboardingForm() {
  const name = (document.getElementById("obName").value || "").trim();
  const parentName = (document.getElementById("obParent").value || "").trim();
  const dob = (document.getElementById("obDob").value || "").trim();
  const phone = (document.getElementById("obPhone").value || "").trim();
  const email = (document.getElementById("obEmail").value || "").trim();
  const className = (document.getElementById("obClass").value || "").trim() || "कक्षा 12वीं (Arts — MP Board)";
  const school = (document.getElementById("obSchool").value || "").trim();
  const address = (document.getElementById("obAddr").value || "").trim();
  const goal = (document.getElementById("obGoal").value || "").trim() || "IAS / Collector (UPSC)";

  if (!name || !school) {
    setAuthStatus("⚠️ कृपया कम-से-कम विद्यार्थी का पूरा नाम और विद्यालय का नाम अवश्य भरें।", "err");
    return;
  }

  const accId = authUI.pendingAccountId || ("student_" + (phone || email || Date.now()));
  state.auth = { loggedIn: true, accountId: accId, method: authUI.pendingMethod || "Student Portal" };
  state.profile = {
    name, parentName, dob, phone, email, className, school, address, goal,
    photo: authUI.pendingPhoto || "",
    loginMethod: authUI.pendingMethod || "Student Portal",
    termsAccepted: true,
    isDefaultOwner: false
  };
  state.selectedGoal = APP_DATA.roadmap_goals[goal] ? goal : "IAS / Collector (UPSC)";
  state.completedChapters = {};
  state.chapterNotes = {};
  state.chapterPhotos = {};
  state.practicalDone = {};
  state.examTestHistory = [];
  state.mission95 = JSON.parse(JSON.stringify(DEFAULT_STATE.mission95));
  state.baDocsDone = {};
  state.reminders = null;
  state.board28History = [];
  state.focusHistory = [];
  state.roadmapDone = {};
  state.wrongQuizIndices = [];
  state.quizHistory = [];
  saveState();
  enterMainApp();
}

function logoutAccount() {
  if (!confirm("क्या आप लॉगआउट करके लॉगिन स्क्रीन पर जाना चाहती/चाहते हैं? (आपका डेटा सुरक्षित रहेगा)")) return;
  saveState();
  state.auth.loggedIn = false;
  safeSet(STORAGE_KEY, JSON.stringify(state));
  authUI.step = "login";
  authUI.otpSent = false;
  authUI.statusMsg = "";
  showAuthGate();
}

function showAuthGate() {
  document.getElementById("appContainer").style.display = "none";
  document.getElementById("authScreen").style.display = "flex";
  renderAuthScreen();
  window.scrollTo(0, 0);
}

function enterMainApp() {
  document.getElementById("authScreen").style.display = "none";
  document.getElementById("appContainer").style.display = "block";
  navStack = [{ view: "home", label: "होम डैशबोर्ड" }];
  updateProfileUI();
  applyLayout();
  renderApp();
  window.scrollTo(0, 0);
  if (typeof checkAndTriggerBirthdayWelcome === "function") checkAndTriggerBirthdayWelcome();
}

function renderAuthScreen() {
  const wrap = document.getElementById("authScreen");
  const fbCfg = getFirebaseConfig();
  const gCid = getGoogleClientId();
  const isHostedHttp = (location.protocol === "https:" || location.hostname === "localhost");
  const liveReady = !!(isHostedHttp && (fbCfg || gCid));

  const statusHTML = authUI.statusMsg
    ? `<div class="status-box show status-${authUI.statusType}">${esc(authUI.statusMsg)}</div>`
    : "";

  if (authUI.step === "onboarding") {
    const goalsList = Object.keys(APP_DATA.roadmap_goals);
    wrap.innerHTML = `
      <div class="auth-card" style="max-width:600px;">
        <div class="auth-logo-wrap" style="margin-bottom:14px;">
          <div class="avatar-circle" style="width:76px;height:76px;border-width:3px;margin-bottom:8px;">
            <img id="onboardPhotoPreview" src="${authUI.pendingPhoto || DSM_SEAL_URI}" alt="Student Photo">
          </div>
          <h2 style="font-size:19px;color:#fff;">📝 विद्यार्थी पंजीकरण (Full Student Details)</h2>
          <p style="font-size:12.5px;color:#94a3b8;margin-top:2px;">सत्यापित माध्यम: <strong style="color:#6ee7b7;">${esc(authUI.pendingMethod)}</strong></p>
          <div class="flex-row mt-12" style="justify-content:center;">
            <label class="btn btn-primary" style="cursor:pointer;">
              📷 अपना फोटो लगाएँ
              <input type="file" accept="image/*" style="display:none;" onchange="handleOnboardPhoto(event)">
            </label>
            <button type="button" class="btn" onclick="resetOnboardPhoto()">🛡️ डिफ़ॉल्ट DSM मुहर रखें</button>
          </div>
        </div>

        <div class="form-grid">
          <div>
            <label class="field-label">विद्यार्थी का पूरा नाम *</label>
            <input class="input-field" id="obName" value="${esc(authUI.pendingName)}" placeholder="अपना पूरा नाम लिखें">
          </div>
          <div>
            <label class="field-label">पिता / माता का नाम</label>
            <input class="input-field" id="obParent" placeholder="पिता या माता का नाम">
          </div>
          <div>
            <label class="field-label">जन्म तिथि (DOB)</label>
            <input class="input-field" id="obDob" type="date">
          </div>
          <div>
            <label class="field-label">मोबाइल नंबर (+91)</label>
            <input class="input-field" id="obPhone" value="${esc(authUI.pendingPhone)}" placeholder="10 अंकों का नंबर">
          </div>
          <div>
            <label class="field-label">ईमेल (Gmail)</label>
            <input class="input-field" id="obEmail" value="${esc(authUI.pendingEmail)}" placeholder="name@gmail.com">
          </div>
          <div>
            <label class="field-label">कक्षा एवं संकाय</label>
            <input class="input-field" id="obClass" value="कक्षा 12वीं (Arts — MP Board)">
          </div>
        </div>
        <div class="mt-12">
          <label class="field-label">विद्यालय का नाम *</label>
          <input class="input-field" id="obSchool" placeholder="अपने विद्यालय का नाम लिखें">
        </div>
        <div class="mt-12">
          <label class="field-label">पूरा पता (गाँव/शहर, तहसील, जिला, राज्य)</label>
          <input class="input-field" id="obAddr" placeholder="गाँव, पोस्ट, तहसील, जिला, मध्य प्रदेश">
        </div>
        <div class="mt-12">
          <label class="field-label">भविष्य का लक्ष्य (Dream Career)</label>
          <select class="input-field" id="obGoal">
            ${goalsList.map(g => `<option value="${esc(g)}">${esc(g)}</option>`).join("")}
            <option value="अन्य (Other)">अन्य (Other)</option>
          </select>
        </div>

        ${statusHTML}

        <div class="flex-between mt-12">
          <button type="button" class="btn" onclick="authUI.step='login';authUI.statusMsg='';renderAuthScreen();">⬅️ वापस लॉगिन पर</button>
          <button type="button" class="btn btn-green" onclick="submitOnboardingForm()">✅ पंजीकरण पूर्ण करें व ऐप खोलें</button>
        </div>
      </div>
    `;
    return;
  }

  wrap.innerHTML = `
    <div class="auth-card">
      <div class="auth-logo-wrap">
        <div class="auth-emblem">
          <img src="${AASHENEE_LOGO_URI}" alt="AASHENEE Official Logo">
        </div>
        <div style="font-size:24px;font-weight:900;letter-spacing:1px;color:#fff;">AASHENEE</div>
        <div style="font-size:12.5px;color:#94a3b8;margin-top:2px;">MP Board कक्षा 12वीं Arts • संपूर्ण डिजिटल पुस्तक व करियर पोर्टल</div>
        <div class="flex-row" style="justify-content:center;margin-top:8px;">
          <span class="badge badge-green">🛡️ 100% कॉपीराइट-मुक्त</span>
          <span class="badge">👨‍💻 निर्माता: DHARMENDRA SINGH MARKO</span>
          <span class="badge ${liveReady ? 'badge-green' : 'badge-amber'}">${liveReady ? '🟢 Live Google सक्रिय' : '⚡ 1-टच खाता चयन + ऑफ़लाइन रेडी'}</span>
        </div>
      </div>

      <div class="auth-tabs">
        <button type="button" class="auth-tab ${authUI.tab==='google'?'active':''}" onclick="authUI.tab='google';authUI.statusMsg='';renderAuthScreen();">🔵 Google अकाउंट</button>
        <button type="button" class="auth-tab ${authUI.tab==='phone'?'active':''}" onclick="authUI.tab='phone';authUI.statusMsg='';renderAuthScreen();">📱 मोबाइल + OTP</button>
      </div>

      ${authUI.tab === "google" ? `
        <div>
          <button type="button" class="google-btn" onclick="handleGoogleLogin()">
            <svg width="20" height="20" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>
            <span>Google से लॉगिन करें (Gmail चुनें)</span>
          </button>

          <div class="g-divider">या सीधे Gmail लिखकर लॉगिन करें</div>

          <form autocomplete="on" onsubmit="event.preventDefault(); handleGoogleLogin();">
            <div class="flex-row">
              <input class="input-field" id="offlineGoogleEmail" name="email" type="email" autocomplete="email username" style="flex:1;" placeholder="अपना Gmail लिखें (जैसे: naam@gmail.com)">
              <button type="submit" class="btn btn-primary" style="padding:10px 14px;">आगे बढ़ें ➜</button>
            </div>
          </form>
        </div>
      ` : `
        <div>
          <label class="field-label">अपना 10 अंकों का मोबाइल नंबर डालें:</label>
          <div class="flex-row">
            <span class="chip" style="padding:10px 12px;margin:0;font-weight:800;">+91</span>
            <input class="input-field" id="authPhoneInput" style="flex:1;" type="tel" maxlength="10" value="${esc(authUI.pendingPhone)}" placeholder="9876543210">
            <button type="button" class="btn btn-amber" onclick="handleSendOtp()">OTP भेजें</button>
          </div>
          <div id="recaptcha-container"></div>

          ${authUI.otpSent ? `
            <div class="mt-12" style="background:rgba(16,185,129,0.08);border:1px solid rgba(16,185,129,0.35);padding:12px;border-radius:12px;">
              <label class="field-label" style="color:#6ee7b7;">6 अंकों का OTP कोड डालें:</label>
              <div class="flex-row">
                <input class="input-field" id="authOtpInput" style="flex:1;letter-spacing:4px;font-size:17px;font-weight:800;text-align:center;" type="tel" maxlength="6" placeholder="------" onkeydown="if(event.key==='Enter') handleVerifyOtp()">
                <button type="button" class="btn btn-green" onclick="handleVerifyOtp()">सत्यापित करें ✓</button>
              </div>
              <div class="flex-between mt-12">
                <span style="font-size:11.5px;color:#94a3b8;">${fbCfg && isHostedHttp ? 'असली SMS भेजा गया' : 'लोकल ऑटो-OTP जनरेट हुआ'}</span>
                <button type="button" class="btn" id="resendOtpBtn" style="padding:4px 9px;font-size:12px;" onclick="handleSendOtp()" ${authUI.otpTimer > 0 ? 'disabled' : ''}>${authUI.otpTimer > 0 ? 'पुनः OTP भेजें (' + authUI.otpTimer + 's)' : '🔄 नया OTP भेजें'}</button>
              </div>
            </div>
          ` : ""}
        </div>
      `}

      <label class="check-row">
        <input type="checkbox" id="authTermsCb" ${authUI.termsChecked ? "checked" : ""} onchange="authUI.termsChecked=this.checked;">
        <span>मैं <strong>AASHENEE</strong> की <button type="button" class="link-btn" onclick="openTermsModal()">नियम एवं शर्तें (Terms & Conditions), गोपनीयता नीति और 100% कॉपीराइट-मुक्त घोषणा</button> से पूर्णतः सहमत हूँ।</span>
      </label>

      ${statusHTML}

      <div style="border-top:1px solid var(--border);margin-top:14px;padding-top:12px;display:flex;flex-direction:column;gap:8px;">
        <button type="button" class="btn btn-primary" style="width:100%;justify-content:center;" onclick="loginDefaultAashene()">
          🎓 विद्यार्थी प्रवेश (सीधे ऐप खोलें)
        </button>
        <button type="button" class="btn" style="width:100%;justify-content:center;font-size:12px;" onclick="authUI.showFirebasePanel=!authUI.showFirebasePanel;renderAuthScreen();">
          ⚙️ Live असली Google अकाउंट सूची व SMS OTP सेटअप
        </button>
      </div>

      ${authUI.showFirebasePanel ? `
        
        <div class="card mb-12" style="border-color:rgba(167,139,250,0.55);">
      <div class="flex-between">
        <div>
          <div class="card-title" style="color:#ddd6fe;">🙈 पता / लोकेशन / नंबर छुपाने की सेटिंग</div>
          <div class="card-desc">डिफ़ॉल्ट रूप से पता और मोबाइल नंबर स्क्रीन पर छिपे रहते हैं; चाहें तो 1 क्लिक में दिखा/बदल सकते हैं।</div>
        </div>
        <button type="button" class="btn ${state.privacyHidePersonal !== false ? 'btn-amber' : 'btn-green'}" onclick="togglePrivacyHidePersonal()">
          ${state.privacyHidePersonal !== false ? '🙈 अभी छिपा है (दिखाएँ)' : '👁️ अभी दिख रहा है (छुपाएँ)'}
        </button>
      </div>
    </div>

    <div class="card mb-12" style="border-color:rgba(56,189,248,0.5);">
      <div class="flex-between mb-12">
        <div>
          <div class="card-title" style="color:#7dd3fc;">🔐 वैकल्पिक विद्यार्थी ऐप लॉक (4-अंक PIN — आपकी मर्ज़ी से)</div>
          <div class="card-desc">जिसे ऐप लॉक लगाना हो वही इसे चालू करे; जिसे नहीं लगाना उसके लिए यह बंद रहेगा।</div>
        </div>
        <span class="badge ${state.appLock && state.appLock.enabled ? 'badge-green' : 'badge-amber'}">${state.appLock && state.appLock.enabled ? '🔒 अभी चालू है' : '🔓 अभी बंद है'}</span>
      </div>
      <div class="flex-row">
        <input type="password" inputmode="numeric" maxlength="4" id="newPinInp" class="input-field" style="max-width:190px;letter-spacing:4px;font-weight:800;" placeholder="नया 4 अंक PIN">
        <button type="button" class="btn btn-green" onclick="enableStudentAppLock()">🔒 PIN सेट व चालू करें</button>
        ${state.appLock && state.appLock.enabled ? `<button type="button" class="btn btn-danger" onclick="disableStudentAppLock()">🔓 ऐप लॉक बंद करें</button><button type="button" class="btn btn-primary" onclick="lockAppNow()">🔐 अभी लॉक करें</button>` : ""}
      </div>
      <div id="pinSetMsg" style="font-size:12.5px;color:#6ee7b7;margin-top:8px;font-weight:700;"></div>
    </div>

    <div class="card mt-12" style="background:#070d1c;border-color:rgba(245,158,11,0.4);">
          <div style="font-size:13px;font-weight:800;color:#fcd34d;margin-bottom:6px;">🔧 असली Google सिस्टम Account Picker कैसे चालू करें?</div>
          <div style="font-size:12px;color:#cbd5e1;line-height:1.55;">
            ऑफ़लाइन फ़ाइल (file://) पर सुरक्षा कारणों से ब्राउज़र फोन के निजी Google खाते नहीं देता। लाइव <strong>HTTPS</strong> वेबसाइट (जैसे GitHub Pages / Netlify) पर अपलोड करके नीचे अपना <strong>Google OAuth Client ID</strong> या <strong>Firebase Config</strong> डालते ही असली Google खाता सूची खुलने लगेगी:
          </div>
          <label class="field-label mt-12">विकल्प 1 — Google OAuth Client ID (सबसे आसान):</label>
          <input class="input-field" id="googleClientIdInput" value="${esc(gCid)}" placeholder="1234567890-xxxx.apps.googleusercontent.com">
          <label class="field-label mt-12">विकल्प 2 — Firebase Web Config JSON (Google + असली SMS OTP दोनों):</label>
          <textarea class="input-field" id="fbConfigTextarea" rows="3" style="font-family:monospace;font-size:12px;" placeholder='{"apiKey":"...","authDomain":"...","projectId":"..."}'>${esc(fbCfg ? JSON.stringify(fbCfg) : "")}</textarea>
          <div class="flex-row mt-12">
            <button type="button" class="btn btn-green" onclick="saveLiveAuthSettings()">💾 सेटिंग सेव करें</button>
            <button type="button" class="btn btn-danger" onclick="clearLiveAuthSettings()">हटाएँ</button>
          </div>
        </div>
      ` : ""}
    </div>
  `;
}

/* ================= SIDEBAR & LAYOUT ================= */
const MENU_ITEMS = [
  { id: "home", icon: "🏠", label: "होम डैशबोर्ड" },
  { id: "board_result_hub", icon: "🎓", label: "बोर्ड रिजल्ट पोर्टल व 7-विषय संयुक्त मार्कशीट" },
  { id: "autovoice_hub", icon: "🎙️", label: "ऑटो-वॉइस टैप टेस्ट (4 विकल्प • सभी विषय)" },
  { id: "preboard_hub", icon: "🚨", label: "प्री-बोर्ड 2027 (हर विषय + ऑटो-वॉइस टेस्ट)" },
  { id: "exam_timetable", icon: "📅", label: "परीक्षा टाइम-टेबल व काउंटडाउन (2027)" },
  { id: "varshik_hub", icon: "🏆", label: "वार्षिक परीक्षा रिवीज़न व टेस्ट (30/60 दिन)" },
  { id: "mission95", icon: "🎯", label: "मिशन 95% (वार्षिक 5-फॉर्मेट टेस्ट)" },
  { id: "focus_lock", icon: "🔒", label: "फोकस लॉक मोड (बिना भटकाव पढ़ाई)" },
  { id: "smart_writing", icon: "🧠", label: "बिना रट्टा समझें व बोर्ड कॉपी लेखन" },
  { id: "reminders", icon: "🔔", label: "ऑटो पढ़ाई नोटिफिकेशन व अलार्म" },
  { id: "cloud_update", icon: "☁️", label: "ऑनलाइन ऑटो-अपडेट (Cloud Sync)" },
  { id: "geo", icon: "🌍", label: "भूगोल पूर्ण पुस्तक (28 अध्याय)" },
  { id: "atlas", icon: "🗺️", label: "चित्र व मानचित्र एटलस (Maps)" },
  { id: "practical", icon: "🧪", label: "प्रयोगात्मक भूगोल कॉपी व प्रोजेक्ट (30 अंक)" },
  { id: "exams2026", icon: "📋", label: "2026 त्रैमासिक व अर्धवार्षिक पेपर + टेस्ट" },
  { id: "vvi", icon: "🔥", label: "VVI Important Questions" },
  { id: "others", icon: "📚", label: "अन्य 4 विषय (इतिहास/राजनीति/हिंदी/अंग्रेजी)" },
  { id: "search", icon: "🔍", label: "किताब में खोजें (Offline Search)" },
  { id: "topper", icon: "🏆", label: "टॉपर लैब व फ्लैशकार्ड" },
  { id: "quiz", icon: "📝", label: "एडैप्टिव टेस्ट व PNG स्कोर कार्ड" },
  { id: "ba_guide", icon: "🎓", label: "12वीं के बाद B.A. संपूर्ण गाइड" },
  { id: "roadmap", icon: "🗺️", label: "30-दिन करियर रोडमैप" },
  { id: "english", icon: "🇬🇧", label: "English Speaking (Basic → Pro)" },
  { id: "math", icon: "📐", label: "गणित सूत्र व सरल हल" },
  { id: "essays", icon: "✍️", label: "निबंध, एप्लीकेशन व परीक्षा नियम" },
  { id: "timetable", icon: "⏰", label: "फिक्स टाइमटेबल व मनोविज्ञान" },
  { id: "safety", icon: "🚨", label: "आपातकालीन कॉल नंबर व सुरक्षा गाइड (112/100/108)" },
  { id: "legal", icon: "📜", label: "नियम, शर्तें व कॉपीराइट नीति" },
  { id: "profile", icon: "👤", label: "प्रोफाइल, लोगो व सेटिंग्स" }
];

function toggleSidebar(open) {
  document.getElementById("sidebar").classList.toggle("open", open);
  document.getElementById("backdrop").classList.toggle("open", open);
}

let _layoutDebounceTimer = null;

function detectDeviceDisplayProfile() {
  const vw = window.innerWidth || document.documentElement.clientWidth || 360;
  const vh = window.innerHeight || document.documentElement.clientHeight || 640;
  const dpr = Number(window.devicePixelRatio) || 1;
  const isLandscape = vw > vh * 1.08;
  const isWideScreen = vw >= 920;
  // High-DPI phones in landscape (e.g., 640x360 at DPR 2..3.5) switch cleanly to full PC layout
  const autoPc = isWideScreen || (isLandscape && vw >= 540 && dpr >= 1.25);

  // DPI-aware readable font scale while honoring user's chosen base fontSize
  let dpiAdj = 0;
  if (isLandscape && vh <= 460 && dpr >= 2) {
    dpiAdj = -1;
  } else if (!isLandscape && dpr >= 3 && vw <= 412) {
    dpiAdj = 1;
  }
  const effectiveFontPx = Math.max(14, Math.min(22, (Number(state.fontSize) || 16) + dpiAdj));
  return { vw, vh, dpr, isLandscape, autoPc, effectiveFontPx };
}

function applyLayout() {
  const prof = detectDeviceDisplayProfile();
  document.body.classList.remove("force-pc", "force-mobile", "auto-landscape-pc");
  document.body.setAttribute("data-dpr", String(prof.dpr.toFixed(2)));
  document.body.setAttribute("data-orient", prof.isLandscape ? "landscape" : "portrait");

  const btn = document.getElementById("layoutBtn");
  let isPcActive = false;

  if (state.layoutMode === "pc") {
    document.body.classList.add("force-pc");
    isPcActive = true;
  } else if (state.layoutMode === "mobile") {
    document.body.classList.add("force-mobile");
    isPcActive = false;
  } else {
    if (prof.autoPc) {
      document.body.classList.add("auto-landscape-pc");
      isPcActive = true;
    } else {
      isPcActive = false;
    }
  }

  if (btn) {
    btn.textContent = isPcActive ? "📱 Mobile मोड" : "💻 PC मोड";
  }
  document.documentElement.style.setProperty("--read-size", prof.effectiveFontPx + "px");
}

function scheduleLayoutRefresh() {
  if (_layoutDebounceTimer) clearTimeout(_layoutDebounceTimer);
  _layoutDebounceTimer = setTimeout(() => {
    applyLayout();
  }, 90);
}

function toggleLayout() {
  const prof = detectDeviceDisplayProfile();
  const currentlyPc =
    state.layoutMode === "pc" ||
    (state.layoutMode === "auto" && prof.autoPc);
  state.layoutMode = currentlyPc ? "mobile" : "pc";
  saveState();
  applyLayout();
}

function getUserAvatarSrc() {
  // Custom uploaded photo if present, otherwise permanent Official AASHENEE Logo!
  return state.profile.photo ? state.profile.photo : AASHENEE_LOGO_URI;
}

function updateProfileUI() {
  const p = state.profile;
  document.getElementById("sideName").textContent = p.name;
  document.getElementById("sideSchool").textContent = isPersonalHidden() ? (p.className || "कक्षा 12वीं (Arts — MP Board)") : (p.school || p.className);
  // Topbar Branding ALWAYS shows Official AASHENEE Logo
  document.getElementById("topBrandLogo").innerHTML = `<img src="${AASHENEE_LOGO_URI}" alt="AASHENEE Logo">`;
  // Sidebar Profile Avatar shows user's photo OR Official AASHENEE Logo by default
  document.getElementById("sideAvatar").innerHTML = `<img src="${getUserAvatarSrc()}" alt="Profile">`;
  const topAv = document.getElementById("topProfileAvatar");
  if (topAv) topAv.innerHTML = `<img src="${getUserAvatarSrc()}" alt="Profile">`;
}

/* ================= NAVIGATION ENGINE ================= */
function goRoot(viewId) {
  if (!allowLeavingActiveTest(viewId)) return;
  const item = MENU_ITEMS.find(m => m.id === viewId) || { id: "home", label: "होम डैशबोर्ड" };
  navStack = [{ view: item.id, label: item.label }];
  toggleSidebar(false);
  renderApp();
  window.scrollTo(0, 0);
}

function pushView(viewObj) {
  navStack.push(viewObj);
  renderApp();
  window.scrollTo(0, 0);
}

function goBack() {
  if (!allowLeavingActiveTest("back")) return;
  if (navStack.length > 1) {
    navStack.pop();
    renderApp();
    window.scrollTo(0, 0);
  } else {
    goRoot("home");
  }
}

function jumpCrumb(idx) {
  navStack = navStack.slice(0, idx + 1);
  renderApp();
  window.scrollTo(0, 0);
}

function renderChrome() {
  const rootId = navStack[0].view;
  const sideNav = document.getElementById("sideNav");
  sideNav.innerHTML = MENU_ITEMS.map(m => `
    <button class="nav-item ${rootId === m.id ? "active" : ""}" onclick="goRoot('${m.id}')">
      <span>${m.icon}</span><span>${esc(m.label)}</span>
    </button>
  `).join("") + `
    <button class="nav-item" style="color:#fca5a5;margin-top:8px;border-top:1px solid var(--border);border-radius:0;padding-top:12px;" onclick="logoutAccount()">
      <span>🚪</span><span>लॉगआउट / खाता बदलें</span>
    </button>
  `;

  document.querySelectorAll(".b-btn").forEach(b => {
    b.classList.toggle("active", b.getAttribute("data-nav") === rootId);
  });

  const strip = document.getElementById("navStrip");
  if (navStack.length > 1 || rootId !== "home") {
    strip.style.display = "flex";
    const bc = document.getElementById("breadcrumb");
    bc.innerHTML = navStack.map((n, i) => {
      if (i === navStack.length - 1) return `<span class="crumb-current">${esc(n.label)}</span>`;
      return `<button class="crumb-link" onclick="jumpCrumb(${i})">${esc(n.label)}</button><span>›</span>`;
    }).join("");
  } else {
    strip.style.display = "none";
  }
}

/* ================= MAIN RENDER ROUTER ================= */
function renderApp() {
  renderChrome();
  const cur = navStack[navStack.length - 1];
  const el = document.getElementById("appView");

  let content = "";
  switch (cur.view) {
    case "home": content = viewHome(); break;
    case "geo": content = viewGeoParts(); break;
    case "geo_part": content = viewGeoChapters(cur.partId); break;
    case "geo_chapter": content = viewGeoChapterDetail(cur.partId, cur.chapIdx); break;
    case "atlas": content = viewAtlas(); break;
    case "practical": content = viewPracticalHub(); break;
    case "practical_exp": content = viewPracticalDetail(cur.expIdx); break;
    case "exams2026": content = viewExams2026Hub(); break;
    case "exam_paper": content = viewExamPaperDetail(cur.paperId); break;
    case "exam_retest": content = viewExamRetest(cur.paperId); break;
    case "varshik_hub": content = viewVarshikHub(); break;
    case "varshik_rev": content = viewVarshikRevision(); break;
    case "varshik_test": content = viewVarshikTest(); break;
    case "varshik_drill": content = viewVarshikDrill(); break;
    case "autovoice_hub": content = viewAutoVoiceHubPage(); break;
    case "varshik_autovoice": content = viewVarshikAutoVoice(); break;
    case "preboard_hub": content = viewPreboardHub(); break;
    case "exam_timetable": content = viewExamTimetableHub(); break;
    case "mission95": content = viewMission95Hub(); break;
    case "mission95_test": content = viewMission95Test(); break;
    case "board28_test": content = viewBoard28Test(); break;
    case "ba_guide": content = viewBaGuide(); break;
    case "reminders": content = viewRemindersHub(); break;
    case "focus_lock": content = viewFocusLockHub(); break;
    case "smart_writing": content = viewSmartWritingHub(); break;
    case "cloud_update": content = viewCloudUpdateHub(); break;
    case "vvi": content = viewVVI(); break;
    case "others": content = viewOtherSubjects(); break;
    case "other_sub": content = viewOtherSubjectChapters(cur.subId); break;
    case "other_chap": content = viewOtherChapterDetail(cur.subId, cur.chapIdx); break;
    case "search": content = viewOfflineSearch(cur.query || ""); break;
    case "topper": content = viewTopperLab(); break;
    case "quiz": content = viewQuiz(); break;
    case "roadmap": content = viewRoadmap(); break;
    case "roadmap_day": content = viewRoadmapDay(cur.dayIdx); break;
    case "english": content = viewEnglish(); break;
    case "math": content = viewMath(); break;
    case "essays": content = viewEssays(); break;
    case "timetable": content = viewTimetable(); break;
    case "board_result_hub": content = renderBoardResultAndConsolidatedSection(); break;
    case "safety": content = viewSafety(); break;
    case "legal": content = viewLegal(); break;
    case "profile": content = viewProfile(); break;
    default: content = viewHome();
  }
  if (cur.view !== "varshik_test") stopVpTimer();
  if (cur.view !== "varshik_autovoice") clearVpAutoTimers();
  stopUniversalSpeech();
  el.innerHTML = content + `
    <footer class="app-footer">
      <div class="flex-row" style="justify-content:center;margin-bottom:6px;">
        <img src="${AASHENEE_LOGO_URI}" alt="AASHENEE" style="width:20px;height:20px;border-radius:5px;">
        <strong>AASHENEE</strong> • निर्माता एवं डेवलपर: <strong>DHARMENDRA SINGH MARKO</strong> • 100% मौलिक एवं कॉपीराइट-मुक्त
      </div>
      <div>
        <button type="button" class="link-btn" onclick="goRoot('legal')">📜 नियम, शर्तें व गोपनीयता नीति</button> •
        <button type="button" class="link-btn" onclick="goRoot('profile')">👤 प्रोफाइल व लोगो</button> •
        <button type="button" class="link-btn" onclick="logoutAccount()">🚪 खाता बदलें</button>
      </div>
    </footer>
  `;
  const isActiveTest = (cur.view === "varshik_autovoice" && typeof vpAutoVoice !== "undefined" && vpAutoVoice && !vpAutoVoice.done);
  document.body.classList.toggle("in-active-test", !!isActiveTest);
  attachSectionSpeakers();
  applyBilingualSubtitles();
}

/* ================= HOME VIEW ================= */
function getGeoProgress() {
  const total = APP_DATA.geo.a.chapters.length + APP_DATA.geo.b.chapters.length + APP_DATA.geo.c.chapters.length;
  let done = 0;
  ["a","b","c"].forEach(p => {
    APP_DATA.geo[p].chapters.forEach(c => { if (state.completedChapters[c.id]) done++; });
  });
  return { done, total, pct: Math.round((done / total) * 100) };
}

function viewHome() {
  const prog = getGeoProgress();
  const roadDoneCount = Object.values(state.roadmapDone).filter(Boolean).length;
  return `
    <div class="hero-banner">
      <div class="flex-between">
        <div class="flex-row" style="gap:14px;">
          <div class="avatar-circle" style="width:58px;height:58px;border-width:2.5px;cursor:pointer;" onclick="goRoot('profile')">
            <img src="${getUserAvatarSrc()}" alt="Avatar">
          </div>
          <div>
            <span class="badge badge-green">🛡️ 100% कॉपीराइट-मुक्त • Deep Dark Mode</span>
            <h1 style="margin-top:6px;">नमस्ते, ${esc(state.profile.name)}!</h1>
            <p>${isPersonalHidden() ? esc(state.profile.className) : esc(state.profile.school) + " • " + esc(state.profile.address || state.profile.className)}</p>
            <p style="margin-top:4px;color:#fcd34d;font-weight:700;">🎯 लक्ष्य: ${esc(state.profile.goal)}</p>
          </div>
        </div>
        ${renderVarshikCountdownWidget()}
      </div>
      <div style="margin-top:14px;">
        <div class="flex-between" style="font-size:13px;">
          <span>🌍 भूगोल पूर्ण पुस्तक प्रगति (28 अध्याय)</span>
          <strong>${prog.done}/${prog.total} अध्याय (${prog.pct}%)</strong>
        </div>
        <div class="progress-bar-wrap"><div class="progress-bar-fill" style="width:${prog.pct}%"></div></div>
      </div>
    </div>

    <div class="search-panel">
      <div style="font-weight:700;font-size:14px;margin-bottom:8px;color:#7dd3fc;">🔍 किताब में सीधे कोई भी शब्द, परिभाषा या प्रश्न खोजें (100% सटीक ऑफलाइन उत्तर)</div>
      <div class="flex-row">
        <input class="input-field" id="homeSearchInput" style="flex:1;" placeholder="जैसे: नव-निश्चयवाद, स्वेज नहर, झाबुआ, हड़प्पा, प्रवास, इंदिरा गांधी नहर..." onkeydown="if(event.key==='Enter') runHomeSearch()">
        <button class="btn btn-primary" onclick="runHomeSearch()">खोजें</button>
      </div>
    </div>

    <div class="section-title">✨ सभी स्टडी सेक्शन (क्लिक करें और अंदर तक खुलते जाएं)</div>
    <div class="grid-cards">
      <button class="card card-click" style="border:2px solid #38bdf8;background:linear-gradient(135deg,#092140,#111b36);" onclick="goRoot('board_result_hub')">
        <span class="card-icon">🎓</span>
        <span class="badge" style="margin-bottom:6px;">रोल नंबर • आधिकारिक रिजल्ट • 7-विषय मार्कशीट</span>
        <div class="card-title">बोर्ड रिजल्ट पोर्टल व 7-विषय संयुक्त मार्कशीट</div>
        <div class="card-desc">रोल नंबर सेव करें, सीधे आधिकारिक रिजल्ट पोर्टल खोलें और सभी 7 विषयों की एक साथ संयुक्त मार्कशीट देखें।</div>
      </button>
      <button class="card card-click" style="border:2px solid #ef4444;background:linear-gradient(135deg,#3b0a14,#1a1026);" onclick="goRoot('safety')">
        <span class="card-icon">🚨</span>
        <span class="badge" style="margin-bottom:6px;background:rgba(239,68,68,0.25);color:#fecaca;border-color:#ef4444;">1-टैप कॉल • 112 / 100 / 108 / 1098</span>
        <div class="card-title">आपातकालीन संपर्क नंबर (1-टैप कॉल • 112/100/108)</div>
        <div class="card-desc">टैप करते ही कॉल लगेगा • हर नंबर किस चीज़ के लिए है, क्या मदद मिलती है और कॉल पर कैसे बात करनी है—पूरा मार्गदर्शन!</div>
      </button>
      <button class="card card-click" style="border:2px solid #f43f5e;background:linear-gradient(135deg,#2a0d1b,#141736);" onclick="goRoot('preboard_hub')">
        <span class="card-icon">🚨</span>
        <span class="badge" style="margin-bottom:6px;background:rgba(244,63,94,0.22);color:#fda4af;border-color:#f43f5e;">09–23 जन. 2027 • अलग सेक्शन</span>
        <div class="card-title">प्री-बोर्ड 2027 (सभी विषय + ऑटो-वॉइस टेस्ट)</div>
        <div class="card-desc">प्री-बोर्ड के सभी विषय अलग-अलग • अंदर ऑटो-वॉइस टेस्ट (बोलकर प्रश्न + हरा/लाल रंग) और अंत में प्रोफ़ेशनल मार्कशीट!</div>
      </button>
      <button class="card card-click" style="border:2px solid rgba(251,191,36,0.85);background:linear-gradient(135deg,#1d1606,#0c1c38);" onclick="goRoot('exam_timetable')">
        <span class="card-icon">📅</span>
        <span class="badge badge-amber" style="margin-bottom:6px;">प्री-बोर्ड व वार्षिक • 2027</span>
        <div class="card-title">सत्र 2026–27 परीक्षा टाइम-टेबल व काउंटडाउन</div>
        <div class="card-desc">कौन-सी परीक्षा कब और कितने बजे है—प्री-बोर्ड व वार्षिक परीक्षा की पूरी समय-सारणी और बचे दिनों का हिसाब!</div>
      </button>
      <button class="card card-click" style="border:2px solid rgba(16,185,129,0.9);background:linear-gradient(135deg,#062a33,#0f1d3d);" onclick="goRoot('autovoice_hub')">
        <span class="card-icon">🎙️</span>
        <span class="badge badge-green" style="margin-bottom:6px;">नया • हरा-लाल जाँच • पॉप-अप उत्तर • मार्कशीट</span>
        <div class="card-title">ऑटो-वॉइस स्मार्ट टेस्ट (4 विकल्प • प्रोफ़ेशनल मार्कशीट)</div>
        <div class="card-desc">हर विषय अलग • खुद प्रश्न पूछेगा • टैप करते ही सही हरा व गलत लाल दिखेगा • अगला प्रश्न खुद बढ़ाएँ • अंत में शानदार बोर्ड मार्कशीट!</div>
      </button>
      <button class="card card-click" style="border:2px solid rgba(251,191,36,0.9);background:linear-gradient(135deg,#0c224a,#261505);" onclick="goRoot('varshik_hub')">
        <span class="card-icon">🏆</span>
        <span class="badge badge-amber" style="margin-bottom:6px;">नया • 30/60 दिन + पूर्ण 70/80 अंक पेपर</span>
        <div class="card-title">वार्षिक परीक्षा रिवीज़न व घुमा-फिरा टेस्ट</div>
        <div class="card-desc">सभी 5 विषयों के सभी 57 पाठ • 5 वस्तुनिष्ठ प्रकार + 2, 3, 4 अंक + मानचित्र/लेखन — पाठ के अंदर से घुमा-फिरा कर टेस्ट!</div>
      </button>
      <button class="card card-click" style="border:2px solid rgba(245,158,11,0.75);background:linear-gradient(135deg,#0f2042,#211606);" onclick="goRoot('mission95')">
        <span class="card-icon">🎯</span>
        <span class="badge badge-amber" style="margin-bottom:6px;">वार्षिक परीक्षा 2027 • 90–95% लक्ष्य</span>
        <div class="card-title">मिशन 95% — 5-फॉर्मेट वार्षिक रिवीजन टेस्ट</div>
        <div class="card-desc">असली बोर्ड पैटर्न (सही विकल्प, खाली स्थान, सत्य/असत्य, सही जोड़ी, एक वाक्य — 28 अंक) + HD मार्कशीट सर्टिफिकेट (WhatsApp शेयर व गैलरी सेव)!</div>
      </button>
      <button class="card card-click" style="border-color:rgba(167,139,250,0.6);" onclick="goRoot('ba_guide')">
        <span class="card-icon">🎓</span>
        <div class="card-title">12वीं के बाद B.A. (कॉलेज) संपूर्ण गाइड</div>
        <div class="card-desc">BA में क्या होता है, NEP 2020 के विषय, IAS/MPPSC/टीचर बेस्ट कॉम्बिनेशन, e-Pravesh एडमिशन व MP छात्रवृत्ति।</div>
      </button>
      <button class="card card-click" style="border-color:rgba(239,68,68,0.6);background:linear-gradient(135deg,#1d0f1d,#0c162b);" onclick="goRoot('focus_lock')">
        <span class="card-icon">🔒</span>
        <div class="card-title">फोकस लॉक मोड (बिना भटकाव पढ़ाई)</div>
        <div class="card-desc">टाइमटेबल सत्र लॉक, फुलस्क्रीन टेस्ट गार्ड, ध्यान भटकाव अलर्ट और कॉल/नोटिफिकेशन/कंट्रोल सेंटर बंद करने की 2-टैप विधि।</div>
      </button>
      <button class="card card-click" style="border-color:rgba(16,185,129,0.65);background:linear-gradient(135deg,#08201d,#0e172a);" onclick="goRoot('smart_writing')">
        <span class="card-icon">🧠</span>
        <div class="card-title">बिना रट्टा समझें व बोर्ड कॉपी लेखन</div>
        <div class="card-desc">रट्टा मारना छोड़ें! 4 वैज्ञानिक तरीके, रट्टा vs 95% टॉपर कॉपी तुलना, भूलने पर बचाव सूत्र व लाइव उत्तर जाँच पैड।</div>
      </button>
            <button class="card card-click" style="border-color:rgba(56,189,248,0.55);" onclick="goRoot('reminders')">
        <span class="card-icon">🔔</span>
        <div class="card-title">ऑटो पढ़ाई नोटिफिकेशन व अलार्म</div>
        <div class="card-desc">दिन में 4 स्मार्ट पढ़ाई रिमाइंडर + रविवार महा-टेस्ट अलार्म (ब्राउज़र अलर्ट + फोन कैलेंडर ऑटो-रिमाइंडर)।</div>
      </button>
      <button class="card card-click" onclick="goRoot('geo')">
        <span class="card-icon">🌍</span>
        <div class="card-title">भूगोल पूर्ण पुस्तक (कक्षा XII)</div>
        <div class="card-desc">खण्ड 'अ' (10), खण्ड 'ब' (12) व खण्ड 'स' (6) — सभी 28 अध्याय पूर्ण पैराग्राफ पाठ, चित्र व मानचित्र सहित।</div>
      </button>
      <button class="card card-click" style="border-color:rgba(245,158,11,0.45);" onclick="goRoot('atlas')">
        <span class="card-icon">🗺️</span>
        <div class="card-title">संपूर्ण चित्र व मानचित्र एटलस</div>
        <div class="card-desc">किताब के सभी विश्व मानचित्र, भारत मानचित्र, पिरामिड, ग्राफ व प्रैक्टिकल चार्ट (Zoom व PNG सेव सहित)।</div>
      </button>
      <button class="card card-click" style="border-color:rgba(16,185,129,0.5);" onclick="goRoot('practical')">
        <span class="card-icon">🧪</span>
        <div class="card-title">प्रयोगात्मक भूगोल कॉपी व प्रोजेक्ट</div>
        <div class="card-desc">कॉपी में देखकर लिखने लायक सभी 10 हल प्रयोग, बाएँ पेज के चित्र, फील्ड सर्वे रिपोर्ट, 20 Viva प्रश्न व अन्य विषय प्रोजेक्ट।</div>
      </button>
      <button class="card card-click" style="border-color:rgba(245,158,11,0.65);background:linear-gradient(135deg,#111d38,#1c1608);" onclick="goRoot('exams2026')">
        <span class="card-icon">📋</span>
        <div class="card-title">2026 त्रैमासिक व अर्धवार्षिक पेपर + टेस्ट</div>
        <div class="card-desc">सभी 5 विषयों के 2026-27 हल प्रश्नपत्र, सटीक परीक्षा तिथियाँ (कब हुईं/कब होंगी) एवं ऑनलाइन री-टेस्ट मोड।</div>
      </button>
      <button class="card card-click" onclick="goRoot('vvi')">
        <span class="card-icon">🔥</span>
        <div class="card-title">VVI Important Questions Bank</div>
        <div class="card-desc">MP Board परीक्षा में बार-बार आने वाले सबसे महत्वपूर्ण 2, 3 व 4 अंक के प्रश्न, मानचित्र व ब्लूप्रिंट।</div>
      </button>
      <button class="card card-click" onclick="goRoot('others')">
        <span class="card-icon">📚</span>
        <div class="card-title">अन्य 4 विषय (Arts)</div>
        <div class="card-desc">इतिहास, राजनीति विज्ञान, हिंदी (आरोह/वितान) व अंग्रेजी (Flamingo Central Ideas + Vistas)।</div>
      </button>
      <button class="card card-click" onclick="goRoot('quiz')">
        <span class="card-icon">📝</span>
        <div class="card-title">एडैप्टिव टेस्ट व PNG स्कोर कार्ड</div>
        <div class="card-desc">गलत सवाल अगले टेस्ट में फिर मिलेंगे + अंत में डाउनलोड करने लायक प्रोफेशनल स्कोर कार्ड।</div>
      </button>
      <button class="card card-click" onclick="goRoot('topper')">
        <span class="card-icon">🏆</span>
        <div class="card-title">टॉपर लैब (रट्टा मुक्त पढ़ाई)</div>
        <div class="card-desc">Active Recall फ्लैशकार्ड, 1-3-7-15 रिवीजन नियम और 95%+ उत्तर लेखन विधि।</div>
      </button>
      <button class="card card-click" onclick="goRoot('roadmap')">
        <span class="card-icon">🗺️</span>
        <div class="card-title">30-दिन करियर रोडमैप</div>
        <div class="card-desc">Day 1 से Day 30 तक रोज़ का अलग प्लान व चेकलिस्ट (${roadDoneCount} दिन पूर्ण)।</div>
      </button>
      <button class="card card-click" onclick="goRoot('english')">
        <span class="card-icon">🇬🇧</span>
        <div class="card-title">English Speaking</div>
        <div class="card-desc">Basic से Professional Daily Life व Interview English सीखने का आसान सेक्शन।</div>
      </button>
      <button class="card card-click" onclick="goRoot('math')">
        <span class="card-icon">📐</span>
        <div class="card-title">गणित सूत्र व सरल हल</div>
        <div class="card-desc">प्रतिशत, औसत, वृत्त आरेख कोण, ब्याज व भूगोल के सभी गणना सूत्र उदाहरण सहित।</div>
      </button>
      <button class="card card-click" onclick="goRoot('essays')">
        <span class="card-icon">✍️</span>
        <div class="card-title">निबंध, एप्लीकेशन व परीक्षा नियम</div>
        <div class="card-desc">हिंदी व अंग्रेजी के पूर्ण निबंध, प्राचार्य को आवेदन पत्र व वार्षिक परीक्षा में लिखने के नियम।</div>
      </button>
      <button class="card card-click" onclick="goRoot('timetable')">
        <span class="card-icon">⏰</span>
        <div class="card-title">फिक्स टाइमटेबल व मनोविज्ञान</div>
        <div class="card-desc">सुबह 5 से रात 10 बजे तक का अनुशासित प्लान—नींद, भोजन व पढ़ाई का मनोवैज्ञानिक असर।</div>
      </button>
      <button class="card card-click" onclick="goRoot('safety')">
        <span class="card-icon">🛡️</span>
        <div class="card-title">सेल्फ डिफेंस व अधिकारी गाइड</div>
        <div class="card-desc">आपातकालीन हेल्पलाइन (112/1090/1930), जागरूकता नियम व DM/SP/SDM के कार्य।</div>
      </button>
      <button class="card card-click" onclick="goRoot('legal')">
        <span class="card-icon">📜</span>
        <div class="card-title">नियम, शर्तें व कॉपीराइट नीति</div>
        <div class="card-desc">100% कॉपीराइट-मुक्त मौलिक सामग्री घोषणा, Terms & Conditions और Privacy Policy।</div>
      </button>
      <button class="card card-click" onclick="goRoot('profile')">
        <span class="card-icon">👤</span>
        <div class="card-title">प्रोफाइल, AASHENEE लोगो व सेटिंग्स</div>
        <div class="card-desc">अपना फोटो लगाएं, AASHENEE लोगो डाउनलोड करें, खाता बदलें व पूरी डिटेल अपडेट करें।</div>
      </button>
    </div>
  `;
}

function runHomeSearch() {
  const q = (document.getElementById("homeSearchInput").value || "").trim();
  navStack = [{ view: "search", label: "किताब में खोजें", query: q }];
  renderApp();
}

/* ================= GEOGRAPHY FULL BOOK ================= */
function viewGeoParts() {
  const parts = [APP_DATA.geo.a, APP_DATA.geo.b, APP_DATA.geo.c];
  return `
    <div class="section-title">🌍 भूगोल (Geography) कक्षा XII — MP Board संपूर्ण डिजिटल पुस्तक</div>
    <div class="card mb-12" style="border-color:rgba(245,158,11,0.4);">
      <div style="font-size:13.5px;color:#fcd34d;font-weight:700;">📖 पुस्तक पढ़ने का तरीका:</div>
      <div style="font-size:13px;color:#cbd5e1;margin-top:4px;">नीचे किसी भी खण्ड (अ, ब या स) पर क्लिक करें → फिर अपना अध्याय चुनें → अंदर आपको पूरे अध्याय का <strong>विस्तृत पैराग्राफ पाठ</strong>, प्रमुख परिभाषाएँ, वस्तुनिष्ठ प्रश्न, 2/3/4 अंक के मॉडल उत्तर, अंतर सारणी और मानचित्र कार्य सब एक साथ मिलेगा।</div>
    </div>
    <div class="card mb-12" style="border-color:rgba(56,189,248,0.45);">
      <div class="flex-between">
        <div>
          <div class="card-title" style="color:#7dd3fc;">📋 भूगोल — 2026-27 त्रैमासिक (08 सितं.) व अर्धवार्षिक (21 नवं.) हल पेपर</div>
          <div class="card-desc">दोनों परीक्षाओं के संपूर्ण हल पेपर पढ़ें या यहीं ऑनलाइन री-टेस्ट दें।</div>
        </div>
        <div class="flex-row">
          <button type="button" class="btn btn-primary" onclick="openExamPaper('geo_tri_2026')">📘 त्रैमासिक 2026</button>
          <button type="button" class="btn btn-amber" onclick="openExamPaper('geo_ardh_2026')">📗 अर्धवार्षिक 2026</button>
        </div>
      </div>
    </div>
    <div class="grid-cards">
      ${parts.map(p => {
        const done = p.chapters.filter(c => state.completedChapters[c.id]).length;
        return `
          <button class="card card-click" onclick="openGeoPart('${p.id}')">
            <span class="card-icon">${p.icon}</span>
            <span class="badge badge-amber">${p.chapters.length} अध्याय • ${done} पूर्ण</span>
            <div class="card-title mt-12">${esc(p.title)}</div>
            <div class="card-desc">${esc(p.subtitle)}</div>
          </button>
        `;
      }).join("")}
    </div>
  `;
}

function viewGeoChapters(partId) {
  const part = APP_DATA.geo[partId];
  return `
    <div class="section-title">${part.icon} ${esc(part.title)}</div>
    <div class="grid-cards">
      ${part.chapters.map((c, idx) => {
        const isDone = !!state.completedChapters[c.id];
        return `
          <button class="card card-click" onclick="openGeoChapter('${partId}', ${idx})">
            <div class="flex-between mb-12">
              <span class="badge">अध्याय ${c.no}</span>
              ${isDone ? '<span class="badge badge-green">✓ पूर्ण</span>' : '<span class="badge badge-purple">पढ़ने हेतु तैयार</span>'}
            </div>
            <div class="card-title">${esc(c.title)}</div>
            <div class="card-desc">${esc(c.subtitle)}</div>
            <div style="margin-top:10px;font-size:12px;color:#38bdf8;font-weight:600;">
              📖 ${c.paragraphs.length} मुख्य पैराग्राफ • 📝 ${c.objectives.length} वस्तुनिष्ठ • ✍️ ${c.qa.length} बोर्ड प्रश्न
            </div>
          </button>
        `;
      }).join("")}
    </div>
  `;
}

function openGeoChapter(partId, chapIdx) {
  activeChapterTab = "para";
  const c = APP_DATA.geo[partId].chapters[chapIdx];
  pushView({ view: "geo_chapter", partId, chapIdx, label: `अध्याय ${c.no}: ${c.title}` });
}

function changeFontSize(delta) {
  state.fontSize = Math.max(13, Math.min(24, state.fontSize + delta));
  saveState();
  applyLayout();
}

function toggleChapterComplete(chapId) {
  state.completedChapters[chapId] = !state.completedChapters[chapId];
  saveState();
  renderApp();
}

function saveChapterNote(chapId) {
  const txt = document.getElementById("chapNoteBox").value;
  state.chapterNotes[chapId] = txt;
  saveState();
  const msg = document.getElementById("noteSavedMsg");
  if (msg) { msg.textContent = "✓ नोट्स सुरक्षित हो गए!"; setTimeout(() => msg.textContent = "", 2000); }
}

function viewGeoChapterDetail(partId, chapIdx) {
  const part = APP_DATA.geo[partId];
  const c = part.chapters[chapIdx];
  const isDone = !!state.completedChapters[c.id];
  const noteVal = state.chapterNotes[c.id] || "";
  const chapFigs = getChapterFigures(c.id);
  const customPhotos = (state.chapterPhotos && state.chapterPhotos[c.id]) || [];

  let tabBody = "";
  if (activeChapterTab === "para") {
    // Interleave textbook figures naturally after paragraphs just like a real printed textbook!
    const paraBlocks = c.paragraphs.map((p, pIdx) => {
      let figAfter = "";
      if (chapFigs.length > 0) {
        if (pIdx === 0 && chapFigs[0]) figAfter = renderFigureCardHTML(chapFigs[0]);
        else if (pIdx === Math.min(2, c.paragraphs.length - 1) && chapFigs[1]) figAfter = renderFigureCardHTML(chapFigs[1]);
      }
      return `
        <div class="book-para-block">
          <div class="book-para-heading">${esc(p.heading)}</div>
          <div class="book-para-text">${esc(p.text)}</div>
        </div>
        ${figAfter}
      `;
    }).join("");
    const extraFigs = chapFigs.length > 2 ? chapFigs.slice(2).map(f => renderFigureCardHTML(f)).join("") : "";
    const extraSingleFig = (c.paragraphs.length === 1 && chapFigs[1]) ? renderFigureCardHTML(chapFigs[1]) : "";
    tabBody = `
      <div class="flex-between mb-12">
        <span class="badge badge-amber">📖 पूर्ण पैराग्राफ व सचित्र अध्ययन मोड</span>
        <div class="flex-row">
          <button type="button" class="btn" onclick="changeFontSize(-1)">A- छोटा</button>
          <button type="button" class="btn" onclick="changeFontSize(1)">A+ बड़ा</button>
        </div>
      </div>
      <div class="book-reader">
        ${paraBlocks}
        ${extraSingleFig}
        ${extraFigs}
      </div>
      ${renderChapterCustomPhotos(c.id)}
    `;
  } else if (activeChapterTab === "visuals") {
    const abPrac = PRACTICAL_DATA.geo_ab_practicals && PRACTICAL_DATA.geo_ab_practicals[c.id];
    tabBody = `
      <div class="mb-12" style="font-size:13px;color:var(--muted);">💡 किसी भी मानचित्र या चित्र पर टैप करके उसे फुल-स्क्रीन बड़ा (Zoom) देखें या PNG में डाउनलोड करें:</div>
      ${chapFigs.length ? chapFigs.map(f => renderFigureCardHTML(f)).join("") : `<div class="card">इस अध्याय के मुख्य मानचित्र बिंदु नीचे दिए गए हैं।</div>`}
      ${abPrac ? `
        <div class="card mt-12" style="border-color:rgba(16,185,129,0.5);">
          <div class="flex-between">
            <div class="card-title" style="color:#6ee7b7;">🧪 इस अध्याय का प्रयोगात्मक / कॉपी लेखन कार्य</div>
            <button type="button" class="btn btn-green" style="padding:5px 10px;font-size:12px;" onclick="goRoot('practical')">🧪 पूरी प्रैक्टिकल कॉपी खोलें</button>
          </div>
          <div class="qa-a mt-12">${esc(abPrac)}</div>
        </div>
      ` : ""}
      <div class="card mt-12">
        <div class="card-title">📍 इस अध्याय के परीक्षा-उपयोगी मानचित्र बिंदु (Map Work)</div>
        <div class="mt-12">${c.map.map(m => `<span class="chip">📍 ${esc(m)}</span>`).join("")}</div>
      </div>
      ${renderChapterCustomPhotos(c.id)}
    `;
  } else if (activeChapterTab === "prac_copy") {
    const matchingExps = getPracticalExpsForChapter(c.id);
    tabBody = `
      <div class="card mb-12" style="border-color:rgba(16,185,129,0.5);">
        <div class="flex-between">
          <div>
            <div class="card-title" style="color:#6ee7b7;">🧪 अध्याय ${c.no} का प्रैक्टिकल कॉपी मैटर (सीधे कॉपी में लिखें)</div>
            <div class="card-desc">दाहिने लाइन वाले पेज पर नीचे दिया गया पूरा प्रयोग (उद्देश्य, सूत्र, सारणी, गणना व परिणाम) लिखें और बाएँ सादे पेज पर पेंसिल से चित्र बनाएँ।</div>
          </div>
          <button type="button" class="btn btn-amber" onclick="goRoot('practical')">📚 सभी 10 प्रयोग व Viva देखें</button>
        </div>
      </div>
      ${matchingExps.map(obj => renderInlinePracticalExp(obj.exp, obj.idx)).join("")}
    `;
  } else if (activeChapterTab === "defs") {
    tabBody = c.definitions.map(d => `
      <div class="qa-item">
        <div class="qa-q" style="color:#fcd34d;">📌 ${esc(d.term)}</div>
        <div class="qa-a">${esc(d.meaning)}</div>
      </div>
    `).join("");
  } else if (activeChapterTab === "obj") {
    tabBody = `
      <div class="mb-12" style="font-size:13px;color:var(--muted);">💡 उत्तर देखने के लिए किसी भी प्रश्न के नीचे "उत्तर देखें" बटन दबाएं (रिवीजन का श्रेष्ठ तरीका):</div>
      ${c.objectives.map((o, i) => `
        <div class="qa-item">
          <div class="qa-q">${i + 1}. ${esc(o.q)}</div>
          <button type="button" class="btn" style="margin-top:6px;" onclick="document.getElementById('objAns${i}').classList.toggle('hidden-ans')">👁️ उत्तर देखें / छिपाएं</button>
          <div id="objAns${i}" class="qa-a hidden-ans" style="margin-top:8px;"><strong>सही उत्तर:</strong> ${esc(o.a)}</div>
        </div>
      `).join("")}
    `;
  } else if (activeChapterTab === "qa") {
    tabBody = c.qa.map((item, i) => `
      <div class="qa-item">
        <div class="flex-between mb-12">
          <span class="badge badge-amber">${item.marks} अंक बोर्ड प्रश्न</span>
        </div>
        <div class="qa-q">प्रश्न ${i + 1}: ${esc(item.q)}</div>
        <div class="qa-a">${esc(item.a)}</div>
      </div>
    `).join("");
  } else if (activeChapterTab === "diff") {
    tabBody = `
      <div class="card mb-12">
        <div class="card-title">⚖️ ${esc(c.diff.title)}</div>
        <div style="overflow-x:auto;">
          <table class="data-table">
            <thead><tr>${c.diff.headers.map(h => `<th>${esc(h)}</th>`).join("")}</tr></thead>
            <tbody>
              ${c.diff.rows.map(r => `<tr>${r.map(cell => `<td>${esc(cell)}</td>`).join("")}</tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>
      <div class="card">
        <div class="card-title">🗺️ इस अध्याय के प्रमुख मानचित्र बिंदु (Map Work)</div>
        <div class="mt-12">${c.map.map(m => `<span class="chip">📍 ${esc(m)}</span>`).join("")}</div>
      </div>
    `;
  } else if (activeChapterTab === "notes") {
    tabBody = `
      <div class="card">
        <div class="card-title">📝 अध्याय ${c.no} के मेरे व्यक्तिगत नोट्स</div>
        <textarea id="chapNoteBox" class="input-field mt-12" rows="7" placeholder="यहाँ अपने याद रखने वाले मुख्य बिंदु या प्रश्न लिखें...">${esc(noteVal)}</textarea>
        <div class="flex-row mt-12">
          <button type="button" class="btn btn-green" onclick="saveChapterNote('${c.id}')">💾 नोट्स सेव करें</button>
          <span id="noteSavedMsg" style="color:#6ee7b7;font-size:13px;font-weight:700;"></span>
        </div>
      </div>
    `;
  }

  const prevBtn = chapIdx > 0 ? `<button type="button" class="btn" onclick="switchAdjacentGeo('${partId}', ${chapIdx - 1})">⬅️ पिछला अध्याय</button>` : "";
  const nextBtn = chapIdx < part.chapters.length - 1 ? `<button type="button" class="btn btn-primary" onclick="switchAdjacentGeo('${partId}', ${chapIdx + 1})">अगला अध्याय ➡️</button>` : "";

  return `
    <div class="hero-banner">
      <div class="flex-between">
        <div>
          <span class="badge">${esc(part.title)} • अध्याय ${c.no}</span>
          <h1 style="margin-top:6px;">${esc(c.title)}</h1>
          <p>${esc(c.subtitle)}</p>
        </div>
        <button type="button" class="btn ${isDone ? "btn-green" : ""}" onclick="toggleChapterComplete('${c.id}')">
          ${isDone ? "✅ पूर्ण हो गया" : "⬜ पूर्ण चिह्नित करें"}
        </button>
        <button type="button" class="btn btn-amber" onclick="launchChapterRevisionTest('${partId}', ${chapIdx})">📝 इस अध्याय का रिवीजन टेस्ट दें</button>
      </div>
    </div>

    <div class="tabs">
      <button type="button" class="tab-btn ${activeChapterTab==='para'?'active':''}" onclick="setGeoTab('para')">📖 पूर्ण पाठ (सचित्र)</button>
      <button type="button" class="tab-btn ${activeChapterTab==='visuals'?'active':''}" onclick="setGeoTab('visuals')">🗺️ चित्र व मानचित्र (${chapFigs.length + customPhotos.length})</button>
      ${partId === 'c' ? `<button type="button" class="tab-btn ${activeChapterTab==='prac_copy'?'active':''}" style="${activeChapterTab==='prac_copy'?'':'border-color:rgba(16,185,129,0.55);color:#6ee7b7;'}" onclick="setGeoTab('prac_copy')">🧪 कॉपी में लिखें (प्रयोग फाइल)</button>` : ''}
      <button type="button" class="tab-btn ${activeChapterTab==='defs'?'active':''}" onclick="setGeoTab('defs')">📌 परिभाषाएँ (${c.definitions.length})</button>
      <button type="button" class="tab-btn ${activeChapterTab==='obj'?'active':''}" onclick="setGeoTab('obj')">📝 वस्तुनिष्ठ (${c.objectives.length})</button>
      <button type="button" class="tab-btn ${activeChapterTab==='qa'?'active':''}" onclick="setGeoTab('qa')">✍️ बोर्ड प्रश्न-उत्तर (${c.qa.length})</button>
      <button type="button" class="tab-btn ${activeChapterTab==='diff'?'active':''}" onclick="setGeoTab('diff')">⚖️ अंतर सारणी</button>
      <button type="button" class="tab-btn ${activeChapterTab==='notes'?'active':''}" onclick="setGeoTab('notes')">🗒️ मेरे नोट्स</button>
    </div>

    ${tabBody}

    <div class="flex-between mt-12" style="padding-top:12px;border-top:1px solid var(--border);">
      <div>${prevBtn}</div>
      <div>${nextBtn}</div>
    </div>
  `;
}

function setGeoTab(t) { activeChapterTab = t; renderApp(); }
function switchAdjacentGeo(partId, newIdx) {
  activeChapterTab = "para";
  const c = APP_DATA.geo[partId].chapters[newIdx];
  navStack[navStack.length - 1] = { view: "geo_chapter", partId, chapIdx: newIdx, label: `अध्याय ${c.no}: ${c.title}` };
  renderApp();
  window.scrollTo(0, 0);
}

/* ================= VVI BANK ================= */
let vviFilter = "सभी";
function viewVVI() {
  const subs = VVI_SUBS;
  const list = vviFilter === "सभी" ? APP_DATA.vvi_bank : APP_DATA.vvi_bank.filter(x => x.sub === vviFilter);
  return `
    <div class="section-title">🔥 VVI Important Questions Bank (MP Board परीक्षा स्पेशल)</div>
    <div class="card mb-12" style="border-color:rgba(245,158,11,0.45);">
      <div class="card-title">📋 MP Board भूगोल परीक्षा ब्लूप्रिंट (कुल 100 अंक)</div>
      <div class="card-desc" style="color:#e2e8f0;margin-top:4px;">
        • सैद्धांतिक प्रश्नपत्र (Theory): <strong>70 अंक</strong> (28 अंक वस्तुनिष्ठ + 2, 3, 4 अंक के प्रश्न + 5-5 अंक के विश्व व भारत मानचित्र)<br>
        • प्रयोगात्मक परीक्षा (Practical): <strong>30 अंक</strong> (खण्ड 'स' — आंकड़े, माध्य-माध्यिका-बहुलक, आरेख, सर्वेक्षण फाइल व मौखिक परीक्षा)
      </div>
    </div>
    <div class="tabs">
      ${subs.map((s, idx) => `<button class="tab-btn ${vviFilter===s?'active':''}" onclick="setVviFilter(${idx})">${esc(s)}</button>`).join("")}
    </div>
    ${list.map((item, i) => `
      <div class="qa-item">
        <div class="flex-between mb-12">
          <span class="badge">${esc(item.sub)}</span>
          <span class="badge badge-amber">${item.marks} अंक संभावित</span>
        </div>
        <div class="qa-q">${i + 1}. ${esc(item.q)}</div>
        <div class="qa-a">${esc(item.a)}</div>
      </div>
    `).join("")}
  `;
}

/* ================= OTHER 4 SUBJECTS ================= */
function viewOtherSubjects() {
  return `
    <div class="section-title">📚 कक्षा 12वीं Arts के अन्य 4 प्रमुख विषय</div>
    <div class="grid-cards">
      ${APP_DATA.other_subjects.map(s => `
        <button class="card card-click" onclick="openOtherSub('${s.id}')">
          <span class="card-icon">${s.icon}</span>
          <span class="badge">${s.chapters.length} इकाइयाँ</span>
          <div class="card-title mt-12">${esc(s.name)}</div>
          <div class="card-desc">${esc(s.desc)}</div>
        </button>
      `).join("")}
    </div>
  `;
}

function viewOtherSubjectChapters(subId) {
  const sub = APP_DATA.other_subjects.find(s => s.id === subId);
  const proj = PRACTICAL_DATA.arts_projects.find(p => p.subId === subId);
  return `
    <div class="section-title">${sub.icon} ${esc(sub.name)}</div>
    ${proj ? `
      <div class="card mb-12" style="border-color:rgba(16,185,129,0.5);">
        <div class="flex-between mb-12">
          <span class="badge badge-green">🧪 ${esc(proj.subName)} — कॉपी/फाइल में लिखें</span>
          <button type="button" class="btn" style="padding:4px 10px;font-size:12px;" onclick="document.getElementById('subProjBox_${subId}').classList.toggle('hidden-ans')">👁️ पूरा प्रोजेक्ट देखें / छिपाएं</button>
        </div>
        <div class="card-title">${esc(proj.title)}</div>
        <div id="subProjBox_${subId}" class="hidden-ans mt-12">
          ${proj.sections.map(sec => `<div class="qa-a mb-12">${esc(sec)}</div>`).join("")}
        </div>
      </div>
    ` : ""}
    <div class="card mb-12" style="border-color:rgba(245,158,11,0.45);">
      <div class="flex-between">
        <div>
          <div class="card-title" style="color:#fcd34d;">📋 ${esc(sub.name)} — 2026-27 त्रैमासिक व अर्धवार्षिक हल पेपर</div>
          <div class="card-desc">दोनों परीक्षाओं के संपूर्ण प्रश्न-उत्तर पढ़ें अथवा ऑनलाइन टेस्ट दें।</div>
        </div>
        <div class="flex-row">
          <button type="button" class="btn btn-primary" onclick="openExamPaper('${subId}_tri_2026')">📘 त्रैमासिक 2026</button>
          <button type="button" class="btn btn-amber" onclick="openExamPaper('${subId}_ardh_2026')">📗 अर्धवार्षिक 2026</button>
        </div>
      </div>
    </div>
    <div class="grid-cards">
      ${sub.chapters.map((c, idx) => `
        <button class="card card-click" onclick="openOtherChap('${subId}', ${idx})">
          <span class="badge badge-purple">इकाई ${idx + 1}</span>
          <div class="card-title mt-12">${esc(c.title)}</div>
          <div class="card-desc">पूर्ण पैराग्राफ सार एवं महत्वपूर्ण बोर्ड प्रश्न-उत्तर पढ़ने के लिए क्लिक करें।</div>
        </button>
      `).join("")}
    </div>
  `;
}

function viewOtherChapterDetail(subId, chapIdx) {
  const sub = APP_DATA.other_subjects.find(s => s.id === subId);
  const c = sub.chapters[chapIdx];
  const key = subId + "_" + chapIdx;
  const figs = getChapterFigures(key);
  const fullSpokenScript = c.para + " " + (c.qa || []).map(x => x.q + ". " + x.a).join(" ");
  const voiceActionBox = `
    <div class="card mb-12" style="border-color:rgba(16,185,129,0.55);background:linear-gradient(135deg,#08211e,#0c162b);">
      <div class="flex-between">
        <div>
          <span class="badge badge-green">🎙️ वॉइस एक्शन (सुनकर समझें — रट्टा न मारें)</span>
          <div style="font-size:13px;color:#cbd5e1;margin-top:4px;">पूरे पाठ या हर उदाहरण के आगे <strong>🔊 सुनें</strong> दबाकर समझें कि कैसे लिखा गया है।</div>
        </div>
        <div class="flex-row">
          <button type="button" class="btn btn-green" onclick="speakTextUniversal(decodeURIComponent('${encodeURIComponent(fullSpokenScript)}'), decodeURIComponent('${encodeURIComponent(c.title)}'), null)">🔊 पूरा पाठ सुनें</button>
          <button type="button" class="btn btn-danger" onclick="stopUniversalSpeech()">⏹️ रोकें</button>
        </div>
      </div>
    </div>
  `;
  return `
${voiceActionBox}
    <div class="section-title">${sub.icon} ${esc(c.title)}</div>
    <div class="book-reader mb-12">
      <div class="book-para-heading">📖 पूर्ण अध्याय सार (पैराग्राफ रूप में)</div>
      <div class="book-para-text">${esc(c.para)}</div>
    </div>
    ${figs.length ? figs.map(f => renderFigureCardHTML(f)).join("") : ""}
    <div class="section-title mt-12">✍️ महत्वपूर्ण बोर्ड प्रश्न-उत्तर</div>
    ${c.qa.map((item, i) => `
      <div class="qa-item">
        <div class="qa-q">प्रश्न ${i + 1}: ${esc(item.q)}</div>
        <div class="qa-a">${esc(item.a)}</div>
      </div>
    `).join("")}
    ${renderChapterCustomPhotos(key)}
  `;
}

/* ================= 100% OFFLINE SMART BOOK SEARCH (NO BROKEN AI) ================= */
function viewOfflineSearch(initialQ) {
  const q = (initialQ || "").trim();
  let resultsHTML = "";
  if (q.length >= 2) {
    const ql = q.toLowerCase();
    const matches = [];

    ["a","b","c"].forEach(pid => {
      const part = APP_DATA.geo[pid];
      part.chapters.forEach((c, idx) => {
        c.paragraphs.forEach(p => {
          if ((p.heading + " " + p.text + " " + c.title).toLowerCase().includes(ql)) {
            matches.push({ source: `${part.title} › अध्याय ${c.no}: ${c.title}`, title: p.heading, snippet: p.text, action: `openGeoChapter('${pid}', ${idx})` });
          }
        });
        c.definitions.forEach(d => {
          if ((d.term + " " + d.meaning).toLowerCase().includes(ql)) {
            matches.push({ source: `परिभाषा • अध्याय ${c.no}`, title: d.term, snippet: d.meaning, action: `openGeoChapter('${pid}', ${idx})` });
          }
        });
        c.qa.forEach(qa => {
          if ((qa.q + " " + qa.a).toLowerCase().includes(ql)) {
            matches.push({ source: `बोर्ड प्रश्न (${qa.marks} अंक) • अध्याय ${c.no}`, title: qa.q, snippet: qa.a, action: `openGeoChapter('${pid}', ${idx})` });
          }
        });
        c.objectives.forEach(o => {
          if ((o.q + " " + o.a).toLowerCase().includes(ql)) {
            matches.push({ source: `वस्तुनिष्ठ • अध्याय ${c.no}`, title: o.q, snippet: "सही उत्तर: " + o.a, action: `openGeoChapter('${pid}', ${idx})` });
          }
        });
      });
    });

    APP_DATA.other_subjects.forEach(sub => {
      sub.chapters.forEach((c, idx) => {
        if ((c.title + " " + c.para).toLowerCase().includes(ql)) {
          matches.push({ source: sub.name, title: c.title, snippet: c.para, action: `openOtherChap('${sub.id}', ${idx})` });
        }
      });
    });

    if (matches.length === 0) {
      resultsHTML = `<div class="card"><strong>"${esc(q)}"</strong> के लिए कोई सीधा परिणाम नहीं मिला। कृपया छोटा या मुख्य शब्द लिखकर खोजें—जैसे: <em>निश्चयवाद, जनसंख्या, प्रवास, स्वेज, कोयला, झाबुआ, हड़प्पा, आसियान, भक्तिन</em>।</div>`;
    } else {
      resultsHTML = `<div class="mb-12"><span class="badge badge-green">${matches.length} सटीक परिणाम मिले (100% पुस्तक आधारित)</span></div>` +
        matches.slice(0, 25).map(m => `
          <div class="qa-item">
            <div class="flex-between mb-12">
              <span class="badge">${esc(m.source)}</span>
              <button class="btn" onclick="${m.action}">📖 पूरा पाठ खोलें</button>
            </div>
            <div class="qa-q">${esc(m.title)}</div>
            <div class="qa-a">${esc(m.snippet)}</div>
          </div>
        `).join("");
    }
  } else {
    resultsHTML = `
      <div class="card">
        <div class="card-title">💡 लोकप्रिय खोज शब्द (क्लिक करके तुरंत देखें):</div>
        <div class="mt-12">
          ${POPULAR_SEARCHES.map((k, idx) =>
            `<button class="btn" style="margin:4px;" onclick="doPopularSearch(${idx})">🔍 ${esc(k)}</button>`
          ).join("")}
        </div>
      </div>
    `;
  }

  return `
    <div class="section-title">🔍 ऑफलाइन स्मार्ट पुस्तक खोज (100% सटीक उत्तर, बिना इंटरनेट)</div>
    <div class="search-panel">
      <div class="flex-row">
        <input class="input-field" id="mainSearchInput" style="flex:1;" value="${esc(q)}" placeholder="कोई भी टॉपिक, शब्द, शहर, नहर, लेखक या प्रश्न लिखें..." onkeydown="if(event.key==='Enter') doSearchTerm(this.value)">
        <button class="btn btn-primary" onclick="doSearchTerm(document.getElementById('mainSearchInput').value)">खोजें</button>
      </div>
    </div>
    ${resultsHTML}
  `;
}

function doSearchTerm(val) {
  navStack[navStack.length - 1] = { view: "search", label: "किताब में खोजें", query: (val || "").trim() };
  renderApp();
}

/* ================= TOPPER LAB ================= */
function viewTopperLab() {
  const fc = APP_DATA.flashcards[flashIdx];
  return `
    <div class="section-title">🏆 टॉपर लैब (रट्टा मुक्त 95%+ रणनीति)</div>
    <div class="card mb-12">
      <div class="card-title">🧠 1-3-7-15 Spaced Repetition रिवीजन नियम</div>
      <div class="card-desc" style="color:#e2e8f0;margin-top:6px;">
        किसी भी नए अध्याय को पढ़ने के बाद उसे <strong>1 दिन बाद</strong>, फिर <strong>3 दिन बाद</strong>, फिर <strong>7 दिन बाद</strong> और फिर <strong>15 दिन बाद</strong> केवल 10 मिनट दोहरा लें—वह अध्याय सीधे आपकी स्थायी मेमोरी में लॉक हो जाता है और बोर्ड परीक्षा में कभी नहीं भूलता!
      </div>
    </div>

    <div class="section-title">🃏 Active Recall फ्लैशकार्ड (${flashIdx + 1} / ${APP_DATA.flashcards.length})</div>
    <div class="flashcard-box" onclick="flashFlipped=!flashFlipped;renderApp();">
      <span class="badge ${flashFlipped ? 'badge-green' : 'badge-amber'}">${flashFlipped ? '✅ सही उत्तर' : '❓ प्रश्न (उत्तर देखने के लिए टैप करें)'}</span>
      <div style="font-size:19px;font-weight:800;margin-top:14px;color:#fff;">
        ${esc(flashFlipped ? fc.a : fc.q)}
      </div>
      <div style="font-size:12px;color:#94a3b8;margin-top:14px;">👆 कार्ड पलटने के लिए टैप करें</div>
    </div>
    <div class="flex-between mt-12">
      <button class="btn" onclick="flashIdx=(flashIdx-1+APP_DATA.flashcards.length)%APP_DATA.flashcards.length;flashFlipped=false;renderApp();">⬅️ पिछला कार्ड</button>
      <button class="btn btn-primary" onclick="flashIdx=(flashIdx+1)%APP_DATA.flashcards.length;flashFlipped=false;renderApp();">अगला कार्ड ➡️</button>
    </div>
  `;
}

/* ================= ADAPTIVE QUIZ + PNG SCORE CARD ================= */
function startQuiz() {
  const bank = APP_DATA.quiz_bank;
  const chosenIndices = [];
  state.wrongQuizIndices.forEach(i => { if (i < bank.length && !chosenIndices.includes(i)) chosenIndices.push(i); });
  const pool = bank.map((_, i) => i).filter(i => !chosenIndices.includes(i));
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  while (chosenIndices.length < Math.min(10, bank.length) && pool.length) {
    chosenIndices.push(pool.shift());
  }
  quizSession = {
    indices: chosenIndices,
    cur: 0,
    score: 0,
    answered: false,
    selectedOpt: -1,
    done: false
  };
  renderApp();
}

function answerQuiz(optIdx) {
  if (!quizSession || quizSession.answered) return;
  const qIdx = quizSession.indices[quizSession.cur];
  const qObj = APP_DATA.quiz_bank[qIdx];
  quizSession.answered = true;
  quizSession.selectedOpt = optIdx;
  if (optIdx === qObj.ans) {
    quizSession.score++;
    state.wrongQuizIndices = state.wrongQuizIndices.filter(x => x !== qIdx);
  } else {
    if (!state.wrongQuizIndices.includes(qIdx)) state.wrongQuizIndices.push(qIdx);
  }
  saveState();
  renderApp();
}

function nextQuizQ() {
  if (!quizSession) return;
  if (quizSession.cur + 1 < quizSession.indices.length) {
    quizSession.cur++;
    quizSession.answered = false;
    quizSession.selectedOpt = -1;
  } else {
    quizSession.done = true;
    state.quizHistory.unshift({
      date: new Date().toLocaleDateString("hi-IN"),
      score: quizSession.score,
      total: quizSession.indices.length
    });
    if (state.quizHistory.length > 15) state.quizHistory.pop();
    saveState();
    setTimeout(drawScoreCardCanvas, 80);
  }
  renderApp();
}

function drawScoreCardCanvas() {
  const cv = document.getElementById("scoreCardCanvas");
  if (!cv || !quizSession) return;
  const ctx = cv.getContext("2d");
  const W = cv.width, H = cv.height;

  const grad = ctx.createLinearGradient(0, 0, W, H);
  grad.addColorStop(0, "#071024");
  grad.addColorStop(0.55, "#0f1e3d");
  grad.addColorStop(1, "#1e1607");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  ctx.strokeStyle = "#f59e0b";
  ctx.lineWidth = 6;
  ctx.strokeRect(18, 18, W - 36, H - 36);
  ctx.strokeStyle = "#38bdf8";
  ctx.lineWidth = 2;
  ctx.strokeRect(28, 28, W - 56, H - 56);

  ctx.textAlign = "center";
  ctx.fillStyle = "#38bdf8";
  ctx.font = "bold 22px sans-serif";
  ctx.fillText("AASHENEE • MP BOARD CLASS 12TH ARTS", W / 2, 76);

  ctx.fillStyle = "#fcd34d";
  ctx.font = "bold 36px sans-serif";
  ctx.fillText("🏆 ACHIEVEMENT SCORE CARD 🏆", W / 2, 128);

  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 34px sans-serif";
  ctx.fillText(state.profile.name, W / 2, 194);

  ctx.fillStyle = "#cbd5e1";
  ctx.font = "20px sans-serif";
  ctx.fillText(state.profile.school, W / 2, 230);

  const pct = Math.round((quizSession.score / quizSession.indices.length) * 100);
  const grade = pct >= 90 ? "A+ (TOPPER)" : pct >= 75 ? "A (EXCELLENT)" : pct >= 60 ? "B (GOOD)" : "PRACTICE MORE";

  ctx.fillStyle = "rgba(56, 189, 248, 0.16)";
  ctx.fillRect(140, 260, W - 280, 120);
  ctx.strokeStyle = "#38bdf8";
  ctx.strokeRect(140, 260, W - 280, 120);

  ctx.fillStyle = "#6ee7b7";
  ctx.font = "bold 46px sans-serif";
  ctx.fillText(`${quizSession.score} / ${quizSession.indices.length}  (${pct}%)`, W / 2, 322);

  ctx.fillStyle = "#fcd34d";
  ctx.font = "bold 22px sans-serif";
  ctx.fillText(`GRADE: ${grade}`, W / 2, 362);

  ctx.fillStyle = "#94a3b8";
  ctx.font = "17px sans-serif";
  ctx.fillText(`Goal: ${state.profile.goal}  |  Date: ${new Date().toLocaleDateString("en-IN")}`, W / 2, 424);
  ctx.fillStyle = "#38bdf8";
  ctx.font = "bold 14px sans-serif";
  ctx.fillText("★ AASHENEE OFFICIAL • CREATED BY DHARMENDRA SINGH MARKO ★", W / 2, 452);
}

function downloadScoreCard() {
  const cv = document.getElementById("scoreCardCanvas");
  if (!cv) return;
  const link = document.createElement("a");
  link.download = `AASHENEE_ScoreCard_${Date.now()}.png`;
  link.href = cv.toDataURL("image/png");
  link.click();
}

function viewQuiz() {
  if (!quizSession) {
    return `
      <div class="section-title">📝 एडैप्टिव मॉक टेस्ट व प्रोफेशनल PNG स्कोर कार्ड</div>
      <div class="card mb-12">
        <div class="card-title">🎯 स्मार्ट एडैप्टिव टेस्ट कैसे काम करता है?</div>
        <div class="card-desc" style="color:#e2e8f0;margin-top:6px;">
          • इस टेस्ट में 10 महत्वपूर्ण बोर्ड प्रश्न पूछे जाएंगे।<br>
          • जो सवाल आप गलत करेंगी, वे अपने आप <strong>कमजोर प्रश्न पूल</strong> (वर्तमान में: <strong>${state.wrongQuizIndices.length} प्रश्न</strong>) में जुड़ जाएंगे और अगले टेस्ट में दोबारा पूछे जाएंगे जब तक आप सही न कर दें!<br>
          • टेस्ट समाप्त होने पर <strong>${esc(state.profile.name)}</strong> के नाम से डाउनलोड करने लायक प्रोफेशनल स्कोर कार्ड बनेगा।
        </div>
        <button class="btn btn-amber mt-12" onclick="startQuiz()">🚀 नया टेस्ट शुरू करें (10 प्रश्न)</button>
      </div>
      ${state.quizHistory.length ? `
        <div class="card">
          <div class="card-title">📊 पिछले टेस्ट का रिकॉर्ड</div>
          <div class="mt-12">
            ${state.quizHistory.map(h => `<div class="chip">📅 ${esc(h.date)} — <strong>${h.score}/${h.total}</strong> (${Math.round(h.score/h.total*100)}%)</div>`).join("")}
          </div>
        </div>
      ` : ""}
    `;
  }

  if (quizSession.done) {
    setTimeout(drawScoreCardCanvas, 60);
    return `
      <div class="section-title">🎉 टेस्ट पूर्ण हुआ! आपका प्रोफेशनल स्कोर कार्ड</div>
      <div class="card" style="text-align:center;">
        <canvas id="scoreCardCanvas" width="800" height="480" style="max-width:100%;height:auto;border-radius:12px;border:1px solid var(--border);"></canvas>
        <div class="flex-row mt-12" style="justify-content:center;">
          <button class="btn btn-green" onclick="downloadScoreCard()">⬇️ स्कोर कार्ड सेव करें (PNG)</button>
          <button class="btn btn-primary" onclick="shareAdaptiveScoreCard()">📤 स्कोर कार्ड शेयर करें</button>
          <button class="btn btn-amber" onclick="startQuiz()">🔄 दोबारा टेस्ट दें</button>
          <button class="btn" onclick="quizSession=null;renderApp();">📊 रिपोर्ट देखें</button>
        </div>
      </div>
    `;
  }

  const qIdx = quizSession.indices[quizSession.cur];
  const qObj = APP_DATA.quiz_bank[qIdx];
  const isRepeat = state.wrongQuizIndices.includes(qIdx);

  return `
    <div class="flex-between mb-12">
      <span class="badge">प्रश्न ${quizSession.cur + 1} / ${quizSession.indices.length}</span>
      <span class="badge badge-amber">${esc(qObj.sub)} ${isRepeat ? "• 🔁 पुनरावृत्ति प्रश्न" : ""}</span>
      <span class="badge badge-green">स्कोर: ${quizSession.score}</span>
    </div>
    <div class="card">
      <div style="font-size:18px;font-weight:800;color:#fff;margin-bottom:14px;">${esc(qObj.q)}</div>
      ${qObj.opts.map((opt, idx) => {
        let cls = "quiz-opt";
        if (quizSession.answered) {
          if (idx === qObj.ans) cls += " correct";
          else if (idx === quizSession.selectedOpt) cls += " wrong";
        }
        return `<button class="${cls}" onclick="answerQuiz(${idx})">${["A","B","C","D"][idx]}. ${esc(opt)}</button>`;
      }).join("")}
      ${quizSession.answered ? `
        <div class="flex-between mt-12">
          <div style="font-weight:700;color:${quizSession.selectedOpt===qObj.ans?'#6ee7b7':'#fca5a5'};">
            ${quizSession.selectedOpt===qObj.ans ? "✅ बिल्कुल सही उत्तर!" : `❌ गलत! सही उत्तर: ${esc(qObj.opts[qObj.ans])}`}
          </div>
          <button class="btn btn-primary" onclick="nextQuizQ()">${quizSession.cur + 1 < quizSession.indices.length ? "अगला प्रश्न ➡️" : "स्कोर कार्ड देखें 🏆"}</button>
        </div>
      ` : ""}
    </div>
  `;
}

/* ================= 30-DAY ROADMAP ================= */
function viewRoadmap() {
  const gInfo = APP_DATA.roadmap_goals[state.selectedGoal] || Object.values(APP_DATA.roadmap_goals)[0];
  const doneCnt = Object.values(state.roadmapDone).filter(Boolean).length;
  return `
    <div class="section-title">🗺️ 30-दिन ड्रीम करियर रोडमैप (Day 1 से Day 30)</div>
    <div class="card mb-12">
      <div style="font-weight:700;font-size:14px;color:#fcd34d;margin-bottom:8px;">🎯 अपना ड्रीम करियर चुनें:</div>
      <div class="flex-row mb-12">
        ${Object.keys(APP_DATA.roadmap_goals).map((g, idx) => `
          <button class="btn ${state.selectedGoal===g?'btn-primary':''}" onclick="selectRoadmapGoal(${idx})">${esc(g)}</button>
        `).join("")}
      </div>
      <div class="qa-a">
        <strong>परिचय:</strong> ${esc(gInfo.intro)}<br>
        <strong>प्रमुख परीक्षा:</strong> ${esc(gInfo.exam)}<br>
        <strong>योग्यता:</strong> ${esc(gInfo.eligibility)}
      </div>
      <div class="mt-12" style="font-size:13px;">रोडमैप प्रगति: <strong>${doneCnt} / 30 दिन पूर्ण</strong></div>
      <div class="progress-bar-wrap"><div class="progress-bar-fill" style="width:${Math.round(doneCnt/30*100)}%"></div></div>
    </div>

    <div class="grid-cards">
      ${APP_DATA.roadmap_days.map((d, idx) => {
        const done = !!state.roadmapDone[d.day];
        return `
          <button class="card card-click" onclick="openRoadmapDay(${idx})">
            <div class="flex-between mb-12">
              <span class="badge badge-amber">Day ${d.day}</span>
              ${done ? '<span class="badge badge-green">✓ पूर्ण</span>' : ''}
            </div>
            <div class="card-title">${esc(d.title)}</div>
            <div class="card-desc">${d.tasks.length} दैनिक लक्ष्य देखने के लिए क्लिक करें।</div>
          </button>
        `;
      }).join("")}
    </div>
  `;
}

function viewRoadmapDay(dayIdx) {
  const d = APP_DATA.roadmap_days[dayIdx];
  const done = !!state.roadmapDone[d.day];
  return `
    <div class="hero-banner">
      <div class="flex-between">
        <div>
          <span class="badge badge-amber">लक्ष्य: ${esc(state.selectedGoal)} • Day ${d.day}</span>
          <h1 style="margin-top:6px;">${esc(d.title)}</h1>
        </div>
        <button class="btn ${done?'btn-green':'btn-primary'}" onclick="state.roadmapDone[${d.day}]=!state.roadmapDone[${d.day}];saveState();renderApp();">
          ${done ? "✅ Day " + d.day + " पूर्ण" : "⬜ आज का दिन पूर्ण करें"}
        </button>
      </div>
    </div>
    <div class="card">
      <div class="card-title mb-12">📋 Day ${d.day} की कार्य सूची (Daily Action Plan)</div>
      ${d.tasks.map((t, i) => `
        <div class="qa-item" style="margin-bottom:8px;">
          <div class="qa-q">${i + 1}. ${esc(t)}</div>
        </div>
      `).join("")}
    </div>
  `;
}

/* ================= ENGLISH, MATH, ESSAYS, TIMETABLE, SAFETY, PROFILE ================= */
function viewEnglish() {
  return `
    <div class="section-title">🇬🇧 English Speaking (Basic → Professional Daily Life)</div>
    ${APP_DATA.english_speaking.map(sec => `
      <div class="card mb-12">
        <div class="card-title" style="color:#7dd3fc;margin-bottom:10px;">✨ ${esc(sec.cat)}</div>
        ${sec.items.map(it => `
          <div class="qa-item">
            <div style="font-size:12.5px;color:#fca5a5;">Basic: ${esc(it.basic)}</div>
            <div style="font-size:15.5px;font-weight:700;color:#6ee7b7;margin:4px 0;">Pro: ${esc(it.pro)}</div>
            <div style="font-size:13px;color:#cbd5e1;">हिंदी अर्थ: ${esc(it.hi)}</div>
          </div>
        `).join("")}
      </div>
    `).join("")}
  `;
}

function viewMath() {
  return `
    <div class="section-title">📐 गणित के सभी महत्वपूर्ण सूत्र व सरल हल</div>
    <div class="grid-cards">
      ${APP_DATA.math_formulas.map(m => `
        <div class="card">
          <span class="badge badge-amber">${esc(m.topic)}</span>
          <div class="card-title mt-12" style="color:#7dd3fc;">${esc(m.formula)}</div>
          <div class="qa-a mt-12">${esc(m.example)}</div>
        </div>
      `).join("")}
    </div>
  `;
}

function viewEssays() {
  const er = APP_DATA.essays_and_rules;
  return `
    <div class="section-title">✍️ निबंध, एप्लीकेशन व वार्षिक परीक्षा में लिखने के नियम</div>
    <div class="card mb-12" style="border-color:rgba(16,185,129,0.45);">
      <div class="card-title" style="color:#6ee7b7;">🎯 बोर्ड परीक्षा में 95%+ अंक लाने के 5 सुनहरे नियम</div>
      <div class="mt-12">${er.rules.map(r => `<div style="margin-bottom:6px;font-size:14px;">${esc(r)}</div>`).join("")}</div>
    </div>
    <div class="section-title">📝 प्रमुख निबंध (हिंदी व अंग्रेजी)</div>
    ${er.essays.map(e => `
      <div class="qa-item">
        <div class="qa-q" style="color:#fcd34d;">${esc(e.title)}</div>
        <div class="qa-a">${esc(e.body)}</div>
      </div>
    `).join("")}
    <div class="section-title mt-12">✉️ महत्वपूर्ण आवेदन पत्र (Applications)</div>
    ${er.applications.map(a => `
      <div class="qa-item">
        <div class="qa-q" style="color:#7dd3fc;">${esc(a.title)}</div>
        <div class="qa-a">${esc(a.body)}</div>
      </div>
    `).join("")}
  `;
}

function viewTimetable() {
  return `
    <div class="section-title">⏰ फिक्स टाइमटेबल, अनुशासन व मनोवैज्ञानिक प्रभाव</div>
    <div style="overflow-x:auto;">
      <table class="data-table">
        <thead><tr><th>समय</th><th>कार्य / पढ़ाई</th><th>मनोवैज्ञानिक कारण एवं असर</th><th>लाभ</th></tr></thead>
        <tbody>
          ${APP_DATA.timetable_psych.map(t => `
            <tr>
              <td><strong style="color:#fcd34d;">${esc(t.time)}</strong></td>
              <td><strong>${esc(t.activity)}</strong></td>
              <td>${esc(t.psych)}</td>
              <td style="color:#6ee7b7;">${esc(t.benefit)}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `;
}

function viewSafety() {
  const s = APP_DATA.safety_officers;
  return `
    ${renderEmergencyContactsSection()}
    <div class="card mb-12">
      <div class="card-title" style="color:#7dd3fc;">🧠 सुरक्षा एवं डिजिटल जागरूकता नियम</div>
      <div class="mt-12">
        ${s.awareness.map(a => `<div class="qa-item"><div class="qa-q">${esc(a.title)}</div><div class="qa-a">${esc(a.desc)}</div></div>`).join("")}
      </div>
    </div>
    <div class="card">
      <div class="card-title" style="color:#6ee7b7;">🏛️ प्रमुख प्रशासनिक अधिकारी व उनके कार्य</div>
      <div class="mt-12">
        ${s.officers.map(o => `<div class="qa-item"><div class="qa-q">${esc(o.role)}</div><div class="qa-a">${esc(o.work)}</div></div>`).join("")}
      </div>
    </div>
  `;
}


/* ================= V19: 1-TAP EMERGENCY CONTACTS, USAGE & HOW-TO-TALK GUIDE ================= */
const EMERGENCY_CONTACTS_V19 = [
  {
    num: "112",
    badge: "ऑल-इन-वन आपातकाल • 24x7",
    titleHi: "राष्ट्रीय एकीकृत आपातकालीन सेवा (पुलिस, एम्बुलेंस, फायर)",
    titleEn: "National All-in-One Emergency Service (Police, Ambulance, Fire)",
    purposeHi: "किसी भी बड़े खतरे, दुर्घटना, बीमारी, आग या सुरक्षा संकट में पूरे भारत और मध्य प्रदेश में तुरंत मदद के लिए।",
    purposeEn: "For immediate help in any emergency — safety threat, road accident, medical crisis, or fire across India & MP.",
    whatCanDoHi: "• तुरंत पुलिस वाहन, एम्बुलेंस या फायर ब्रिगेड बुला सकते हैं।\n• बिना सिम नेटवर्क या कम बैलेंस में भी यह नंबर कॉल लगता है।\n• आपकी लोकेशन पर पास की मदद टीम भेजी जाती है।",
    whatCanDoEn: "Call police, ambulance, or fire brigade immediately; works 24x7 free of cost.",
    howToTalkHi: "1. घबराएँ नहीं, साफ़ आवाज़ में बोलें।\n2. पहले अपना नाम और समस्या बताएँ (पुलिस / एम्बुलेंस / आग)।\n3. अपना पूरा पता, गाँव/शहर और पास की पहचान (लैंडमार्क) बताएँ।\nउदाहरण: 'नमस्ते, मेरा नाम ___ है। मुझे तुरंत पुलिस/एम्बुलेंस की मदद चाहिए। मैं अभी ___ जगह, जिला ___ पर हूँ।'",
    howToTalkEn: "Stay calm. Tell your name, the type of help needed, and your exact village/town/landmark clearly."
  },
  {
    num: "100",
    badge: "तत्काल पुलिस सहायता",
    titleHi: "पुलिस हेल्पलाइन (मध्य प्रदेश डायल 100)",
    titleEn: "Police Emergency Helpline (MP Dial 100)",
    purposeHi: "चोरी, झगड़ा, रास्ता रोकने, धमकी, किसी संदिग्ध व्यक्ति या तुरंत पुलिस सुरक्षा के लिए।",
    purposeEn: "For theft, fighting, harassment, threats, suspicious activity, or immediate police protection.",
    whatCanDoHi: "• तुरंत नज़दीकी पुलिस वाहन (FRV) को अपने स्थान पर बुला सकते हैं।\n• घटना की सूचना तुरंत पुलिस कंट्रोल रूम में दर्ज करा सकते हैं।\n• सुरक्षित घर या थाने तक पहुँचने में मदद ले सकते हैं।",
    whatCanDoEn: "Summon the nearest Police Response Vehicle (FRV) and report any emergency directly to the control room.",
    howToTalkHi: "1. शांत रहकर घटना का प्रकार बताएँ।\n2. आप सुरक्षित जगह पर हैं या नहीं, यह बताएँ।\n3. सड़क, मोहल्ला, गाँव या नज़दीकी दुकान/स्कूल का नाम बताएँ।\nउदाहरण: 'नमस्ते, यहाँ ___ जगह पर झगड़ा/परेशानी हो रही है। कृपया तुरंत पुलिस वाहन भेजें।'",
    howToTalkEn: "State what happened, whether you are in a safe spot, and your nearest landmark or road name."
  },
  {
    num: "108",
    badge: "निःशुल्क एम्बुलेंस • 24x7",
    titleHi: "आपातकालीन एम्बुलेंस सेवा (108)",
    titleEn: "Free Emergency Ambulance Service (108)",
    purposeHi: "सड़क दुर्घटना, अचानक गंभीर बीमारी, बेहोशी, चोट या प्रसव (डिलीवरी) के समय अस्पताल पहुँचाने के लिए।",
    purposeEn: "For road accidents, sudden severe illness, injury, fainting, or urgent hospital transport.",
    whatCanDoHi: "• बिना किसी शुल्क के तुरंत एम्बुलेंस बुला सकते हैं।\n• एम्बुलेंस में प्राथमिक उपचार (ऑक्सीजन व दवा) की सुविधा मिलती है।\n• मरीज़ को नज़दीकी सरकारी अस्पताल तक सुरक्षित पहुँचाया जाता है।",
    whatCanDoEn: "Get a free ambulance with basic first-aid support to reach the nearest government hospital quickly.",
    howToTalkHi: "1. मरीज़ की स्थिति बताएँ (चोट, सांस फूलना, बेहोशी आदि)।\n2. मरीज़ की उम्र और संख्या बताएँ।\n3. एम्बुलेंस पहुँचने का आसान रास्ता व लैंडमार्क बताएँ।\nउदाहरण: 'नमस्ते, हमें तुरंत एम्बुलेंस चाहिए। ___ जगह पर एक व्यक्ति को गंभीर चोट/बीमारी हुई है।'",
    howToTalkEn: "Describe the patient's condition, age, number of patients, and clear directions for the ambulance."
  },
  {
    num: "101",
    badge: "अग्निशमन / फायर ब्रिगेड",
    titleHi: "फायर ब्रिगेड आपातकालीन सेवा (101)",
    titleEn: "Fire Brigade Emergency Service (101)",
    purposeHi: "घर, खेत, दुकान, गैस सिलेंडर या बिजली के शॉर्ट सर्किट से आग लगने पर तुरंत मदद के लिए।",
    purposeEn: "For fire emergencies in homes, farms, shops, gas cylinders, or electrical short-circuits.",
    whatCanDoHi: "• तुरंत दमकल (फायर ब्रिगेड) गाड़ी बुला सकते हैं।\n• आग में फँसे लोगों या पशुओं को बचाने के लिए रेस्क्यू टीम मिलती है।",
    whatCanDoEn: "Call the fire engine immediately and get rescue support for anyone trapped.",
    howToTalkHi: "1. पहले खुद और परिवार को सुरक्षित दूरी पर ले जाएँ।\n2. कॉल पर बताएँ कि आग किस चीज़ में लगी है (गैस, बिजली, घर, खेत)।\n3. सटीक पता और बड़ा रास्ता बताएँ जिससे दमकल की गाड़ी आ सके।\nउदाहरण: 'नमस्ते, ___ मोहल्ले/गाँव में आग लग गई है। कृपया तुरंत फायर ब्रिगेड भेजें।'",
    howToTalkEn: "Move to a safe distance first. State what is burning and give the widest road access to the location."
  },
  {
    num: "1098",
    badge: "बच्चों व विद्यार्थियों के लिए • 24x7",
    titleHi: "चाइल्डलाइन इंडिया (18 वर्ष से कम बच्चों के लिए)",
    titleEn: "Childline India (For Children & Students Under 18)",
    purposeHi: "18 वर्ष से कम उम्र के किसी भी बच्चे/विद्यार्थी के साथ परेशानी, गुमशुदगी, बाल श्रम, बाल विवाह या सुरक्षा संकट में।",
    purposeEn: "For any child or student under 18 facing distress, missing child, child labour, child marriage, or safety issues.",
    whatCanDoHi: "• निःशुल्क और गोपनीय सहायता व परामर्श पा सकते हैं।\n• खोए हुए बच्चे की मदद या किसी असुरक्षित स्थिति की शिकायत कर सकते हैं।\n• ज़रूरत पड़ने पर सुरक्षित आश्रय और कानूनी सहायता मिलती है।",
    whatCanDoEn: "Free and confidential help, counselling, rescue, and protection for anyone under 18.",
    howToTalkHi: "1. बिना डरे साफ़-साफ़ अपनी या बच्चे की समस्या बताएँ।\n2. बच्चे की उम्र, जगह और स्कूल/गाँव का नाम बताएँ।\n3. आपकी पहचान गोपनीय रखी जा सकती है।\nउदाहरण: 'नमस्ते, मैं ___ से बोल रहा/रही हूँ। एक विद्यार्थी/बच्चे को तुरंत मदद की ज़रूरत है।'",
    howToTalkEn: "Speak freely without fear. Share the child's age, location, and situation. Your details are kept confidential."
  },
  {
    num: "1090",
    badge: "महिला सुरक्षा हेल्पलाइन",
    titleHi: "महिला पावर / सुरक्षा हेल्पलाइन (1090)",
    titleEn: "Women Safety & Power Helpline (1090)",
    purposeHi: "स्कूल-कॉलेज जाते समय या कहीं भी छेड़छाड़, पीछा करने, अभद्र कॉल या महिला सुरक्षा से जुड़ी शिकायत के लिए।",
    purposeEn: "For reporting harassment, stalking, abusive calls, or any women safety issue.",
    whatCanDoHi: "• बिना थाने जाए फ़ोन पर ही शिकायत दर्ज करा सकते हैं।\n• शिकायतकर्ता की पहचान पूरी तरह गोपनीय रखी जाती है।\n• परेशान करने वाले व्यक्ति को पुलिस द्वारा चेतावनी व कानूनी कार्रवाई की जाती है।",
    whatCanDoEn: "Register a confidential complaint over the phone without visiting a police station; police take direct action.",
    howToTalkHi: "1. शांत मन से बताएँ कि आपको क्या परेशानी हो रही है।\n2. समय, स्थान या परेशान करने वाले का फ़ोन नंबर (यदि हो) बताएँ।\n3. अपनी सुरक्षा के लिए तुरंत मदद माँगें।\nउदाहरण: 'नमस्ते, मुझे महिला सुरक्षा मदद चाहिए। ___ जगह पर / इस नंबर से परेशानी हो रही है।'",
    howToTalkEn: "Calmly describe the incident, location, time, or caller number if available. Your identity stays private."
  },
  {
    num: "181",
    badge: "मध्य प्रदेश सीएम व महिला हेल्पलाइन",
    titleHi: "महिला एवं मध्य प्रदेश सीएम हेल्पलाइन (181)",
    titleEn: "Women & Madhya Pradesh CM Helpline (181)",
    purposeHi: "मध्य प्रदेश में महिला सहायता, घरेलू हिंसा से सुरक्षा तथा सरकारी सेवाओं व छात्रवृत्ति आदि की शिकायत के लिए।",
    purposeEn: "For women's support in Madhya Pradesh and complaints related to government services or scholarships.",
    whatCanDoHi: "• महिला सुरक्षा, कानूनी सलाह और वन-स्टॉप सेंटर की मदद पा सकते हैं।\n• मध्य प्रदेश के सरकारी विभागों (स्कूल, बिजली, पानी, छात्रवृत्ति) की शिकायत दर्ज करा सकते हैं।",
    whatCanDoEn: "Get women's support/counselling and register complaints for MP government departments.",
    howToTalkHi: "1. अपना नाम, जिला और विकासखंड/तहसील बताएँ।\n2. अपनी समस्या या शिकायत का पूरा विवरण दें।\n3. अंत में मिलने वाला शिकायत क्रमांक (Complaint Number) लिखकर रख लें।\nउदाहरण: 'नमस्ते, मैं जिला ___ से बोल रहा/रही हूँ। मुझे ___ विषय में शिकायत/सहायता दर्ज करानी है।'",
    howToTalkEn: "Share your name, district, and clear issue details. Note down the complaint number provided at the end."
  },
  {
    num: "1930",
    badge: "ऑनलाइन ठगी व साइबर सुरक्षा",
    titleHi: "राष्ट्रीय साइबर क्राइम हेल्पलाइन (1930)",
    titleEn: "National Cyber Crime Helpline (1930)",
    purposeHi: "ऑनलाइन बैंक/UPI फ्रॉड, फ़र्ज़ी लिंक से पैसे कटने, फ़र्ज़ी सोशल मीडिया अकाउंट या ऑनलाइन ब्लैकमेलिंग पर तुरंत रिपोर्ट के लिए।",
    purposeEn: "For immediate reporting of UPI/bank fraud, fake link scams, fake social media accounts, or online harassment.",
    whatCanDoHi: "• ठगी के तुरंत बाद कॉल करने पर बैंक खाते से गए पैसे फ्रीज़ (रोके) जा सकते हैं।\n• साइबर पोर्टल पर आपकी आधिकारिक शिकायत दर्ज हो जाती है।",
    whatCanDoEn: "Quick reporting can freeze scammed money in the fraudster's account and file an official cyber complaint.",
    howToTalkHi: "1. घटना के तुरंत बाद (जितनी जल्दी हो सके) कॉल करें।\n2. बैंक का नाम, कटी हुई राशि, समय और ट्रांज़ैक्शन आईडी (UTR) तैयार रखें।\n3. कभी भी किसी अनजान को OTP न बताएँ।\nउदाहरण: 'नमस्ते, मेरे खाते से ___ रुपये की ऑनलाइन ठगी हुई है, कृपया तुरंत शिकायत दर्ज कर राशि रोकें।'",
    howToTalkEn: "Call as fast as possible. Keep bank name, amount, time, and transaction ID ready. Never share OTP."
  },
  {
    num: "104",
    badge: "स्वास्थ्य सलाह • मध्य प्रदेश",
    titleHi: "स्वास्थ्य परामर्श हेल्पलाइन (104)",
    titleEn: "Health Advice & Medical Helpline (104)",
    purposeHi: "सामान्य बीमारी, बुखार, दवा की जानकारी, रक्तदान या नज़दीकी सरकारी अस्पताल की जानकारी के लिए।",
    purposeEn: "For medical advice, fever/illness guidance, medicine info, or locating nearby government hospitals.",
    whatCanDoHi: "• डॉक्टर या स्वास्थ्य विशेषज्ञ से फ़ोन पर निःशुल्क सलाह ले सकते हैं।\n• नज़दीकी सरकारी स्वास्थ्य केंद्र और टीकाकरण की जानकारी पा सकते हैं।",
    whatCanDoEn: "Get free phone consultation from health experts and information on nearby government health centres.",
    howToTalkHi: "1. मरीज़ की उम्र और लक्षण (जैसे बुखार, सिरदर्द, उल्टी) बताएँ।\n2. कितने दिनों से परेशानी है और कोई दवा ली है या नहीं, यह बताएँ।\nउदाहरण: 'नमस्ते, मुझे/मेरे घर में ___ उम्र के व्यक्ति को ___ लक्षण हैं, कृपया सही सलाह दें।'",
    howToTalkEn: "Tell the patient's age, symptoms, duration, and any medicines already taken."
  },
  {
    num: "139",
    badge: "रेलवे सुरक्षा व मदद • 24x7",
    titleHi: "भारतीय रेल आपातकालीन एवं सुरक्षा हेल्पलाइन (139)",
    titleEn: "Indian Railways Security & Emergency Helpline (139)",
    purposeHi: "ट्रेन या रेलवे स्टेशन पर सुरक्षा, मेडिकल मदद, सामान खोने या यात्रा की समस्या के लिए।",
    purposeEn: "For safety on trains/stations, medical emergency during rail travel, or lost luggage.",
    whatCanDoHi: "• चलती ट्रेन में RPF पुलिस सुरक्षा या मेडिकल सहायता बुला सकते हैं।\n• अगले स्टेशन पर मदद टीम तैयार मिलती है।",
    whatCanDoEn: "Summon RPF security or medical aid directly to your train coach at the next station.",
    howToTalkHi: "1. अपनी ट्रेन नंबर, कोच नंबर और सीट नंबर बताएँ।\n2. समस्या का विवरण और अभी ट्रेन किस स्टेशन के पास है, यह बताएँ।\nउदाहरण: 'नमस्ते, मैं ट्रेन नंबर ___, कोच ___, सीट ___ से बोल रहा/रही हूँ। मुझे तुरंत सुरक्षा/मेडिकल मदद चाहिए।'",
    howToTalkEn: "Share your train number, coach, seat number, and the exact emergency."
  }
];

function triggerDirectEmergencyCall(rawNum, label) {
  const clean = String(rawNum || "").replace(/[^0-9+]/g, "");
  if (!clean) return false;
  // Tier 1: If APK builder exposes a native Android direct-call (ACTION_CALL) bridge, call immediately without dialer
  try {
    if (window.AndroidCall && typeof window.AndroidCall.call === "function") {
      window.AndroidCall.call(clean);
      return false;
    }
    if (window.Android && typeof window.Android.makeCall === "function") {
      window.Android.makeCall(clean);
      return false;
    }
    if (window.Android && typeof window.Android.call === "function") {
      window.Android.call(clean);
      return false;
    }
    if (window.NativeCall && typeof window.NativeCall.call === "function") {
      window.NativeCall.call(clean);
      return false;
    }
  } catch (e) {}

  // Tier 2: Standard direct tel: URI trigger (works on every Android WebView & browser with 1 tap)
  try {
    window.location.href = "tel:" + clean;
  } catch (e) {}
  return false;
}

function ensurePersonalEmergencyContacts() {
  if (!Array.isArray(state.emergencyContacts)) {
    state.emergencyContacts = [];
  }
  return state.emergencyContacts;
}

function addPersonalEmergencyContact() {
  const nameEl = document.getElementById("emgPerName");
  const relEl = document.getElementById("emgPerRel");
  const numEl = document.getElementById("emgPerNum");
  const msgEl = document.getElementById("emgPerMsg");

  const name = (nameEl ? nameEl.value : "").trim();
  const rel = (relEl ? relEl.value : "").trim() || "परिवार / अभिभावक";
  const num = (numEl ? numEl.value : "").replace(/[^0-9+]/g, "");

  if (!name || num.length < 3) {
    if (msgEl) {
      msgEl.style.color = "#fca5a5";
      msgEl.textContent = "कृपया सही नाम और मोबाइल नंबर डालें।";
    }
    return;
  }
  const list = ensurePersonalEmergencyContacts();
  if (list.length >= 6) {
    if (msgEl) {
      msgEl.style.color = "#fcd34d";
      msgEl.textContent = "अधिकतम 6 निजी इमरजेंसी नंबर सेव किए जा सकते हैं।";
    }
    return;
  }
  list.push({ id: "ec_" + Date.now(), name, rel, num });
  saveState();
  renderApp();
}

function deletePersonalEmergencyContact(id) {
  const list = ensurePersonalEmergencyContacts();
  state.emergencyContacts = list.filter(x => x.id !== id);
  saveState();
  renderApp();
}

function speakEmergencyGuide(idx) {
  const item = EMERGENCY_CONTACTS_V19[idx];
  if (!item) return;
  const txt = "आपातकालीन नंबर " + item.num.split("").join(" ") + "। " +
    item.titleHi + "। यह नंबर किस चीज़ के लिए है: " + item.purposeHi +
    " इससे क्या मदद मिलती है: " + item.whatCanDoHi.replace(/•/g, "") +
    " कॉल लगने पर कैसे बात करें: " + item.howToTalkHi;
  speakTextUniversal(txt, "हेल्पलाइन " + item.num, null);
}

function renderEmergencyContactsSection() {
  const personal = ensurePersonalEmergencyContacts();
  return `
    <div class="emg-hero">
      <div class="flex-between">
        <div>
          <span class="badge" style="background:rgba(239,68,68,0.25);color:#fecaca;border-color:#ef4444;">🚨 1-टैप इमरजेंसी कॉल केंद्र (24x7)</span>
          <h1 style="font-size:20px;font-weight:900;color:#fff;margin-top:8px;">आपातकालीन संपर्क नंबर व बात करने का पूरा तरीका</h1>
          <span class="emg-en-note">Emergency Contact Numbers, Purpose, What Help You Get & How to Talk Guide</span>
          <p style="font-size:13px;color:#e2e8f0;margin-top:6px;">किसी भी लाल नंबर कार्ड पर टैप करते ही सीधे कॉल लगेगा। हर नंबर के नीचे लिखा है कि वह किस चीज़ के लिए है, उससे क्या मदद मिलती है और कॉल लगने पर शांत रहकर कैसे बात करनी है।</p>
        </div>
      </div>
      <div class="card mt-12" style="background:rgba(5,8,17,0.75);border-color:rgba(251,191,36,0.45);padding:10px 12px;">
        <div style="font-size:12.2px;color:#fde68a;line-height:1.5;">
          <strong>📞 ज़रूरी सूचना:</strong> इन नंबरों का उपयोग केवल वास्तविक आपात स्थिति या ज़रूरी सहायता के लिए ही करें। Android सुरक्षा नियम के कारण वेब/WebView में नंबर टैप करते ही फ़ोन की कॉल स्क्रीन पर नंबर अपने आप तैयार खुल जाता है (और यदि APK में नेटिव कॉल अनुमति जुड़ी हो तो बिना डायलर सीधे कॉल लग जाती है)।
          <span class="emg-en-note">Use these numbers only for real emergencies. Tapping any number triggers direct calling on your phone.</span>
        </div>
      </div>
    </div>

    <!-- PERSONAL / FAMILY 1-TAP EMERGENCY CONTACTS -->
    <div class="card mb-12" style="border:1.5px solid rgba(16,185,129,0.55);">
      <div class="card-title" style="color:#6ee7b7;">👨‍👩‍👧 घर / माता-पिता के 1-टैप इमरजेंसी नंबर (निजी सूची)</div>
      <span class="emg-en-note" style="margin-bottom:10px;">Save Parent / Family / Teacher Emergency Numbers for 1-Tap Calling (Saved offline on your phone)</span>

      ${personal.length ? personal.map(c => `
        <div class="emg-personal-row">
          <div>
            <div style="font-weight:800;font-size:15px;color:#fff;">${esc(c.name)} <span class="badge badge-green" style="margin-left:4px;">${esc(c.rel)}</span></div>
            <div style="font-family:monospace;font-size:16px;font-weight:800;color:#fde047;margin-top:2px;">📞 ${esc(c.num)}</div>
          </div>
          <div class="flex-row">
            <a href="tel:${esc(c.num)}" class="btn btn-green" style="padding:8px 14px;font-size:13.5px;text-decoration:none;" onclick="return triggerDirectEmergencyCall('${esc(c.num)}','${esc(c.name)}')">📞 तुरंत कॉल करें</a>
            <button type="button" class="btn btn-danger" style="padding:6px 10px;font-size:12px;" onclick="deletePersonalEmergencyContact('${esc(c.id)}')">हटाएँ</button>
          </div>
        </div>
      `).join("") : `<div style="font-size:12.8px;color:#94a3b8;margin-bottom:10px;">अभी कोई निजी नंबर नहीं जुड़ा है। नीचे मम्मी, पापा या अभिभावक का नंबर जोड़ें ताकि 1 टैप में कॉल लग सके।</div>`}

      <div class="form-grid mt-12">
        <div>
          <label class="field-label">नाम (Name)</label>
          <input type="text" id="emgPerName" class="input-field" placeholder="जैसे: पापा / मम्मी / शिक्षक">
        </div>
        <div>
          <label class="field-label">संबंध (Relation)</label>
          <input type="text" id="emgPerRel" class="input-field" placeholder="जैसे: पिताजी / माताजी / भाई">
        </div>
      </div>
      <div class="flex-row mt-12">
        <input type="tel" id="emgPerNum" class="input-field" style="flex:1;min-width:170px;" placeholder="10 अंकों का मोबाइल नंबर डालें">
        <button type="button" class="btn btn-amber" onclick="addPersonalEmergencyContact()">➕ नंबर सेव करें</button>
      </div>
      <div id="emgPerMsg" style="font-size:12.5px;margin-top:6px;font-weight:700;"></div>
    </div>

    <!-- OFFICIAL INDIA & MP EMERGENCY HELPLINE CARDS -->
    <div class="section-title">🚨 भारत एवं मध्य प्रदेश के प्रमुख आपातकालीन नंबर (टैप करके कॉल करें)</div>
    <div class="emg-grid mb-12">
      ${EMERGENCY_CONTACTS_V19.map((item, idx) => `
        <div class="emg-card">
          <div class="flex-between">
            <span class="badge badge-amber">${esc(item.badge)}</span>
            <button type="button" class="btn btn-primary" style="padding:4px 9px;font-size:11.5px;" onclick="speakEmergencyGuide(${idx})">🔊 सुनें</button>
          </div>

          <a href="tel:${esc(item.num)}" class="emg-call-btn" onclick="return triggerDirectEmergencyCall('${esc(item.num)}','${esc(item.titleHi)}')">
            <div>
              <div class="emg-num-big">📞 ${esc(item.num)}</div>
              <div style="font-size:11px;color:#fecaca;font-weight:700;">सीधे कॉल करने के लिए यहाँ टैप करें</div>
            </div>
            <span class="emg-call-pill">कॉल करें ↗</span>
          </a>

          <div style="font-weight:800;font-size:15px;color:#fff;line-height:1.35;">
            ${esc(item.titleHi)}
            <span class="emg-en-note">${esc(item.titleEn)}</span>
          </div>

          <div class="emg-sub-box">
            <div class="emg-sub-title">📌 यह नंबर किस चीज़ के लिए है? (What it is for)</div>
            <div>${esc(item.purposeHi)}</div>
            <span class="emg-en-note">${esc(item.purposeEn)}</span>
          </div>

          <div class="emg-sub-box">
            <div class="emg-sub-title">✅ इससे क्या-क्या कर सकते हैं? (What help you get)</div>
            <div style="white-space:pre-line;">${esc(item.whatCanDoHi)}</div>
            <span class="emg-en-note">${esc(item.whatCanDoEn)}</span>
          </div>

          <div class="emg-sub-box talk-box">
            <div class="emg-sub-title">🗣️ कॉल लगने पर कैसे बात करें? (How to talk)</div>
            <div style="white-space:pre-line;">${esc(item.howToTalkHi)}</div>
            <span class="emg-en-note">${esc(item.howToTalkEn)}</span>
          </div>
        </div>
      `).join("")}
    </div>
  `;
}


/* ================= LEGAL SECTION VIEW ================= */
function viewLegal() {
  return `
    <div class="hero-banner">
      <div class="flex-row" style="gap:14px;">
        <img src="${AASHENEE_LOGO_URI}" alt="AASHENEE Logo" style="width:54px;height:54px;border-radius:14px;">
        <div>
          <span class="badge badge-green">100% मौलिक एवं कॉपीराइट-मुक्त प्रमाणित</span>
          <h1 style="margin-top:4px;">📜 नियम, शर्तें एवं कॉपीराइट नीति</h1>
          <p>निर्माता एवं डेवलपर: DHARMENDRA SINGH MARKO • Terms & Conditions, Privacy Policy & Legal Disclaimer</p>
        </div>
      </div>
    </div>
    ${getLegalHTML()}
  `;
}

/* ================= PROFILE, LOGO DOWNLOAD & SETTINGS VIEW ================= */
function downloadAasheneLogoSVG() {
  const link = document.createElement("a");
  link.download = "AASHENEE_Official_Logo.svg";
  link.href = AASHENEE_LOGO_URI;
  link.click();
}

function downloadAasheneLogoPNG() {
  const img = new Image();
  img.onload = function() {
    const cv = document.createElement("canvas");
    cv.width = 512; cv.height = 512;
    const ctx = cv.getContext("2d");
    ctx.drawImage(img, 0, 0, 512, 512);
    const link = document.createElement("a");
    link.download = "AASHENEE_Official_Logo_512px.png";
    link.href = cv.toDataURL("image/png");
    link.click();
  };
  img.src = AASHENEE_LOGO_URI;
}

function resetProfilePhotoToLogo() {
  state.profile.photo = "";
  saveState();
  updateProfileUI();
  renderApp();
}

function viewProfile() {
  const p = state.profile;
  return `
    <div class="section-title">👤 विद्यार्थी प्रोफाइल, AASHENEE ब्रांडिंग लोगो व सेटिंग्स</div>

    <div class="card mb-12" style="border-color:rgba(245,158,11,0.4);">
      <div class="flex-between">
        <div class="flex-row" style="gap:14px;">
          <img src="${AASHENEE_LOGO_URI}" alt="AASHENEE Official Logo" style="width:64px;height:64px;border-radius:16px;box-shadow:0 0 18px rgba(56,189,248,0.4);">
          <div>
            <span class="badge badge-amber">100% कॉपीराइट-मुक्त आधिकारिक लोगो</span>
            <div class="card-title mt-12">AASHENEE Official Brand Emblem</div>
            <div class="card-desc">निर्माता एवं डेवलपर: <strong style="color:#fcd34d;">DHARMENDRA SINGH MARKO</strong> • 100% मौलिक व कॉपीराइट-मुक्त शैक्षणिक पोर्टल।</div>
          </div>
        </div>
        <div class="flex-row">
          <button class="btn btn-amber" onclick="downloadAasheneLogoPNG()">⬇️ लोगो PNG (512px)</button>
          <button class="btn" onclick="downloadAasheneLogoSVG()">⬇️ लोगो SVG</button>
        </div>
      </div>
    </div>

    <div class="card mb-12">
      <div class="flex-between mb-12">
        <div class="flex-row" style="gap:14px;">
          <div class="avatar-circle" style="width:74px;height:74px;border-width:2.5px;">
            <img src="${getUserAvatarSrc()}" alt="Profile">
          </div>
          <div>
            <div style="font-weight:800;font-size:18px;color:#fff;">${esc(p.name)}</div>
            <div style="font-size:12.5px;color:#94a3b8;">लॉगिन माध्यम: <strong style="color:#6ee7b7;">${esc(p.loginMethod || state.auth.method || "Student")}</strong></div>
            <div class="flex-row mt-12">
              <label class="btn btn-primary" style="cursor:pointer;">
                📷 अपना फोटो लगाएँ / बदलें
                <input type="file" accept="image/*" style="display:none;" onchange="handlePhotoUpload(event)">
              </label>
              ${p.photo ? `<button class="btn" onclick="resetProfilePhotoToLogo()">🛡️ डिफ़ॉल्ट DSM मुहर लगाएँ</button>` : `<span class="badge">डिफ़ॉल्ट DSM मुहर सक्रिय</span>`}
            </div>
          </div>
        </div>
        <button class="btn btn-danger" onclick="logoutAccount()">🚪 लॉगआउट / खाता बदलें</button>
      </div>

      <div class="form-grid mt-12">
        <div>
          <label class="field-label">विद्यार्थी का पूरा नाम</label>
          <input class="input-field" id="profName" value="${esc(p.name)}">
        </div>
        <div>
          <label class="field-label">पिता / माता का नाम</label>
          <input class="input-field" id="profParent" value="${esc(p.parentName || "")}" placeholder="पिता या माता का नाम">
        </div>
        <div>
          <label class="field-label">जन्म तिथि (DOB)</label>
          <input class="input-field" id="profDob" type="date" value="${esc(p.dob || "")}">
        </div>
        <div>
          <label class="field-label">मोबाइल नंबर</label>
          <input class="input-field" id="profPhone" value="${esc(maskPersonalText(p.phone, "🔒 नंबर छिपाया गया"))}" placeholder="10 अंकों का नंबर">
        </div>
        <div>
          <label class="field-label">ईमेल (Gmail)</label>
          <input class="input-field" id="profEmail" value="${esc(p.email || "")}" placeholder="name@gmail.com">
        </div>
        <div>
          <label class="field-label">कक्षा एवं संकाय</label>
          <input class="input-field" id="profClass" value="${esc(p.className || "कक्षा 12वीं (Arts — MP Board)")}">
        </div>
        <div>
          <label class="field-label">बोर्ड रोल नंबर (Roll Number)</label>
          <input class="input-field" id="profRollNo" value="${esc(p.rollNo || (state.boardResult && state.boardResult.rollNo) || "")}" placeholder="अपना रोल नंबर लिखें">
        </div>
      </div>
      <div class="mt-12">
        <label class="field-label">विद्यालय का नाम</label>
        <input class="input-field" id="profSchool" value="${esc(p.school)}">
      </div>
      <div class="mt-12">
        <label class="field-label">पूरा पता</label>
        <input class="input-field" id="profAddr" value="${esc(maskPersonalText(p.address, "🔒 पता छिपाया गया"))}">
      </div>
      <div class="mt-12">
        <label class="field-label">भविष्य का लक्ष्य</label>
        <input class="input-field" id="profGoal" value="${esc(p.goal)}">
      </div>
      <div class="flex-row mt-12">
        <button class="btn btn-green" onclick="saveProfileForm()">💾 पूरी प्रोफाइल सेव करें</button>
        <button type="button" class="btn btn-amber" onclick="openBirthdayWelcomeCard(true)">🎂 जन्मदिन सर्टिफिकेट कार्ड देखें</button>
        <span id="profMsg" style="color:#6ee7b7;font-size:13px;font-weight:700;"></span>
      </div>
    </div>

    <div class="card">
      <div class="card-title mb-12">⚙️ पढ़ने की सेटिंग्स व डेटा प्रबंधन</div>
      <div class="flex-row mb-12">
        <span>अक्षरों का आकार (${state.fontSize}px):</span>
        <button class="btn" onclick="changeFontSize(-1);renderApp();">A- छोटा</button>
        <button class="btn" onclick="changeFontSize(1);renderApp();">A+ बड़ा</button>
      </div>
      <div class="flex-row">
        <button class="btn" onclick="toggleLayout()">💻 PC / 📱 Mobile लेआउट बदलें</button>
        <button class="btn" onclick="goRoot('legal')">📜 नियम, शर्तें व कॉपीराइट नीति</button>
        <button class="btn btn-danger" onclick="resetAllData()">🗑️ पूरा डेटा रीसेट करें</button>
      </div>
    </div>
  `;
}

function resetAllData() {
  if (!confirm("क्या आप अपनी पूरी प्रगति और सभी स्थानीय खाते रीसेट करना चाहती/चाहते हैं?")) return;
  safeRemove(STORAGE_KEY);
  safeRemove(ACCOUNTS_KEY);
  safeRemove(SAVED_GMAILS_KEY);
  state = loadState();
  showAuthGate();
}

function saveProfileForm() {
  state.profile.name = document.getElementById("profName").value.trim() || "विद्यार्थी";
  state.profile.parentName = document.getElementById("profParent").value.trim();
  state.profile.dob = document.getElementById("profDob").value.trim();
  const _rawPhone = document.getElementById("profPhone").value.trim();
  if (!isPersonalHidden()) state.profile.phone = _rawPhone;
  state.profile.email = document.getElementById("profEmail").value.trim();
  state.profile.className = document.getElementById("profClass").value.trim();
  const rnEl = document.getElementById("profRollNo");
  if (rnEl) {
    state.profile.rollNo = rnEl.value.trim();
    if (!state.boardResult) state.boardResult = {};
    if (state.profile.rollNo) state.boardResult.rollNo = state.profile.rollNo;
  }
  state.profile.school = document.getElementById("profSchool").value.trim();
  const _rawAddr = document.getElementById("profAddr").value.trim();
  if (!isPersonalHidden()) state.profile.address = _rawAddr;
  state.profile.goal = document.getElementById("profGoal").value.trim();
  saveState();
  updateProfileUI();
  const msg = document.getElementById("profMsg");
  if (msg) msg.textContent = "✓ प्रोफाइल सुरक्षित हो गई!";
}

function handlePhotoUpload(ev) {
  const file = ev.target.files && ev.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(e) {
    state.profile.photo = e.target.result;
    saveState();
    updateProfileUI();
    renderApp();
  };
  reader.readAsDataURL(file);
}


/* ================= TEXTBOOK VISUAL ENGINE: 100% ORIGINAL OFFLINE MAPS, DIAGRAMS & ILLUSTRATIONS ================= */

const WORLD_CONTINENTS_SVG = `
  <rect width="760" height="390" fill="#061224"/>
  <!-- Graticule Grid -->
  <g stroke="rgba(56,189,248,0.12)" stroke-width="1">
    <line x1="0" y1="195" x2="760" y2="195" stroke="rgba(245,158,11,0.35)" stroke-dasharray="6 4"/>
    <line x1="0" y1="125" x2="760" y2="125" stroke-dasharray="3 4"/>
    <line x1="0" y1="265" x2="760" y2="265" stroke-dasharray="3 4"/>
    <line x1="190" y1="0" x2="190" y2="390"/><line x1="380" y1="0" x2="380" y2="390"/><line x1="570" y1="0" x2="570" y2="390"/>
  </g>
  <text x="10" y="191" fill="rgba(245,158,11,0.7)" font-size="10" font-weight="700">भूमध्य रेखा (0°)</text>
  <text x="10" y="121" fill="rgba(148,163,184,0.6)" font-size="9">कर्क रेखा (23.5°N)</text>
  <text x="10" y="261" fill="rgba(148,163,184,0.6)" font-size="9">मकर रेखा (23.5°S)</text>
  <!-- Continents (Clean Vector Outlines) -->
  <g fill="#16294a" stroke="#3b82f6" stroke-width="1.3">
    <!-- North America -->
    <path d="M55,58 L115,42 L178,48 L212,72 L228,98 L195,122 L170,138 L156,158 L168,176 L154,184 L138,165 L120,148 L96,134 L76,104 L46,84 Z"/>
    <!-- Greenland -->
    <path d="M235,24 L276,22 L286,48 L260,64 L238,50 Z"/>
    <!-- South America -->
    <path d="M170,192 L205,190 L238,212 L254,242 L236,282 L212,324 L198,348 L184,332 L180,285 L168,242 L158,210 Z"/>
    <!-- Europe -->
    <path d="M332,60 L376,46 L422,52 L442,74 L424,96 L402,102 L378,108 L352,114 L334,104 L344,82 Z"/>
    <!-- UK -->
    <path d="M322,74 L333,72 L335,88 L322,90 Z"/>
    <!-- Africa -->
    <path d="M336,124 L388,120 L424,132 L442,158 L462,178 L448,218 L434,264 L406,304 L384,300 L374,258 L358,220 L330,196 L322,160 Z"/>
    <!-- Madagascar -->
    <path d="M454,248 L464,246 L461,274 L451,272 Z"/>
    <!-- Asia -->
    <path d="M428,50 L512,36 L608,42 L682,58 L698,84 L662,106 L640,134 L616,158 L586,174 L568,162 L552,188 L536,192 L520,164 L496,156 L474,166 L444,148 L432,122 L438,98 Z"/>
    <!-- Japan -->
    <path d="M652,106 L664,102 L668,124 L654,132 Z"/>
    <!-- SE Asia Islands -->
    <path d="M582,196 L618,202 L614,214 L578,208 Z"/>
    <path d="M626,198 L656,204 L654,216 L624,210 Z"/>
    <!-- Australia -->
    <path d="M598,246 L652,240 L686,262 L684,298 L654,316 L608,308 L590,280 Z"/>
    <!-- New Zealand -->
    <path d="M708,304 L722,298 L724,324 L708,328 Z"/>
  </g>
  <!-- Ocean Labels -->
  <g fill="rgba(148,163,184,0.42)" font-size="11" font-weight="700" text-anchor="middle">
    <text x="64" y="248">प्रशांत महासागर</text>
    <text x="275" y="168">अटलांटिक महासागर</text>
    <text x="515" y="248">हिंद महासागर</text>
    <text x="712" y="190">प्रशांत</text>
  </g>
  <!-- Compass -->
  <g transform="translate(722,36)">
    <circle r="18" fill="rgba(15,23,42,0.85)" stroke="#38bdf8" stroke-width="1.2"/>
    <polygon points="0,-13 4,0 0,-3 -4,0" fill="#f59e0b"/>
    <polygon points="0,13 4,0 0,3 -4,0" fill="#64748b"/>
    <text x="0" y="-15" text-anchor="middle" fill="#fcd34d" font-size="8" font-weight="800">N</text>
  </g>
`;

const INDIA_BASE_SVG = `
  <rect width="580" height="540" fill="#061224"/>
  <!-- Ocean Grid -->
  <g stroke="rgba(56,189,248,0.1)" stroke-width="1">
    <line x1="0" y1="255" x2="580" y2="255" stroke="rgba(245,158,11,0.32)" stroke-dasharray="6 4"/>
    <line x1="145" y1="0" x2="145" y2="540"/><line x1="290" y1="0" x2="290" y2="540"/><line x1="435" y1="0" x2="435" y2="540"/>
  </g>
  <text x="12" y="250" fill="rgba(245,158,11,0.75)" font-size="10" font-weight="700">कर्क रेखा (23.5°N)</text>
  <!-- India Accurate Recognizable Silhouette -->
  <path d="M196,26 L222,22 L248,38 L266,52 L264,74 L248,88 L262,106 L284,122 L300,138 L334,154 L366,160 L388,158 L404,148 L414,158 L442,150 L474,132 L500,142 L512,162 L494,186 L484,210 L470,226 L458,218 L452,204 L436,210 L424,196 L402,194 L394,218 L398,242 L384,258 L368,268 L354,288 L338,312 L308,338 L286,360 L272,388 L268,424 L254,462 L238,488 L224,496 L210,482 L196,442 L182,398 L168,354 L158,312 L148,284 L132,292 L108,284 L96,262 L114,250 L98,236 L112,218 L128,200 L118,176 L138,152 L162,130 L176,104 L172,78 L184,50 Z" fill="#132746" stroke="#38bdf8" stroke-width="2"/>
  <!-- Sri Lanka -->
  <path d="M262,482 Q276,480 280,498 Q276,518 262,516 Q254,502 262,482 Z" fill="#0d1c34" stroke="#475569" stroke-width="1.2"/>
  <!-- Islands -->
  <g fill="#38bdf8" opacity="0.7">
    <circle cx="136" cy="436" r="2.5"/><circle cx="144" cy="448" r="2.5"/><circle cx="140" cy="462" r="2"/>
    <ellipse cx="446" cy="396" rx="4" ry="12"/><ellipse cx="450" cy="422" rx="3.5" ry="10"/><ellipse cx="456" cy="448" rx="3" ry="8"/>
  </g>
  <!-- Water Bodies Labels -->
  <g fill="rgba(148,163,184,0.5)" font-size="12" font-weight="700" text-anchor="middle">
    <text x="90" y="388">अरब सागर</text>
    <text x="385" y="388">बंगाल की खाड़ी</text>
    <text x="235" y="528">हिंद महासागर</text>
  </g>
  <text x="132" y="476" fill="#64748b" font-size="9" text-anchor="middle">लक्षद्वीप</text>
  <text x="454" y="472" fill="#64748b" font-size="9" text-anchor="middle">अंडमान-निकोबार</text>
  <!-- Compass -->
  <g transform="translate(534,42)">
    <circle r="20" fill="rgba(15,23,42,0.88)" stroke="#38bdf8" stroke-width="1.4"/>
    <polygon points="0,-14 4.5,0 0,-3.5 -4.5,0" fill="#f59e0b"/>
    <polygon points="0,14 4.5,0 0,3.5 -4.5,0" fill="#64748b"/>
    <text x="0" y="-17" text-anchor="middle" fill="#fcd34d" font-size="9" font-weight="800">उत्तर</text>
  </g>
`;

function renderWorldMapSVG(opts) {
  const zones = (opts.zones || []).map(z =>
    `<ellipse cx="${z.x}" cy="${z.y}" rx="${z.rx}" ry="${z.ry}" fill="${z.color}" opacity="${z.op || 0.35}" stroke="${z.stroke || z.color}" stroke-width="1.2"/>`
  ).join("");
  const routes = (opts.routes || []).map(r =>
    `<path d="${r.d}" fill="none" stroke="${r.color || '#f59e0b'}" stroke-width="${r.w || 2.8}" stroke-dasharray="${r.dash || ''}" stroke-linecap="round"/>`
  ).join("");
  const pins = (opts.pins || []).map(p => {
    const col = p.color || "#f59e0b";
    const dx = p.dx || 0;
    const dy = p.dy || -10;
    const anchor = p.anchor || "middle";
    return `
      <g>
        <circle cx="${p.x}" cy="${p.y}" r="8" fill="${col}" opacity="0.25"/>
        <circle cx="${p.x}" cy="${p.y}" r="4.2" fill="${col}" stroke="#fff" stroke-width="1.3"/>
        <text x="${p.x + dx}" y="${p.y + dy}" fill="#f8fafc" font-size="10.5" font-weight="700" text-anchor="${anchor}" paint-order="stroke" stroke="#050811" stroke-width="3">${p.label}</text>
      </g>
    `;
  }).join("");
  const legend = (opts.legend || []).map((l, i) => `
    <g transform="translate(${14 + i * 185}, 372)">
      <circle cx="5" cy="-4" r="5" fill="${l.color}"/>
      <text x="15" y="0" fill="#e2e8f0" font-size="10.5" font-weight="700">${l.text}</text>
    </g>
  `).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 390" style="width:100%;height:auto;display:block;border-radius:10px;">
    ${WORLD_CONTINENTS_SVG}${zones}${routes}${pins}
    ${legend ? `<rect x="6" y="354" width="748" height="28" rx="6" fill="rgba(5,8,17,0.86)" stroke="#1e2d4d"/>${legend}` : ""}
  </svg>`;
}

function renderIndiaMapSVG(opts) {
  const zones = (opts.zones || []).map(z =>
    `<ellipse cx="${z.x}" cy="${z.y}" rx="${z.rx}" ry="${z.ry}" fill="${z.color}" opacity="${z.op || 0.35}" stroke="${z.stroke || z.color}" stroke-width="1.2"/>`
  ).join("");
  const routes = (opts.routes || []).map(r =>
    `<path d="${r.d}" fill="none" stroke="${r.color || '#f59e0b'}" stroke-width="${r.w || 3}" stroke-dasharray="${r.dash || ''}" stroke-linecap="round"/>`
  ).join("");
  const pins = (opts.pins || []).map(p => {
    const col = p.color || "#f59e0b";
    const dx = p.dx || 0;
    const dy = p.dy || -10;
    const anchor = p.anchor || "middle";
    return `
      <g>
        <circle cx="${p.x}" cy="${p.y}" r="8.5" fill="${col}" opacity="0.25"/>
        <circle cx="${p.x}" cy="${p.y}" r="4.5" fill="${col}" stroke="#fff" stroke-width="1.4"/>
        <text x="${p.x + dx}" y="${p.y + dy}" fill="#f8fafc" font-size="11" font-weight="700" text-anchor="${anchor}" paint-order="stroke" stroke="#050811" stroke-width="3.2">${p.label}</text>
      </g>
    `;
  }).join("");
  const legend = (opts.legend || []).map((l, i) => `
    <g transform="translate(${14 + (i % 2) * 280}, ${500 + Math.floor(i / 2) * 18})">
      <circle cx="5" cy="-4" r="5" fill="${l.color}"/>
      <text x="15" y="0" fill="#e2e8f0" font-size="10.5" font-weight="700">${l.text}</text>
    </g>
  `).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 580 540" style="width:100%;max-height:460px;height:auto;display:block;margin:0 auto;border-radius:10px;">
    ${INDIA_BASE_SVG}${zones}${routes}${pins}
    ${legend ? `<rect x="6" y="484" width="568" height="48" rx="6" fill="rgba(5,8,17,0.88)" stroke="#1e2d4d"/>${legend}` : ""}
  </svg>`;
}

function renderPortraitCardsSVG(title, scholars) {
  const w = 720, h = 235;
  const cw = Math.floor((w - 30 - (scholars.length - 1) * 12) / scholars.length);
  const cards = scholars.map((s, i) => {
    const x = 15 + i * (cw + 12);
    const cx = x + cw / 2;
    return `
      <rect x="${x}" y="44" width="${cw}" height="176" rx="12" fill="#0f1b33" stroke="${s.color || '#38bdf8'}" stroke-width="1.5"/>
      <!-- Stylized Illustrated Scholar Bust -->
      <circle cx="${cx}" cy="92" r="28" fill="${s.bg || '#1e3a5f'}" stroke="${s.color || '#38bdf8'}" stroke-width="2"/>
      <circle cx="${cx}" cy="84" r="11" fill="#fde68a"/>
      <path d="M${cx-16},112 Q${cx},97 ${cx+16},112 Z" fill="${s.color || '#38bdf8'}"/>
      <text x="${cx}" y="138" fill="#ffffff" font-size="12" font-weight="800" text-anchor="middle">${s.name}</text>
      <text x="${cx}" y="155" fill="#fcd34d" font-size="10.5" font-weight="700" text-anchor="middle">${s.role}</text>
      <text x="${cx}" y="175" fill="#cbd5e1" font-size="10" text-anchor="middle">${s.line1}</text>
      <text x="${cx}" y="191" fill="#94a3b8" font-size="9.5" text-anchor="middle">${s.line2 || ""}</text>
    `;
  }).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" style="width:100%;height:auto;display:block;border-radius:10px;background:#061022;">
    <rect width="${w}" height="${h}" fill="#061022" rx="10"/>
    <text x="${w/2}" y="27" fill="#7dd3fc" font-size="14" font-weight="800" text-anchor="middle">${title}</text>
    ${cards}
  </svg>`;
}

/* ================= CHAPTER-WISE VISUAL REGISTRY (ALL 28 GEO CHAPTERS + OTHER SUBJECTS) ================= */
function getChapterFigures(chapId) {
  switch (chapId) {
    /* ---------- GEOGRAPHY PART A ---------- */
    case "geo_a_1": return [
      {
        id: "fig_a1_1", cat: "भूगोल चित्र", badge: "चित्र 1.1 • भूगोलवेत्ता परिचय",
        title: "मानव भूगोल के प्रमुख विचारक एवं उनकी विचारधाराएँ",
        caption: "फ्रेडरिक रैटजेल, एलन सैंपल, विडाल-डी-ला-ब्लाश तथा ग्रिफिथ टेलर का संक्षिप्त सचित्र परिचय।",
        svg: () => renderPortraitCardsSVG("प्रमुख मानव भूगोलवेत्ता एवं विचारधाराएँ", [
          { name: "फ्रेडरिक रैटजेल", role: "जर्मनी (जनक)", line1: "पर्यावरणीय निश्चयवाद", line2: "पुस्तक: एन्थ्रोपोज्योग्राफी", color: "#38bdf8" },
          { name: "एलन सी. सैंपल", role: "अमेरिका (शिष्या)", line1: "क्रियाशील मानव व", line2: "अस्थिर पृथ्वी संबंध", color: "#a78bfa" },
          { name: "विडाल-डी-ला-ब्लाश", role: "फ्रांस", line1: "संभववाद के प्रणेता", line2: "प्रकृति का मानवीकरण", color: "#10b981" },
          { name: "ग्रिफिथ टेलर", role: "ऑस्ट्रेलिया", line1: "नव-निश्चयवाद", line2: "'रुको और जाओ' सिद्धांत", color: "#f59e0b" }
        ])
      },
      {
        id: "fig_a1_2", cat: "भूगोल चित्र", badge: "चित्र 1.2 • मुख्य आरेख",
        title: "नव-निश्चयवाद ('रुको और जाओ' ट्रैफिक सिग्नल मॉडल)",
        caption: "ग्रिफिथ टेलर का प्रसिद्ध ट्रैफिक सिग्नल आरेख जो पर्यावरणीय निश्चयवाद और संभववाद के बीच का संतुलित मार्ग दर्शाता है।",
        svg: () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 260" style="width:100%;height:auto;display:block;border-radius:10px;">
          <rect width="680" height="260" fill="#061022"/>
          <text x="340" y="28" fill="#7dd3fc" font-size="15" font-weight="800" text-anchor="middle">नव-निश्चयवाद : 'रुको और जाओ' सिद्धांत (ग्रिफिथ टेलर)</text>
          <!-- Left Box -->
          <rect x="24" y="65" width="185" height="140" rx="12" fill="#1b1224" stroke="#ef4444" stroke-width="1.8"/>
          <text x="116" y="95" fill="#fca5a5" font-size="13.5" font-weight="800" text-anchor="middle">पर्यावरणीय निश्चयवाद</text>
          <text x="116" y="118" fill="#cbd5e1" font-size="11.5" text-anchor="middle">• प्रकृति सर्वोपरि</text>
          <text x="116" y="138" fill="#cbd5e1" font-size="11.5" text-anchor="middle">• मानव प्रकृति का दास</text>
          <text x="116" y="158" fill="#cbd5e1" font-size="11.5" text-anchor="middle">• निम्न प्रौद्योगिकी स्तर</text>
          <text x="116" y="182" fill="#f87171" font-size="11" font-weight="700" text-anchor="middle">(नितांत आवश्यकता)</text>
          <!-- Traffic Signal Center -->
          <rect x="296" y="48" width="88" height="178" rx="18" fill="#1e293b" stroke="#94a3b8" stroke-width="2.5"/>
          <circle cx="340" cy="84" r="22" fill="#ef4444" stroke="#fecaca" stroke-width="2"/>
          <text x="340" y="88" fill="#fff" font-size="11" font-weight="800" text-anchor="middle">रुको</text>
          <circle cx="340" cy="137" r="22" fill="#f59e0b" stroke="#fde68a" stroke-width="2"/>
          <text x="340" y="141" fill="#050811" font-size="11" font-weight="800" text-anchor="middle">तैयार</text>
          <circle cx="340" cy="190" r="22" fill="#10b981" stroke="#a7f3d0" stroke-width="2"/>
          <text x="340" y="194" fill="#04130d" font-size="11" font-weight="800" text-anchor="middle">जाओ</text>
          <!-- Arrows -->
          <line x1="214" y1="137" x2="288" y2="137" stroke="#38bdf8" stroke-width="2.5"/>
          <line x1="392" y1="137" x2="466" y2="137" stroke="#38bdf8" stroke-width="2.5"/>
          <!-- Right Box -->
          <rect x="471" y="65" width="185" height="140" rx="12" fill="#0d221c" stroke="#10b981" stroke-width="1.8"/>
          <text x="563" y="95" fill="#6ee7b7" font-size="13.5" font-weight="800" text-anchor="middle">संभववाद (Possibilism)</text>
          <text x="563" y="118" fill="#cbd5e1" font-size="11.5" text-anchor="middle">• मानव व तकनीक प्रमुख</text>
          <text x="563" y="138" fill="#cbd5e1" font-size="11.5" text-anchor="middle">• प्रकृति अवसर देती है</text>
          <text x="563" y="158" fill="#cbd5e1" font-size="11.5" text-anchor="middle">• सांस्कृतिक भूदृश्य निर्माण</text>
          <text x="563" y="182" fill="#34d399" font-size="11" font-weight="700" text-anchor="middle">(नितांत स्वतंत्रता)</text>
          <text x="340" y="246" fill="#fcd34d" font-size="12" font-weight="700" text-anchor="middle">संदेश: प्रकृति के नियमों का पालन करते हुए पर्यावरण-अनुकूल सतत विकास करें।</text>
        </svg>`
      }
    ];

    case "geo_a_2": return [
      {
        id: "fig_a2_1", cat: "विश्व मानचित्र", badge: "मानचित्र 2.1 • विश्व मानचित्र",
        title: "विश्व जनसंख्या वितरण: सघन एवं विरल क्षेत्र",
        caption: "विश्व के सर्वाधिक सघन बसे क्षेत्र (दक्षिण-पूर्वी एशिया, पश्चिमी यूरोप, कोबे-ओसाका) तथा विरल क्षेत्र (सहारा, अमेज़न, टुंड्रा)।",
        svg: () => renderWorldMapSVG({
          zones: [
            { x: 560, y: 145, rx: 62, ry: 34, color: "#ef4444", op: 0.42 },
            { x: 385, y: 86, rx: 42, ry: 22, color: "#ef4444", op: 0.38 },
            { x: 182, y: 112, rx: 32, ry: 18, color: "#f59e0b", op: 0.38 },
            { x: 378, y: 152, rx: 48, ry: 22, color: "#38bdf8", op: 0.32 },
            { x: 205, y: 228, rx: 28, ry: 22, color: "#38bdf8", op: 0.32 }
          ],
          pins: [
            { x: 545, y: 155, label: "दक्षिण एशिया (भारत)", color: "#ef4444" },
            { x: 615, y: 126, label: "पूर्वी एशिया (चीन)", color: "#ef4444" },
            { x: 660, y: 118, label: "कोबे-ओसाका (जापान)", color: "#f59e0b", dy: 16 },
            { x: 385, y: 84, label: "पश्चिमी यूरोप", color: "#ef4444" },
            { x: 378, y: 152, label: "सहारा मरुस्थल (विरल)", color: "#38bdf8" },
            { x: 408, y: 236, label: "कटंगा तांबा पेटी", color: "#a78bfa", dy: 15 },
            { x: 206, y: 228, label: "अमेज़न बेसिन (विरल)", color: "#38bdf8" }
          ],
          legend: [
            { color: "#ef4444", text: "अत्यधिक सघन जनसंख्या" },
            { color: "#38bdf8", text: "विरल जनसंख्या प्रदेश" },
            { color: "#f59e0b", text: "औद्योगिक/खनिज संकेंद्रण" }
          ]
        })
      },
      {
        id: "fig_a2_2", cat: "भूगोल चित्र", badge: "चित्र 2.2 • बोर्ड अनिवार्य ग्राफ",
        title: "जनांकिकीय संक्रमण सिद्धांत की तीनों अवस्थाएँ",
        caption: "अवस्था I (उच्च जन्म व मृत्यु दर), अवस्था II (जनसंख्या विस्फोट), और अवस्था III (निम्न जन्म व मृत्यु दर — स्थिर जनसंख्या)।",
        svg: () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 700 300" style="width:100%;height:auto;display:block;border-radius:10px;">
          <rect width="700" height="300" fill="#061022"/>
          <text x="350" y="25" fill="#7dd3fc" font-size="14.5" font-weight="800" text-anchor="middle">जनांकिकीय संक्रमण सिद्धांत (Demographic Transition Model)</text>
          <!-- Stage Backgrounds -->
          <rect x="70" y="45" width="190" height="200" fill="rgba(239,68,68,0.08)" stroke="#1e2d4d"/>
          <rect x="260" y="45" width="210" height="200" fill="rgba(245,158,11,0.09)" stroke="#1e2d4d"/>
          <rect x="470" y="45" width="190" height="200" fill="rgba(16,185,129,0.09)" stroke="#1e2d4d"/>
          <!-- Axes -->
          <line x1="70" y1="245" x2="665" y2="245" stroke="#94a3b8" stroke-width="2"/>
          <line x1="70" y1="45" x2="70" y2="245" stroke="#94a3b8" stroke-width="2"/>
          <text x="34" y="150" fill="#cbd5e1" font-size="11" font-weight="700" transform="rotate(-90 34,150)" text-anchor="middle">जन्म / मृत्यु दर (प्रति 1000)</text>
          <text x="58" y="80" fill="#94a3b8" font-size="10" text-anchor="end">35</text>
          <text x="58" y="185" fill="#94a3b8" font-size="10" text-anchor="end">15</text>
          <!-- Birth Rate Curve -->
          <path d="M75,82 Q165,78 260,84 Q340,92 410,142 Q475,188 650,196" fill="none" stroke="#38bdf8" stroke-width="3.5"/>
          <!-- Death Rate Curve -->
          <path d="M75,92 Q165,98 258,95 Q325,148 395,186 Q470,196 650,200" fill="none" stroke="#ef4444" stroke-width="3.5" stroke-dasharray="7 4"/>
          <!-- Labels -->
          <text x="165" y="64" fill="#fca5a5" font-size="12" font-weight="800" text-anchor="middle">प्रथम अवस्था</text>
          <text x="165" y="226" fill="#cbd5e1" font-size="10.5" text-anchor="middle">उच्च उतार-चढ़ाव (धीमी वृद्धि)</text>
          <text x="365" y="64" fill="#fcd34d" font-size="12" font-weight="800" text-anchor="middle">द्वितीय अवस्था (विस्फोट)</text>
          <text x="365" y="146" fill="#fcd34d" font-size="11.5" font-weight="800" text-anchor="middle">प्राकृतिक वृद्धि क्षेत्र</text>
          <text x="365" y="226" fill="#cbd5e1" font-size="10.5" text-anchor="middle">पेरू, श्रीलंका, केन्या</text>
          <text x="565" y="64" fill="#6ee7b7" font-size="12" font-weight="800" text-anchor="middle">तृतीय अवस्था</text>
          <text x="565" y="226" fill="#cbd5e1" font-size="10.5" text-anchor="middle">स्थिर/मंद (जापान, कनाडा)</text>
          <!-- Legend -->
          <line x1="170" y1="274" x2="205" y2="274" stroke="#38bdf8" stroke-width="3.5"/>
          <text x="212" y="278" fill="#e2e8f0" font-size="11.5" font-weight="700">अशोधित जन्म दर (CBR)</text>
          <line x1="395" y1="274" x2="430" y2="274" stroke="#ef4444" stroke-width="3.5" stroke-dasharray="7 4"/>
          <text x="437" y="278" fill="#e2e8f0" font-size="11.5" font-weight="700">अशोधित मृत्यु दर (CDR)</text>
        </svg>`
      }
    ];

    case "geo_a_3": return [
      {
        id: "fig_a3_1", cat: "भूगोल चित्र", badge: "चित्र 3.1 • बोर्ड VVI चित्र",
        title: "आयु-लिंग पिरामिड के तीनों प्रकार (नाइजीरिया, ऑस्ट्रेलिया, जापान)",
        caption: "परीक्षा में सीधे पूछे जाने वाले तीनों पिरामिड: (1) विस्तारित त्रिभुजाकार, (2) स्थिर घंटी आकार, (3) ह्रासमान संकीर्ण आधार।",
        svg: () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 265" style="width:100%;height:auto;display:block;border-radius:10px;">
          <rect width="720" height="265" fill="#061022"/>
          <text x="360" y="24" fill="#7dd3fc" font-size="14" font-weight="800" text-anchor="middle">आयु-लिंग पिरामिड के तीन प्रमुख प्रकार (पुरुष बाईं ओर | स्त्रियाँ दाईं ओर)</text>
          <!-- 1. Expanding (Nigeria) -->
          <g transform="translate(20,42)">
            <rect width="212" height="205" rx="10" fill="#0e1930" stroke="#f59e0b" stroke-width="1.4"/>
            <text x="106" y="22" fill="#fcd34d" font-size="12" font-weight="800" text-anchor="middle">1. विस्तारित (त्रिभुजाकार)</text>
            <polygon points="106,42 106,162 28,162" fill="#38bdf8" opacity="0.85"/>
            <polygon points="106,42 106,162 184,162" fill="#f472b6" opacity="0.85"/>
            <line x1="106" y1="38" x2="106" y2="165" stroke="#fff" stroke-width="1.2"/>
            <text x="106" y="180" fill="#e2e8f0" font-size="10.5" font-weight="700" text-anchor="middle">उदाहरण: नाइजीरिया, मेक्सिको</text>
            <text x="106" y="195" fill="#94a3b8" font-size="9.5" text-anchor="middle">चौड़ा आधार = उच्च जन्म दर</text>
          </g>
          <!-- 2. Constant (Australia) -->
          <g transform="translate(254,42)">
            <rect width="212" height="205" rx="10" fill="#0e1930" stroke="#10b981" stroke-width="1.4"/>
            <text x="106" y="22" fill="#6ee7b7" font-size="12" font-weight="800" text-anchor="middle">2. स्थिर (घंटी के आकार का)</text>
            <path d="M106,42 C82,46 54,75 48,162 L106,162 Z" fill="#38bdf8" opacity="0.85"/>
            <path d="M106,42 C130,46 158,75 164,162 L106,162 Z" fill="#f472b6" opacity="0.85"/>
            <line x1="106" y1="38" x2="106" y2="165" stroke="#fff" stroke-width="1.2"/>
            <text x="106" y="180" fill="#e2e8f0" font-size="10.5" font-weight="700" text-anchor="middle">उदाहरण: ऑस्ट्रेलिया</text>
            <text x="106" y="195" fill="#94a3b8" font-size="9.5" text-anchor="middle">जन्म दर ≈ मृत्यु दर (स्थिर)</text>
          </g>
          <!-- 3. Declining (Japan) -->
          <g transform="translate(488,42)">
            <rect width="212" height="205" rx="10" fill="#0e1930" stroke="#a78bfa" stroke-width="1.4"/>
            <text x="106" y="22" fill="#ddd6fe" font-size="12" font-weight="800" text-anchor="middle">3. ह्रासमान (संकीर्ण आधार)</text>
            <path d="M106,42 C80,50 42,84 52,126 L72,162 L106,162 Z" fill="#38bdf8" opacity="0.85"/>
            <path d="M106,42 C132,50 170,84 160,126 L140,162 L106,162 Z" fill="#f472b6" opacity="0.85"/>
            <line x1="106" y1="38" x2="106" y2="165" stroke="#fff" stroke-width="1.2"/>
            <text x="106" y="180" fill="#e2e8f0" font-size="10.5" font-weight="700" text-anchor="middle">उदाहरण: जापान</text>
            <text x="106" y="195" fill="#94a3b8" font-size="9.5" text-anchor="middle">निम्न जन्म दर व वृद्ध अधिक</text>
          </g>
        </svg>`
      },
      {
        id: "fig_a3_2", cat: "विश्व मानचित्र", badge: "मानचित्र 3.2 • विश्व मानचित्र",
        title: "विश्व में उच्चतम व न्यूनतम लिंग अनुपात वाले देश",
        caption: "लातविया (विश्व में उच्चतम लिंग अनुपात), संयुक्त अरब अमीरात (न्यूनतम), तथा तीनों पिरामिड देश।",
        svg: () => renderWorldMapSVG({
          pins: [
            { x: 405, y: 66, label: "लातविया (उच्चतम)", color: "#10b981" },
            { x: 472, y: 152, label: "UAE (न्यूनतम)", color: "#ef4444", dy: 16 },
            { x: 376, y: 196, label: "नाइजीरिया (विस्तारित)", color: "#f59e0b" },
            { x: 642, y: 278, label: "ऑस्ट्रेलिया (स्थिर)", color: "#38bdf8" },
            { x: 660, y: 118, label: "जापान (ह्रासमान)", color: "#a78bfa" }
          ],
          legend: [
            { color: "#10b981", text: "उच्चतम लिंग अनुपात" },
            { color: "#ef4444", text: "न्यूनतम लिंग अनुपात" },
            { color: "#38bdf8", text: "आयु-लिंग पिरामिड उदाहरण" }
          ]
        })
      }
    ];

    case "geo_a_4": return [
      {
        id: "fig_a4_1", cat: "भूगोल चित्र", badge: "चित्र 4.1 • चार स्तंभ आरेख",
        title: "मानव विकास के चार प्रमुख स्तंभ एवं प्रणेता विद्वान",
        caption: "समता, सतत पोषणीयता, उत्पादकता और सशक्तिकरण — डॉ. महबूब-उल-हक तथा प्रो. अमर्त्य सेन की अवधारणा।",
        svg: () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 265" style="width:100%;height:auto;display:block;border-radius:10px;">
          <rect width="680" height="265" fill="#061022"/>
          <!-- Roof -->
          <polygon points="340,18 620,66 60,66" fill="#132b52" stroke="#f59e0b" stroke-width="2"/>
          <text x="340" y="54" fill="#fcd34d" font-size="15" font-weight="800" text-anchor="middle">मानव विकास (Human Development — UNDP)</text>
          <!-- 4 Pillars -->
          <g>
            <rect x="82" y="72" width="112" height="132" rx="8" fill="#0f2342" stroke="#38bdf8" stroke-width="1.8"/>
            <text x="138" y="106" fill="#7dd3fc" font-size="13.5" font-weight="800" text-anchor="middle">1. समता</text>
            <text x="138" y="128" fill="#cbd5e1" font-size="10.5" text-anchor="middle">सभी को समान</text>
            <text x="138" y="144" fill="#cbd5e1" font-size="10.5" text-anchor="middle">अवसर की पहुँच</text>
            <rect x="218" y="72" width="112" height="132" rx="8" fill="#0f2342" stroke="#10b981" stroke-width="1.8"/>
            <text x="274" y="106" fill="#6ee7b7" font-size="12.5" font-weight="800" text-anchor="middle">2. सतत पोषणीयता</text>
            <text x="274" y="128" fill="#cbd5e1" font-size="10.5" text-anchor="middle">भावी पीढ़ियों हेतु</text>
            <text x="274" y="144" fill="#cbd5e1" font-size="10.5" text-anchor="middle">अवसरों की निरंतरता</text>
            <rect x="354" y="72" width="112" height="132" rx="8" fill="#0f2342" stroke="#f59e0b" stroke-width="1.8"/>
            <text x="410" y="106" fill="#fcd34d" font-size="13" font-weight="800" text-anchor="middle">3. उत्पादकता</text>
            <text x="410" y="128" fill="#cbd5e1" font-size="10.5" text-anchor="middle">शिक्षा व स्वास्थ्य से</text>
            <text x="410" y="144" fill="#cbd5e1" font-size="10.5" text-anchor="middle">क्षमता में वृद्धि</text>
            <rect x="490" y="72" width="112" height="132" rx="8" fill="#0f2342" stroke="#a78bfa" stroke-width="1.8"/>
            <text x="546" y="106" fill="#ddd6fe" font-size="13" font-weight="800" text-anchor="middle">4. सशक्तिकरण</text>
            <text x="546" y="128" fill="#cbd5e1" font-size="10.5" text-anchor="middle">पिछड़े वर्गों को</text>
            <text x="546" y="144" fill="#cbd5e1" font-size="10.5" text-anchor="middle">निर्णय की शक्ति</text>
          </g>
          <!-- Base -->
          <rect x="60" y="210" width="560" height="38" rx="8" fill="#172542" stroke="#38bdf8" stroke-width="1.6"/>
          <text x="340" y="233" fill="#fff" font-size="12" font-weight="700" text-anchor="middle">प्रणेता: डॉ. महबूब-उल-हक (पाकिस्तान) एवं नोबेल विजेता प्रो. अमर्त्य सेन (भारत) | GNH: भूटान</text>
        </svg>`
      },
      {
        id: "fig_a4_2", cat: "विश्व मानचित्र", badge: "मानचित्र 4.2 • विश्व मानचित्र",
        title: "विश्व मानव विकास सूचकांक (HDI) के प्रमुख देश",
        caption: "अति उच्च HDI (नॉर्वे, स्विट्जरलैंड), सकल राष्ट्रीय प्रसन्नता वाला एकमात्र देश (भूटान) और भारत।",
        svg: () => renderWorldMapSVG({
          pins: [
            { x: 378, y: 55, label: "नॉर्वे (अति उच्च HDI)", color: "#10b981" },
            { x: 372, y: 92, label: "स्विट्जरलैंड", color: "#10b981", dy: 16 },
            { x: 562, y: 142, label: "भूटान (GNH)", color: "#f59e0b" },
            { x: 540, y: 162, label: "भारत (मध्यम HDI)", color: "#38bdf8", dy: 16 }
          ],
          legend: [
            { color: "#10b981", text: "अति उच्च HDI (0.800+)" },
            { color: "#f59e0b", text: "सकल राष्ट्रीय प्रसन्नता (GNH)" },
            { color: "#38bdf8", text: "मध्यम मानव विकास" }
          ]
        })
      }
    ];

    case "geo_a_5": return [
      {
        id: "fig_a5_1", cat: "विश्व मानचित्र", badge: "मानचित्र 5.1 • बोर्ड VVI मानचित्र",
        title: "विश्व के प्रमुख शीतोष्ण घास मैदान एवं कृषि प्रदेश",
        caption: "विस्तृत वाणिज्यिक अनाज कृषि के 5 प्रसिद्ध घास मैदान (प्रेयरीज, पंपास, स्टेपीज, वेल्ड्स, डाउन्स) एवं ब्राजील के फजेंडा बागान।",
        svg: () => renderWorldMapSVG({
          zones: [
            { x: 138, y: 96, rx: 32, ry: 16, color: "#10b981" },
            { x: 214, y: 288, rx: 22, ry: 18, color: "#10b981" },
            { x: 470, y: 82, rx: 48, ry: 15, color: "#10b981" },
            { x: 404, y: 284, rx: 20, ry: 14, color: "#10b981" },
            { x: 646, y: 294, rx: 24, ry: 13, color: "#10b981" }
          ],
          pins: [
            { x: 138, y: 96, label: "प्रेयरीज (उ. अमेरिका)", color: "#10b981" },
            { x: 214, y: 288, label: "पंपास (अर्जेंटीना)", color: "#10b981" },
            { x: 230, y: 242, label: "फजेंडा (ब्राजील कॉफी)", color: "#f59e0b" },
            { x: 470, y: 82, label: "स्टेपीज (यूरेशिया)", color: "#10b981" },
            { x: 404, y: 284, label: "वेल्ड्स (द. अफ्रीका)", color: "#10b981" },
            { x: 646, y: 294, label: "डाउन्स (ऑस्ट्रेलिया)", color: "#10b981" },
            { x: 378, y: 118, label: "भूमध्यसागरीय कृषि", color: "#a78bfa", dy: 15 }
          ],
          legend: [
            { color: "#10b981", text: "वाणिज्यिक अनाज (घास मैदान)" },
            { color: "#f59e0b", text: "रोपण कृषि (फजेंडा)" },
            { color: "#a78bfa", text: "भूमध्यसागरीय (अंगूर/खट्टे फल)" }
          ]
        })
      },
      {
        id: "fig_a5_2", cat: "भूगोल चित्र", badge: "चित्र 5.2 • खनन चित्र",
        title: "खनन की विधियाँ: धरातलीय (विवृत) बनाम भूमिगत (कूपकी) खनन",
        caption: "पृथ्वी के निकट सस्ते विवृत खनन तथा गहराई में स्थित कूपकी (Shaft) खनन का स्पष्ट अनुप्रस्थ काट (Cross-Section) चित्र।",
        svg: () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 250" style="width:100%;height:auto;display:block;border-radius:10px;">
          <rect width="680" height="250" fill="#061022"/>
          <text x="340" y="24" fill="#7dd3fc" font-size="14" font-weight="800" text-anchor="middle">खनन की दो प्रमुख विधियाँ (Open-Cast बनाम Shaft Mining)</text>
          <!-- Left: Open-cast -->
          <g transform="translate(20,40)">
            <rect width="305" height="190" rx="10" fill="#0d1b33" stroke="#10b981" stroke-width="1.5"/>
            <text x="152" y="22" fill="#6ee7b7" font-size="12.5" font-weight="800" text-anchor="middle">1. धरातलीय / विवृत खनन (सस्ता व सुरक्षित)</text>
            <path d="M20,76 L75,76 L95,102 L120,102 L138,130 L175,130 L195,102 L222,102 L240,76 L285,76 L285,172 L20,172 Z" fill="#3f2e1f" stroke="#d97706" stroke-width="1.5"/>
            <rect x="132" y="130" width="48" height="22" fill="#f59e0b" opacity="0.85"/>
            <text x="156" y="145" fill="#050811" font-size="10" font-weight="800" text-anchor="middle">खनिज परत</text>
            <text x="152" y="64" fill="#cbd5e1" font-size="10.5" text-anchor="middle">सीढ़ीदार खुला गड्ढा (धरातल के पास)</text>
          </g>
          <!-- Right: Shaft Mining -->
          <g transform="translate(355,40)">
            <rect width="305" height="190" rx="10" fill="#0d1b33" stroke="#ef4444" stroke-width="1.5"/>
            <text x="152" y="22" fill="#fca5a5" font-size="12.5" font-weight="800" text-anchor="middle">2. भूमिगत / कूपकी खनन (गहरा व जोखिम भरा)</text>
            <rect x="20" y="76" width="265" height="96" fill="#2c243b" stroke="#64748b" stroke-width="1.2"/>
            <!-- Lift Tower -->
            <polygon points="135,76 150,44 165,76" fill="none" stroke="#38bdf8" stroke-width="2"/>
            <!-- Vertical Shaft -->
            <rect x="142" y="76" width="16" height="84" fill="#050811" stroke="#38bdf8" stroke-width="1.4"/>
            <!-- Horizontal Tunnels -->
            <rect x="52" y="142" width="200" height="16" fill="#050811" stroke="#f59e0b" stroke-width="1.4"/>
            <text x="152" y="154" fill="#fcd34d" font-size="9.5" font-weight="700" text-anchor="middle">गहरी भूमिगत सुरंग व अयस्क</text>
            <text x="235" y="106" fill="#fca5a5" font-size="9.5" text-anchor="middle">लिफ्ट व वेंटिलेशन</text>
          </g>
        </svg>`
      }
    ];

    case "geo_a_6": return [
      {
        id: "fig_a6_1", cat: "विश्व मानचित्र", badge: "मानचित्र 6.1 • औद्योगिक मानचित्र",
        title: "विश्व के प्रमुख औद्योगिक एवं हाई-टेक प्रदेश",
        caption: "जर्मनी का रूर कोयला प्रदेश, USA की सिलिकॉन घाटी व पिट्सबर्ग ('जंग का कटोरा'), जापान का टोक्यो-योकोहामा तथा भारत का जमशेदपुर।",
        svg: () => renderWorldMapSVG({
          pins: [
            { x: 368, y: 80, label: "रूर प्रदेश (जर्मनी)", color: "#ef4444" },
            { x: 112, y: 118, label: "सिलिकॉन घाटी (हाई-टेक)", color: "#38bdf8", dy: 16 },
            { x: 178, y: 108, label: "पिट्सबर्ग (इस्पात)", color: "#f59e0b" },
            { x: 662, y: 114, label: "टोक्यो-योकोहामा", color: "#10b981" },
            { x: 552, y: 158, label: "जमशेदपुर (भारत)", color: "#f59e0b", dy: 16 }
          ],
          legend: [
            { color: "#ef4444", text: "परंपरागत कोयला-इस्पात क्षेत्र" },
            { color: "#38bdf8", text: "हाई-टेक प्रौद्योगिकी ध्रुव" },
            { color: "#10b981", text: "प्रमुख विनिर्माण प्रदेश" }
          ]
        })
      },
      {
        id: "fig_a6_2", cat: "भूगोल चित्र", badge: "चित्र 6.2 • उद्योग अवस्थिति आरेख",
        title: "उद्योगों की अवस्थिति को प्रभावित करने वाले 6 प्रमुख कारक",
        caption: "कोई भी कारखाना वहीं स्थापित होता है जहाँ कच्चा माल, बाजार, सस्ता श्रम, ऊर्जा, परिवहन और सरकारी नीतियाँ अनुकूल हों।",
        svg: () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 250" style="width:100%;height:auto;display:block;border-radius:10px;">
          <rect width="680" height="250" fill="#061022"/>
          <circle cx="340" cy="128" r="56" fill="#132a4f" stroke="#f59e0b" stroke-width="2.5"/>
          <text x="340" y="124" fill="#fcd34d" font-size="13.5" font-weight="800" text-anchor="middle">उद्योग की</text>
          <text x="340" y="142" fill="#fff" font-size="13.5" font-weight="800" text-anchor="middle">अवस्थिति</text>
          <g stroke="#38bdf8" stroke-width="1.8">
            <line x1="284" y1="108" x2="185" y2="62"/><line x1="284" y1="128" x2="175" y2="128"/><line x1="284" y1="148" x2="185" y2="194"/>
            <line x1="396" y1="108" x2="495" y2="62"/><line x1="396" y1="128" x2="505" y2="128"/><line x1="396" y1="148" x2="495" y2="194"/>
          </g>
          <g font-size="12" font-weight="700" text-anchor="middle">
            <rect x="42" y="38" width="145" height="44" rx="10" fill="#0f1d38" stroke="#38bdf8"/><text x="114" y="65" fill="#fff">1. कच्चा माल</text>
            <rect x="30" y="106" width="145" height="44" rx="10" fill="#0f1d38" stroke="#10b981"/><text x="102" y="133" fill="#fff">2. बाजार की निकटता</text>
            <rect x="42" y="172" width="145" height="44" rx="10" fill="#0f1d38" stroke="#a78bfa"/><text x="114" y="199" fill="#fff">3. सस्ता व कुशल श्रम</text>
            <rect x="493" y="38" width="145" height="44" rx="10" fill="#0f1d38" stroke="#f59e0b"/><text x="565" y="65" fill="#fff">4. ऊर्जा (बिजली/कोयला)</text>
            <rect x="505" y="106" width="145" height="44" rx="10" fill="#0f1d38" stroke="#38bdf8"/><text x="577" y="133" fill="#fff">5. परिवहन व संचार</text>
            <rect x="493" y="172" width="145" height="44" rx="10" fill="#0f1d38" stroke="#10b981"/><text x="565" y="199" fill="#fff">6. सरकारी नीति व पूँजी</text>
          </g>
        </svg>`
      }
    ];

    case "geo_a_7": return [
      {
        id: "fig_a7_1", cat: "भूगोल चित्र", badge: "चित्र 7.1 • श्रमिक कॉलर पिरामिड",
        title: "आर्थिक क्रियाकलापों का 5-स्तरीय कॉलर पिरामिड",
        caption: "प्राथमिक (लाल कॉलर) से लेकर पंचम क्रियाकलाप (स्वर्ण कॉलर नीति-निर्माता) तक का स्पष्ट वर्गीकरण।",
        svg: () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 270" style="width:100%;height:auto;display:block;border-radius:10px;">
          <rect width="680" height="270" fill="#061022"/>
          <text x="340" y="24" fill="#7dd3fc" font-size="14" font-weight="800" text-anchor="middle">आर्थिक क्रियाकलाप एवं कॉलर श्रमिकों का 5-स्तरीय पिरामिड</text>
          <polygon points="340,36 420,80 260,80" fill="#f59e0b" opacity="0.9"/>
          <text x="340" y="69" fill="#050811" font-size="11" font-weight="800" text-anchor="middle">पंचम: स्वर्ण कॉलर</text>
          <polygon points="256,84 424,84 468,124 212,124" fill="#e2e8f0" opacity="0.9"/>
          <text x="340" y="110" fill="#050811" font-size="11.5" font-weight="800" text-anchor="middle">चतुर्थक: सफेद कॉलर (अनुसंधान व IT)</text>
          <polygon points="208,128 472,128 516,168 164,168" fill="#ec4899" opacity="0.88"/>
          <text x="340" y="154" fill="#fff" font-size="12" font-weight="800" text-anchor="middle">तृतीयक: गुलाबी कॉलर (सेवा, व्यापार, पर्यटन)</text>
          <polygon points="160,172 520,172 564,212 116,212" fill="#2563eb" opacity="0.88"/>
          <text x="340" y="198" fill="#fff" font-size="12" font-weight="800" text-anchor="middle">द्वितीयक: नीला कॉलर (विनिर्माण एवं उद्योग)</text>
          <polygon points="112,216 568,216 612,256 68,256" fill="#dc2626" opacity="0.88"/>
          <text x="340" y="242" fill="#fff" font-size="12" font-weight="800" text-anchor="middle">प्राथमिक: लाल कॉलर (कृषि, आखेट, पशुपालन, खनन)</text>
        </svg>`
      }
    ];

    case "geo_a_8": return [
      {
        id: "fig_a8_1", cat: "विश्व मानचित्र", badge: "मानचित्र 8.1 • बोर्ड VVI मानचित्र",
        title: "विश्व के प्रमुख पार-महाद्वीपीय रेलमार्ग एवं समुद्री मार्ग",
        caption: "पार-साइबेरियन रेलमार्ग (सेंट पीटर्सबर्ग से व्लादिवोस्तोक), उत्तरी अटलांटिक बृहत् ट्रंक मार्ग, राइन जलमार्ग, स्वेज व पनामा नहर।",
        svg: () => renderWorldMapSVG({
          routes: [
            { d: "M408,58 Q510,50 648,88", color: "#ef4444", w: 3.2 },
            { d: "M192,102 Q272,82 342,88", color: "#38bdf8", w: 3.5, dash: "6 3" },
            { d: "M356,118 Q402,126 428,136 Q465,168 530,175", color: "#f59e0b", w: 2.6, dash: "5 3" },
            { d: "M82,82 L198,86", color: "#10b981", w: 2.6 }
          ],
          pins: [
            { x: 408, y: 58, label: "सेंट पीटर्सबर्ग", color: "#ef4444" },
            { x: 648, y: 88, label: "व्लादिवोस्तोक", color: "#ef4444" },
            { x: 422, y: 132, label: "स्वेज नहर", color: "#f59e0b", dy: 16 },
            { x: 164, y: 184, label: "पनामा नहर", color: "#a78bfa", dy: 16 },
            { x: 274, y: 88, label: "बृहत् ट्रंक मार्ग", color: "#38bdf8" },
            { x: 362, y: 82, label: "राइन नदी", color: "#10b981", dy: -12 }
          ],
          legend: [
            { color: "#ef4444", text: "पार-साइबेरियन रेलमार्ग (9332 किमी)" },
            { color: "#38bdf8", text: "उत्तरी अटलांटिक समुद्री मार्ग" },
            { color: "#f59e0b", text: "स्वेज समुद्री मार्ग (यूरोप–भारत)" }
          ]
        })
      },
      {
        id: "fig_a8_2", cat: "भूगोल चित्र", badge: "चित्र 8.2 • स्वेज व पनामा नहर",
        title: "स्वेज नहर (मिस्र) बनाम पनामा नहर (मध्य अमेरिका) आरेख",
        caption: "दोनों विश्व प्रसिद्ध नहरों के छोर के पत्तन, लंबाई और जलबंधक (लॉक) प्रणाली का तुलनात्मक मानचित्र।",
        svg: () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 250" style="width:100%;height:auto;display:block;border-radius:10px;">
          <rect width="680" height="250" fill="#061022"/>
          <!-- Suez Canal -->
          <g transform="translate(18,18)">
            <rect width="312" height="214" rx="12" fill="#0c1b36" stroke="#f59e0b" stroke-width="1.8"/>
            <text x="156" y="24" fill="#fcd34d" font-size="13.5" font-weight="800" text-anchor="middle">1. स्वेज नहर (मिस्र • 1869 • 160 किमी)</text>
            <rect x="20" y="38" width="272" height="34" rx="8" fill="#0284c7" opacity="0.5"/>
            <text x="156" y="59" fill="#fff" font-size="12" font-weight="800" text-anchor="middle">भूमध्य सागर (पोर्ट सईद)</text>
            <rect x="144" y="72" width="24" height="84" fill="#38bdf8"/>
            <text x="234" y="114" fill="#cbd5e1" font-size="10.5" text-anchor="middle">समतल नहर</text>
            <text x="234" y="130" fill="#6ee7b7" font-size="10.5" font-weight="700" text-anchor="middle">(कोई लॉक नहीं)</text>
            <rect x="20" y="156" width="272" height="34" rx="8" fill="#dc2626" opacity="0.45"/>
            <text x="156" y="177" fill="#fff" font-size="12" font-weight="800" text-anchor="middle">लाल सागर (पोर्ट स्वेज)</text>
          </g>
          <!-- Panama Canal -->
          <g transform="translate(350,18)">
            <rect width="312" height="214" rx="12" fill="#0c1b36" stroke="#a78bfa" stroke-width="1.8"/>
            <text x="156" y="24" fill="#ddd6fe" font-size="13.5" font-weight="800" text-anchor="middle">2. पनामा नहर (मध्य अमेरिका • 72 किमी)</text>
            <rect x="20" y="38" width="272" height="34" rx="8" fill="#2563eb" opacity="0.55"/>
            <text x="156" y="59" fill="#fff" font-size="12" font-weight="800" text-anchor="middle">अटलांटिक महासागर (कोलोन पत्तन)</text>
            <rect x="142" y="72" width="28" height="84" fill="#38bdf8"/>
            <!-- 6 Locks visual bars -->
            <g stroke="#fcd34d" stroke-width="2.5">
              <line x1="138" y1="84" x2="174" y2="84"/><line x1="138" y1="96" x2="174" y2="96"/><line x1="138" y1="108" x2="174" y2="108"/>
              <line x1="138" y1="124" x2="174" y2="124"/><line x1="138" y1="136" x2="174" y2="136"/><line x1="138" y1="148" x2="174" y2="148"/>
            </g>
            <text x="236" y="114" fill="#fcd34d" font-size="10.5" font-weight="700" text-anchor="middle">6 जलबंधक (लॉक)</text>
            <text x="236" y="130" fill="#cbd5e1" font-size="10" text-anchor="middle">गाटुन झील मार्ग</text>
            <rect x="20" y="156" width="272" height="34" rx="8" fill="#059669" opacity="0.5"/>
            <text x="156" y="177" fill="#fff" font-size="12" font-weight="800" text-anchor="middle">प्रशांत महासागर (पनामा नगर)</text>
          </g>
        </svg>`
      }
    ];

    case "geo_a_9": return [
      {
        id: "fig_a9_1", cat: "विश्व मानचित्र", badge: "मानचित्र 9.1 • विश्व व्यापार",
        title: "प्रमुख अंतर्राष्ट्रीय व्यापार संगठन मुख्यालय एवं आंत्रपो पत्तन",
        caption: "WTO (जिनेवा), EU (ब्रुसेल्स), ASEAN (जकार्ता) तथा सिंगापुर, रोटरडैम व कोलकाता पत्तन।",
        svg: () => renderWorldMapSVG({
          pins: [
            { x: 368, y: 92, label: "WTO जिनेवा", color: "#38bdf8", dy: 16 },
            { x: 356, y: 78, label: "EU ब्रुसेल्स / रोटरडैम", color: "#10b981" },
            { x: 604, y: 204, label: "ASEAN जकार्ता", color: "#a78bfa", dy: 16 },
            { x: 590, y: 186, label: "सिंगापुर (आंत्रपो)", color: "#f59e0b" },
            { x: 556, y: 158, label: "कोलकाता (अंतर्देशीय)", color: "#ef4444" }
          ],
          legend: [
            { color: "#38bdf8", text: "WTO मुख्यालय" },
            { color: "#f59e0b", text: "आंत्रपो पत्तन (Entrepot)" },
            { color: "#10b981", text: "प्रादेशिक व्यापार समूह" }
          ]
        })
      }
    ];

    case "geo_a_10": return [
      {
        id: "fig_a10_1", cat: "भूगोल चित्र", badge: "चित्र 10.1 • बोर्ड VVI आरेख",
        title: "ग्रामीण बस्तियों के 6 प्रमुख प्रतिरूप (Rural Settlement Patterns)",
        caption: "सड़क, नदी, झील और चौराहों के अनुसार विकसित होने वाले ग्रामीण बस्तियों के 6 स्पष्ट ज्यामितीय प्रतिरूप।",
        svg: () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 310" style="width:100%;height:auto;display:block;border-radius:10px;">
          <rect width="720" height="310" fill="#061022"/>
          <text x="360" y="24" fill="#7dd3fc" font-size="14" font-weight="800" text-anchor="middle">ग्रामीण बस्तियों के प्रमुख प्रतिरूप (Rural Settlement Patterns)</text>
          <!-- 1. Linear -->
          <g transform="translate(18,38)">
            <rect width="218" height="120" rx="10" fill="#0e1b33" stroke="#38bdf8"/>
            <text x="109" y="19" fill="#fcd34d" font-size="11.5" font-weight="800" text-anchor="middle">1. रैखिक प्रतिरूप (सड़क/नदी)</text>
            <line x1="20" y1="68" x2="198" y2="68" stroke="#38bdf8" stroke-width="5"/>
            <g fill="#f59e0b"><rect x="34" y="48" width="14" height="12"/><rect x="64" y="48" width="14" height="12"/><rect x="96" y="48" width="14" height="12"/><rect x="130" y="48" width="14" height="12"/><rect x="164" y="48" width="14" height="12"/>
            <rect x="44" y="76" width="14" height="12"/><rect x="80" y="76" width="14" height="12"/><rect x="116" y="76" width="14" height="12"/><rect x="154" y="76" width="14" height="12"/></g>
          </g>
          <!-- 2. Rectangular -->
          <g transform="translate(251,38)">
            <rect width="218" height="120" rx="10" fill="#0e1b33" stroke="#10b981"/>
            <text x="109" y="19" fill="#6ee7b7" font-size="11.5" font-weight="800" text-anchor="middle">2. आयताकार प्रतिरूप (समकोण)</text>
            <g stroke="#64748b" stroke-width="3"><line x1="28" y1="54" x2="190" y2="54"/><line x1="28" y1="88" x2="190" y2="88"/><line x1="76" y1="30" x2="76" y2="110"/><line x1="142" y1="30" x2="142" y2="110"/></g>
            <g fill="#10b981"><rect x="40" y="34" width="24" height="14"/><rect x="92" y="34" width="34" height="14"/><rect x="92" y="62" width="34" height="18"/><rect x="152" y="62" width="26" height="18"/><rect x="40" y="62" width="24" height="18"/></g>
          </g>
          <!-- 3. Circular -->
          <g transform="translate(484,38)">
            <rect width="218" height="120" rx="10" fill="#0e1b33" stroke="#a78bfa"/>
            <text x="109" y="19" fill="#ddd6fe" font-size="11.5" font-weight="800" text-anchor="middle">3. वृत्ताकार प्रतिरूप (झील/तालाब)</text>
            <circle cx="109" cy="72" r="22" fill="#0284c7" stroke="#7dd3fc" stroke-width="2"/>
            <text x="109" y="76" fill="#fff" font-size="9.5" font-weight="700" text-anchor="middle">झील</text>
            <g fill="#f59e0b"><rect x="103" y="35" width="12" height="10"/><rect x="135" y="48" width="12" height="10"/><rect x="141" y="72" width="12" height="10"/><rect x="128" y="96" width="12" height="10"/><rect x="95" y="102" width="12" height="10"/><rect x="68" y="90" width="12" height="10"/><rect x="64" y="64" width="12" height="10"/><rect x="76" y="42" width="12" height="10"/></g>
          </g>
          <!-- 4. Star-like -->
          <g transform="translate(18,172)">
            <rect width="218" height="120" rx="10" fill="#0e1b33" stroke="#f59e0b"/>
            <text x="109" y="19" fill="#fcd34d" font-size="11.5" font-weight="800" text-anchor="middle">4. ताराकार प्रतिरूप (अनेक सड़कें)</text>
            <g stroke="#94a3b8" stroke-width="2.5"><line x1="109" y1="72" x2="109" y2="30"/><line x1="109" y1="72" x2="176" y2="48"/><line x1="109" y1="72" x2="174" y2="104"/><line x1="109" y1="72" x2="46" y2="104"/><line x1="109" y1="72" x2="42" y2="48"/></g>
            <g fill="#38bdf8"><circle cx="109" cy="72" r="8"/><circle cx="109" cy="48" r="5"/><circle cx="144" cy="58" r="5"/><circle cx="142" cy="90" r="5"/><circle cx="76" cy="90" r="5"/><circle cx="74" cy="58" r="5"/></g>
          </g>
          <!-- 5. T-Shape -->
          <g transform="translate(251,172)">
            <rect width="218" height="120" rx="10" fill="#0e1b33" stroke="#ec4899"/>
            <text x="109" y="19" fill="#f9a8d4" font-size="11.5" font-weight="800" text-anchor="middle">5. T-आकार (तिराहा बस्ती)</text>
            <line x1="28" y1="54" x2="190" y2="54" stroke="#94a3b8" stroke-width="4"/>
            <line x1="109" y1="54" x2="109" y2="112" stroke="#94a3b8" stroke-width="4"/>
            <g fill="#f472b6"><rect x="44" y="38" width="14" height="10"/><rect x="76" y="38" width="14" height="10"/><rect x="128" y="38" width="14" height="10"/><rect x="160" y="38" width="14" height="10"/><rect x="92" y="68" width="12" height="12"/><rect x="115" y="68" width="12" height="12"/><rect x="92" y="90" width="12" height="12"/><rect x="115" y="90" width="12" height="12"/></g>
          </g>
          <!-- 6. Y-Shape -->
          <g transform="translate(484,172)">
            <rect width="218" height="120" rx="10" fill="#0e1b33" stroke="#38bdf8"/>
            <text x="109" y="19" fill="#7dd3fc" font-size="11.5" font-weight="800" text-anchor="middle">6. Y-आकार (दो मार्गों का मिलन)</text>
            <g stroke="#94a3b8" stroke-width="4"><line x1="48" y1="36" x2="109" y2="70"/><line x1="170" y1="36" x2="109" y2="70"/><line x1="109" y1="70" x2="109" y2="112"/></g>
            <g fill="#34d399"><circle cx="68" cy="40" r="6"/><circle cx="150" cy="40" r="6"/><circle cx="92" cy="84" r="6"/><circle cx="126" cy="84" r="6"/><circle cx="92" cy="102" r="6"/><circle cx="126" cy="102" r="6"/></g>
          </g>
        </svg>`
      }
    ];

    /* ---------- GEOGRAPHY PART B (INDIA MAPS & DIAGRAMS) ---------- */
    case "geo_b_1": return [
      {
        id: "fig_b1_1", cat: "भारत मानचित्र", badge: "मानचित्र ब-1.1 • भारत मानचित्र",
        title: "भारत जनसंख्या घनत्व, जनसंख्या व साक्षरता (2011 जनगणना)",
        caption: "सर्वाधिक घनत्व (बिहार 1106), न्यूनतम घनत्व (अरुणाचल 17), सर्वाधिक जनसंख्या (उत्तर प्रदेश), न्यूनतम (सिक्किम), सर्वाधिक साक्षरता (केरल)।",
        svg: () => renderIndiaMapSVG({
          zones: [
            { x: 318, y: 204, rx: 56, ry: 26, color: "#ef4444", op: 0.38 },
            { x: 472, y: 158, rx: 32, ry: 20, color: "#38bdf8", op: 0.35 }
          ],
          pins: [
            { x: 295, y: 196, label: "उत्तर प्रदेश (सर्वाधिक आबादी)", color: "#ef4444", dy: -12 },
            { x: 356, y: 210, label: "बिहार (सर्वाधिक घनत्व 1106)", color: "#f59e0b", dy: 16 },
            { x: 482, y: 152, label: "अरुणाचल (न्यूनतम 17)", color: "#38bdf8", anchor: "end", dx: -8 },
            { x: 394, y: 170, label: "सिक्किम (न्यूनतम आबादी)", color: "#a78bfa", dy: -12 },
            { x: 210, y: 454, label: "केरल (सर्वाधिक साक्षरता)", color: "#10b981", dx: -12, anchor: "end" },
            { x: 230, y: 158, label: "दिल्ली (UT सर्वोच्च)", color: "#f59e0b", dx: -10, anchor: "end" }
          ],
          legend: [
            { color: "#ef4444", text: "अत्यधिक सघन क्षेत्र (गंगा मैदान)" },
            { color: "#38bdf8", text: "न्यूनतम घनत्व (अरुणाचल)" },
            { color: "#10b981", text: "उच्चतम साक्षरता व लिंग अनुपात" }
          ]
        })
      },
      {
        id: "fig_b1_2", cat: "भूगोल चित्र", badge: "चित्र ब-1.2 • वृद्धि अवस्थाएँ",
        title: "भारत में जनसंख्या वृद्धि की 4 प्रमुख प्रावस्थाएँ (1901–वर्तमान)",
        caption: "1921 को 'महान विभाजक वर्ष' तथा 1951–1981 की अवधि को 'जनसंख्या विस्फोट काल' कहा जाता है।",
        svg: () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 230" style="width:100%;height:auto;display:block;border-radius:10px;">
          <rect width="680" height="230" fill="#061022"/>
          <text x="340" y="24" fill="#7dd3fc" font-size="14" font-weight="800" text-anchor="middle">भारत में जनसंख्या वृद्धि की चार अवस्थाएँ (1901–2011+)</text>
          <g>
            <rect x="20" y="46" width="150" height="162" rx="10" fill="#18172e" stroke="#94a3b8"/>
            <text x="95" y="70" fill="#e2e8f0" font-size="12" font-weight="800" text-anchor="middle">प्रावस्था 'क'</text>
            <text x="95" y="90" fill="#fcd34d" font-size="12" font-weight="800" text-anchor="middle">1901 – 1921</text>
            <text x="95" y="118" fill="#cbd5e1" font-size="10.5" text-anchor="middle">स्थिर / रुद्ध अवस्था</text>
            <text x="95" y="138" fill="#94a3b8" font-size="10" text-anchor="middle">1911-21 ऋणात्मक</text>
            <text x="95" y="158" fill="#fca5a5" font-size="10" font-weight="700" text-anchor="middle">1921 महान विभाजक</text>
            <rect x="184" y="46" width="150" height="162" rx="10" fill="#10223d" stroke="#38bdf8"/>
            <text x="259" y="70" fill="#7dd3fc" font-size="12" font-weight="800" text-anchor="middle">प्रावस्था 'ख'</text>
            <text x="259" y="90" fill="#fcd34d" font-size="12" font-weight="800" text-anchor="middle">1921 – 1951</text>
            <text x="259" y="118" fill="#cbd5e1" font-size="10.5" text-anchor="middle">स्थिर वृद्धि अवधि</text>
            <text x="259" y="138" fill="#94a3b8" font-size="10" text-anchor="middle">स्वास्थ्य में सुधार से</text>
            <text x="259" y="158" fill="#7dd3fc" font-size="10" font-weight="700" text-anchor="middle">मृत्यु दर में कमी</text>
            <rect x="348" y="46" width="150" height="162" rx="10" fill="#2a1414" stroke="#ef4444" stroke-width="2"/>
            <text x="423" y="70" fill="#fca5a5" font-size="12" font-weight="800" text-anchor="middle">प्रावस्था 'ग'</text>
            <text x="423" y="90" fill="#fcd34d" font-size="12" font-weight="800" text-anchor="middle">1951 – 1981</text>
            <text x="423" y="118" fill="#fecaca" font-size="11" font-weight="800" text-anchor="middle">जनसंख्या विस्फोट</text>
            <text x="423" y="138" fill="#cbd5e1" font-size="10" text-anchor="middle">तीव्र मृत्यु दर गिरावट</text>
            <text x="423" y="158" fill="#fcd34d" font-size="10" font-weight="700" text-anchor="middle">वार्षिक दर 2.2%</text>
            <rect x="512" y="46" width="150" height="162" rx="10" fill="#0d2620" stroke="#10b981"/>
            <text x="587" y="70" fill="#6ee7b7" font-size="12" font-weight="800" text-anchor="middle">प्रावस्था 'घ'</text>
            <text x="587" y="90" fill="#fcd34d" font-size="12" font-weight="800" text-anchor="middle">1981 – वर्तमान</text>
            <text x="587" y="118" fill="#cbd5e1" font-size="10.5" text-anchor="middle">घटती वृद्धि दर</text>
            <text x="587" y="138" fill="#94a3b8" font-size="10" text-anchor="middle">महिला शिक्षा व</text>
            <text x="587" y="158" fill="#6ee7b7" font-size="10" font-weight="700" text-anchor="middle">विवाह आयु में वृद्धि</text>
          </g>
        </svg>`
      }
    ];

    case "geo_b_2": return [
      {
        id: "fig_b2_1", cat: "भारत मानचित्र", badge: "मानचित्र ब-2.1 • भारत प्रवास धाराएँ",
        title: "भारत में प्रमुख अंतर्राज्यीय प्रवास की दिशा (उद्गम → गंतव्य)",
        caption: "उत्तर प्रदेश व बिहार (प्रमुख उत्प्रवास राज्य) से महाराष्ट्र, दिल्ली व गुजरात (प्रमुख आप्रवास राज्य) की ओर रोजगार प्रवास।",
        svg: () => renderIndiaMapSVG({
          routes: [
            { d: "M304,198 Q242,254 176,324", color: "#f59e0b", w: 3.2 },
            { d: "M356,210 Q276,256 178,326", color: "#f59e0b", w: 2.8, dash: "5 3" },
            { d: "M304,194 Q264,174 234,160", color: "#38bdf8", w: 3 },
            { d: "M354,206 Q290,178 236,162", color: "#38bdf8", w: 2.6, dash: "5 3" },
            { d: "M295,204 Q212,238 144,264", color: "#10b981", w: 2.6 }
          ],
          pins: [
            { x: 304, y: 196, label: "उ.प्र. (सर्वाधिक उत्प्रवासी)", color: "#ef4444" },
            { x: 356, y: 210, label: "बिहार", color: "#ef4444", dy: 16 },
            { x: 174, y: 326, label: "महाराष्ट्र (प्रथम आप्रवास)", color: "#f59e0b", dy: 18 },
            { x: 232, y: 158, label: "दिल्ली (NCR)", color: "#38bdf8", dy: -12 },
            { x: 138, y: 264, label: "गुजरात", color: "#10b981", dx: -10, anchor: "end" },
            { x: 212, y: 454, label: "केरल (विदेशी हुंडी)", color: "#a78bfa", dx: -10, anchor: "end" }
          ],
          legend: [
            { color: "#ef4444", text: "प्रमुख उद्गम राज्य (उत्प्रवास)" },
            { color: "#f59e0b", text: "प्रमुख गंतव्य राज्य (आप्रवास)" }
          ]
        })
      }
    ];

    case "geo_b_3": return [
      {
        id: "fig_b3_1", cat: "भारत मानचित्र", badge: "मानचित्र ब-3.1 • भारत HDI मानचित्र",
        title: "भारत के उच्च एवं निम्न मानव विकास (HDI) वाले प्रमुख राज्य",
        caption: "केरल, हिमाचल प्रदेश व गोवा (उच्च HDI), बिहार (निम्न साक्षरता) तथा हरियाणा (कम लिंग अनुपात चिंता)।",
        svg: () => renderIndiaMapSVG({
          pins: [
            { x: 212, y: 452, label: "केरल (सर्वोच्च HDI #1)", color: "#10b981", dx: -10, anchor: "end" },
            { x: 230, y: 108, label: "हिमाचल प्रदेश (उच्च HDI)", color: "#10b981", dx: 12, anchor: "start" },
            { x: 176, y: 374, label: "गोवा (उच्च आय/HDI)", color: "#38bdf8", dx: -10, anchor: "end" },
            { x: 214, y: 146, label: "हरियाणा (न्यूनतम लिंग अनुपात)", color: "#f59e0b", dx: -10, anchor: "end" },
            { x: 356, y: 210, label: "बिहार (न्यूनतम साक्षरता)", color: "#ef4444", dy: 16 }
          ],
          legend: [
            { color: "#10b981", text: "उच्च HDI राज्य (केरल, हिमाचल)" },
            { color: "#ef4444", text: "निम्न HDI/साक्षरता (सुधार क्षेत्र)" }
          ]
        })
      }
    ];

    case "geo_b_4": return [
      {
        id: "fig_b4_1", cat: "भारत मानचित्र", badge: "मानचित्र ब-4.1 • भारतीय नगर मानचित्र",
        title: "भारत के प्रमुख मेगा नगर, प्राचीन, नियोजित एवं गैरीसन नगर",
        caption: "ग्रेटर मुंबई (सबसे बड़ा मेगा नगर), चंडीगढ़ (नियोजित), वाराणसी (प्राचीन), महू व अंबाला (गैरीसन/छावनी नगर)।",
        svg: () => renderIndiaMapSVG({
          pins: [
            { x: 162, y: 318, label: "ग्रेटर मुंबई (मेगा नगर)", color: "#f59e0b", dx: -10, anchor: "end" },
            { x: 224, y: 124, label: "चंडीगढ़ (नियोजित) / अंबाला", color: "#38bdf8", dx: -10, anchor: "end" },
            { x: 328, y: 216, label: "वाराणसी (प्राचीन नगर)", color: "#a78bfa" },
            { x: 216, y: 266, label: "महू (म.प्र. गैरीसन नगर)", color: "#ef4444", dy: 16 },
            { x: 312, y: 282, label: "भिलाई (औद्योगिक नगर)", color: "#10b981", dy: 16 },
            { x: 392, y: 252, label: "कोलकाता (मेगा नगर)", color: "#f59e0b", dx: 12, anchor: "start" }
          ],
          legend: [
            { color: "#f59e0b", text: "मेगा नगर (50 लाख+)" },
            { color: "#ef4444", text: "गैरीसन (छावनी) नगर" },
            { color: "#38bdf8", text: "नियोजित / प्राचीन नगर" }
          ]
        })
      }
    ];

    case "geo_b_5": return [
      {
        id: "fig_b5_1", cat: "भारत मानचित्र", badge: "मानचित्र ब-5.1 • भारत कृषि मानचित्र",
        title: "भारत की प्रमुख खाद्यान्न एवं व्यापारिक फसल उत्पादक राज्य",
        caption: "चावल-जूट (प. बंगाल), गेहूँ-गन्ना (उ.प्र.), चाय (असम), कॉफी (कर्नाटक), कपास (गुजरात-महाराष्ट्र), सोयाबीन-दालें (म.प्र.)।",
        svg: () => renderIndiaMapSVG({
          zones: [
            { x: 294, y: 196, rx: 40, ry: 22, color: "#f59e0b" },
            { x: 248, y: 256, rx: 42, ry: 22, color: "#10b981" },
            { x: 386, y: 246, rx: 24, ry: 22, color: "#38bdf8" }
          ],
          pins: [
            { x: 294, y: 192, label: "उ.प्र. (गेहूँ व गन्ना)", color: "#f59e0b" },
            { x: 388, y: 248, label: "प. बंगाल (चावल व जूट)", color: "#38bdf8", dy: 16 },
            { x: 454, y: 184, label: "असम (चाय)", color: "#10b981" },
            { x: 248, y: 258, label: "मध्य प्रदेश (सोयाबीन व दालें)", color: "#10b981" },
            { x: 136, y: 266, label: "गुजरात (कपास व मूँगफली)", color: "#a78bfa", dx: -8, anchor: "end" },
            { x: 204, y: 404, label: "कर्नाटक (कॉफी #1)", color: "#ef4444", dx: -8, anchor: "end" }
          ],
          legend: [
            { color: "#38bdf8", text: "चावल व जूट (औस/अमन/बोरो)" },
            { color: "#f59e0b", text: "गेहूँ व गन्ना प्रमुख पेटी" },
            { color: "#10b981", text: "चाय व दलहन-तिलहन क्षेत्र" }
          ]
        })
      }
    ];

    case "geo_b_6": return [
      {
        id: "fig_b6_1", cat: "भूगोल चित्र", badge: "चित्र ब-6.1 • वर्षा जल संग्रहण चित्र",
        title: "छत वर्षा जल संग्रहण (Rooftop Rainwater Harvesting) व भूमिगत टांका",
        caption: "तमिलनाडु (अनिवार्य नियम) व राजस्थान के 'कुंड/टांका' मॉडल पर आधारित स्वच्छ वर्षा जल संचयन एवं भू-जल पुनर्भरण चित्र।",
        svg: () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 265" style="width:100%;height:auto;display:block;border-radius:10px;">
          <rect width="680" height="265" fill="#061022"/>
          <text x="340" y="24" fill="#7dd3fc" font-size="14" font-weight="800" text-anchor="middle">वर्षा जल संग्रहण एवं भू-जल पुनर्भरण प्रणाली (Rainwater Harvesting)</text>
          <!-- Clouds & Rain -->
          <ellipse cx="185" cy="56" rx="58" ry="18" fill="#334155"/><ellipse cx="220" cy="52" rx="40" ry="16" fill="#475569"/>
          <g stroke="#38bdf8" stroke-width="2" stroke-dasharray="4 4">
            <line x1="155" y1="74" x2="145" y2="115"/><line x1="185" y1="74" x2="175" y2="115"/><line x1="215" y1="74" x2="205" y2="115"/><line x1="245" y1="74" x2="235" y2="115"/>
          </g>
          <!-- House -->
          <polygon points="100,130 205,88 310,130" fill="#1e3a5f" stroke="#f59e0b" stroke-width="2.2"/>
          <rect x="118" y="130" width="174" height="84" fill="#0f1d38" stroke="#64748b" stroke-width="1.8"/>
          <rect x="184" y="162" width="38" height="52" fill="#1e293b" stroke="#94a3b8"/>
          <text x="205" y="118" fill="#fcd34d" font-size="11" font-weight="800" text-anchor="middle">वर्षा संग्रहण छत</text>
          <!-- Downpipe to Filter -->
          <path d="M306,130 L330,130 L330,185 L378,185" fill="none" stroke="#38bdf8" stroke-width="6" stroke-linejoin="round"/>
          <!-- Filter Chamber -->
          <rect x="378" y="156" width="84" height="58" rx="8" fill="#1b2a4a" stroke="#10b981" stroke-width="2"/>
          <text x="420" y="176" fill="#6ee7b7" font-size="11" font-weight="800" text-anchor="middle">रेत-गिट्टी</text>
          <text x="420" y="193" fill="#cbd5e1" font-size="10.5" text-anchor="middle">फ़िल्टर टैंक</text>
          <!-- Pipe to Storage Tank / Well -->
          <line x1="462" y1="185" x2="508" y2="185" stroke="#38bdf8" stroke-width="6"/>
          <!-- Underground Tank (Tanka) -->
          <rect x="508" y="144" width="136" height="96" rx="10" fill="#0a2540" stroke="#38bdf8" stroke-width="2.2"/>
          <rect x="512" y="182" width="128" height="54" rx="6" fill="#0284c7" opacity="0.72"/>
          <text x="576" y="168" fill="#fcd34d" font-size="11.5" font-weight="800" text-anchor="middle">भूमिगत टांका / पुनर्भरण</text>
          <text x="576" y="212" fill="#fff" font-size="11.5" font-weight="800" text-anchor="middle">स्वच्छ संचित जल</text>
          <!-- Ground Line -->
          <line x1="30" y1="214" x2="506" y2="214" stroke="#10b981" stroke-width="2.5"/>
          <text x="270" y="242" fill="#94a3b8" font-size="11" font-weight="700" text-anchor="middle">लाभ: भू-जल स्तर में वृद्धि • फ्लोराइड में कमी • ग्रीष्मकाल में पेयजल सुरक्षा</text>
        </svg>`
      }
    ];

    case "geo_b_7": return [
      {
        id: "fig_b7_1", cat: "भारत मानचित्र", badge: "मानचित्र ब-7.1 • खनिज व ऊर्जा मानचित्र",
        title: "भारत के प्रमुख कोयला, लौह अयस्क, तांबा, पेट्रोलियम एवं परमाणु केंद्र",
        caption: "झरिया-रानीगंज (कोयला), बैलाडिला-कुद्रेमुख (लौह), मलाजखंड-खेतड़ी (तांबा), डिगबोई-मुंबई हाई (तेल) और 6 परमाणु ऊर्जा केंद्र।",
        svg: () => renderIndiaMapSVG({
          pins: [
            { x: 364, y: 236, label: "झरिया / रानीगंज (कोयला)", color: "#94a3b8", dy: -12 },
            { x: 318, y: 314, label: "बैलाडिला (लौह)", color: "#ef4444", dy: 16 },
            { x: 274, y: 278, label: "मलाजखंड (म.प्र. तांबा)", color: "#f59e0b" },
            { x: 204, y: 176, label: "खेतड़ी (तांबा)", color: "#f59e0b", dx: -10, anchor: "end" },
            { x: 488, y: 170, label: "डिगबोई (तेल)", color: "#a78bfa", anchor: "end", dx: -8 },
            { x: 138, y: 314, label: "मुंबई हाई (तेल)", color: "#a78bfa", dx: -8, anchor: "end" },
            { x: 162, y: 300, label: "तारापुर (परमाणु #1)", color: "#10b981", dx: 10, anchor: "start" },
            { x: 256, y: 168, label: "नरौरा (परमाणु)", color: "#10b981", dy: -10 },
            { x: 276, y: 424, label: "कलपक्कम (परमाणु)", color: "#10b981", dx: 10, anchor: "start" }
          ],
          legend: [
            { color: "#94a3b8", text: "कोयला (झरिया, रानीगंज)" },
            { color: "#f59e0b", text: "तांबा (मलाजखंड, खेतड़ी)" },
            { color: "#a78bfa", text: "पेट्रोलियम (डिगबोई, मुंबई हाई)" },
            { color: "#10b981", text: "परमाणु ऊर्जा केंद्र" }
          ]
        })
      }
    ];

    case "geo_b_8": return [
      {
        id: "fig_b8_1", cat: "भारत मानचित्र", badge: "मानचित्र ब-8.1 • औद्योगिक मानचित्र",
        title: "भारत के प्रमुख लौह-इस्पात संयंत्र, सूती वस्त्र एवं IT उद्योग केंद्र",
        caption: "जमशेदपुर (टिस्को 1907), भिलाई (रूस), राउरकेला (जर्मनी), दुर्गापुर (ब्रिटेन), बोकारो, मुंबई (कॉटनपोलिस) व बेंगलुरु (IT)।",
        svg: () => renderIndiaMapSVG({
          zones: [
            { x: 356, y: 248, rx: 42, ry: 28, color: "#ef4444", op: 0.35 },
            { x: 170, y: 320, rx: 28, ry: 22, color: "#38bdf8", op: 0.35 }
          ],
          pins: [
            { x: 364, y: 248, label: "जमशेदपुर (TISCO) / बोकारो", color: "#ef4444", dy: -12 },
            { x: 344, y: 266, label: "राउरकेला (जर्मनी)", color: "#f59e0b", dy: 16 },
            { x: 314, y: 284, label: "भिलाई (रूस)", color: "#ef4444", dx: -10, anchor: "end" },
            { x: 388, y: 242, label: "दुर्गापुर (ब्रिटेन)", color: "#f59e0b", dx: 12, anchor: "start" },
            { x: 164, y: 318, label: "मुंबई (सूती वस्त्र)", color: "#38bdf8", dx: -10, anchor: "end" },
            { x: 228, y: 416, label: "बेंगलुरु (सिलिकॉन वैली)", color: "#10b981", dy: 16 }
          ],
          legend: [
            { color: "#ef4444", text: "लौह-इस्पात संयंत्र (छोटानागपुर)" },
            { color: "#38bdf8", text: "सूती वस्त्र उद्योग" },
            { color: "#10b981", text: "सूचना प्रौद्योगिकी (IT हब)" }
          ]
        })
      }
    ];

    case "geo_b_9": return [
      {
        id: "fig_b9_1", cat: "भारत मानचित्र", badge: "मानचित्र ब-9.1 • केस स्टडी मानचित्र",
        title: "इंदिरा गांधी नहर कमान क्षेत्र एवं भरमौर (गद्दी जनजाति) क्षेत्र",
        caption: "पंजाब के हरिके बैराज से थार मरुस्थल (श्रीगंगानगर, बीकानेर, जैसलमेर) तक इंदिरा गांधी नहर तथा हिमाचल का भरमौर क्षेत्र।",
        svg: () => renderIndiaMapSVG({
          routes: [
            { d: "M196,118 Q174,148 152,182 Q138,204 126,222", color: "#38bdf8", w: 4 }
          ],
          zones: [
            { x: 146, y: 196, rx: 32, ry: 38, color: "#10b981", op: 0.34 }
          ],
          pins: [
            { x: 226, y: 98, label: "भरमौर (हिमाचल — गद्दी जनजाति)", color: "#a78bfa", dx: 12, anchor: "start" },
            { x: 196, y: 118, label: "हरिके बैराज (सतलुज-व्यास)", color: "#38bdf8", dx: -10, anchor: "end" },
            { x: 158, y: 162, label: "श्रीगंगानगर व बीकानेर", color: "#10b981", dx: -8, anchor: "end" },
            { x: 128, y: 212, label: "जैसलमेर (इंदिरा गांधी नहर)", color: "#f59e0b", dx: -6, anchor: "end" }
          ],
          legend: [
            { color: "#38bdf8", text: "इंदिरा गांधी नहर मार्ग" },
            { color: "#10b981", text: "हरित मरुस्थल कमान क्षेत्र" },
            { color: "#a78bfa", text: "भरमौर ITDP जनजातीय क्षेत्र" }
          ]
        })
      }
    ];

    case "geo_b_10": return [
      {
        id: "fig_b10_1", cat: "भारत मानचित्र", badge: "मानचित्र ब-10.1 • बोर्ड VVI मानचित्र",
        title: "स्वर्णिम चतुर्भुज, उत्तर-दक्षिण एवं पूर्व-पश्चिम गलियारा मानचित्र",
        caption: "स्वर्णिम चतुर्भुज (दिल्ली–मुंबई–चेन्नई–कोलकाता), उत्तर-दक्षिण (श्रीनगर–कन्याकुमारी), पूर्व-पश्चिम (सिलचर–पोरबंदर) तथा NW-1 व कोंकण रेलवे।",
        svg: () => renderIndiaMapSVG({
          routes: [
            { d: "M232,158 L164,318 L278,414 L392,252 Z", color: "#f59e0b", w: 3.4 },
            { d: "M204,54 L232,158 L252,252 L248,360 L226,488", color: "#38bdf8", w: 2.8, dash: "6 3" },
            { d: "M108,274 L248,218 L368,202 L462,196", color: "#10b981", w: 2.8, dash: "6 3" },
            { d: "M168,332 Q176,374 192,414", color: "#a78bfa", w: 3 }
          ],
          pins: [
            { x: 232, y: 158, label: "दिल्ली", color: "#f59e0b", dx: -10, anchor: "end" },
            { x: 164, y: 318, label: "मुंबई", color: "#f59e0b", dx: -10, anchor: "end" },
            { x: 278, y: 414, label: "चेन्नई", color: "#f59e0b", dx: 12, anchor: "start" },
            { x: 392, y: 252, label: "कोलकाता (हल्दिया)", color: "#f59e0b", dx: 12, anchor: "start" },
            { x: 204, y: 54, label: "श्रीनगर", color: "#38bdf8" },
            { x: 226, y: 488, label: "कन्याकुमारी", color: "#38bdf8", dy: 14 },
            { x: 108, y: 274, label: "पोरबंदर", color: "#10b981", dx: -8, anchor: "end" },
            { x: 462, y: 196, label: "सिलचर (असम)", color: "#10b981", dx: 10, anchor: "start" }
          ],
          legend: [
            { color: "#f59e0b", text: "स्वर्णिम चतुर्भुज (5846 किमी)" },
            { color: "#38bdf8", text: "उत्तर-दक्षिण गलियारा" },
            { color: "#10b981", text: "पूर्व-पश्चिम गलियारा" },
            { color: "#a78bfa", text: "कोंकण रेलवे (रोहा–मंगलुरु)" }
          ]
        })
      }
    ];

    case "geo_b_11": return [
      {
        id: "fig_b11_1", cat: "भारत मानचित्र", badge: "मानचित्र ब-11.1 • बोर्ड VVI मानचित्र",
        title: "भारत के सभी 12 प्रमुख समुद्री पत्तन (पश्चिमी व पूर्वी तट)",
        caption: "अरब सागर तट (कांडला, मुंबई, न्हावा शेवा, मर्मागाओ, मंगलुरु, कोच्चि) एवं बंगाल की खाड़ी तट (कोलकाता, पारादीप, विशाखापत्तनम, चेन्नई, एन्नोर, तूतीकोरिन)।",
        svg: () => renderIndiaMapSVG({
          pins: [
            { x: 112, y: 252, label: "1. कांडला (ज्वारीय)", color: "#38bdf8", dx: -8, anchor: "end" },
            { x: 162, y: 318, label: "2-3. मुंबई / न्हावा शेवा", color: "#38bdf8", dx: -10, anchor: "end" },
            { x: 174, y: 374, label: "4. मर्मागाओ (गोवा)", color: "#38bdf8", dx: -10, anchor: "end" },
            { x: 188, y: 414, label: "5. न्यू मंगलुरु", color: "#38bdf8", dx: -10, anchor: "end" },
            { x: 204, y: 454, label: "6. कोच्चि (अरब सागर की रानी)", color: "#38bdf8", dx: -10, anchor: "end" },
            { x: 392, y: 252, label: "7. कोलकाता (नदीय)", color: "#f59e0b", dx: 10, anchor: "start" },
            { x: 368, y: 288, label: "8. पारादीप (ओडिशा)", color: "#f59e0b", dx: 10, anchor: "start" },
            { x: 334, y: 336, label: "9. विशाखापत्तनम (स्थलरुद्ध)", color: "#f59e0b", dx: 10, anchor: "start" },
            { x: 278, y: 412, label: "10-11. चेन्नई / एन्नोर", color: "#f59e0b", dx: 10, anchor: "start" },
            { x: 244, y: 472, label: "12. तूतीकोरिन", color: "#f59e0b", dx: 12, anchor: "start" }
          ],
          legend: [
            { color: "#38bdf8", text: "पश्चिमी तट के 6 प्रमुख पत्तन" },
            { color: "#f59e0b", text: "पूर्वी तट के 6 प्रमुख पत्तन" }
          ]
        })
      }
    ];

    case "geo_b_12": return [
      {
        id: "fig_b12_1", cat: "भारत मानचित्र", badge: "मानचित्र ब-12.1 • पर्यावरण केस स्टडी",
        title: "भारत के प्रमुख पर्यावरणीय अध्ययन स्थल (झाबुआ, धारावी, गंगा-यमुना)",
        caption: "मध्य प्रदेश का झाबुआ (जल-संभर प्रबंधन सफलता), मुंबई की धारावी मलिन बस्ती तथा नमामि गंगे क्षेत्र।",
        svg: () => renderIndiaMapSVG({
          routes: [
            { d: "M240,148 Q282,188 338,218 Q376,232 392,250", color: "#38bdf8", w: 3 }
          ],
          pins: [
            { x: 184, y: 268, label: "झाबुआ (म.प्र. जल-संभर सफलता)", color: "#10b981", dy: -12 },
            { x: 162, y: 318, label: "धारावी (मुंबई — मलिन बस्ती)", color: "#ef4444", dx: -10, anchor: "end" },
            { x: 234, y: 158, label: "दिल्ली–इटावा (यमुना)", color: "#f59e0b", dx: -10, anchor: "end" },
            { x: 320, y: 208, label: "कानपुर–वाराणसी (नमामि गंगे)", color: "#38bdf8", dy: -12 }
          ],
          legend: [
            { color: "#10b981", text: "भू-निम्नीकरण विजय (झाबुआ)" },
            { color: "#ef4444", text: "नगरीय मलिन बस्ती (धारावी)" },
            { color: "#38bdf8", text: "नमामि गंगे व नदी सफाई" }
          ]
        })
      }
    ];

    /* ---------- GEOGRAPHY PART C (PRACTICAL CHARTS & GIS) ---------- */
    case "geo_c_1": return [
      {
        id: "fig_c1_1", cat: "प्रयोगात्मक चार्ट", badge: "प्रैक्टिकल चित्र 1.1",
        title: "आंकड़ों के स्रोत: प्राथमिक एवं द्वितीयक स्रोत फ्लोचार्ट",
        caption: "प्रायोगिक फाइल में बनाने हेतु आंकड़ा संकलन स्रोतों का स्पष्ट वर्गीकरण आरेख।",
        svg: () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 230" style="width:100%;height:auto;display:block;border-radius:10px;">
          <rect width="680" height="230" fill="#061022"/>
          <rect x="235" y="16" width="210" height="38" rx="10" fill="#132b52" stroke="#f59e0b" stroke-width="2"/>
          <text x="340" y="40" fill="#fcd34d" font-size="14" font-weight="800" text-anchor="middle">आंकड़ों के स्रोत (Sources)</text>
          <line x1="340" y1="54" x2="340" y2="74" stroke="#94a3b8" stroke-width="2"/>
          <line x1="175" y1="74" x2="505" y2="74" stroke="#94a3b8" stroke-width="2"/>
          <line x1="175" y1="74" x2="175" y2="92" stroke="#38bdf8" stroke-width="2"/>
          <line x1="505" y1="74" x2="505" y2="92" stroke="#10b981" stroke-width="2"/>
          <rect x="35" y="92" width="280" height="120" rx="12" fill="#0e1c36" stroke="#38bdf8" stroke-width="1.8"/>
          <text x="175" y="118" fill="#7dd3fc" font-size="13.5" font-weight="800" text-anchor="middle">1. प्राथमिक स्रोत (प्रत्यक्ष संकलन)</text>
          <text x="175" y="142" fill="#e2e8f0" font-size="11.5" text-anchor="middle">• व्यक्तिगत प्रेक्षण (Observation)</text>
          <text x="175" y="162" fill="#e2e8f0" font-size="11.5" text-anchor="middle">• साक्षात्कार (Interview)</text>
          <text x="175" y="182" fill="#e2e8f0" font-size="11.5" text-anchor="middle">• प्रश्नावली एवं अनुसूची (Questionnaire)</text>
          <rect x="365" y="92" width="280" height="120" rx="12" fill="#0d2420" stroke="#10b981" stroke-width="1.8"/>
          <text x="505" y="118" fill="#6ee7b7" font-size="13.5" font-weight="800" text-anchor="middle">2. द्वितीयक स्रोत (प्रकाशित/पूर्व-संकलित)</text>
          <text x="505" y="142" fill="#e2e8f0" font-size="11.5" text-anchor="middle">• सरकारी रिपोर्ट (भारत की जनगणना)</text>
          <text x="505" y="162" fill="#e2e8f0" font-size="11.5" text-anchor="middle">• अंतर्राष्ट्रीय प्रकाशन (UNDP, WHO)</text>
          <text x="505" y="182" fill="#e2e8f0" font-size="11.5" text-anchor="middle">• समाचार पत्र, पुस्तकें व इलेक्ट्रॉनिक मीडिया</text>
        </svg>`
      }
    ];

    case "geo_c_2": return [
      {
        id: "fig_c2_1", cat: "प्रयोगात्मक चार्ट", badge: "प्रैक्टिकल चित्र 2.1",
        title: "केंद्रीय प्रवृत्ति के तीनों माप: माध्य, माध्यिका व बहुलक सूत्र चार्ट",
        caption: "अवर्गीकृत व वर्गीकृत आंकड़ों के लिए प्रायोगिक परीक्षा के सबसे उपयोगी सूत्र।",
        svg: () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 220" style="width:100%;height:auto;display:block;border-radius:10px;">
          <rect width="680" height="220" fill="#061022"/>
          <text x="340" y="26" fill="#7dd3fc" font-size="14" font-weight="800" text-anchor="middle">केंद्रीय प्रवृत्ति के माप — सूत्र व विजुअल सारांश</text>
          <rect x="20" y="44" width="204" height="156" rx="12" fill="#0f1d38" stroke="#38bdf8" stroke-width="1.8"/>
          <text x="122" y="72" fill="#7dd3fc" font-size="14" font-weight="800" text-anchor="middle">माध्य (Mean X̄)</text>
          <text x="122" y="108" fill="#fcd34d" font-size="16" font-weight="800" text-anchor="middle">X̄ = ΣX / N</text>
          <text x="122" y="138" fill="#cbd5e1" font-size="11.5" text-anchor="middle">वर्गीकृत: X̄ = Σfx / N</text>
          <text x="122" y="166" fill="#94a3b8" font-size="10.5" text-anchor="middle">सभी मानों का कुल औसत</text>
          <rect x="238" y="44" width="204" height="156" rx="12" fill="#0f1d38" stroke="#10b981" stroke-width="1.8"/>
          <text x="340" y="72" fill="#6ee7b7" font-size="14" font-weight="800" text-anchor="middle">माध्यिका (Median M)</text>
          <text x="340" y="108" fill="#fcd34d" font-size="15" font-weight="800" text-anchor="middle">M = (N+1)/2 वाँ पद</text>
          <text x="340" y="138" fill="#cbd5e1" font-size="10.5" text-anchor="middle">l + [(N/2 − c) / f] × i</text>
          <text x="340" y="166" fill="#94a3b8" font-size="10.5" text-anchor="middle">क्रमबद्ध श्रेणी का मध्य मान</text>
          <rect x="456" y="44" width="204" height="156" rx="12" fill="#0f1d38" stroke="#a78bfa" stroke-width="1.8"/>
          <text x="558" y="72" fill="#ddd6fe" font-size="14" font-weight="800" text-anchor="middle">बहुलक (Mode Z)</text>
          <text x="558" y="108" fill="#fcd34d" font-size="14" font-weight="800" text-anchor="middle">अधिकतम आवृत्ति मान</text>
          <text x="558" y="138" fill="#cbd5e1" font-size="11" text-anchor="middle">उदा: 4, 6, 8, 6, 10 → 6</text>
          <text x="558" y="166" fill="#94a3b8" font-size="10.5" text-anchor="middle">सबसे अधिक बार आने वाला</text>
        </svg>`
      }
    ];

    case "geo_c_3": return [
      {
        id: "fig_c3_1", cat: "प्रयोगात्मक चार्ट", badge: "प्रैक्टिकल चित्र 3.1 • 3 आरेख नमूने",
        title: "दण्ड आरेख (Bar), रेखा ग्राफ (Line) एवं वृत्त आरेख (Pie Chart 360°)",
        caption: "प्रायोगिक परीक्षा की फाइल में बनाए जाने वाले तीनों मुख्य आरेखों के स्पष्ट मॉडल उदाहरण।",
        svg: () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 250" style="width:100%;height:auto;display:block;border-radius:10px;">
          <rect width="720" height="250" fill="#061022"/>
          <!-- 1. Bar Diagram -->
          <g transform="translate(18,20)">
            <rect width="218" height="210" rx="10" fill="#0e1b33" stroke="#38bdf8"/>
            <text x="109" y="22" fill="#7dd3fc" font-size="12.5" font-weight="800" text-anchor="middle">1. दण्ड आरेख (Bar Chart)</text>
            <line x1="30" y1="175" x2="195" y2="175" stroke="#94a3b8" stroke-width="1.8"/>
            <line x1="30" y1="45" x2="30" y2="175" stroke="#94a3b8" stroke-width="1.8"/>
            <rect x="44" y="115" width="26" height="60" fill="#38bdf8"/><rect x="82" y="80" width="26" height="95" fill="#10b981"/>
            <rect x="120" y="60" width="26" height="115" fill="#f59e0b"/><rect x="158" y="96" width="26" height="79" fill="#a78bfa"/>
            <text x="109" y="196" fill="#cbd5e1" font-size="10.5" text-anchor="middle">राज्यों/वर्षों की तुलना हेतु</text>
          </g>
          <!-- 2. Line Graph -->
          <g transform="translate(251,20)">
            <rect width="218" height="210" rx="10" fill="#0e1b33" stroke="#10b981"/>
            <text x="109" y="22" fill="#6ee7b7" font-size="12.5" font-weight="800" text-anchor="middle">2. रेखा ग्राफ (Line Graph)</text>
            <line x1="30" y1="175" x2="195" y2="175" stroke="#94a3b8" stroke-width="1.8"/>
            <line x1="30" y1="45" x2="30" y2="175" stroke="#94a3b8" stroke-width="1.8"/>
            <polyline points="42,155 78,132 114,92 150,104 184,58" fill="none" stroke="#10b981" stroke-width="3"/>
            <g fill="#fcd34d"><circle cx="42" cy="155" r="4"/><circle cx="78" cy="132" r="4"/><circle cx="114" cy="92" r="4"/><circle cx="150" cy="104" r="4"/><circle cx="184" cy="58" r="4"/></g>
            <text x="109" y="196" fill="#cbd5e1" font-size="10.5" text-anchor="middle">तापमान, वर्षा व जनसंख्या वृद्धि</text>
          </g>
          <!-- 3. Pie Diagram -->
          <g transform="translate(484,20)">
            <rect width="218" height="210" rx="10" fill="#0e1b33" stroke="#f59e0b"/>
            <text x="109" y="22" fill="#fcd34d" font-size="12.5" font-weight="800" text-anchor="middle">3. वृत्त आरेख (Pie — 360°)</text>
            <circle cx="109" cy="108" r="56" fill="#38bdf8"/>
            <path d="M109,108 L109,52 A56,56 0 0,1 165,108 Z" fill="#f59e0b"/>
            <path d="M109,108 L165,108 A56,56 0 0,1 80,156 Z" fill="#10b981"/>
            <text x="135" y="92" fill="#050811" font-size="10" font-weight="800" text-anchor="middle">25% (90°)</text>
            <text x="109" y="196" fill="#cbd5e1" font-size="10.5" text-anchor="middle">सूत्र: कोण = प्रतिशत × 3.6°</text>
          </g>
        </svg>`
      }
    ];

    case "geo_c_4": return [
      {
        id: "fig_c4_1", cat: "प्रयोगात्मक चार्ट", badge: "प्रैक्टिकल चित्र 4.1",
        title: "MS Excel स्प्रेडशीट वर्कशीट एवं सांख्यिकीय सूत्र चित्र",
        caption: "पंक्तियों (Rows), स्तंभों (Columns) व सेल पते (A1, B2) में =SUM() व =AVERAGE() के उपयोग का चित्र।",
        svg: () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 220" style="width:100%;height:auto;display:block;border-radius:10px;">
          <rect width="680" height="220" fill="#061022"/>
          <rect x="24" y="18" width="632" height="184" rx="10" fill="#0d1b33" stroke="#10b981" stroke-width="1.8"/>
          <rect x="24" y="18" width="632" height="32" rx="10" fill="#064e3b"/>
          <text x="42" y="39" fill="#a7f3d0" font-size="12.5" font-weight="800">📊 MS Excel स्प्रेडशीट — सूत्र बार: fx =AVERAGE(B2:B4)</text>
          <g stroke="#1e2d4d" fill="#0f172a" font-size="12">
            <rect x="40" y="64" width="180" height="30" fill="#15223e"/><text x="130" y="84" fill="#7dd3fc" font-weight="700" text-anchor="middle">A (राज्य)</text>
            <rect x="220" y="64" width="210" height="30" fill="#15223e"/><text x="325" y="84" fill="#7dd3fc" font-weight="700" text-anchor="middle">B (साक्षरता %)</text>
            <rect x="430" y="64" width="210" height="30" fill="#15223e"/><text x="535" y="84" fill="#7dd3fc" font-weight="700" text-anchor="middle">C (Excel सूत्र)</text>
            <rect x="40" y="94" width="180" height="28"/><text x="130" y="113" fill="#fff" text-anchor="middle">केरल</text>
            <rect x="220" y="94" width="210" height="28"/><text x="325" y="113" fill="#fff" text-anchor="middle">93.9</text>
            <rect x="430" y="94" width="210" height="28"/><text x="535" y="113" fill="#fcd34d" text-anchor="middle">=SUM(B2:B4)</text>
            <rect x="40" y="122" width="180" height="28"/><text x="130" y="141" fill="#fff" text-anchor="middle">मध्य प्रदेश</text>
            <rect x="220" y="122" width="210" height="28"/><text x="325" y="141" fill="#fff" text-anchor="middle">70.6</text>
            <rect x="430" y="122" width="210" height="28"/><text x="535" y="141" fill="#6ee7b7" text-anchor="middle">=AVERAGE(B2:B4)</text>
            <rect x="40" y="150" width="180" height="28"/><text x="130" y="169" fill="#fff" text-anchor="middle">बिहार</text>
            <rect x="220" y="150" width="210" height="28"/><text x="325" y="169" fill="#fff" text-anchor="middle">63.8</text>
            <rect x="430" y="150" width="210" height="28"/><text x="535" y="169" fill="#ddd6fe" text-anchor="middle">=MEDIAN(B2:B4)</text>
          </g>
        </svg>`
      }
    ];

    case "geo_c_5": return [
      {
        id: "fig_c5_1", cat: "प्रयोगात्मक चार्ट", badge: "प्रैक्टिकल चित्र 5.1",
        title: "क्षेत्रीय सर्वेक्षण (Field Survey) के 6 क्रमिक चरण",
        caption: "समस्या चयन से लेकर क्षेत्रीय सर्वेक्षण प्रतिवेदन (Field Report) तैयार करने की वैज्ञानिक प्रक्रिया।",
        svg: () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 200" style="width:100%;height:auto;display:block;border-radius:10px;">
          <rect width="680" height="200" fill="#061022"/>
          <text x="340" y="25" fill="#7dd3fc" font-size="14" font-weight="800" text-anchor="middle">क्षेत्रीय सर्वेक्षण (Field Survey) के 6 मुख्य चरण</text>
          <g font-size="11" font-weight="700" text-anchor="middle">
            <rect x="20" y="50" width="196" height="54" rx="10" fill="#0f1d38" stroke="#38bdf8"/><text x="118" y="81" fill="#fff">1. समस्या परिभाषित करना</text>
            <rect x="242" y="50" width="196" height="54" rx="10" fill="#0f1d38" stroke="#10b981"/><text x="340" y="81" fill="#fff">2. उद्देश्य व क्षेत्र चयन</text>
            <rect x="464" y="50" width="196" height="54" rx="10" fill="#0f1d38" stroke="#f59e0b"/><text x="562" y="81" fill="#fff">3. प्रश्नावली व उपकरण चयन</text>
            <rect x="464" y="126" width="196" height="54" rx="10" fill="#0f1d38" stroke="#a78bfa"/><text x="562" y="157" fill="#fff">4. क्षेत्र में आंकड़ा संकलन</text>
            <rect x="242" y="126" width="196" height="54" rx="10" fill="#0f1d38" stroke="#ec4899"/><text x="340" y="157" fill="#fff">5. सारणीयन व आरेख बनाना</text>
            <rect x="20" y="126" width="196" height="54" rx="10" fill="#0d2922" stroke="#34d399" stroke-width="2"/><text x="118" y="157" fill="#6ee7b7">6. अंतिम फील्ड रिपोर्ट लेखन</text>
          </g>
          <g stroke="#fcd34d" stroke-width="2.2">
            <line x1="216" y1="77" x2="240" y2="77"/><line x1="438" y1="77" x2="462" y2="77"/><line x1="562" y1="104" x2="562" y2="124"/>
            <line x1="464" y1="153" x2="440" y2="153"/><line x1="242" y1="153" x2="218" y2="153"/>
          </g>
        </svg>`
      }
    ];

    case "geo_c_6": return [
      {
        id: "fig_c6_1", cat: "प्रयोगात्मक चार्ट", badge: "प्रैक्टिकल चित्र 6.1 • GIS आरेख",
        title: "GIS रास्टर (Pixel Grid) बनाम वेक्टर (Point, Line, Polygon) प्रारूप",
        caption: "भौगोलिक सूचना तंत्र (GIS) में रास्टर और वेक्टर डेटा मॉडल का स्पष्ट तुलनात्मक चित्र।",
        svg: () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 250" style="width:100%;height:auto;display:block;border-radius:10px;">
          <rect width="680" height="250" fill="#061022"/>
          <text x="340" y="24" fill="#7dd3fc" font-size="14" font-weight="800" text-anchor="middle">GIS आंकड़ा प्रारूप: रास्टर (Raster) बनाम वेक्टर (Vector)</text>
          <!-- Raster Grid -->
          <g transform="translate(24,42)">
            <rect width="300" height="190" rx="10" fill="#0e1b33" stroke="#38bdf8"/>
            <text x="150" y="22" fill="#7dd3fc" font-size="12.5" font-weight="800" text-anchor="middle">1. रास्टर प्रारूप (वर्गाकार पिक्सेल ग्रिड)</text>
            <g transform="translate(65,36)">
              <rect x="0" y="0" width="170" height="120" fill="#091326" stroke="#334155"/>
              <g fill="#38bdf8" opacity="0.75"><rect x="20" y="20" width="24" height="24"/><rect x="44" y="44" width="24" height="24"/><rect x="68" y="68" width="24" height="24"/><rect x="92" y="68" width="24" height="24"/></g>
              <g fill="#10b981" opacity="0.75"><rect x="116" y="20" width="24" height="24"/><rect x="140" y="20" width="24" height="24"/><rect x="116" y="44" width="24" height="24"/></g>
              <g stroke="#1e2d4d" stroke-width="1"><line x1="20" y1="0" x2="20" y2="120"/><line x1="44" y1="0" x2="44" y2="120"/><line x1="68" y1="0" x2="68" y2="120"/><line x1="92" y1="0" x2="92" y2="120"/><line x1="116" y1="0" x2="116" y2="120"/><line x1="140" y1="0" x2="140" y2="120"/><line x1="0" y1="20" x2="170" y2="20"/><line x1="0" y1="44" x2="170" y2="44"/><line x1="0" y1="68" x2="170" y2="68"/><line x1="0" y1="92" x2="170" y2="92"/></g>
            </g>
            <text x="150" y="176" fill="#cbd5e1" font-size="10.5" text-anchor="middle">उपग्रह चित्रों व तापमान हेतु सर्वोत्तम</text>
          </g>
          <!-- Vector Format -->
          <g transform="translate(356,42)">
            <rect width="300" height="190" rx="10" fill="#0e1b33" stroke="#f59e0b"/>
            <text x="150" y="22" fill="#fcd34d" font-size="12.5" font-weight="800" text-anchor="middle">2. वेक्टर प्रारूप (बिंदु, रेखा, बहुभुज)</text>
            <rect x="65" y="36" width="170" height="120" fill="#091326" stroke="#334155"/>
            <circle cx="92" cy="62" r="5" fill="#f59e0b"/><text x="102" y="65" fill="#fcd34d" font-size="10">बिंदु (शहर/कुआँ)</text>
            <polyline points="78,136 112,102 156,118 210,82" fill="none" stroke="#38bdf8" stroke-width="3"/>
            <text x="115" y="146" fill="#7dd3fc" font-size="10">रेखा (नदी/सड़क)</text>
            <polygon points="168,48 218,54 222,82 174,78" fill="#10b981" opacity="0.55" stroke="#34d399" stroke-width="1.8"/>
            <text x="194" y="68" fill="#fff" font-size="9.5" font-weight="700" text-anchor="middle">बहुभुज</text>
            <text x="150" y="176" fill="#cbd5e1" font-size="10.5" text-anchor="middle">सड़क, नदी व सीमा मानचित्रण हेतु</text>
          </g>
        </svg>`
      }
    ];

    /* ---------- OTHER 4 SUBJECTS VISUALS ---------- */
    case "hist_0": return [
      {
        id: "fig_h1", cat: "इतिहास मानचित्र", badge: "इतिहास मानचित्र 1 • हड़प्पा सभ्यता",
        title: "हड़प्पा सभ्यता के प्रमुख पुरास्थल (हड़प्पा, मोहनजोदड़ो, लोथल, कालीबंगा)",
        caption: "सिंधु घाटी सभ्यता के प्रमुख नगर और मोहनजोदड़ो का विशाल स्नानागार।",
        svg: () => renderIndiaMapSVG({
          zones: [{ x: 132, y: 175, rx: 52, ry: 62, color: "#f59e0b", op: 0.3 }],
          pins: [
            { x: 162, y: 122, label: "हड़प्पा (रावी नदी)", color: "#f59e0b" },
            { x: 102, y: 186, label: "मोहनजोदड़ो (सिंधु)", color: "#ef4444", dx: -6, anchor: "end" },
            { x: 174, y: 152, label: "कालीबंगा (राजस्थान)", color: "#10b981", dx: 10, anchor: "start" },
            { x: 128, y: 268, label: "लोथल (बंदरगाह, गुजरात)", color: "#38bdf8", dy: 16 },
            { x: 196, y: 146, label: "राखीगढ़ी (हरियाणा)", color: "#a78bfa", dy: -12 }
          ],
          legend: [
            { color: "#f59e0b", text: "हड़प्पा संस्कृति क्षेत्र (2600–1900 ई.पू.)" },
            { color: "#38bdf8", text: "लोथल प्राचीन गोदीबाड़ा (बंदरगाह)" }
          ]
        })
      }
    ];

    case "hist_3": return [
      {
        id: "fig_h4", cat: "इतिहास मानचित्र", badge: "इतिहास चित्र 4 • साँची महास्तूप (म.प्र.)",
        title: "साँची के महास्तूप की संरचना (अंड, हर्मिका, यष्टि, छतरी, तोरणद्वार)",
        caption: "मध्य प्रदेश के रायसेन जिले में स्थित विश्व प्रसिद्ध साँची स्तूप का नामांकित स्थापत्य चित्र।",
        svg: () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 260" style="width:100%;height:auto;display:block;border-radius:10px;">
          <rect width="680" height="260" fill="#061022"/>
          <text x="340" y="24" fill="#fcd34d" font-size="14.5" font-weight="800" text-anchor="middle">साँची महास्तूप की संरचना (रायसेन, मध्य प्रदेश)</text>
          <!-- Chatri & Yashti -->
          <line x1="340" y1="42" x2="340" y2="74" stroke="#fcd34d" stroke-width="3"/>
          <ellipse cx="340" cy="46" rx="22" ry="4" fill="#f59e0b"/><ellipse cx="340" cy="54" rx="18" ry="3.5" fill="#f59e0b"/><ellipse cx="340" cy="61" rx="14" ry="3" fill="#f59e0b"/>
          <!-- Harmika -->
          <rect x="314" y="72" width="52" height="20" fill="#1e3a5f" stroke="#38bdf8" stroke-width="2"/>
          <!-- Anda (Dome) -->
          <path d="M210,206 A130,118 0 0,1 470,206 Z" fill="#92400e" stroke="#f59e0b" stroke-width="2.5" opacity="0.88"/>
          <!-- Medhi (Base) & Vedika -->
          <rect x="174" y="206" width="332" height="22" rx="4" fill="#334155" stroke="#94a3b8" stroke-width="2"/>
          <!-- Torana Gate -->
          <g stroke="#fcd34d" stroke-width="4" fill="none">
            <line x1="126" y1="138" x2="126" y2="228"/><line x1="162" y1="138" x2="162" y2="228"/>
            <line x1="114" y1="146" x2="174" y2="146"/><line x1="116" y1="160" x2="172" y2="160"/>
          </g>
          <!-- Labels -->
          <g fill="#f8fafc" font-size="11.5" font-weight="700">
            <text x="415" y="54" fill="#fcd34d">← छतरी व यष्टि (मस्तूल)</text>
            <text x="415" y="84" fill="#7dd3fc">← हर्मिका (देवताओं का निवास)</text>
            <text x="340" y="160" fill="#fff" font-size="14" font-weight="800" text-anchor="middle">अंड (अर्धगोलाकार गुंबद)</text>
            <text x="92" y="128" fill="#6ee7b7" text-anchor="middle">तोरणद्वार</text>
            <text x="340" y="246" fill="#cbd5e1" font-size="11" text-anchor="middle">प्रदक्षिणा पथ एवं वेदिका (संरक्षण: भोपाल की बेगमें)</text>
          </g>
        </svg>`
      }
    ];

    case "hist_7": return [
      {
        id: "fig_h8", cat: "इतिहास मानचित्र", badge: "इतिहास मानचित्र 8 • 1857 का विद्रोह",
        title: "1857 के प्रथम स्वतंत्रता संग्राम के प्रमुख केंद्र (भारत मानचित्र)",
        caption: "मेरठ (प्रारंभ), दिल्ली (बहादुरशाह जफर), कानपुर (नाना साहेब), झांसी (रानी लक्ष्मीबाई), लखनऊ (बेगम हजरत महल), आरा बिहार (कुँवर सिंह)।",
        svg: () => renderIndiaMapSVG({
          pins: [
            { x: 242, y: 150, label: "मेरठ (10 मई 1857)", color: "#ef4444", dy: -12 },
            { x: 230, y: 162, label: "दिल्ली", color: "#f59e0b", dx: -10, anchor: "end" },
            { x: 274, y: 214, label: "झांसी (रानी लक्ष्मीबाई)", color: "#ef4444", dx: -10, anchor: "end" },
            { x: 294, y: 196, label: "कानपुर / लखनऊ", color: "#38bdf8", dy: -12 },
            { x: 356, y: 210, label: "आरा बिहार (कुँवर सिंह)", color: "#10b981", dy: 16 }
          ],
          legend: [
            { color: "#ef4444", text: "1857 की क्रांति के प्रमुख केंद्र" }
          ]
        })
      }
    ];

    case "pol_0": return [
      {
        id: "fig_p1", cat: "राजनीति मानचित्र", badge: "राजनीति मानचित्र 1 • शीत युद्ध",
        title: "शीत युद्ध का दो-ध्रुवीय विश्व (अमेरिका/NATO बनाम सोवियत संघ/वारसॉ)",
        caption: "1945–1991 के बीच विश्व की दोनों महाशक्तियाँ तथा बर्लिन की दीवार (1989 में गिरी)।",
        svg: () => renderWorldMapSVG({
          zones: [
            { x: 145, y: 105, rx: 58, ry: 30, color: "#38bdf8", op: 0.35 },
            { x: 525, y: 74, rx: 95, ry: 28, color: "#ef4444", op: 0.35 }
          ],
          pins: [
            { x: 145, y: 105, label: "अमेरिका (पूंजीवादी / NATO)", color: "#38bdf8" },
            { x: 525, y: 74, label: "सोवियत संघ (साम्यवादी / वारसॉ)", color: "#ef4444" },
            { x: 374, y: 76, label: "बर्लिन की दीवार", color: "#f59e0b", dy: 16 },
            { x: 540, y: 162, label: "भारत (गुटनिरपेक्ष / NAM)", color: "#10b981", dy: 16 }
          ],
          legend: [
            { color: "#38bdf8", text: "पश्चिमी गुट (NATO - 1949)" },
            { color: "#ef4444", text: "पूर्वी गुट (वारसॉ - 1955)" },
            { color: "#10b981", text: "गुटनिरपेक्ष आंदोलन (NAM)" }
          ]
        })
      }
    ];

    case "pol_3": return [
      {
        id: "fig_p4", cat: "राजनीति मानचित्र", badge: "राजनीति चित्र 4 • संयुक्त राष्ट्र संघ (UNO)",
        title: "संयुक्त राष्ट्र संघ (UNO — 24 अक्टूबर 1945) के 6 मुख्य अंग",
        caption: "सुरक्षा परिषद के 5 स्थायी वीटो-धारक देश (USA, रूस, ब्रिटेन, फ्रांस, चीन) एवं UNO के सभी 6 अंग।",
        svg: () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 240" style="width:100%;height:auto;display:block;border-radius:10px;">
          <rect width="680" height="240" fill="#061022"/>
          <rect x="170" y="14" width="340" height="40" rx="10" fill="#132b52" stroke="#38bdf8" stroke-width="2"/>
          <text x="340" y="39" fill="#7dd3fc" font-size="14" font-weight="800" text-anchor="middle">🌐 संयुक्त राष्ट्र संघ (UNO • मुख्यालय: न्यूयॉर्क)</text>
          <g font-size="11.5" font-weight="700" text-anchor="middle">
            <rect x="20" y="72" width="204" height="58" rx="10" fill="#0f1d38" stroke="#38bdf8"/><text x="122" y="96" fill="#fff">1. महासभा (General Assembly)</text><text x="122" y="114" fill="#94a3b8" font-size="10">विश्व की संसद (193 देश)</text>
            <rect x="238" y="72" width="204" height="58" rx="10" fill="#1b1838" stroke="#f59e0b" stroke-width="2"/><text x="340" y="96" fill="#fcd34d">2. सुरक्षा परिषद (15 सदस्य)</text><text x="340" y="114" fill="#cbd5e1" font-size="10">5 स्थायी (वीटो) + 10 अस्थायी</text>
            <rect x="456" y="72" width="204" height="58" rx="10" fill="#0f1d38" stroke="#10b981"/><text x="558" y="96" fill="#fff">3. अंतर्राष्ट्रीय न्यायालय</text><text x="558" y="114" fill="#94a3b8" font-size="10">मुख्यालय: द हेग (नीदरलैंड)</text>
            <rect x="20" y="144" width="204" height="48" rx="10" fill="#0f1d38" stroke="#a78bfa"/><text x="122" y="172" fill="#fff">4. आर्थिक व सामाजिक परिषद</text>
            <rect x="238" y="144" width="204" height="48" rx="10" fill="#0f1d38" stroke="#38bdf8"/><text x="340" y="172" fill="#fff">5. सचिवालय (महासचिव)</text>
            <rect x="456" y="144" width="204" height="48" rx="10" fill="#0f1d38" stroke="#64748b"/><text x="558" y="172" fill="#fff">6. न्यासिता परिषद (1994 से स्थगित)</text>
          </g>
          <text x="340" y="220" fill="#6ee7b7" font-size="11.5" font-weight="700" text-anchor="middle">5 स्थायी वीटो देश: अमेरिका (USA), रूस, ब्रिटेन (UK), फ्रांस और चीन</text>
        </svg>`
      }
    ];

    case "eng_2": return [
      {
        id: "fig_e3", cat: "अन्य विषय चित्र", badge: "English Visual Chart • 5 Poems",
        title: "Flamingo Poetry — All 5 Central Ideas Quick Visual Map",
        caption: "Exam-ready 1-glance summary card of all 5 poems & poets for guaranteed 3-mark MP Board question.",
        svg: () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 700 240" style="width:100%;height:auto;display:block;border-radius:10px;">
          <rect width="700" height="240" fill="#061022"/>
          <text x="350" y="24" fill="#fcd34d" font-size="14" font-weight="800" text-anchor="middle">Flamingo Class 12 — All 5 Poems &amp; Central Ideas</text>
          <g font-size="11" text-anchor="middle">
            <rect x="16" y="42" width="126" height="178" rx="10" fill="#0f1d38" stroke="#f472b6"/><text x="79" y="68" fill="#f9a8d4" font-weight="800">1. My Mother</text><text x="79" y="84" fill="#f9a8d4" font-weight="800">at Sixty-Six</text><text x="79" y="108" fill="#fcd34d" font-size="10">Kamala Das</text><text x="79" y="136" fill="#cbd5e1" font-size="10">Ageing &amp; fear</text><text x="79" y="152" fill="#cbd5e1" font-size="10">of separation;</text><text x="79" y="168" fill="#cbd5e1" font-size="10">brave smile</text>
            <rect x="152" y="42" width="126" height="178" rx="10" fill="#0f1d38" stroke="#38bdf8"/><text x="215" y="74" fill="#7dd3fc" font-weight="800">2. Keeping Quiet</text><text x="215" y="108" fill="#fcd34d" font-size="10">Pablo Neruda</text><text x="215" y="136" fill="#cbd5e1" font-size="10">12 sec silence,</text><text x="215" y="152" fill="#cbd5e1" font-size="10">introspection,</text><text x="215" y="168" fill="#cbd5e1" font-size="10">peace &amp; unity</text>
            <rect x="288" y="42" width="126" height="178" rx="10" fill="#0f1d38" stroke="#10b981"/><text x="351" y="68" fill="#6ee7b7" font-weight="800">3. A Thing of</text><text x="351" y="84" fill="#6ee7b7" font-weight="800">Beauty</text><text x="351" y="108" fill="#fcd34d" font-size="10">John Keats</text><text x="351" y="136" fill="#cbd5e1" font-size="10">Eternal joy of</text><text x="351" y="152" fill="#cbd5e1" font-size="10">nature removes</text><text x="351" y="168" fill="#cbd5e1" font-size="10">all gloom</text>
            <rect x="424" y="42" width="126" height="178" rx="10" fill="#0f1d38" stroke="#f59e0b"/><text x="487" y="68" fill="#fcd34d" font-weight="800">4. A Roadside</text><text x="487" y="84" fill="#fcd34d" font-weight="800">Stand</text><text x="487" y="108" fill="#7dd3fc" font-size="10">Robert Frost</text><text x="487" y="136" fill="#cbd5e1" font-size="10">Plight of poor</text><text x="487" y="152" fill="#cbd5e1" font-size="10">rural folk vs</text><text x="487" y="168" fill="#cbd5e1" font-size="10">city apathy</text>
            <rect x="560" y="42" width="126" height="178" rx="10" fill="#0f1d38" stroke="#a78bfa"/><text x="623" y="68" fill="#ddd6fe" font-weight="800">5. Aunt</text><text x="623" y="84" fill="#ddd6fe" font-weight="800">Jennifer's Tigers</text><text x="623" y="108" fill="#fcd34d" font-size="10">Adrienne Rich</text><text x="623" y="136" fill="#cbd5e1" font-size="10">Women's quest</text><text x="623" y="152" fill="#cbd5e1" font-size="10">for freedom &amp;</text><text x="623" y="168" fill="#cbd5e1" font-size="10">immortal art</text>
          </g>
        </svg>`
      }
    ];

    default: return [];
  }
}

function getAllAtlasFigures() {
  const all = [];
  ["a", "b", "c"].forEach(pid => {
    const part = APP_DATA.geo[pid];
    part.chapters.forEach((c, idx) => {
      const figs = getChapterFigures(c.id);
      figs.forEach(f => all.push(Object.assign({}, f, {
        chapLabel: `${part.title} › अध्याय ${c.no}: ${c.title}`,
        openAction: `openGeoChapter('${pid}', ${idx})`
      })));
    });
  });
  APP_DATA.other_subjects.forEach(sub => {
    sub.chapters.forEach((c, idx) => {
      const figs = getChapterFigures(sub.id + "_" + idx);
      figs.forEach(f => all.push(Object.assign({}, f, {
        chapLabel: `${sub.name} › ${c.title}`,
        openAction: `openOtherChap('${sub.id}', ${idx})`
      })));
    });
  });
  return all;
}

/* Registry for zoomable lightbox */
let ACTIVE_FIGURE_CACHE = {};

function renderFigureCardHTML(fig) {
  const svgStr = typeof fig.svg === "function" ? fig.svg() : fig.svg;
  ACTIVE_FIGURE_CACHE[fig.id] = { title: fig.title, caption: fig.caption, badge: fig.badge, svg: svgStr };
  return `
    <div class="fig-card">
      <div class="flex-between mb-12">
        <span class="badge badge-amber">${esc(fig.badge)}</span>
        <div class="flex-row">
          <button type="button" class="btn" style="padding:5px 10px;font-size:12px;" onclick="openFigureZoom('${fig.id}')">🔍 बड़ा देखें (Zoom)</button>
          <button type="button" class="btn btn-primary" style="padding:5px 10px;font-size:12px;" onclick="downloadFigurePNG('${fig.id}')">⬇️ PNG सेव</button>
        </div>
      </div>
      <div class="fig-title">${esc(fig.title)}</div>
      <div class="fig-stage" onclick="openFigureZoom('${fig.id}')" title="बड़ा देखने के लिए टैप करें">
        ${svgStr}
      </div>
      <div class="fig-caption">📌 ${esc(fig.caption)}</div>
    </div>
  `;
}

function openFigureZoom(figId) {
  const f = ACTIVE_FIGURE_CACHE[figId];
  if (!f) return;
  const box = document.getElementById("figureZoomBox");
  box.innerHTML = `
    <div class="flex-between mb-12" style="border-bottom:1px solid var(--border);padding-bottom:10px;">
      <div>
        <span class="badge badge-amber">${esc(f.badge)}</span>
        <div style="font-size:16px;font-weight:800;color:#fff;margin-top:4px;">${esc(f.title)}</div>
      </div>
      <div class="flex-row">
        <button type="button" class="btn btn-green" onclick="downloadFigurePNG('${figId}')">⬇️ PNG डाउनलोड</button>
        <button type="button" class="btn" onclick="closeFigureZoom()">✕ बंद करें</button>
      </div>
    </div>
    <div style="background:#050a16;border:1px solid var(--border);border-radius:12px;padding:8px;overflow:auto;">
      ${f.svg}
    </div>
    <div style="font-size:13px;color:#cbd5e1;margin-top:10px;">📌 ${esc(f.caption)}</div>
  `;
  document.getElementById("figureZoomModal").classList.add("open");
}

function closeFigureZoom() {
  document.getElementById("figureZoomModal").classList.remove("open");
}

function downloadFigurePNG(figId) {
  const f = ACTIVE_FIGURE_CACHE[figId];
  if (!f) return;
  const svgBlob = new Blob([f.svg], { type: "image/svg+xml;charset=utf-8" });
  const url = URL.createObjectURL(svgBlob);
  const img = new Image();
  img.onload = function() {
    const cv = document.createElement("canvas");
    cv.width = 1200;
    cv.height = Math.round(1200 * (img.height / (img.width || 1))) || 700;
    const ctx = cv.getContext("2d");
    ctx.fillStyle = "#061022";
    ctx.fillRect(0, 0, cv.width, cv.height);
    ctx.drawImage(img, 0, 0, cv.width, cv.height);
    URL.revokeObjectURL(url);
    const link = document.createElement("a");
    link.download = `AASHENEE_${figId}.png`;
    link.href = cv.toDataURL("image/png");
    link.click();
  };
  img.src = url;
}

/* User's own book page / photo uploader inside any chapter! */
function handleChapterPhotoUpload(chapId, ev) {
  const file = ev.target.files && ev.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(e) {
    if (!state.chapterPhotos) state.chapterPhotos = {};
    if (!Array.isArray(state.chapterPhotos[chapId])) state.chapterPhotos[chapId] = [];
    const cap = prompt("इस फोटो/चित्र का नाम लिखें (जैसे: पेज 12 मानचित्र):", "मेरी किताब का चित्र " + (state.chapterPhotos[chapId].length + 1)) || "मेरी किताब का चित्र";
    state.chapterPhotos[chapId].push({ id: "up_" + Date.now(), caption: cap, dataUrl: e.target.result });
    saveState();
    renderApp();
  };
  reader.readAsDataURL(file);
}

function deleteChapterPhoto(chapId, photoIdx) {
  if (!confirm("क्या आप इस जोड़े गए फोटो को हटाना चाहती/चाहते हैं?")) return;
  if (state.chapterPhotos && Array.isArray(state.chapterPhotos[chapId])) {
    state.chapterPhotos[chapId].splice(photoIdx, 1);
    saveState();
    renderApp();
  }
}

function renderChapterCustomPhotos(chapId) {
  const photos = (state.chapterPhotos && state.chapterPhotos[chapId]) || [];
  return `
    <div class="card mt-12" style="border-color:rgba(56,189,248,0.35);">
      <div class="flex-between">
        <div>
          <div class="card-title">📷 अपनी असली किताब के पेज / चित्र यहाँ जोड़ें</div>
          <div class="card-desc">यदि आपकी किताब में कोई अतिरिक्त फोटो या मानचित्र है, तो उसकी फोटो खींचकर सीधे इस अध्याय में हमेशा के लिए सेव कर लें।</div>
        </div>
        <label class="btn btn-primary" style="cursor:pointer;">
          ➕ किताब का फोटो जोड़ें
          <input type="file" accept="image/*" style="display:none;" onchange="handleChapterPhotoUpload('${chapId}', event)">
        </label>
      </div>
      ${photos.length ? `
        <div class="grid-cards mt-12">
          ${photos.map((ph, i) => `
            <div class="qa-item" style="margin-bottom:0;">
              <img src="${ph.dataUrl}" alt="${esc(ph.caption)}" style="width:100%;max-height:260px;object-fit:contain;border-radius:8px;background:#050811;cursor:pointer;" onclick="openCustomPhotoZoom('${chapId}', ${i})">
              <div class="flex-between mt-12">
                <strong style="font-size:13px;color:#fcd34d;">${esc(ph.caption)}</strong>
                <button type="button" class="btn btn-danger" style="padding:4px 8px;font-size:11.5px;" onclick="deleteChapterPhoto('${chapId}', ${i})">हटाएँ</button>
              </div>
            </div>
          `).join("")}
        </div>
      ` : ""}
    </div>
  `;
}

function openCustomPhotoZoom(chapId, idx) {
  const photos = (state.chapterPhotos && state.chapterPhotos[chapId]) || [];
  const ph = photos[idx];
  if (!ph) return;
  const box = document.getElementById("figureZoomBox");
  box.innerHTML = `
    <div class="flex-between mb-12" style="border-bottom:1px solid var(--border);padding-bottom:10px;">
      <div style="font-size:16px;font-weight:800;color:#fcd34d;">📷 ${esc(ph.caption)}</div>
      <button type="button" class="btn" onclick="closeFigureZoom()">✕ बंद करें</button>
    </div>
    <img src="${ph.dataUrl}" alt="${esc(ph.caption)}" style="width:100%;max-height:72vh;object-fit:contain;border-radius:10px;background:#050811;">
  `;
  document.getElementById("figureZoomModal").classList.add("open");
}

/* ================= MASTER ATLAS VIEW (ALL MAPS & DIAGRAMS IN ONE PLACE) ================= */
let atlasFilter = "सभी";
const ATLAS_CATS = ["सभी", "विश्व मानचित्र", "भारत मानचित्र", "भूगोल चित्र", "प्रयोगात्मक चार्ट", "इतिहास मानचित्र", "राजनीति मानचित्र", "अन्य विषय चित्र"];
function setAtlasFilter(idx) {
  atlasFilter = ATLAS_CATS[idx] || "सभी";
  renderApp();
}

function viewAtlas() {
  const all = getAllAtlasFigures();
  const list = atlasFilter === "सभी" ? all : all.filter(x => x.cat === atlasFilter);
  return `
    <div class="hero-banner">
      <div class="flex-between">
        <div>
          <span class="badge badge-amber">🗺️ असली पाठ्यपुस्तक एटलस स्टाइल • 2x ज़ूम व PNG डाउनलोड</span>
          <h1 style="margin-top:6px;">🗺️ संपूर्ण मानचित्र एवं चित्र एटलस (${all.length} पुस्तक चित्र व नक्शे)</h1>
        </div>
        <button type="button" class="btn btn-amber" onclick="toggleMapAtlasTheme()">
          ${_mapStyleTheme === 'atlas' ? '🌙 डार्क मैप मोड' : '📖 पुस्तक एटलस मोड'}
        </button>
      </div>
      <p>MP Board कक्षा 12वीं की असली भूगोल किताब जैसे रंगीन एटलस मानचित्र (कर्क रेखा, अक्षांश-देशांतर, राज्य सीमाएँ, नदियाँ और उच्चावच सहित)। किसी भी मानचित्र पर टैप करके बड़ा (Zoom) देखें।</p>
    </div>
    <div class="tabs">
      ${ATLAS_CATS.map((c, idx) => `<button type="button" class="tab-btn ${atlasFilter===c?'active':''}" onclick="setAtlasFilter(${idx})">${esc(c)}</button>`).join("")}
    </div>
    ${list.map(f => `
      <div style="margin-bottom:16px;">
        <div class="flex-between mb-12">
          <span class="badge">${esc(f.chapLabel)}</span>
          <button type="button" class="btn" style="padding:4px 10px;font-size:12px;" onclick="${f.openAction}">📖 अध्याय खोलें</button>
        </div>
        ${renderFigureCardHTML(f)}
      </div>
    `).join("")}
  `;
}



/* ================= PRACTICAL GEOGRAPHY RECORD COPY & ARTS PROJECTS ENGINE ================= */
const PRACTICAL_DATA = {"marking_scheme": [{"part": "1. लिखित प्रयोगात्मक परीक्षा (Written Practical)", "marks": "15 अंक", "detail": "आंकड़ों का प्रक्रमण (माध्य/माध्यिका/बहुलक/मानक विचलन) + आरेख/मानचित्र निर्माण + GIS/कंप्यूटर प्रश्न।"}, {"part": "2. प्रयोगात्मक अभिलेख पुस्तिका (Practical Record Copy)", "marks": "05 अंक", "detail": "दाहिने लाइन वाले पेज पर साफ लिखावट व गणना + बाएँ सादे पेज पर पेंसिल से स्वच्छ आरेख व मानचित्र।"}, {"part": "3. क्षेत्रीय सर्वेक्षण प्रतिवेदन (Field Survey Report)", "marks": "05 अंक", "detail": "अपने गाँव/नगर के भूमि उपयोग या पेयजल सर्वेक्षण की 10 परिवारों की तालिका व निष्कर्ष फाइल।"}, {"part": "4. मौखिक परीक्षा (Viva-Voce)", "marks": "05 अंक", "detail": "बाह्य परीक्षक (Examiner) द्वारा फाइल, सूत्रों, मानचित्र व सर्वेक्षण पर पूछे गए मौखिक प्रश्न।"}], "copy_rules": ["1. प्रैक्टिकल कॉपी के दाहिने (लाइन वाले) पेज पर नीले/काले पेन से: प्रयोग संख्या, दिनांक, उद्देश्य, आवश्यक सामग्री, सिद्धांत/सूत्र, सारणी, गणना और परिणाम साफ अक्षरों में लिखें।", "2. प्रैक्टिकल कॉपी के बाएँ (सादे ड्राइंग) पेज पर केवल शार्प पेंसिल (HB/2B) और स्केल से बॉर्डर खींचकर आरेख, ग्राफ या मानचित्र बनाएँ। ऊपर शीर्षक (Heading) और नीचे मापनी/संकेत (Index/Legend) अवश्य लिखें।", "3. फाइल के पहले पेज पर कवर/परिचय, दूसरे पेज पर प्रमाण-पत्र (Certificate) और तीसरे पेज पर अनुक्रमणिका (Index) जरूर लिखकर शिक्षक के हस्ताक्षर करवाएँ।", "4. दण्ड आरेख व वृत्त आरेख में हल्के पेंसिल रंगों या साफ हैचिंग (रेखा छाया) का प्रयोग करें—स्केच पेन या गीले रंग का उपयोग न करें।", "5. हर गणना के अंत में इकाई (जैसे %, डिग्री °, सेमी, व्यक्ति/वर्ग किमी) लिखना न भूलें।"], "experiments": [{"id": "prac_1", "no": 1, "chapId": "geo_c_1", "chapLabel": "अध्याय 1: आंकड़े — स्रोत और संकलन", "title": "आंकड़ों का सारणीयन एवं आवृत्ति वितरण सारणी (Tally Marks)", "aim": "दिए गए 25 विद्यार्थियों के भूगोल विषय के प्राप्तांकों से अपवर्जी विधि (Exclusive Method) द्वारा आवृत्ति वितरण सारणी (Frequency Distribution Table) तैयार करना।", "materials": "प्रैक्टिकल कॉपी, स्केल, पेंसिल, नीला व काला पेन, रबर।", "theory": "अव्यवस्थित (कच्चे) आंकड़ों को वर्ग अंतरालों (Class Intervals) में बाँटकर टैली चिह्नों (||||) की सहायता से बारंबारता (Frequency) गिनना 'आवृत्ति वितरण सारणी' कहलाता है। अपवर्जी विधि (जैसे 0–10, 10–20) में उच्च सीमा (10) को अगले वर्ग (10–20) में गिना जाता है।", "raw_data": "दिए गए कच्चे आंकड़े (25 विद्यार्थियों के अंक): 12, 24, 35, 18, 42, 27, 31, 8, 15, 22, 38, 45, 29, 14, 33, 25, 19, 41, 28, 36, 9, 21, 34, 17, 26", "table": {"headers": ["क्र.सं.", "वर्ग अंतराल (अंक)", "टैली चिह्न (Tally Marks)", "आवृत्ति (f)", "संचयी आवृत्ति (cf)"], "rows": [["1", "0 – 10", "||", "2", "2"], ["2", "10 – 20", "[||||/] |  (5+1)", "6", "8"], ["3", "20 – 30", "[||||/] |||  (5+3)", "8", "16"], ["4", "30 – 40", "[||||/] |  (5+1)", "6", "22"], ["5", "40 – 50", "|||", "3", "25"], ["योग", "कुल (N)", "—", "N = 25", "—"]]}, "steps": "1. सबसे पहले दिए गए आंकड़ों में न्यूनतम मान (8) और अधिकतम मान (45) की पहचान की गई।\n2. परिसर (Range) = अधिकतम मान − न्यूनतम मान = 45 − 8 = 37।\n3. 10 के वर्ग अंतराल से 5 वर्ग बनाए गए: 0–10, 10–20, 20–30, 30–40, 40–50।\n4. प्रत्येक अंक के सामने उसके वर्ग में एक खड़ी रेखा (|) लगाई गई और हर 5वें चिह्न पर पिछली 4 रेखाओं को काटते हुए तिरछी रेखा खींचकर 5 का बंडल [||||/] बनाया गया।\n5. सभी आवृत्तियों का योग N = 2 + 6 + 8 + 6 + 3 = 25 प्राप्त हुआ, जो कुल विद्यार्थियों की संख्या के बराबर है।", "result": "दिए गए 25 विद्यार्थियों में सर्वाधिक 8 विद्यार्थी '20–30' अंक वर्ग अंतराल में तथा सबसे कम 2 विद्यार्थी '0–10' वर्ग में हैं।", "precautions": ["प्रत्येक कच्चे आंकड़े को गिनने के बाद उस पर हल्का निशान लगा दें ताकि कोई संख्या छूटे या दो बार न गिनी जाए।", "अपवर्जी विधि में वर्ग की उच्च सीमा को हमेशा अगले वर्ग में शामिल करें।", "अंत में सभी आवृत्तियों का योग (Σf) कुल प्रेक्षणों (N) के बराबर अवश्य जाँचें।"], "leftPageGuide": "बाएँ सादे पेज पर पेंसिल से ऊपर 'प्रयोग 1: आवृत्ति आयतचित्र (Histogram)' लिखें और X-अक्ष पर वर्ग अंतराल (0–10 से 40–50) तथा Y-अक्ष पर विद्यार्थियों की संख्या (0 से 10) लेकर सटे हुए स्तंभ बनाएँ।"}, {"id": "prac_2", "no": 2, "chapId": "geo_c_2", "chapLabel": "अध्याय 2: आंकड़ों का प्रक्रमण", "title": "वर्गीकृत आंकड़ों से समांतर माध्य (Mean — X̄) की गणना", "aim": "दिए गए वर्गीकृत आंकड़ों (40 खेतों में प्रति हेक्टेयर गेहूँ उत्पादन) से प्रत्यक्ष विधि (Direct Method) द्वारा समांतर माध्य (Mean) ज्ञात करना।", "materials": "प्रैक्टिकल फाइल, स्केल, पेंसिल, पेन।", "theory": "सभी प्रेक्षणों के योग को उनकी कुल संख्या से भाग देने पर प्राप्त केंद्रीय मान 'समांतर माध्य' (X̄) कहलाता है।\nवर्गीकृत आंकड़ों का प्रत्यक्ष विधि सूत्र:\nX̄ = Σfx / N\nजहाँ x = वर्ग का मध्य बिंदु = (निम्न सीमा + उच्च सीमा) / 2, f = आवृत्ति, N = Σf (कुल आवृत्ति)।", "raw_data": "वर्ग अंतराल (क्विंटल/हे.): 0–10 (f=4), 10–20 (f=8), 20–30 (f=14), 30–40 (f=10), 40–50 (f=4)", "table": {"headers": ["वर्ग अंतराल", "मध्य बिंदु (x)", "आवृत्ति (f)", "गुणनफल (f × x)"], "rows": [["0 – 10", "5", "4", "20"], ["10 – 20", "15", "8", "120"], ["20 – 30", "25", "14", "350"], ["30 – 40", "35", "10", "350"], ["40 – 50", "45", "4", "180"], ["योग", "—", "N = 40", "Σfx = 1020"]]}, "steps": "1. प्रत्येक वर्ग का मध्य बिंदु (x) निकाला गया: (0+10)/2 = 5, (10+20)/2 = 15, इसी प्रकार 25, 35, 45।\n2. प्रत्येक वर्ग की आवृत्ति (f) को मध्य बिंदु (x) से गुणा कर fx ज्ञात किया गया।\n3. सभी गुणनफलों का योग: Σfx = 20 + 120 + 350 + 350 + 180 = 1020।\n4. कुल आवृत्ति: N = 4 + 8 + 14 + 10 + 4 = 40।\n5. सूत्र में मान रखने पर:\n   X̄ = Σfx / N = 1020 / 40 = 25.5 क्विंटल प्रति हेक्टेयर।", "result": "दिए गए 40 खेतों में गेहूँ का औसत (समांतर माध्य) उत्पादन = 25.5 क्विंटल प्रति हेक्टेयर प्राप्त हुआ।", "precautions": ["मध्य बिंदु (x) की गणना सावधानी से करें।", "f × x का गुणा और योग दो बार अवश्य जाँचें।", "परिणाम के साथ सही इकाई लिखें।"], "leftPageGuide": "बाएँ सादे पेज पर X-अक्ष पर मध्य बिंदु (5, 15, 25, 35, 45) व Y-अक्ष पर आवृत्ति (f) लेकर आवृत्ति बहुभुज (Frequency Polygon) बनाएँ और 25.5 पर खड़ी डैश रेखा से 'माध्य X̄ = 25.5' दर्शाएँ।"}, {"id": "prac_3", "no": 3, "chapId": "geo_c_2", "chapLabel": "अध्याय 2: आंकड़ों का प्रक्रमण", "title": "वर्गीकृत आंकड़ों से माध्यिका (Median) एवं बहुलक (Mode) की गणना", "aim": "50 गाँवों की मासिक वर्षा (सेमी) के वर्गीकृत आंकड़ों से माध्यिका (Median — M) तथा बहुलक (Mode — Z) ज्ञात करना।", "materials": "प्रैक्टिकल फाइल, स्केल, पेंसिल, पेन।", "theory": "माध्यिका (Median) क्रमबद्ध आंकड़ों को दो बराबर भागों में बाँटने वाला मध्य मान है।\nसूत्र: M = l + [ (N/2 − c) / f ] × i\nजहाँ l = माध्यिका वर्ग की निम्न सीमा, c = माध्यिका वर्ग से ठीक पहले की संचयी आवृत्ति, f = माध्यिका वर्ग की आवृत्ति, i = वर्ग अंतराल।\n\nबहुलक (Mode) सर्वाधिक आवृत्ति वाला मान है।\nसूत्र: Z = l + [ (f₁ − f₀) / (2f₁ − f₀ − f₂) ] × i", "raw_data": "वर्षा वर्ग (सेमी): 10–20 (f=6), 20–30 (f=10), 30–40 (f=18), 40–50 (f=10), 50–60 (f=6)", "table": {"headers": ["वर्षा वर्ग (सेमी)", "आवृत्ति (f)", "संचयी आवृत्ति (cf)", "टिप्पणी"], "rows": [["10 – 20", "6", "6", "—"], ["20 – 30", "10 (f₀)", "16 (c)", "पूर्व संचयी आवृत्ति c = 16"], ["30 – 40", "18 (f₁)", "34", "माध्यिका एवं बहुलक वर्ग (l = 30)"], ["40 – 50", "10 (f₂)", "44", "—"], ["50 – 60", "6", "50", "—"], ["योग", "N = 50", "—", "N/2 = 25"]]}, "steps": "【भाग A — माध्यिका (Median) की गणना】\n1. कुल आवृत्ति N = 50, अतः N/2 = 50/2 = 25।\n2. संचयी आवृत्ति सारणी में 25 वाँ पद cf = 34 (वर्ग 30–40) में आता है। अतः माध्यिका वर्ग = 30–40।\n3. यहाँ l = 30, c = 16, f = 18, i = 10।\n4. M = 30 + [ (25 − 16) / 18 ] × 10 = 30 + (9 / 18) × 10 = 30 + 5 = 35 सेमी।\n\n【भाग B — बहुलक (Mode) की गणना】\n1. सर्वाधिक आवृत्ति 18 है, अतः बहुलक वर्ग = 30–40।\n2. यहाँ l = 30, f₁ = 18, f₀ = 10, f₂ = 10, i = 10।\n3. Z = 30 + [ (18 − 10) / (2×18 − 10 − 10) ] × 10 = 30 + (8 / 16) × 10 = 30 + 5 = 35 सेमी।", "result": "दिए गए आंकड़ों की माध्यिका (M) = 35 सेमी तथा बहुलक (Z) = 35 सेमी प्राप्त हुई। (चूँकि आंकड़े सममित हैं, अतः माध्यिका और बहुलक समान आए।)", "precautions": ["माध्यिका निकालने से पहले संचयी आवृत्ति (cf) क्रमशः जोड़कर अवश्य बनाएँ।", "सूत्र में 'c' हमेशा माध्यिका वर्ग से ठीक ऊपर वाले वर्ग की संचयी आवृत्ति लें।", "बहुलक में 2f₁ की गणना पहले करें, उसके बाद f₀ और f₂ घटाएँ।"], "leftPageGuide": "बाएँ सादे पेज पर 'से कम संचयी आवृत्ति वक्र (Ogive Curve)' बनाएँ और Y-अक्ष पर N/2 = 25 से क्षैतिज रेखा खींचकर X-अक्ष पर 35 सेमी (माध्यिका) दर्शाएँ।"}, {"id": "prac_4", "no": 4, "chapId": "geo_c_2", "chapLabel": "अध्याय 2: आंकड़ों का प्रक्रमण", "title": "मानक विचलन (Standard Deviation σ) एवं सहसंबंध गुणांक (r)", "aim": "दिए गए आंकड़ों से मानक विचलन (σ) ज्ञात करना तथा वर्षा (X) और फसल उपज (Y) के बीच कार्ल पियर्सन सहसंबंध गुणांक (r) की गणना करना।", "materials": "प्रैक्टिकल फाइल, स्केल, पेंसिल, पेन।", "theory": "1. मानक विचलन (σ): माध्य से विभिन्न पदों के विचलन के वर्गों के औसत का वर्गमूल। सूत्र: σ = √(Σx² / N), जहाँ x = (X − X̄)।\n2. कार्ल पियर्सन सहसंबंध गुणांक (r): दो चरों के बीच संबंध की मात्रा (−1 से +1 के बीच)। सूत्र: r = Σ(dx·dy) / √(Σdx² × Σdy²)।", "raw_data": "भाग 1 (मानक विचलन): 10, 20, 30, 40, 50  |  भाग 2 (सहसंबंध): वर्षा X (सेमी) = 60, 80, 100, 120, 140 तथा उपज Y (क्विंटल) = 12, 15, 20, 25, 28", "table": {"headers": ["क्र.", "वर्षा (X)", "dx = X−100", "dx²", "उपज (Y)", "dy = Y−20", "dy²", "dx × dy"], "rows": [["1", "60", "−40", "1600", "12", "−8", "64", "+320"], ["2", "80", "−20", "400", "15", "−5", "25", "+100"], ["3", "100", "0", "0", "20", "0", "0", "0"], ["4", "120", "+20", "400", "25", "+5", "25", "+100"], ["5", "140", "+40", "1600", "28", "+8", "64", "+320"], ["योग", "ΣX=500", "Σdx=0", "Σdx²=4000", "ΣY=100", "Σdy=0", "Σdy²=178", "Σdxdy=840"]]}, "steps": "【भाग 1 — मानक विचलन (σ) — आंकड़े: 10, 20, 30, 40, 50】\n1. माध्य X̄ = (10+20+30+40+50)/5 = 150/5 = 30।\n2. विचलन x = (X − 30) = −20, −10, 0, +10, +20।\n3. वर्ग x² = 400, 100, 0, 100, 400 → Σx² = 1000।\n4. σ = √(1000 / 5) = √200 = 14.14।\n\n【भाग 2 — कार्ल पियर्सन सहसंबंध (r)】\n1. X̄ = 500/5 = 100 सेमी; Ȳ = 100/5 = 20 क्विंटल।\n2. सारणी से: Σdx·dy = 840, Σdx² = 4000, Σdy² = 178।\n3. r = 840 / √(4000 × 178) = 840 / √712000 = 840 / 843.80 = +0.995 (लगभग +1.0)।", "result": "मानक विचलन σ = 14.14 तथा वर्षा और फसल उपज के बीच सहसंबंध गुणांक r = +0.995 (उच्च धनात्मक सहसंबंध) प्राप्त हुआ। अर्थात वर्षा बढ़ने पर फसल उपज भी बढ़ती है।", "precautions": ["ऋणात्मक संख्या (−) का वर्ग हमेशा धनात्मक (+) लिखें।", "dx और dy के गुणनफल में चिह्नों (− × − = +) का विशेष ध्यान रखें।", "सहसंबंध गुणांक (r) का मान कभी भी +1 से अधिक या −1 से कम नहीं आना चाहिए।"], "leftPageGuide": "बाएँ सादे पेज पर प्रकीर्ण आरेख (Scatter Diagram) बनाएँ—X-अक्ष पर वर्षा (60 से 140 सेमी) और Y-अक्ष पर उपज (12 से 28 क्विंटल) के 5 बिंदु अंकित कर बढ़ती हुई सीधी प्रवृत्ति रेखा खींचें।"}, {"id": "prac_5", "no": 5, "chapId": "geo_c_3", "chapLabel": "अध्याय 3: आंकड़ों का आलेखी निरूपण", "title": "सरल दण्ड आरेख (Simple Bar) एवं बहुदण्ड आरेख (Multiple Bar Diagram)", "aim": "भारत के 5 प्रमुख राज्यों की साक्षरता दर (पुरुष व महिला — 2011 जनगणना) को बहुदण्ड आरेख (Multiple Bar Diagram) द्वारा प्रदर्शित करना।", "materials": "प्रैक्टिकल फाइल, ग्राफ/सादा ड्राइंग पेज, स्केल, पेंसिल, दो अलग-अलग पेंसिल रंग।", "theory": "जब किसी स्थान या वर्ष के दो या दो से अधिक आंकड़ों (जैसे पुरुष और महिला साक्षरता) की एक साथ तुलना करनी हो, तो उन्हें आपस में सटे हुए बराबर चौड़ाई के दण्डों से दर्शाया जाता है। इसे 'बहुदण्ड आरेख' कहते हैं। दण्ड की ऊँचाई मान के अनुपात में होती है।", "raw_data": "5 राज्यों की साक्षरता दर (2011 %): केरल (पुरुष 96%, महिला 92%), हिमाचल (पुरुष 89%, महिला 76%), महाराष्ट्र (पुरुष 88%, महिला 75%), मध्य प्रदेश (पुरुष 79%, महिला 59%), बिहार (पुरुष 71%, महिला 52%)।", "table": {"headers": ["क्र.सं.", "राज्य का नाम", "पुरुष साक्षरता (%)", "महिला साक्षरता (%)", "दण्ड ऊँचाई (मापनी: 1 सेमी = 20%)"], "rows": [["1", "केरल", "96%", "92%", "4.8 सेमी | 4.6 सेमी"], ["2", "हिमाचल प्रदेश", "89%", "76%", "4.45 सेमी | 3.8 सेमी"], ["3", "महाराष्ट्र", "88%", "75%", "4.4 सेमी | 3.75 सेमी"], ["4", "मध्य प्रदेश", "79%", "59%", "3.95 सेमी | 2.95 सेमी"], ["5", "बिहार", "71%", "52%", "3.55 सेमी | 2.6 सेमी"]]}, "steps": "1. ड्राइंग पेज पर चारों ओर 1.5 सेमी का स्वच्छ बॉर्डर खींचा गया।\n2. उपयुक्त मापनी (Scale) चुनी गई: Y-अक्ष पर 1 सेमी = 20% साक्षरता (0% से 100% तक 5 सेमी)।\n3. X-अक्ष पर समान दूरी छोड़कर पाँचों राज्यों के लिए 1–1 सेमी चौड़ाई के दो सटे हुए स्तंभ बनाए गए।\n4. पुरुष साक्षरता स्तंभ में नीली छाया और महिला साक्षरता स्तंभ में सुनहरी/गुलाबी छाया भरी गई।\n5. दाईं ओर ऊपर स्पष्ट संकेत (Index/Legend) और शीर्षक लिखा गया।", "result": "बहुदण्ड आरेख से स्पष्ट है कि केरल में पुरुष व महिला साक्षरता दोनों सर्वाधिक और लगभग बराबर हैं, जबकि मध्य प्रदेश व बिहार में महिला साक्षरता बढ़ाने की अधिक आवश्यकता है।", "precautions": ["सभी दण्डों की चौड़ाई और राज्यों के बीच का अंतर बिल्कुल बराबर रखें।", "Y-अक्ष की शुरुआत हमेशा शून्य (0) से ही करें।", "संकेत (Index) में वही रंग/छाया दिखाएँ जो दण्डों में भरी गई है।"], "leftPageGuide": "बाएँ सादे पेज पर नीचे दिए गए 'बहुदण्ड आरेख' को देखकर पेंसिल व स्केल से साफ-सुथरा बनाएँ (मापनी 1 सेमी = 20% लिखना न भूलें)।"}, {"id": "prac_6", "no": 6, "chapId": "geo_c_3", "chapLabel": "अध्याय 3: आंकड़ों का आलेखी निरूपण", "title": "वृत्त आरेख (Pie Diagram — 360° कोण गणना एवं निर्माण)", "aim": "भारत के सामान्य भूमि उपयोग के प्रतिशत आंकड़ों को वृत्त आरेख (Pie Diagram) द्वारा प्रदर्शित करना।", "materials": "प्रैक्टिकल फाइल, परकार (Compass), चाँदा (Protractor), स्केल, पेंसिल व रंगीन पेंसिलें।", "theory": "वृत्त के केंद्र पर कुल कोण 360° होता है जो 100% को दर्शाता है। अतः 1% = 360° / 100 = 3.6°।\nसूत्र: प्रत्येक वर्ग का केंद्रीय कोण (डिग्री) = प्रतिशत मान × 3.6°।\nकोणों को घड़ी की सुई की दिशा (Clockwise) में चाँदे से मापकर त्रिज्यखंड बनाए जाते हैं।", "raw_data": "भूमि उपयोग (%): निवल बोया गया क्षेत्र 45%, वन क्षेत्र 25%, गैर-कृषि भूमि 15%, परती भूमि 10%, चारागाह 5%।", "table": {"headers": ["क्र.सं.", "भूमि उपयोग श्रेणी", "प्रतिशत (%)", "कोण गणना (% × 3.6°)", "संचयी कोण (चाँदे हेतु)"], "rows": [["1", "निवल बोया गया क्षेत्र", "45%", "45 × 3.6° = 162°", "0° से 162°"], ["2", "वन क्षेत्र", "25%", "25 × 3.6° = 90°", "162° से 252°"], ["3", "गैर-कृषि भूमि", "15%", "15 × 3.6° = 54°", "252° से 306°"], ["4", "परती भूमि", "10%", "10 × 3.6° = 36°", "306° से 342°"], ["5", "स्थायी चारागाह", "5%", "5 × 3.6° = 18°", "342° से 360°"], ["योग", "कुल भूमि उपयोग", "100%", "360°", "पूर्ण वृत्त"]]}, "steps": "1. सबसे पहले सभी प्रतिशत आंकड़ों को घटते क्रम (45%, 25%, 15%, 10%, 5%) में लिखा गया।\n2. प्रत्येक प्रतिशत को 3.6° से गुणा करके केंद्रीय कोण निकाले गए जिनका कुल योग 360° हुआ।\n3. बाएँ सादे पेज के मध्य में परकार से 4 सेमी त्रिज्या का एक वृत्त खींचा गया और केंद्र से ऊपर की ओर (12 बजे की दिशा में) एक प्रारंभिक त्रिज्या खींची गई।\n4. चाँदे की सहायता से घड़ी की दिशा में क्रमशः 162°, 90°, 54°, 36° और 18° के त्रिज्यखंड काटे गए।\n5. प्रत्येक खंड में अलग-अलग छाया/रंग भरकर नीचे स्पष्ट संकेत (Index) बनाया गया।", "result": "वृत्त आरेख से स्पष्ट होता है कि भारत की कुल भूमि का सबसे बड़ा भाग (45% — 162°) कृषि (निवल बोया गया क्षेत्र) में तथा 25% भाग वनों के अधीन है।", "precautions": ["सभी कोणों का योग ठीक 360° होना अनिवार्य है।", "वृत्त की त्रिज्या न बहुत छोटी हो न बहुत बड़ी (3.5 से 4.5 सेमी उत्तम है)।", "चाँदे का केंद्र बिंदु ठीक वृत्त के केंद्र पर रखें।"], "leftPageGuide": "बाएँ सादे पेज पर परकार से 4 सेमी त्रिज्या का वृत्त बनाकर नीचे दिखाए गए चित्र के अनुसार 162°, 90°, 54°, 36° और 18° के 5 खंड बनाएँ।"}, {"id": "prac_7", "no": 7, "chapId": "geo_c_3", "chapLabel": "अध्याय 3: आंकड़ों का आलेखी निरूपण", "title": "बिंदु मानचित्र (Dot Map) एवं वर्णमात्री मानचित्र (Choropleth Map)", "aim": "भारत के विभिन्न राज्यों के जनसंख्या घनत्व (2011) को वर्णमात्री मानचित्र (Choropleth Map) द्वारा प्रदर्शित करने की विधि समझना एवं बनाना।", "materials": "भारत का रूपरेखा मानचित्र (Outline Map), स्केल, पेंसिल (HB व 2B), प्रैक्टिकल कॉपी।", "theory": "वर्णमात्री (Choropleth) मानचित्र में प्रशासनिक इकाइयों (राज्यों/जिलों) के औसत आंकड़ों (जैसे जनसंख्या घनत्व, साक्षरता या लिंग अनुपात) को हल्के से गहरे रंग या सघन से विरल रेखा छाया (Shading) द्वारा दर्शाया जाता है। अधिक मान वाले क्षेत्र में सबसे गहरी छाया और कम मान वाले क्षेत्र में सबसे हल्की छाया भरी जाती है।", "raw_data": "जनसंख्या घनत्व वर्ग (व्यक्ति/वर्ग किमी — 2011): अति उच्च (800+: बिहार 1106, प. बंगाल 1028, केरल 860, उ.प्र. 829), उच्च (401–800: तमिलनाडु, पंजाब, हरियाणा), मध्यम (201–400: म.प्र. 236, महाराष्ट्र 365, गुजरात 308), निम्न (200 से कम: राजस्थान 200, छत्तीसगढ़ 189, अरुणाचल 17)।", "table": {"headers": ["क्र.सं.", "जनसंख्या घनत्व वर्ग (व्यक्ति/वर्ग किमी)", "छाया का प्रकार (Shading)", "प्रमुख उदाहरण राज्य"], "rows": [["1", "800 से अधिक (अति सघन)", "अति गहरी जालीदार छाया (Cross-Hatch)", "बिहार, प. बंगाल, केरल, उत्तर प्रदेश"], ["2", "401 – 800 (सघन)", "घनी तिरछी रेखाएँ (Close Diagonal)", "पंजाब, हरियाणा, तमिलनाडु, झारखंड"], ["3", "201 – 400 (मध्यम)", "दूर-दूर खड़ी/तिरछी रेखाएँ", "मध्य प्रदेश, महाराष्ट्र, गुजरात, कर्नाटक"], ["4", "200 से कम (विरल)", "हल्के बिंदु (Light Dots)", "राजस्थान, छत्तीसगढ़, उत्तराखंड, अरुणाचल"]]}, "steps": "1. दिए गए राज्यों के जनसंख्या घनत्व को आरोही/अवरोही क्रम में व्यवस्थित कर 4 स्पष्ट वर्ग बनाए गए।\n2. भारत के रूपरेखा मानचित्र पर पेंसिल से प्रत्येक वर्ग के लिए तय छाया क्रमबद्ध रूप से भरी गई (अधिक घनत्व = अधिक गहरी छाया)।\n3. मानचित्र के नीचे दाईं ओर 'संकेत तालिका' (Index) में चारों छाया बॉक्स और उनके मान लिखे गए।\n4. ऊपर मुख्य शीर्षक 'भारत: जनसंख्या घनत्व (वर्णमात्री मानचित्र)' और उत्तर दिशा तीर (N) अंकित किया गया।", "result": "वर्णमात्री मानचित्र से स्पष्ट होता है कि उत्तरी गंगा मैदान व केरल में जनसंख्या घनत्व सर्वाधिक है, जबकि पर्वतीय व मरुस्थलीय राज्यों में घनत्व बहुत कम है।", "precautions": ["छाया हमेशा हल्के से गहरे के एक ही तार्किक क्रम में चुनें।", "रेखाएँ खींचने के लिए हमेशा स्केल का उपयोग करें ताकि मानचित्र साफ दिखे।", "राज्यों की सीमाओं से बाहर छाया न निकलने दें।"], "leftPageGuide": "बाएँ सादे पेज पर भारत का रूपरेखा मानचित्र चिपकाकर (या पेंसिल से बनाकर) नीचे दिखाए गए 4-स्तरीय छाया बॉक्स और मानचित्र के अनुसार वर्णमात्री छाया भरें।"}, {"id": "prac_8", "no": 8, "chapId": "geo_c_3", "chapLabel": "अध्याय 3: आंकड़ों का आलेखी निरूपण", "title": "सममान रेखा मानचित्र (Isopleth Map — समताप, समदाब, समवर्षा, समोच्च)", "aim": "अंतर्वेशन विधि (Interpolation Method) द्वारा दिए गए स्थानिक बिंदुओं से समवर्षा रेखा (Isohyet) एवं समोच्च रेखा (Contour) मानचित्र बनाना।", "materials": "ट्रेसिंग/ड्राइंग पेज, स्केल, पेंसिल, रबर, प्रैक्टिकल कॉपी।", "theory": "समान भौगोलिक मान (तापमान, वायुदाब, वर्षा या ऊँचाई) वाले स्थानों को मिलाने वाली काल्पनिक वक्र रेखाओं को 'सममान रेखाएँ' (Isopleths) कहते हैं। ये रेखाएँ कभी एक-दूसरे को काटती नहीं हैं। यदि रेखाएँ पास-पास हों तो तीव्र ढाल/परिवर्तन और दूर-दूर हों तो मंद ढाल दर्शाती हैं।", "raw_data": "चार प्रमुख सममान रेखाएँ: समताप (Isotherm — तापमान), समदाब (Isobar — वायुदाब), समवर्षा (Isohyet — वर्षा), समोच्च (Contour — समुद्र तल से ऊँचाई)।", "table": {"headers": ["क्र.सं.", "सममान रेखा (हिंदी)", "अंग्रेजी नाम", "समान मान का तत्व", "मापन इकाई"], "rows": [["1", "समताप रेखा", "Isotherm", "समान तापमान वाले स्थान", "डिग्री सेल्सियस (°C)"], ["2", "समदाब रेखा", "Isobar", "समान वायुमंडलीय दाब वाले स्थान", "मिलीबार (mb)"], ["3", "समवर्षा रेखा", "Isohyet", "समान वार्षिक वर्षा वाले स्थान", "सेंटीमीटर / मिमी"], ["4", "समोच्च रेखा", "Contour", "समुद्र तल से समान ऊँचाई वाले स्थान", "मीटर (m)"], ["5", "समकाल रेखा", "Isochrone", "समान यात्रा समय वाले स्थान", "घंटे / मिनट"]]}, "steps": "1. मानचित्र पर सभी प्रेक्षण केंद्रों के स्थान और उनके मान (जैसे वर्षा सेमी में या ऊँचाई मीटर में) अंकित किए गए।\n2. उपयुक्त अंतराल तय किया गया (जैसे 100 मी, 200 मी, 300 मी, 400 मी)।\n3. अंतर्वेशन (Interpolation) द्वारा दो बिंदुओं के बीच आवश्यक मान की सही स्थिति ज्ञात की गई।\n4. समान मान के सभी बिंदुओं को पेंसिल से मुक्त-हस्त (Free-hand) चिकनी वक्र रेखाओं से जोड़ा गया।\n5. प्रत्येक रेखा के बीच या किनारे पर उसका मान (जैसे 100m, 200m) साफ लिखा गया।", "result": "सममान रेखा मानचित्र सतत भौगोलिक तत्वों (वर्षा, तापमान, ऊँचाई) के क्रमिक परिवर्तन को बिना प्रशासनिक सीमाओं के अत्यंत सटीकता से दर्शाता है।", "precautions": ["सममान रेखाएँ कभी भी एक-दूसरे को नहीं काटनी चाहिए।", "रेखाएँ सीधी नोकदार न बनाकर चिकनी वक्र (Smooth Curves) बनाएँ।", "प्रत्येक रेखा पर उसका संख्यात्मक मान अवश्य लिखें।"], "leftPageGuide": "बाएँ सादे पेज पर नीचे दिखाए गए 'शंक्वाकार पहाड़ी के समोच्च रेखा चित्र (100m से 400m)' को पेंसिल से साफ-सुथरा बनाएँ।"}, {"id": "prac_9", "no": 9, "chapId": "geo_c_4", "chapLabel": "अध्याय 4 एवं 6: कंप्यूटर व GIS प्रैक्टिकल", "title": "MS Excel स्प्रेडशीट गणना एवं GIS लेयर ओवरले (Raster व Vector)", "aim": "MS Excel स्प्रेडशीट में भौगोलिक आंकड़ों का योग, माध्य व माध्यिका निकालना तथा GIS (भौगोलिक सूचना तंत्र) में रास्टर व वेक्टर लेयर ओवरले मॉडल समझना।", "materials": "कंप्यूटर (MS Excel सॉफ्टवेयर), प्रैक्टिकल फाइल, स्केल, पेंसिल।", "theory": "कंप्यूटर में MS Excel स्प्रेडशीट द्वारा सेकंडों में त्रुटिरहित सांख्यिकीय गणना और चार्ट बनाए जाते हैं। वहीं GIS (Geographical Information System) स्थानिक आंकड़ों को अलग-अलग परतों (Layers — जैसे सड़क, नदी, वन, बस्ती) के रूप में एक के ऊपर एक रखकर (Overlay) विश्लेषण करता है।", "raw_data": "5 जिलों की वार्षिक वर्षा (सेमी): मंडला (140), बालाघाट (155), जबलपुर (125), भोपाल (115), इंदौर (95)।", "table": {"headers": ["सेल पता", "जिला (Col A)", "वर्षा सेमी (Col B)", "MS Excel में प्रयुक्त सूत्र", "प्राप्त परिणाम"], "rows": [["Row 2", "मंडला", "140", "=SUM(B2:B6)", "कुल योग = 630 सेमी"], ["Row 3", "बालाघाट", "155", "=AVERAGE(B2:B6)", "माध्य = 126 सेमी"], ["Row 4", "जबलपुर", "125", "=MEDIAN(B2:B6)", "माध्यिका = 125 सेमी"], ["Row 5", "भोपाल", "115", "=MAX(B2:B6)", "अधिकतम = 155 सेमी"], ["Row 6", "इंदौर", "95", "=MIN(B2:B6)", "न्यूनतम = 95 सेमी"]]}, "steps": "【भाग 1 — MS Excel प्रयोगात्मक चरण】\n1. कंप्यूटर में MS Excel खोलकर Column A में जिलों के नाम तथा Column B में वर्षा के आंकड़े दर्ज किए गए।\n2. सेल B7 में `=SUM(B2:B6)` लिखकर Enter दबाया गया → कुल योग 630 प्राप्त हुआ।\n3. सेल B8 में `=AVERAGE(B2:B6)` लिखकर औसत वर्षा 126 सेमी तथा B9 में `=MEDIAN(B2:B6)` से माध्यिका 125 सेमी ज्ञात की गई।\n4. Insert → Column Chart पर क्लिक कर रंगीन दण्ड आरेख तैयार किया गया।\n\n【भाग 2 — GIS लेयर ओवरले चरण】\n1. धरातल के विभिन्न लक्षणों को 3 वेक्टर लेयर में बाँटा गया—लेयर 1: बस्तियाँ (बिंदु/Point), लेयर 2: सड़क व नदी (रेखा/Line), लेयर 3: खेत व वन (बहुभुज/Polygon)।\n2. तीनों परतों को अध्यारोपित (Overlay) कर एक संपूर्ण डिजिटल GIS मानचित्र तैयार किया गया।", "result": "MS Excel द्वारा 5 जिलों की औसत वर्षा 126 सेमी अत्यंत तीव्रता व 100% शुद्धता से ज्ञात हुई, तथा GIS लेयर ओवरले से नगर व संसाधन नियोजन की आधुनिक विधि स्पष्ट हुई।", "precautions": ["Excel में प्रत्येक सूत्र की शुरुआत बराबर के चिह्न (=) से अवश्य करें।", "सेल रेंज (जैसे B2:B6) सही से चुनें।", "GIS लेयर चित्र में बिंदु, रेखा और बहुभुज तीनों स्पष्ट रूप से लेबल करें।"], "leftPageGuide": "बाएँ सादे पेज पर नीचे दिखाए गए 'GIS 3-लेयर ओवरले मॉडल (बिंदु + रेखा + बहुभुज → संयुक्त मानचित्र)' का स्वच्छ 3D परत चित्र बनाएँ।"}, {"id": "prac_10", "no": 10, "chapId": "geo_c_5", "chapLabel": "अध्याय 5: क्षेत्रीय सर्वेक्षण (5 अंक अनिवार्य)", "title": "संपूर्ण क्षेत्रीय सर्वेक्षण प्रतिवेदन (Field Survey Report — 5 अंक तैयार फाइल)", "aim": "(नमूना सर्वेक्षण प्रतिवेदन) ग्राम हाथीतारा (तहसील निवास, जिला मंडला, मध्य प्रदेश) में 10 परिवारों का प्रत्यक्ष क्षेत्रीय सर्वेक्षण कर भूमि उपयोग, पेयजल स्रोत, स्वच्छता एवं शिक्षा की स्थिति का अध्ययन करना। (विद्यार्थी चाहें तो अपने गाँव के 10 परिवारों के वास्तविक आंकड़े इसी सारणी प्रारूप में भर सकते हैं।)", "materials": "प्रश्नावली अनुसूची (Schedule), पेन, नोटबुक, गाँव का मानचित्र, प्रैक्टिकल फाइल।", "theory": "क्षेत्रीय सर्वेक्षण प्राथमिक आंकड़े एकत्र करने की प्रत्यक्ष विधि है। इसमें छात्र स्वयं गाँव या मोहल्ले में जाकर परिवार के मुखिया से साक्षात्कार अनुसूची भरते हैं, आंकड़ों का सारणीयन करते हैं और स्थानीय समस्याओं के व्यावहारिक समाधान सुझाते हैं।", "raw_data": "अध्ययन क्षेत्र: ग्राम हाथीतारा, पोस्ट ग्वारा, तहसील निवास, जिला मंडला (म.प्र.) | प्रतिदर्श (Sample): 10 परिवार (कुल सदस्य: 52)।", "table": {"headers": ["क्र.", "परिवार संख्या", "सदस्य", "मुख्य व्यवसाय", "पेयजल स्रोत", "शौचालय", "साक्षर सदस्य"], "rows": [["1", "परिवार 01", "5", "कृषि", "नल-जल योजना", "हाँ", "4"], ["2", "परिवार 02", "6", "कृषि व पशुपालन", "नल-जल योजना", "हाँ", "5"], ["3", "परिवार 03", "4", "मजदूरी / कृषि", "सार्वजनिक हैंडपंप", "हाँ", "3"], ["4", "परिवार 04", "5", "कृषि", "कुआँ", "हाँ", "4"], ["5", "परिवार 05", "6", "दुकान / व्यापार", "नल-जल योजना", "हाँ", "6"], ["6", "परिवार 06", "5", "कृषि", "हैंडपंप", "हाँ", "4"], ["7", "परिवार 07", "7", "कृषि व वनोपज", "कुआँ / हैंडपंप", "हाँ", "5"], ["8", "परिवार 08", "4", "सरकारी/निजी सेवा", "नल-जल योजना", "हाँ", "4"], ["9", "परिवार 09", "5", "कृषि", "हैंडपंप", "हाँ", "3"], ["10", "परिवार 10", "5", "कृषि व पशुपालन", "नल-जल योजना", "हाँ", "4"], ["योग", "10 परिवार", "52", "80% कृषि आधारित", "50% नल-जल, 50% हैंडपंप/कुआँ", "100% हाँ", "42 (80.8%)"]]}, "steps": "【अध्याय 1: प्रस्तावना एवं उद्देश्य】\nग्राम हाथीतारा मंडला जिले की निवास तहसील में स्थित एक सुंदर ग्रामीण बस्ती है। इस सर्वेक्षण का मुख्य उद्देश्य गाँव में परिवारों के व्यवसाय, पेयजल उपलब्धता, स्वच्छता और साक्षरता स्तर का प्रत्यक्ष अध्ययन करना था।\n\n【अध्याय 2: प्रश्नावली के मुख्य प्रश्न (जो पूछे गए)】\n1. परिवार के मुखिया का नाम व कुल सदस्यों की संख्या?\n2. परिवार में शिक्षित (साक्षर) सदस्यों की संख्या?\n3. आजीविका का मुख्य साधन (कृषि / पशुपालन / व्यापार / नौकरी)?\n4. पीने के पानी का मुख्य स्रोत व ग्रीष्मकाल में जल की स्थिति?\n5. घर में शौचालय व कचरा निपटान की व्यवस्था?\n\n【अध्याय 3: आंकड़ों का विश्लेषण】\n• सर्वेक्षित 10 परिवारों में कुल 52 सदस्य हैं (औसत परिवार आकार = 5.2 व्यक्ति)।\n• 80% परिवार मुख्य रूप से कृषि एवं पशुपालन (प्राथमिक क्रिया) पर निर्भर हैं।\n• कुल 52 सदस्यों में 42 सदस्य (80.8%) साक्षर हैं और युवा पीढ़ी 100% विद्यालय जा रही है।\n• सभी घरों में शौचालय (स्वच्छ भारत मिशन) उपलब्ध हैं, किंतु गर्मियों में कुछ हैंडपंपों का जल स्तर नीचे चला जाता है।\n\n【अध्याय 4: प्रमुख सुझाव】\n1. प्रत्येक घर व विद्यालय में छत वर्षा जल संग्रहण (Rainwater Harvesting) और गाँव में चेक-डैम बनाए जाएँ।\n2. किसानों को जैविक खेती, बागवानी और डेयरी उद्योग का प्रशिक्षण दिया जाए।\n3. नियमित नल-जल आपूर्ति व ठोस कचरा खाद गड्ढे (Compost Pit) बनाए जाएँ।", "result": "प्रत्यक्ष क्षेत्रीय सर्वेक्षण से ग्राम हाथीतारा की सामाजिक-आर्थिक स्थिति, 80.8% साक्षरता, कृषि निर्भरता और ग्रीष्मकालीन जल संरक्षण की आवश्यकता का प्रामाणिक विवरण प्राप्त हुआ।", "precautions": ["सर्वेक्षण के दौरान ग्रामीणों से विनम्रता और स्थानीय भाषा में संवाद करें।", "अनुमानित आंकड़े न लिखें, केवल प्रत्यक्ष प्राप्त जानकारी ही सारणी में दर्ज करें।", "रिपोर्ट के अंत में छात्र के हस्ताक्षर और विषय शिक्षक के सत्यापन का स्थान अवश्य छोड़ें।"], "leftPageGuide": "बाएँ सादे पेज पर 'ग्राम भूमि उपयोग व सर्वेक्षण वृत्त आरेख (80% कृषि, 10% व्यापार, 10% सेवा)' अथवा अपने गाँव का साधारण नक्शा (सड़क, विद्यालय, हैंडपंप, खेत दर्शाते हुए) पेंसिल से बनाएँ।"}], "viva_questions": [{"q": "1. प्रयोगात्मक भूगोल (Practical Geography) का मुख्य उद्देश्य क्या है?", "a": "भौगोलिक आंकड़ों का वैज्ञानिक विश्लेषण करना, मानचित्र व आरेख बनाना और क्षेत्रीय सर्वेक्षण द्वारा व्यावहारिक ज्ञान प्राप्त करना।"}, {"q": "2. प्राथमिक आंकड़े और द्वितीयक आंकड़ों में क्या अंतर है?", "a": "प्राथमिक आंकड़े शोधकर्ता स्वयं क्षेत्र में जाकर पहली बार एकत्र करता है (जैसे साक्षात्कार, प्रश्नावली), जबकि द्वितीयक आंकड़े पहले से प्रकाशित सरकारी/गैर-सरकारी रिपोर्ट (जैसे जनगणना) से लिए जाते हैं।"}, {"q": "3. भारत की जनगणना कितने वर्षों के अंतराल पर होती है?", "a": "प्रत्येक 10 वर्ष के अंतराल पर (पहली संपूर्ण जनगणना 1881 में और अंतिम प्रकाशित जनगणना 2011 में हुई)।"}, {"q": "4. केंद्रीय प्रवृत्ति के तीन प्रमुख माप कौन-से हैं?", "a": "1. समांतर माध्य (Mean — X̄), 2. माध्यिका (Median — M), 3. बहुलक (Mode — Z)।"}, {"q": "5. वर्गीकृत आंकड़ों में समांतर माध्य (प्रत्यक्ष विधि) का सूत्र बताइए।", "a": "X̄ = Σfx / N, जहाँ x = वर्ग का मध्य बिंदु, f = आवृत्ति और N = कुल आवृत्ति है।"}, {"q": "6. यदि आंकड़े 5, 8, 12, 8, 15 हैं, तो इनका बहुलक (Mode) क्या होगा?", "a": "8 (क्योंकि 8 सबसे अधिक दो बार आया है)।"}, {"q": "7. अपवर्जी विधि (Exclusive Method) किसे कहते हैं?", "a": "जिस वर्ग अंतराल (जैसे 0–10, 10–20) में उच्च सीमा (10) को उस वर्ग में न गिनकर अगले वर्ग (10–20) में गिना जाता है।"}, {"q": "8. परिसर (Range) का सूत्र क्या है?", "a": "परिसर (Range) = अधिकतम मान (L) − न्यूनतम मान (S)।"}, {"q": "9. सहसंबंध गुणांक (r) का मान किन सीमाओं के बीच होता है?", "a": "सदैव −1 से +1 के बीच (+1 पूर्ण धनात्मक, −1 पूर्ण ऋणात्मक, 0 सहसंबंध का अभाव)।"}, {"q": "10. वृत्त आरेख (Pie Diagram) में 1 प्रतिशत कितने डिग्री कोण के बराबर होता है?", "a": "3.6 डिग्री (क्योंकि 360° ÷ 100 = 3.6°)।"}, {"q": "11. यदि किसी फसल का हिस्सा 25% है, तो वृत्त आरेख में उसका कोण कितना होगा?", "a": "25 × 3.6° = 90 डिग्री।"}, {"q": "12. जनसंख्या घनत्व या साक्षरता दर्शाने के लिए कौन-सा विषयगत मानचित्र सबसे अच्छा है?", "a": "वर्णमात्री मानचित्र (Choropleth Map)।"}, {"q": "13. बिंदु मानचित्र (Dot Map) का उपयोग कहाँ किया जाता है?", "a": "जनसंख्या, पशुधन या फसलों के वास्तविक स्थानिक वितरण (कुल संख्या) को दर्शाने के लिए।"}, {"q": "14. समताप, समदाब, समवर्षा और समोच्च रेखाएँ क्या दर्शाती हैं?", "a": "क्रमशः समान तापमान (Isotherm), समान वायुदाब (Isobar), समान वर्षा (Isohyet) और समुद्र तल से समान ऊँचाई (Contour) वाले स्थान।"}, {"q": "15. क्या दो सममान रेखाएँ कभी एक-दूसरे को काट सकती हैं?", "a": "नहीं, क्योंकि एक ही बिंदु पर एक ही समय में दो अलग-अलग ऊँचाई या तापमान नहीं हो सकते।"}, {"q": "16. MS Excel में औसत (माध्य) निकालने का सूत्र क्या है?", "a": "=AVERAGE(सेल रेंज) — जैसे =AVERAGE(B2:B6)।"}, {"q": "17. GIS का पूरा नाम क्या है और इसके 5 घटक कौन-से हैं?", "a": "भौगोलिक सूचना तंत्र (Geographical Information System)। 5 घटक: हार्डवेयर, सॉफ्टवेयर, आंकड़े (डेटा), लोग और प्रक्रम (विधि)।"}, {"q": "18. रास्टर (Raster) और वेक्टर (Vector) डेटा में मुख्य अंतर क्या है?", "a": "रास्टर में वर्गाकार पिक्सेल/ग्रिड होते हैं (उपग्रह चित्र हेतु), जबकि वेक्टर में बिंदु (Point), रेखा (Line) और बहुभुज (Polygon) होते हैं।"}, {"q": "19. आपने क्षेत्रीय सर्वेक्षण किस विषय पर किया और उसमें क्या निष्कर्ष निकला?", "a": "हमने अपने गाँव (हाथीतारा, मंडला) के 10 परिवारों का भूमि उपयोग, पेयजल व साक्षरता सर्वेक्षण किया, जिसमें 80% कृषि निर्भरता, 80.8% साक्षरता और ग्रीष्मकालीन जल संरक्षण की आवश्यकता सामने आई।"}, {"q": "20. प्रश्नावली और साक्षात्कार अनुसूची में क्या अंतर है?", "a": "प्रश्नावली को शिक्षित उत्तरदाता स्वयं भरता है, जबकि साक्षात्कार अनुसूची को सर्वेक्षक प्रश्न पूछकर स्वयं भरता है (ग्रामीण क्षेत्रों के लिए श्रेष्ठ)।"}], "arts_projects": [{"subId": "hist", "subName": "इतिहास प्रोजेक्ट (20 अंक — MP Board)", "icon": "🏛️", "title": "प्रोजेक्ट: हड़प्पा सभ्यता की नगर योजना अथवा साँची के महास्तूप का ऐतिहासिक महत्व", "sections": ["1. मुखपृष्ठ व प्रमाण-पत्र: छात्र का नाम, कक्षा 12वीं (Arts), विद्यालय, विषय इतिहास व प्रोजेक्ट शीर्षक।", "2. प्रस्तावना: मध्य प्रदेश के रायसेन जिले में स्थित साँची महास्तूप (यूनेस्को विश्व धरोहर) का निर्माण मौर्य सम्राट अशोक ने तीसरी शताब्दी ई.पू. में करवाया था।", "3. स्थापत्य विशेषताएँ: अंड (अर्धगोलाकार गुंबद), हर्मिका, यष्टि, छतरी, वेदिका (रेलिंग), प्रदक्षिणा पथ और चारों दिशाओं में बने कलात्मक तोरणद्वार (जातक कथाएँ उत्कीर्ण)।", "4. संरक्षण का इतिहास: भोपाल की बेगमों (शाहजहाँ बेगम व सुल्तान जहाँ बेगम) ने अंग्रेजों व फ्रांसीसियों को प्लास्टर प्रतिकृतियाँ देकर असली तोरणद्वार बचाए और संग्रहालय हेतु धन दिया।", "5. निष्कर्ष एवं संदर्भ ग्रंथ: साँची स्तूप भारतीय बौद्ध कला, अहिंसा व मध्य प्रदेश की गौरवशाली विरासत का जीवंत प्रमाण है। (चित्र: ऐप के एटलस से साँची स्तूप का चित्र देखकर बनाएँ।)"]}, {"subId": "pol", "subName": "राजनीति विज्ञान प्रोजेक्ट (20 अंक — MP Board)", "icon": "⚖️", "title": "प्रोजेक्ट: संयुक्त राष्ट्र संघ (UNO) के अंग व भारत की स्थायी सदस्यता की दावेदारी", "sections": ["1. परिचय: द्वितीय विश्व युद्ध के बाद विश्व शांति हेतु 24 अक्टूबर 1945 को संयुक्त राष्ट्र संघ (मुख्यालय: न्यूयॉर्क) की स्थापना हुई। वर्तमान में इसके 193 सदस्य देश हैं।", "2. UNO के 6 प्रमुख अंग: महासभा, सुरक्षा परिषद (5 स्थायी वीटो देश: USA, रूस, ब्रिटेन, फ्रांस, चीन + 10 अस्थायी), अंतर्राष्ट्रीय न्यायालय (हेग), आर्थिक व सामाजिक परिषद, सचिवालय तथा न्यासिता परिषद।", "3. सुरक्षा परिषद में भारत की स्थायी सदस्यता के तर्क: विश्व की सर्वाधिक आबादी, सबसे बड़ा स्थिर लोकतंत्र, तेजी से बढ़ती अर्थव्यवस्था, UN शांति सेना में अग्रणी योगदान व नियमित बजट हिस्सेदारी।", "4. निष्कर्ष: 21वीं सदी की वास्तविकताओं के अनुरूप सुरक्षा परिषद का लोकतंत्रीकरण आवश्यक है और भारत स्थायी सदस्यता का सबसे योग्य देश है।"]}, {"subId": "hin", "subName": "हिंदी प्रोजेक्ट (20 अंक — MP Board)", "icon": "📖", "title": "प्रोजेक्ट: महादेवी वर्मा का साहित्यिक परिचय एवं 'भक्तिन' रेखाचित्र की सामाजिक समीक्षा", "sections": ["1. जीवन व साहित्यिक परिचय: छायावाद की प्रमुख स्तंभ महादेवी वर्मा ('आधुनिक मीरा') का जन्म 1907 में फर्रुखाबाद (उ.प्र.) में हुआ। प्रमुख रचनाएँ—यामा (ज्ञानपीठ पुरस्कार), नीहार, रश्मि, स्मृति की रेखाएँ, अतीत के चलचित्र।", "2. 'भक्तिन' का चरित्र चित्रण: वास्तविक नाम लक्ष्मीन; संघर्षशील, स्वाभिमानी, कर्मठ, सेवाभावी व स्पष्टवादी ग्रामीण स्त्री जो हर कठिन परिस्थिति में अडिग रही।", "3. सामाजिक संदेश: यह पाठ तत्कालीन समाज में बाल विवाह, विधवा स्त्रियों के प्रति अन्याय और लिंग भेदभाव पर करारा प्रहार करता है।", "4. भाषा-शैली व निष्कर्ष: संस्कृतनिष्ठ खड़ी बोली, चित्रात्मक शैली व संवेदनशील व्यंग्य ने इस रेखाचित्र को हिंदी साहित्य की अमर रचना बनाया है।"]}, {"subId": "eng", "subName": "English Project (20 Marks — MP Board)", "icon": "🔤", "title": "Project: Theme of Courage, Humanity & Mother Tongue in Class XII Flamingo", "sections": ["1. Introduction & Certificate: Student Name, Class XII (Arts), School Name, Subject: English (Flamingo & Vistas).", "2. Importance of Mother Tongue ('The Last Lesson'): Alphonse Daudet shows through M. Hamel and Franz that people realize the true value of their language only when it is taken away.", "3. Conquering Fear ('Deep Water'): William Douglas proves through systematic swimming practice that determination defeats even lifelong terror ('All we have to fear is fear itself').", "4. Empathy & Nature's Beauty ('The Rattrap' & 'A Thing of Beauty'): Edla's kindness transforms a thief, while John Keats reminds us that natural beauty gives eternal peace.", "5. Conclusion: Class XII English literature builds emotional strength, compassion, and respect for freedom and nature."]}], "geo_ab_practicals": {"geo_a_1": "अपनी कॉपी में 'नव-निश्चयवाद का ट्रैफिक सिग्नल मॉडल' बनाएँ तथा पर्यावरणीय निश्चयवाद व संभववाद के 4 अंतर सारणी में लिखें।", "geo_a_2": "विश्व मानचित्र पर 3 सघन (दक्षिण एशिया, पूर्वी एशिया, पश्चिमी यूरोप) व 3 विरल क्षेत्र (सहारा, अमेज़न, टुंड्रा) भरें तथा जनांकिकीय संक्रमण ग्राफ बनाएँ।", "geo_a_3": "ड्राइंग पेज पर नाइजीरिया (त्रिभुजाकार), ऑस्ट्रेलिया (घंटी आकार) और जापान (संकीर्ण आधार) के तीनों आयु-लिंग पिरामिड पेंसिल से बनाएँ।", "geo_a_4": "मानव विकास के चारों स्तंभों (समता, सतत पोषणीयता, उत्पादकता, सशक्तिकरण) का मंदिर-स्तंभ चित्र फाइल में बनाएँ।", "geo_a_5": "विश्व मानचित्र पर 5 शीतोष्ण घास मैदान (प्रेयरीज, पंपास, स्टेपीज, वेल्ड्स, डाउन्स) अंकित करें व विवृत बनाम कूपकी खनन का चित्र बनाएँ।", "geo_a_6": "उद्योग की अवस्थिति के 6 कारकों का चक्र आरेख बनाएँ तथा विश्व मानचित्र पर रूर प्रदेश, सिलिकॉन घाटी व पिट्सबर्ग दर्शाएँ।", "geo_a_7": "प्राथमिक (लाल कॉलर) से पंचम (स्वर्ण कॉलर) तक 5-स्तरीय श्रमिक पिरामिड चार्ट रंगीन पेंसिल से कॉपी में बनाएँ।", "geo_a_8": "विश्व मानचित्र पर पार-साइबेरियन रेलमार्ग, स्वेज नहर (लॉक रहित) व पनामा नहर (6 लॉक) का तुलनात्मक चित्र बनाएँ।", "geo_a_9": "विश्व मानचित्र पर WTO (जिनेवा), EU (ब्रुसेल्स), ASEAN (जकार्ता) तथा सिंगापुर व रोटरडैम आंत्रपो पत्तन चिह्नित करें।", "geo_a_10": "बाएँ सादे पेज पर ग्रामीण बस्तियों के 6 प्रतिरूप (रैखिक, आयताकार, वृत्ताकार, ताराकार, T-आकार, Y-आकार) पेंसिल से बनाएँ।", "geo_b_1": "भारत के रूपरेखा मानचित्र पर बिहार (सर्वाधिक घनत्व), अरुणाचल (न्यूनतम), उ.प्र. (सर्वाधिक जनसंख्या) व केरल (सर्वाधिक साक्षरता) वर्णमात्री छाया से भरें (प्रयोग 7 देखें)।", "geo_b_2": "भारत के मानचित्र पर उ.प्र. व बिहार से महाराष्ट्र, दिल्ली व गुजरात की ओर प्रवास तीर रेखाएँ खींचें।", "geo_b_3": "5 राज्यों (केरल, हिमाचल, महाराष्ट्र, म.प्र., बिहार) की साक्षरता दर पर बहुदण्ड आरेख बनाएँ (प्रयोग 5 देखें)।", "geo_b_4": "भारत के मानचित्र पर ग्रेटर मुंबई, चंडीगढ़ (नियोजित), वाराणसी (प्राचीन) तथा महू व अंबाला (गैरीसन नगर) दर्शाएँ।", "geo_b_5": "भारत के भूमि उपयोग प्रतिशत (45%, 25%, 15%, 10%, 5%) पर 360° वृत्त आरेख बनाएँ (प्रयोग 6 देखें) तथा प्रमुख फसल राज्य मानचित्र पर भरें।", "geo_b_6": "सादे पेज पर 'छत वर्षा जल संग्रहण व भूमिगत टांका प्रणाली' का नामांकित पेंसिल चित्र बनाएँ।", "geo_b_7": "भारत के मानचित्र पर झरिया, बैलाडिला, मलाजखंड (म.प्र.), डिगबोई, मुंबई हाई व सभी 6 परमाणु ऊर्जा केंद्र दर्शाएँ।", "geo_b_8": "भारत के मानचित्र पर जमशेदपुर (टिस्को), भिलाई, राउरकेला, दुर्गापुर, बोकारो, मुंबई व बेंगलुरु अंकित करें।", "geo_b_9": "भारत के मानचित्र पर हरिके बैराज से थार मरुस्थल तक इंदिरा गांधी नहर तथा हिमाचल का भरमौर (गद्दी जनजाति) क्षेत्र भरें।", "geo_b_10": "भारत के मानचित्र पर स्वर्णिम चतुर्भुज (दिल्ली-मुंबई-चेन्नई-कोलकाता), उत्तर-दक्षिण व पूर्व-पश्चिम गलियारा तथा कोंकण रेल दर्शाएँ।", "geo_b_11": "भारत के मानचित्र पर पश्चिमी तट के 6 और पूर्वी तट के 6—कुल सभी 12 प्रमुख समुद्री पत्तन चिह्नित करें।", "geo_b_12": "मध्य प्रदेश के झाबुआ जिले (जल-संभर प्रबंधन) व मुंबई की धारावी मलिन बस्ती पर 1 पेज की केस स्टडी व मानचित्र फाइल में लगाएँ।"}};

let practicalHubTab = "exps"; // "exps" | "front" | "viva" | "projects"

function setPracticalHubTab(t) {
  practicalHubTab = t;
  renderApp();
}

function openPracticalExp(expIdx) {
  const e = PRACTICAL_DATA.experiments[expIdx];
  if (!e) return;
  pushView({ view: "practical_exp", expIdx: expIdx, label: "प्रयोग " + e.no + ": " + e.title });
}

function togglePracticalDone(expId) {
  if (!state.practicalDone) state.practicalDone = {};
  state.practicalDone[expId] = !state.practicalDone[expId];
  saveState();
  renderApp();
}

function getPracticalExpsForChapter(chapId) {
  const out = [];
  PRACTICAL_DATA.experiments.forEach((exp, idx) => {
    if (exp.chapId === chapId || (chapId === "geo_c_6" && exp.id === "prac_9")) {
      out.push({ exp, idx });
    }
  });
  return out;
}

function copyPracticalText(expIdx) {
  const e = PRACTICAL_DATA.experiments[expIdx];
  if (!e) return;
  const tblTxt = e.table.headers.join(" | ") + "\n" + e.table.rows.map(r => r.join(" | ")).join("\n");
  const fullTxt = `प्रयोग संख्या: ${e.no}
शीर्षक: ${e.title}
अध्याय: ${e.chapLabel}

1. उद्देश्य (Aim):
${e.aim}

2. आवश्यक सामग्री:
${e.materials}

3. सिद्धांत एवं सूत्र:
${e.theory}

4. दिए गए आंकड़े:
${e.raw_data}

5. गणना सारणी:
${tblTxt}

6. विधि एवं चरणबद्ध गणना:
${e.steps}

7. परिणाम / निष्कर्ष:
${e.result}

8. सावधानियाँ:
${e.precautions.map((p, i) => (i+1) + ". " + p).join("\n")}`;

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(fullTxt).then(() => {
      const msg = document.getElementById("copyOk_" + e.id);
      if (msg) { msg.textContent = "✅ कॉपी हो गया!"; setTimeout(() => msg.textContent = "", 2500); }
    }).catch(() => fallbackCopyText(fullTxt, e.id));
  } else {
    fallbackCopyText(fullTxt, e.id);
  }
}

function fallbackCopyText(txt, expId) {
  const ta = document.createElement("textarea");
  ta.value = txt;
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand("copy"); } catch (err) {}
  document.body.removeChild(ta);
  const msg = document.getElementById("copyOk_" + expId);
  if (msg) { msg.textContent = "✅ कॉपी हो गया!"; setTimeout(() => msg.textContent = "", 2500); }
}

/* Left Blank Page Drawing SVGs for all 10 Practical Experiments */
function getPracticalDrawingSVG(expId) {
  switch (expId) {
    case "prac_1": return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 270" style="width:100%;height:auto;display:block;border-radius:10px;">
      <rect width="680" height="270" fill="#061022"/>
      <text x="340" y="24" fill="#fcd34d" font-size="14" font-weight="800" text-anchor="middle">बायाँ सादा पेज चित्र: आवृत्ति आयतचित्र (Histogram — N = 25)</text>
      <line x1="80" y1="218" x2="620" y2="218" stroke="#cbd5e1" stroke-width="2"/>
      <line x1="80" y1="45" x2="80" y2="218" stroke="#cbd5e1" stroke-width="2"/>
      <g stroke="rgba(148,163,184,0.18)" stroke-dasharray="4 4">
        <line x1="80" y1="180" x2="610" y2="180"/><line x1="80" y1="142" x2="610" y2="142"/><line x1="80" y1="104" x2="610" y2="104"/><line x1="80" y1="66" x2="610" y2="66"/>
      </g>
      <g fill="#94a3b8" font-size="11" text-anchor="end">
        <text x="72" y="222">0</text><text x="72" y="184">2</text><text x="72" y="146">4</text><text x="72" y="108">6</text><text x="72" y="70">8</text>
      </g>
      <text x="28" y="136" fill="#7dd3fc" font-size="11" font-weight="700" transform="rotate(-90 28,136)" text-anchor="middle">विद्यार्थियों की संख्या (f)</text>
      <!-- Connected Histogram Bars: 2, 6, 8, 6, 3 -->
      <rect x="110" y="180" width="94" height="38" fill="#38bdf8" opacity="0.82" stroke="#fff" stroke-width="1.4"/>
      <rect x="204" y="104" width="94" height="114" fill="#10b981" opacity="0.82" stroke="#fff" stroke-width="1.4"/>
      <rect x="298" y="66" width="94" height="152" fill="#f59e0b" opacity="0.88" stroke="#fff" stroke-width="1.4"/>
      <rect x="392" y="104" width="94" height="114" fill="#a78bfa" opacity="0.82" stroke="#fff" stroke-width="1.4"/>
      <rect x="486" y="161" width="94" height="57" fill="#ec4899" opacity="0.82" stroke="#fff" stroke-width="1.4"/>
      <g fill="#fff" font-size="11.5" font-weight="800" text-anchor="middle">
        <text x="157" y="174">2</text><text x="251" y="98">6</text><text x="345" y="60">8 (अधिकतम)</text><text x="439" y="98">6</text><text x="533" y="155">3</text>
      </g>
      <g fill="#e2e8f0" font-size="11" font-weight="700" text-anchor="middle">
        <text x="157" y="236">0–10</text><text x="251" y="236">10–20</text><text x="345" y="236">20–30</text><text x="439" y="236">30–40</text><text x="533" y="236">40–50</text>
      </g>
      <text x="345" y="256" fill="#7dd3fc" font-size="11.5" font-weight="700" text-anchor="middle">वर्ग अंतराल (प्राप्तांक) — मापनी: Y-अक्ष 1 सेमी = 2 विद्यार्थी</text>
    </svg>`;

    case "prac_2": return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 270" style="width:100%;height:auto;display:block;border-radius:10px;">
      <rect width="680" height="270" fill="#061022"/>
      <text x="340" y="24" fill="#fcd34d" font-size="14" font-weight="800" text-anchor="middle">बायाँ सादा पेज चित्र: आवृत्ति बहुभुज एवं समांतर माध्य (X̄ = 25.5)</text>
      <line x1="80" y1="215" x2="620" y2="215" stroke="#cbd5e1" stroke-width="2"/>
      <line x1="80" y1="45" x2="80" y2="215" stroke="#cbd5e1" stroke-width="2"/>
      <!-- Frequency Polygon: (5,4), (15,8), (25,14), (35,10), (45,4) -->
      <polyline points="140,175 240,135 340,75 440,115 540,175" fill="none" stroke="#38bdf8" stroke-width="3.2"/>
      <polygon points="140,215 140,175 240,135 340,75 440,115 540,175 540,215" fill="rgba(56,189,248,0.18)"/>
      <!-- Mean vertical dashed line at 25.5 -->
      <line x1="345" y1="52" x2="345" y2="215" stroke="#f59e0b" stroke-width="2.5" stroke-dasharray="6 4"/>
      <rect x="355" y="54" width="136" height="26" rx="6" fill="#f59e0b"/>
      <text x="423" y="71" fill="#050811" font-size="11.5" font-weight="800" text-anchor="middle">माध्य X̄ = 25.5</text>
      <g fill="#fcd34d" stroke="#fff" stroke-width="1.5">
        <circle cx="140" cy="175" r="5"/><circle cx="240" cy="135" r="5"/><circle cx="340" cy="75" r="5.5"/><circle cx="440" cy="115" r="5"/><circle cx="540" cy="175" r="5"/>
      </g>
      <g fill="#fff" font-size="11" font-weight="700" text-anchor="middle">
        <text x="140" y="166">f=4</text><text x="240" y="126">f=8</text><text x="328" y="66">f=14</text><text x="440" y="106">f=10</text><text x="540" y="166">f=4</text>
      </g>
      <g fill="#e2e8f0" font-size="11.5" font-weight="700" text-anchor="middle">
        <text x="140" y="234">x = 5</text><text x="240" y="234">x = 15</text><text x="340" y="234">x = 25</text><text x="440" y="234">x = 35</text><text x="540" y="234">x = 45</text>
      </g>
      <text x="340" y="256" fill="#7dd3fc" font-size="11.5" font-weight="700" text-anchor="middle">वर्ग मध्य बिंदु (x) — गेहूँ उत्पादन (क्विंटल/हे.)</text>
    </svg>`;

    case "prac_3": return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 270" style="width:100%;height:auto;display:block;border-radius:10px;">
      <rect width="680" height="270" fill="#061022"/>
      <text x="340" y="24" fill="#fcd34d" font-size="14" font-weight="800" text-anchor="middle">बायाँ सादा पेज चित्र: संचयी आवृत्ति वक्र (Ogive Curve — माध्यिका = 35 सेमी)</text>
      <line x1="85" y1="215" x2="615" y2="215" stroke="#cbd5e1" stroke-width="2"/>
      <line x1="85" y1="45" x2="85" y2="215" stroke="#cbd5e1" stroke-width="2"/>
      <g fill="#94a3b8" font-size="10.5" text-anchor="end">
        <text x="76" y="218">0</text><text x="76" y="185">10</text><text x="76" y="152">20</text><text x="76" y="135" fill="#fcd34d" font-weight="800">25</text><text x="76" y="119">30</text><text x="76" y="86">40</text><text x="76" y="53">50</text>
      </g>
      <!-- Ogive points (upper limits 20,30,40,50,60 => cf 6,16,34,44,50) -->
      <path d="M125,215 L210,195 L295,162 L380,102 L465,69 L550,50" fill="none" stroke="#10b981" stroke-width="3.2"/>
      <!-- N/2 = 25 horizontal & vertical drop to Median=35 -->
      <line x1="85" y1="132" x2="337" y2="132" stroke="#f59e0b" stroke-width="2" stroke-dasharray="5 4"/>
      <line x1="337" y1="132" x2="337" y2="215" stroke="#f59e0b" stroke-width="2" stroke-dasharray="5 4"/>
      <circle cx="337" cy="132" r="5.5" fill="#f59e0b" stroke="#fff" stroke-width="1.5"/>
      <text x="350" y="148" fill="#fcd34d" font-size="11.5" font-weight="800">माध्यिका M = 35 सेमी</text>
      <g fill="#38bdf8" stroke="#fff" stroke-width="1.2">
        <circle cx="210" cy="195" r="4"/><circle cx="295" cy="162" r="4"/><circle cx="380" cy="102" r="4"/><circle cx="465" cy="69" r="4"/><circle cx="550" cy="50" r="4"/>
      </g>
      <g fill="#e2e8f0" font-size="11" font-weight="700" text-anchor="middle">
        <text x="125" y="234">10</text><text x="210" y="234">20</text><text x="295" y="234">30</text><text x="337" y="234" fill="#fcd34d">35</text><text x="380" y="234">40</text><text x="465" y="234">50</text><text x="550" y="234">60</text>
      </g>
      <text x="340" y="256" fill="#7dd3fc" font-size="11.5" font-weight="700" text-anchor="middle">वर्षा की उच्च सीमा (सेमी) — N/2 = 25 से ग्राफीय माध्यिका</text>
    </svg>`;

    case "prac_4": return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 270" style="width:100%;height:auto;display:block;border-radius:10px;">
      <rect width="680" height="270" fill="#061022"/>
      <text x="340" y="24" fill="#fcd34d" font-size="14" font-weight="800" text-anchor="middle">बायाँ सादा पेज चित्र: प्रकीर्ण आरेख (Scatter Diagram — r = +0.995 धनात्मक सहसंबंध)</text>
      <line x1="85" y1="215" x2="615" y2="215" stroke="#cbd5e1" stroke-width="2"/>
      <line x1="85" y1="45" x2="85" y2="215" stroke="#cbd5e1" stroke-width="2"/>
      <text x="30" y="134" fill="#6ee7b7" font-size="11" font-weight="700" transform="rotate(-90 30,134)" text-anchor="middle">फसल उपज Y (क्विंटल)</text>
      <!-- Trend line -->
      <line x1="140" y1="178" x2="550" y2="62" stroke="#10b981" stroke-width="2.6" stroke-dasharray="6 4"/>
      <!-- 5 Points: (60,12), (80,15), (100,20), (120,25), (140,28) -->
      <g fill="#f59e0b" stroke="#fff" stroke-width="1.5">
        <circle cx="150" cy="176" r="6"/><circle cx="248" cy="154" r="6"/><circle cx="346" cy="120" r="6"/><circle cx="444" cy="86" r="6"/><circle cx="542" cy="64" r="6"/>
      </g>
      <g fill="#e2e8f0" font-size="10.5" font-weight="700">
        <text x="160" y="182">(60, 12)</text><text x="258" y="160">(80, 15)</text><text x="356" y="126">(100, 20)</text><text x="454" y="92">(120, 25)</text><text x="478" y="58">(140, 28)</text>
      </g>
      <rect x="120" y="56" width="205" height="38" rx="8" fill="#0d2620" stroke="#10b981"/>
      <text x="222" y="79" fill="#6ee7b7" font-size="12" font-weight="800" text-anchor="middle">उच्च धनात्मक सहसंबंध (r = +0.995)</text>
      <g fill="#cbd5e1" font-size="11" text-anchor="middle">
        <text x="150" y="234">60</text><text x="248" y="234">80</text><text x="346" y="234">100</text><text x="444" y="234">120</text><text x="542" y="234">140</text>
      </g>
      <text x="345" y="256" fill="#7dd3fc" font-size="11.5" font-weight="700" text-anchor="middle">वार्षिक वर्षा X (सेंटीमीटर) — मानक विचलन σ = 14.14</text>
    </svg>`;

    case "prac_5": return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 285" style="width:100%;height:auto;display:block;border-radius:10px;">
      <rect width="680" height="285" fill="#061022"/>
      <text x="340" y="24" fill="#fcd34d" font-size="14" font-weight="800" text-anchor="middle">बायाँ सादा पेज चित्र: बहुदण्ड आरेख (5 राज्यों की पुरुष व महिला साक्षरता %)</text>
      <!-- Legend -->
      <rect x="442" y="34" width="218" height="26" rx="6" fill="#0f1d38" stroke="#1e2d4d"/>
      <rect x="454" y="42" width="12" height="10" fill="#38bdf8"/><text x="470" y="51" fill="#e2e8f0" font-size="10.5" font-weight="700">पुरुष %</text>
      <rect x="542" y="42" width="12" height="10" fill="#f59e0b"/><text x="558" y="51" fill="#e2e8f0" font-size="10.5" font-weight="700">महिला %</text>
      <line x1="75" y1="226" x2="640" y2="226" stroke="#cbd5e1" stroke-width="2"/>
      <line x1="75" y1="62" x2="75" y2="226" stroke="#cbd5e1" stroke-width="2"/>
      <g fill="#94a3b8" font-size="10.5" text-anchor="end">
        <text x="67" y="230">0%</text><text x="67" y="198">20%</text><text x="67" y="166">40%</text><text x="67" y="134">60%</text><text x="67" y="102">80%</text><text x="67" y="70">100%</text>
      </g>
      <!-- 100% = 160px (1.6px per %) -->
      <!-- Kerala 96/92 -->
      <rect x="102" y="72" width="34" height="154" fill="#38bdf8"/><rect x="138" y="79" width="34" height="147" fill="#f59e0b"/>
      <text x="119" y="67" fill="#7dd3fc" font-size="10" font-weight="800" text-anchor="middle">96</text><text x="155" y="74" fill="#fcd34d" font-size="10" font-weight="800" text-anchor="middle">92</text>
      <text x="137" y="244" fill="#fff" font-size="11" font-weight="700" text-anchor="middle">केरल</text>
      <!-- Himachal 89/76 -->
      <rect x="212" y="84" width="34" height="142" fill="#38bdf8"/><rect x="248" y="104" width="34" height="122" fill="#f59e0b"/>
      <text x="229" y="79" fill="#7dd3fc" font-size="10" font-weight="800" text-anchor="middle">89</text><text x="265" y="99" fill="#fcd34d" font-size="10" font-weight="800" text-anchor="middle">76</text>
      <text x="247" y="244" fill="#fff" font-size="11" font-weight="700" text-anchor="middle">हिमाचल</text>
      <!-- Maharashtra 88/75 -->
      <rect x="322" y="85" width="34" height="141" fill="#38bdf8"/><rect x="358" y="106" width="34" height="120" fill="#f59e0b"/>
      <text x="339" y="80" fill="#7dd3fc" font-size="10" font-weight="800" text-anchor="middle">88</text><text x="375" y="101" fill="#fcd34d" font-size="10" font-weight="800" text-anchor="middle">75</text>
      <text x="357" y="244" fill="#fff" font-size="11" font-weight="700" text-anchor="middle">महाराष्ट्र</text>
      <!-- MP 79/59 -->
      <rect x="432" y="100" width="34" height="126" fill="#38bdf8"/><rect x="468" y="132" width="34" height="94" fill="#f59e0b"/>
      <text x="449" y="95" fill="#7dd3fc" font-size="10" font-weight="800" text-anchor="middle">79</text><text x="485" y="127" fill="#fcd34d" font-size="10" font-weight="800" text-anchor="middle">59</text>
      <text x="467" y="244" fill="#fff" font-size="11" font-weight="700" text-anchor="middle">मध्य प्रदेश</text>
      <!-- Bihar 71/52 -->
      <rect x="542" y="112" width="34" height="114" fill="#38bdf8"/><rect x="578" y="143" width="34" height="83" fill="#f59e0b"/>
      <text x="559" y="107" fill="#7dd3fc" font-size="10" font-weight="800" text-anchor="middle">71</text><text x="595" y="138" fill="#fcd34d" font-size="10" font-weight="800" text-anchor="middle">52</text>
      <text x="577" y="244" fill="#fff" font-size="11" font-weight="700" text-anchor="middle">बिहार</text>
      <text x="355" y="270" fill="#94a3b8" font-size="11" font-weight="700" text-anchor="middle">मापनी: Y-अक्ष पर 1 सेमी = 20% साक्षरता (स्रोत: 2011 जनगणना)</text>
    </svg>`;

    case "prac_6": return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 280" style="width:100%;height:auto;display:block;border-radius:10px;">
      <rect width="680" height="280" fill="#061022"/>
      <text x="340" y="24" fill="#fcd34d" font-size="14" font-weight="800" text-anchor="middle">बायाँ सादा पेज चित्र: वृत्त आरेख (भारत भूमि उपयोग — कुल कोण 360°)</text>
      <!-- Center (215, 152), radius 96 -->
      <!-- 0° to 162° (45% Net Sown): top (215,56) to (215+96*sin162, 152-96*cos162) = (244.7, 243.3) -->
      <path d="M215,152 L215,56 A96,96 0 0,1 244.7,243.3 Z" fill="#10b981" stroke="#061022" stroke-width="2"/>
      <!-- 162° to 252° (25% Forest): to (215+96*sin252, 152-96*cos252) = (123.7, 181.7) -->
      <path d="M215,152 L244.7,243.3 A96,96 0 0,1 123.7,181.7 Z" fill="#0284c7" stroke="#061022" stroke-width="2"/>
      <!-- 252° to 306° (15% Non-Agri): to (215+96*sin306, 152-96*cos306) = (137.3, 95.6) -->
      <path d="M215,152 L123.7,181.7 A96,96 0 0,1 137.3,95.6 Z" fill="#f59e0b" stroke="#061022" stroke-width="2"/>
      <!-- 306° to 342° (10% Fallow): to (215+96*sin342, 152-96*cos342) = (185.3, 60.7) -->
      <path d="M215,152 L137.3,95.6 A96,96 0 0,1 185.3,60.7 Z" fill="#a78bfa" stroke="#061022" stroke-width="2"/>
      <!-- 342° to 360° (5% Pasture): back to (215,56) -->
      <path d="M215,152 L185.3,60.7 A96,96 0 0,1 215,56 Z" fill="#ef4444" stroke="#061022" stroke-width="2"/>
      <!-- Inner Labels -->
      <text x="266" y="156" fill="#04130d" font-size="12" font-weight="800" text-anchor="middle">45% (162°)</text>
      <text x="180" y="206" fill="#fff" font-size="11" font-weight="800" text-anchor="middle">25% (90°)</text>
      <text x="148" y="142" fill="#050811" font-size="10.5" font-weight="800" text-anchor="middle">15%</text>
      <!-- Legend Panel Right -->
      <rect x="355" y="56" width="295" height="196" rx="12" fill="#0e1b33" stroke="#1e2d4d"/>
      <text x="502" y="80" fill="#7dd3fc" font-size="13" font-weight="800" text-anchor="middle">संकेत तालिका (Index — 1% = 3.6°)</text>
      <g font-size="12" fill="#e2e8f0" font-weight="700">
        <rect x="372" y="96" width="16" height="14" rx="3" fill="#10b981"/><text x="396" y="108">निवल बोया क्षेत्र — 45% (162°)</text>
        <rect x="372" y="124" width="16" height="14" rx="3" fill="#0284c7"/><text x="396" y="136">वन क्षेत्र — 25% (90°)</text>
        <rect x="372" y="152" width="16" height="14" rx="3" fill="#f59e0b"/><text x="396" y="164">गैर-कृषि भूमि — 15% (54°)</text>
        <rect x="372" y="180" width="16" height="14" rx="3" fill="#a78bfa"/><text x="396" y="192">परती भूमि — 10% (36°)</text>
        <rect x="372" y="208" width="16" height="14" rx="3" fill="#ef4444"/><text x="396" y="220">स्थायी चारागाह — 5% (18°)</text>
      </g>
    </svg>`;

    case "prac_7": return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 250" style="width:100%;height:auto;display:block;border-radius:10px;">
      <rect width="680" height="250" fill="#061022"/>
      <text x="340" y="24" fill="#fcd34d" font-size="14" font-weight="800" text-anchor="middle">बायाँ सादा पेज चित्र: वर्णमात्री (Choropleth) छाया संकेत एवं बिंदु विधि</text>
      <!-- 4 Choropleth Shading Boxes -->
      <defs>
        <pattern id="patCross" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M0,0 L8,8 M8,0 L0,8" stroke="#ef4444" stroke-width="1.4"/></pattern>
        <pattern id="patDiag" width="7" height="7" patternUnits="userSpaceOnUse"><path d="M0,7 L7,0" stroke="#f59e0b" stroke-width="1.4"/></pattern>
        <pattern id="patWide" width="12" height="12" patternUnits="userSpaceOnUse"><path d="M0,12 L12,0" stroke="#38bdf8" stroke-width="1.3"/></pattern>
        <pattern id="patDots" width="10" height="10" patternUnits="userSpaceOnUse"><circle cx="5" cy="5" r="1.5" fill="#10b981"/></pattern>
      </defs>
      <g transform="translate(24,48)">
        <rect x="0" y="0" width="144" height="130" rx="10" fill="url(#patCross)" stroke="#ef4444" stroke-width="2"/>
        <text x="72" y="150" fill="#fca5a5" font-size="12" font-weight="800" text-anchor="middle">800+ व्यक्ति/किमी²</text>
        <text x="72" y="168" fill="#cbd5e1" font-size="10.5" text-anchor="middle">बिहार, प. बंगाल, उ.प्र.</text>
        <rect x="162" y="0" width="144" height="130" rx="10" fill="url(#patDiag)" stroke="#f59e0b" stroke-width="2"/>
        <text x="234" y="150" fill="#fcd34d" font-size="12" font-weight="800" text-anchor="middle">401 – 800</text>
        <text x="234" y="168" fill="#cbd5e1" font-size="10.5" text-anchor="middle">पंजाब, हरियाणा, तमिलनाडु</text>
        <rect x="324" y="0" width="144" height="130" rx="10" fill="url(#patWide)" stroke="#38bdf8" stroke-width="2"/>
        <text x="396" y="150" fill="#7dd3fc" font-size="12" font-weight="800" text-anchor="middle">201 – 400</text>
        <text x="396" y="168" fill="#cbd5e1" font-size="10.5" text-anchor="middle">मध्य प्रदेश, महाराष्ट्र</text>
        <rect x="486" y="0" width="144" height="130" rx="10" fill="url(#patDots)" stroke="#10b981" stroke-width="2"/>
        <text x="558" y="150" fill="#6ee7b7" font-size="12" font-weight="800" text-anchor="middle">200 से कम</text>
        <text x="558" y="168" fill="#cbd5e1" font-size="10.5" text-anchor="middle">अरुणाचल, राजस्थान, छ.ग.</text>
      </g>
      <text x="340" y="236" fill="#94a3b8" font-size="11" font-weight="700" text-anchor="middle">नियम: भारत के रूपरेखा मानचित्र में अधिक घनत्व के लिए गहरी जालीदार व कम घनत्व के लिए हल्की बिंदु छाया भरें।</text>
    </svg>`;

    case "prac_8": return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 265" style="width:100%;height:auto;display:block;border-radius:10px;">
      <rect width="680" height="265" fill="#061022"/>
      <text x="340" y="24" fill="#fcd34d" font-size="14" font-weight="800" text-anchor="middle">बायाँ सादा पेज चित्र: समोच्च रेखा (Contour Map) द्वारा शंक्वाकार पहाड़ी</text>
      <!-- Left: Concentric Contour Rings -->
      <g transform="translate(185,148)">
        <ellipse rx="132" ry="86" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="2"/>
        <ellipse rx="98" ry="64" fill="rgba(56,189,248,0.14)" stroke="#38bdf8" stroke-width="2"/>
        <ellipse rx="64" ry="42" fill="rgba(245,158,11,0.16)" stroke="#f59e0b" stroke-width="2"/>
        <ellipse rx="30" ry="20" fill="rgba(239,68,68,0.22)" stroke="#ef4444" stroke-width="2"/>
        <text x="0" y="4" fill="#fca5a5" font-size="10.5" font-weight="800" text-anchor="middle">400m</text>
        <text x="0" y="-28" fill="#fcd34d" font-size="10.5" font-weight="800" text-anchor="middle">300m</text>
        <text x="0" y="-50" fill="#7dd3fc" font-size="10.5" font-weight="800" text-anchor="middle">200m</text>
        <text x="0" y="-72" fill="#6ee7b7" font-size="10.5" font-weight="800" text-anchor="middle">100m</text>
      </g>
      <!-- Right: Cross-Section Profile of Hill -->
      <g transform="translate(380,55)">
        <rect width="275" height="175" rx="10" fill="#0e1b33" stroke="#1e2d4d"/>
        <text x="137" y="20" fill="#7dd3fc" font-size="12" font-weight="800" text-anchor="middle">पार्श्व परिच्छेदिका (Hill Profile)</text>
        <path d="M25,150 Q90,120 137,42 Q184,120 250,150 Z" fill="rgba(245,158,11,0.3)" stroke="#f59e0b" stroke-width="2.2"/>
        <g stroke="#64748b" stroke-dasharray="3 3">
          <line x1="25" y1="150" x2="250" y2="150"/><line x1="55" y1="120" x2="220" y2="120"/><line x1="85" y1="90" x2="190" y2="90"/><line x1="115" y1="60" x2="160" y2="60"/>
        </g>
        <text x="137" y="166" fill="#cbd5e1" font-size="10.5" text-anchor="middle">समोच्च रेखा अंतराल = 100 मीटर</text>
      </g>
    </svg>`;

    case "prac_9": return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 265" style="width:100%;height:auto;display:block;border-radius:10px;">
      <rect width="680" height="265" fill="#061022"/>
      <text x="340" y="24" fill="#fcd34d" font-size="14" font-weight="800" text-anchor="middle">बायाँ सादा पेज चित्र: GIS लेयर ओवरले (Point + Line + Polygon → डिजिटल मानचित्र)</text>
      <!-- Layer 1: Points -->
      <g transform="translate(180,44)">
        <polygon points="40,0 260,0 220,44 0,44" fill="rgba(245,158,11,0.18)" stroke="#f59e0b" stroke-width="1.8"/>
        <circle cx="80" cy="22" r="4.5" fill="#fcd34d"/><circle cx="145" cy="15" r="4.5" fill="#fcd34d"/><circle cx="190" cy="28" r="4.5" fill="#fcd34d"/>
        <text x="275" y="26" fill="#fcd34d" font-size="12" font-weight="800">लेयर 1: बस्तियाँ (बिंदु / Point)</text>
      </g>
      <!-- Layer 2: Lines -->
      <g transform="translate(180,102)">
        <polygon points="40,0 260,0 220,44 0,44" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" stroke-width="1.8"/>
        <polyline points="26,34 115,16 226,22" fill="none" stroke="#38bdf8" stroke-width="3"/>
        <text x="275" y="26" fill="#7dd3fc" font-size="12" font-weight="800">लेयर 2: सड़क व नदी (रेखा / Line)</text>
      </g>
      <!-- Layer 3: Polygons -->
      <g transform="translate(180,160)">
        <polygon points="40,0 260,0 220,44 0,44" fill="rgba(16,185,129,0.18)" stroke="#10b981" stroke-width="1.8"/>
        <polygon points="56,10 140,8 128,34 44,32" fill="rgba(16,185,129,0.55)" stroke="#6ee7b7"/>
        <text x="275" y="26" fill="#6ee7b7" font-size="12" font-weight="800">लेयर 3: खेत व वन (बहुभुज / Polygon)</text>
      </g>
      <!-- Combined Result Base -->
      <rect x="130" y="220" width="420" height="32" rx="8" fill="#132b52" stroke="#a78bfa" stroke-width="1.8"/>
      <text x="340" y="241" fill="#ddd6fe" font-size="12.5" font-weight="800" text-anchor="middle">संयुक्त GIS मानचित्र = लेयर 1 + लेयर 2 + लेयर 3 (Overlay विश्लेषण)</text>
    </svg>`;

    case "prac_10": return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 265" style="width:100%;height:auto;display:block;border-radius:10px;">
      <rect width="680" height="265" fill="#061022"/>
      <text x="340" y="24" fill="#fcd34d" font-size="14" font-weight="800" text-anchor="middle">बायाँ सादा पेज चित्र: क्षेत्रीय सर्वेक्षण परिणाम चार्ट (ग्राम हाथीतारा — 10 परिवार)</text>
      <!-- Left: Occupation Pie (80% Agri, 10% Shop, 10% Service) -->
      <g transform="translate(175,148)">
        <circle r="76" fill="#10b981" stroke="#061022" stroke-width="2"/>
        <!-- 80% = 288 deg; remaining 72 deg split 36 + 36 -->
        <path d="M0,0 L0,-76 A76,76 0 0,1 44.7,-61.5 Z" fill="#f59e0b" stroke="#061022" stroke-width="2"/>
        <path d="M0,0 L44.7,-61.5 A76,76 0 0,1 72.3,-23.5 Z" fill="#38bdf8" stroke="#061022" stroke-width="2"/>
        <text x="-12" y="24" fill="#04130d" font-size="13" font-weight="800" text-anchor="middle">80% कृषि</text>
        <text x="0" y="98" fill="#7dd3fc" font-size="11.5" font-weight="800" text-anchor="middle">व्यवसाय वितरण (10 परिवार)</text>
      </g>
      <!-- Right: Literacy & Amenities Horizontal Bars -->
      <g transform="translate(320,56)">
        <rect width="335" height="178" rx="12" fill="#0e1b33" stroke="#1e2d4d"/>
        <text x="167" y="24" fill="#fcd34d" font-size="12.5" font-weight="800" text-anchor="middle">सर्वेक्षण प्रमुख सूचक (प्रतिशत %)</text>
        <text x="16" y="54" fill="#e2e8f0" font-size="11.5" font-weight="700">शौचालय सुविधा (100%)</text>
        <rect x="16" y="60" width="295" height="16" rx="4" fill="#10b981"/>
        <text x="16" y="98" fill="#e2e8f0" font-size="11.5" font-weight="700">साक्षरता दर (42/52 = 80.8%)</text>
        <rect x="16" y="104" width="238" height="16" rx="4" fill="#38bdf8"/>
        <text x="16" y="142" fill="#e2e8f0" font-size="11.5" font-weight="700">नल-जल पेयजल कनेक्शन (50%)</text>
        <rect x="16" y="148" width="148" height="16" rx="4" fill="#f59e0b"/>
      </g>
    </svg>`;

    default: return "";
  }
}

function renderInlinePracticalExp(e, expIdx) {
  const isDone = !!(state.practicalDone && state.practicalDone[e.id]);
  const svgStr = getPracticalDrawingSVG(e.id);
  const figId = "fig_" + e.id;
  if (svgStr) {
    ACTIVE_FIGURE_CACHE[figId] = {
      title: "प्रयोग " + e.no + " (बायाँ सादा पेज चित्र): " + e.title,
      caption: e.leftPageGuide,
      badge: "🧪 प्रैक्टिकल ड्राइंग पेज • प्रयोग " + e.no,
      svg: svgStr
    };
  }
  return `
    <div class="copy-sheet">
      <div class="copy-header-strip">
        <div>
          <span class="badge badge-amber">प्रयोग संख्या ${e.no}</span>
          <span class="badge">${esc(e.chapLabel)}</span>
          <h2 style="font-size:17.5px;color:#fff;margin-top:6px;">${esc(e.title)}</h2>
        </div>
        <div class="flex-row">
          <button type="button" class="btn ${isDone ? 'btn-green' : ''}" onclick="togglePracticalDone('${e.id}')">
            ${isDone ? '✅ कॉपी में लिख लिया' : '⬜ कॉपी में पूर्ण चिह्नित करें'}
          </button>
          <button type="button" class="btn btn-primary" onclick="copyPracticalText(${expIdx})">📋 टेक्स्ट कॉपी करें</button>
          <span id="copyOk_${e.id}" style="color:#6ee7b7;font-size:12.5px;font-weight:800;"></span>
        </div>
      </div>

      <div style="font-size:12px;color:#fca5a5;font-weight:700;margin-bottom:8px;">✍️ दाहिने (लाइन वाले) पेज पर नीले/काले पेन से ज्यों का त्यों लिखें:</div>

      <div class="copy-block-title">1. उद्देश्य (Aim):</div>
      <div class="copy-text">${esc(e.aim)}</div>

      <div class="copy-block-title">2. आवश्यक सामग्री (Required Materials):</div>
      <div class="copy-text">${esc(e.materials)}</div>

      <div class="copy-block-title">3. सिद्धांत एवं सूत्र (Theory &amp; Formula):</div>
      <div class="qa-a">${esc(e.theory)}</div>

      <div class="copy-block-title">4. दिए गए आंकड़े (Given Data):</div>
      <div class="copy-text" style="color:#bae6fd;">${esc(e.raw_data)}</div>

      <div class="copy-block-title">5. गणना सारणी (Observation / Calculation Table):</div>
      <div style="overflow-x:auto;">
        <table class="data-table">
          <thead><tr>${e.table.headers.map(h => `<th>${esc(h)}</th>`).join("")}</tr></thead>
          <tbody>
            ${e.table.rows.map(r => `<tr>${r.map(cell => `<td>${esc(cell)}</td>`).join("")}</tr>`).join("")}
          </tbody>
        </table>
      </div>

      <div class="copy-block-title">6. विधि एवं चरणबद्ध गणना (Step-by-Step Procedure &amp; Calculation):</div>
      <div class="qa-a" style="border-left-color:#38bdf8;">${esc(e.steps)}</div>

      <div class="copy-block-title">7. परिणाम / निष्कर्ष (Result):</div>
      <div class="qa-a" style="border-left-color:#10b981;color:#d1fae5;font-weight:700;">${esc(e.result)}</div>

      <div class="copy-block-title">8. प्रमुख सावधानियाँ (Precautions):</div>
      <div class="copy-text">${e.precautions.map((p, i) => (i + 1) + ". " + esc(p)).join("\n")}</div>
    </div>

    <div class="left-page-box">
      <div class="flex-between mb-12">
        <div>
          <span class="badge badge-green">✏️ बायाँ सादा ड्राइंग पेज (पेंसिल से बनाएँ)</span>
          <div style="font-size:14px;font-weight:800;color:#fff;margin-top:4px;">${esc(e.leftPageGuide)}</div>
        </div>
        ${svgStr ? `
          <div class="flex-row">
            <button type="button" class="btn" style="padding:5px 10px;font-size:12px;" onclick="openFigureZoom('${figId}')">🔍 बड़ा देखें</button>
            <button type="button" class="btn btn-primary" style="padding:5px 10px;font-size:12px;" onclick="downloadFigurePNG('${figId}')">⬇️ PNG सेव</button>
          </div>
        ` : ""}
      </div>
      ${svgStr ? `<div class="fig-stage" onclick="openFigureZoom('${figId}')">${svgStr}</div>` : ""}
    </div>
  `;
}

function viewPracticalDetail(expIdx) {
  const e = PRACTICAL_DATA.experiments[expIdx];
  if (!e) return viewPracticalHub();
  const prevBtn = expIdx > 0 ? `<button type="button" class="btn" onclick="switchAdjacentPractical(${expIdx - 1})">⬅️ पिछला प्रयोग</button>` : "";
  const nextBtn = expIdx < PRACTICAL_DATA.experiments.length - 1 ? `<button type="button" class="btn btn-primary" onclick="switchAdjacentPractical(${expIdx + 1})">अगला प्रयोग ➡️</button>` : "";
  return `
    ${renderInlinePracticalExp(e, expIdx)}
    <div class="flex-between mt-12" style="padding-top:12px;border-top:1px solid var(--border);">
      <div>${prevBtn}</div>
      <div>${nextBtn}</div>
    </div>
  `;
}

function switchAdjacentPractical(newIdx) {
  const e = PRACTICAL_DATA.experiments[newIdx];
  if (!e) return;
  navStack[navStack.length - 1] = { view: "practical_exp", expIdx: newIdx, label: "प्रयोग " + e.no + ": " + e.title };
  renderApp();
  window.scrollTo(0, 0);
}

function viewPracticalHub() {
  const exps = PRACTICAL_DATA.experiments;
  const doneCnt = exps.filter(e => state.practicalDone && state.practicalDone[e.id]).length;
  const pct = Math.round((doneCnt / exps.length) * 100);
  const p = state.profile;

  let body = "";
  if (practicalHubTab === "exps") {
    body = `
      <div class="card mb-12" style="border-color:rgba(245,158,11,0.4);">
        <div class="card-title">📋 MP Board कक्षा 12वीं भूगोल प्रयोगात्मक परीक्षा अंक विभाजन (कुल 30 अंक)</div>
        <div style="overflow-x:auto;">
          <table class="data-table">
            <thead><tr><th>प्रयोगात्मक भाग</th><th>अंक</th><th>परीक्षा में क्या करना होता है</th></tr></thead>
            <tbody>
              ${PRACTICAL_DATA.marking_scheme.map(m => `<tr><td><strong>${esc(m.part)}</strong></td><td style="color:#fcd34d;font-weight:800;">${esc(m.marks)}</td><td>${esc(m.detail)}</td></tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="section-title">✍️ कॉपी में देखकर लिखने के लिए सभी 10 संपूर्ण हल प्रयोग (प्रयोग 1 से 10)</div>
      <div class="grid-cards">
        ${exps.map((e, idx) => {
          const isDone = !!(state.practicalDone && state.practicalDone[e.id]);
          return `
            <button type="button" class="card card-click" onclick="openPracticalExp(${idx})">
              <div class="flex-between mb-12">
                <span class="badge badge-amber">प्रयोग ${e.no}</span>
                ${isDone ? '<span class="badge badge-green">✅ कॉपी में पूर्ण</span>' : '<span class="badge badge-purple">लिखने हेतु तैयार</span>'}
              </div>
              <div class="card-title">${esc(e.title)}</div>
              <div class="card-desc">${esc(e.chapLabel)}</div>
              <div style="margin-top:8px;font-size:12px;color:#6ee7b7;font-weight:700;">📖 पूरा हल + सारणी + बाएँ पेज का चित्र खोलें ➜</div>
            </button>
          `;
        }).join("")}
      </div>
    `;
  } else if (practicalHubTab === "front") {
    body = `
      <div class="card mb-12">
        <div class="card-title" style="color:#6ee7b7;">📏 प्रैक्टिकल फाइल लिखने के 5 सुनहरे नियम (30/30 अंक लाने हेतु)</div>
        <div class="mt-12">${PRACTICAL_DATA.copy_rules.map(r => `<div style="margin-bottom:7px;font-size:14px;">${esc(r)}</div>`).join("")}</div>
      </div>

      <div class="cert-box">
        <div style="text-align:center;margin-bottom:14px;">
          <span class="badge badge-amber">प्रैक्टिकल फाइल पेज 1 व 2 का तैयार प्रारूप</span>
          <h2 style="font-size:20px;color:#fcd34d;margin-top:8px;">प्रमाण-पत्र (CERTIFICATE)</h2>
          <div style="font-size:13px;color:#94a3b8;">माध्यमिक शिक्षा मंडल, मध्य प्रदेश (भोपाल) — कक्षा 12वीं (कला संकाय)</div>
        </div>
        <div style="font-size:14.5px;line-height:1.9;color:#f1f5f9;text-align:justify;">
          प्रमाणित किया जाता है कि <strong>${esc(p.name)}</strong>, कक्षा <strong>${esc(p.className || "12वीं (Arts)")}</strong>, विद्यालय <strong>${esc(p.school)}</strong> की नियमित छात्रा/छात्र हैं। इन्होंने शैक्षणिक सत्र <strong>2026–27</strong> के लिए <strong>प्रयोगात्मक भूगोल (Practical Geography)</strong> की यह अभिलेख पुस्तिका एवं क्षेत्रीय सर्वेक्षण प्रतिवेदन मेरे मार्गदर्शन में मौलिक रूप से पूर्ण किया है।
        </div>
        <div class="flex-between" style="margin-top:26px;padding-top:14px;border-top:1px dashed var(--border);font-size:13px;color:#cbd5e1;">
          <div><strong>विषय शिक्षक के हस्ताक्षर</strong><br>(भूगोल व्याख्याता)</div>
          <div><strong>प्राचार्य के हस्ताक्षर एवं मुहर</strong><br>${esc(p.school)}</div>
          <div><strong>बाह्य परीक्षक के हस्ताक्षर</strong><br>(MPBSE प्रयोगात्मक परीक्षा)</div>
        </div>
      </div>

      <div class="card">
        <div class="card-title">📑 अनुक्रमणिका (INDEX PAGE — फाइल के पेज 3 पर बनाएं)</div>
        <div style="overflow-x:auto;">
          <table class="data-table">
            <thead><tr><th>क्र.सं.</th><th>प्रयोग का नाम (Name of Practical)</th><th>अध्याय</th><th>स्थिति</th></tr></thead>
            <tbody>
              ${exps.map(e => `<tr><td>${e.no}</td><td><strong>${esc(e.title)}</strong></td><td>${esc(e.chapLabel)}</td><td>${(state.practicalDone && state.practicalDone[e.id]) ? '✅ पूर्ण' : '⬜ शेष'}</td></tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  } else if (practicalHubTab === "viva") {
    body = `
      <div class="mb-12" style="font-size:13.5px;color:var(--muted);">💡 मौखिक परीक्षा (Viva-Voce — 5 अंक) में Examiner यही प्रश्न पूछते हैं। उत्तर देखने के लिए हर प्रश्न पर बटन दबाकर अभ्यास करें:</div>
      ${PRACTICAL_DATA.viva_questions.map((v, i) => `
        <div class="qa-item">
          <div class="qa-q">${esc(v.q)}</div>
          <button type="button" class="btn" style="margin-top:6px;" onclick="document.getElementById('vivaAns_${i}').classList.toggle('hidden-ans')">👁️ उत्तर देखें / छिपाएं</button>
          <div id="vivaAns_${i}" class="qa-a hidden-ans" style="margin-top:8px;">${esc(v.a)}</div>
        </div>
      `).join("")}
    `;
  } else if (practicalHubTab === "projects") {
    body = `
      <div class="mb-12" style="font-size:13.5px;color:var(--muted);">📁 MP Board कक्षा 12वीं कला संकाय के अन्य 4 विषयों (इतिहास, राजनीति विज्ञान, हिंदी, अंग्रेज़ी) के 20-अंक तैयार प्रोजेक्ट कार्य — इन्हें देखकर सीधे अपनी प्रोजेक्ट फाइल में लिखें:</div>
      ${PRACTICAL_DATA.arts_projects.map(pr => `
        <div class="copy-sheet" style="border-left-color:#10b981;">
          <div class="flex-between mb-12">
            <span class="badge badge-green">${pr.icon} ${esc(pr.subName)}</span>
          </div>
          <h3 style="font-size:16.5px;color:#fcd34d;margin-bottom:10px;">${esc(pr.title)}</h3>
          ${pr.sections.map(s => `<div class="qa-a mb-12">${esc(s)}</div>`).join("")}
        </div>
      `).join("")}
    `;
  }

  return `
    <div class="hero-banner">
      <div class="flex-between">
        <div>
          <span class="badge badge-green">🧪 MP Board कक्षा 12वीं • 30 अंक प्रैक्टिकल + 20 अंक प्रोजेक्ट</span>
          <h1 style="margin-top:6px;">🧪 प्रयोगात्मक भूगोल कॉपी एवं प्रोजेक्ट फाइल (Copy-Ready)</h1>
          <p>सभी 10 हल किए गए प्रयोग, बाएँ सादे पेज के चित्र, प्रमाण-पत्र, फील्ड सर्वे रिपोर्ट, 20 Viva प्रश्न व अन्य 4 विषयों के प्रोजेक्ट।</p>
        </div>
      </div>
      <div style="margin-top:12px;">
        <div class="flex-between" style="font-size:13px;">
          <span>✍️ आपकी प्रैक्टिकल कॉपी लेखन प्रगति</span>
          <strong>${doneCnt} / ${exps.length} प्रयोग पूर्ण (${pct}%)</strong>
        </div>
        <div class="progress-bar-wrap"><div class="progress-bar-fill" style="width:${pct}%"></div></div>
      </div>
    </div>

    <div class="tabs">
      <button type="button" class="tab-btn ${practicalHubTab==='exps'?'active':''}" onclick="setPracticalHubTab('exps')">🧪 सभी 10 प्रयोग (Copy-Ready)</button>
      <button type="button" class="tab-btn ${practicalHubTab==='front'?'active':''}" onclick="setPracticalHubTab('front')">📑 प्रमाण-पत्र, इंडेक्स व नियम</button>
      <button type="button" class="tab-btn ${practicalHubTab==='viva'?'active':''}" onclick="setPracticalHubTab('viva')">🎤 20 Viva-Voce प्रश्न</button>
      <button type="button" class="tab-btn ${practicalHubTab==='projects'?'active':''}" onclick="setPracticalHubTab('projects')">📁 अन्य 4 विषय प्रोजेक्ट (20 अंक)</button>
    </div>

    ${body}
  `;
}



/* ================= 2026-27 TRIMASIK & ARDHVARSHIK PAPERS + ONLINE RE-TEST ENGINE ================= */
/* EXAMS_2026_DATA loaded from data/exams_data.js */

let examsHubTab = "dates"; // "dates" | "trimasik" | "ardhvarshik" | "scores"
let examPaperSec = "all"; // "all" | "secA" | "secB" | "secC" | "secD"
let examHideAnswers = false;
let retestState = null;

function setExamsHubTab(t) {
  examsHubTab = t;
  renderApp();
}

function setExamPaperSec(sec) {
  examPaperSec = sec;
  renderApp();
}

function toggleExamHideAnswers() {
  examHideAnswers = !examHideAnswers;
  renderApp();
}

function getExamPaperById(paperId) {
  return EXAMS_2026_DATA.papers.find(p => p.id === paperId) || null;
}

function openExamPaper(paperId) {
  const p = getExamPaperById(paperId);
  if (!p) return;
  examPaperSec = "all";
  examHideAnswers = false;
  stopRetestTimer();
  pushView({ view: "exam_paper", paperId: p.id, label: p.examTitle });
}

function stopRetestTimer() {
  if (retestState && retestState.timerId) {
    clearInterval(retestState.timerId);
    retestState.timerId = null;
  }
}

function startExamRetest(paperId) {
  const p = getExamPaperById(paperId);
  if (!p) return;
  stopRetestTimer();
  retestState = {
    paperId: p.id,
    mcqAns: {},
    tfAns: {},
    selfChecks: {}, // key -> marks awarded (0, half, full)
    revealed: {},
    submitted: false,
    secondsLeft: 30 * 60,
    timerId: null
  };
  retestState.timerId = setInterval(() => {
    if (!retestState || retestState.submitted) { stopRetestTimer(); return; }
    retestState.secondsLeft--;
    const tEl = document.getElementById("retestTimerTxt");
    if (tEl) tEl.textContent = formatExamTimer(retestState.secondsLeft);
    if (retestState.secondsLeft <= 0) {
      submitExamRetest();
    }
  }, 1000);
  pushView({ view: "exam_retest", paperId: p.id, label: "ऑनलाइन टेस्ट: " + p.subName });
}

function formatExamTimer(sec) {
  const s = Math.max(0, sec);
  const m = Math.floor(s / 60);
  const r = s % 60;
  return (m < 10 ? "0" : "") + m + ":" + (r < 10 ? "0" : "") + r;
}

function pickRetestMcq(qIdx, optIdx) {
  if (!retestState || retestState.submitted) return;
  retestState.mcqAns[qIdx] = optIdx;
  renderApp();
}

function pickRetestTf(qIdx, val) {
  if (!retestState || retestState.submitted) return;
  retestState.tfAns[qIdx] = val;
  renderApp();
}

function revealRetestItem(key) {
  if (!retestState) return;
  retestState.revealed[key] = !retestState.revealed[key];
  renderApp();
}

function gradeRetestSelf(key, val) {
  if (!retestState || retestState.submitted) return;
  retestState.selfChecks[key] = val;
  renderApp();
}

function calcRetestTotals(p) {
  let objGot = 0, objMax = p.mcqs.length + p.truefalse.length;
  p.mcqs.forEach((m, i) => { if (retestState.mcqAns[i] === m.ans) objGot += 1; });
  p.truefalse.forEach((t, i) => { if (retestState.tfAns[i] === t.ans) objGot += 1; });

  let selfGot = 0, selfMax = 0;
  p.blanks.forEach((_, i) => { selfMax += 1; selfGot += (retestState.selfChecks["bl_" + i] || 0); });
  p.oneword.forEach((_, i) => { selfMax += 1; selfGot += (retestState.selfChecks["ow_" + i] || 0); });
  p.short2.forEach((_, i) => { selfMax += 2; selfGot += (retestState.selfChecks["s2_" + i] || 0); });
  p.short3.forEach((_, i) => { selfMax += 3; selfGot += (retestState.selfChecks["s3_" + i] || 0); });
  p.long4.forEach((_, i) => { selfMax += 4; selfGot += (retestState.selfChecks["l4_" + i] || 0); });

  const totalGot = objGot + selfGot;
  const totalMax = objMax + selfMax;
  const pct = totalMax ? Math.round((totalGot / totalMax) * 100) : 0;
  const objPct = objMax ? Math.round((objGot / objMax) * 100) : 0;
  return { objGot, objMax, objPct, selfGot, selfMax, totalGot, totalMax, pct };
}

function submitExamRetest() {
  if (!retestState || retestState.submitted) return;
  const p = getExamPaperById(retestState.paperId);
  if (!p) return;
  stopRetestTimer();
  retestState.submitted = true;
  const t = calcRetestTotals(p);
  if (!Array.isArray(state.examTestHistory)) state.examTestHistory = [];
  state.examTestHistory.unshift({
    paperId: p.id,
    title: p.examTitle,
    date: new Date().toLocaleDateString("hi-IN"),
    objGot: t.objGot,
    objMax: t.objMax,
    totalGot: t.totalGot,
    totalMax: t.totalMax,
    pct: t.pct
  });
  if (state.examTestHistory.length > 25) state.examTestHistory.pop();
  saveState();
  renderApp();
  setTimeout(() => drawExamScoreCard(p, t), 80);
  window.scrollTo(0, 0);
}

function drawExamScoreCard(p, t) {
  const cv = document.getElementById("examRetestCanvas");
  if (!cv) return;
  const ctx = cv.getContext("2d");
  const W = cv.width, H = cv.height;
  const grad = ctx.createLinearGradient(0, 0, W, H);
  grad.addColorStop(0, "#071228");
  grad.addColorStop(0.55, "#0f1d3d");
  grad.addColorStop(1, "#211606");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  ctx.strokeStyle = "#f59e0b"; ctx.lineWidth = 6; ctx.strokeRect(16, 16, W - 32, H - 32);
  ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2; ctx.strokeRect(26, 26, W - 52, H - 52);

  ctx.textAlign = "center";
  ctx.fillStyle = "#38bdf8"; ctx.font = "bold 20px sans-serif";
  ctx.fillText("AASHENEE • MP BOARD CLASS 12TH ARTS (2026-27)", W / 2, 70);

  ctx.fillStyle = "#fcd34d"; ctx.font = "bold 26px sans-serif";
  ctx.fillText(p.examTitle, W / 2, 114);

  ctx.fillStyle = "#ffffff"; ctx.font = "bold 32px sans-serif";
  ctx.fillText(state.profile.name, W / 2, 174);

  ctx.fillStyle = "#cbd5e1"; ctx.font = "19px sans-serif";
  ctx.fillText(state.profile.school, W / 2, 208);

  ctx.fillStyle = "rgba(56,189,248,0.15)";
  ctx.fillRect(100, 236, W - 200, 134);
  ctx.strokeStyle = "#38bdf8";
  ctx.strokeRect(100, 236, W - 200, 134);

  ctx.fillStyle = "#6ee7b7"; ctx.font = "bold 40px sans-serif";
  ctx.fillText(`कुल स्कोर: ${t.totalGot} / ${t.totalMax}  (${t.pct}%)`, W / 2, 294);

  ctx.fillStyle = "#fcd34d"; ctx.font = "bold 21px sans-serif";
  ctx.fillText(`वस्तुनिष्ठ (Auto): ${t.objGot}/${t.objMax} (${t.objPct}%)  |  लेखन स्व-जाँच: ${t.selfGot}/${t.selfMax}`, W / 2, 342);

  const remark = t.pct >= 85 ? "🏆 उत्कृष्ट तैयारी (TOPPER LEVEL)" : t.pct >= 65 ? "⭐ अच्छी तैयारी — थोड़ा और रिवीजन करें" : "📖 कमजोर प्रश्नों का दोबारा अभ्यास करें";
  ctx.fillStyle = "#7dd3fc"; ctx.font = "bold 20px sans-serif";
  ctx.fillText(remark, W / 2, 404, W - 96);

  ctx.fillStyle = "#cbd5e1"; ctx.font = "15px sans-serif";
  ctx.fillText(`मूल परीक्षा तिथि: ${p.examDate}  |  टेस्ट दिनांक: ${new Date().toLocaleDateString("en-IN")}`, W / 2, 438, W - 96);
}

function downloadExamScoreCard() {
  const cv = document.getElementById("examRetestCanvas");
  if (!cv) return;
  const link = document.createElement("a");
  link.download = "AASHENEE_2026_Exam_ScoreCard.png";
  link.href = cv.toDataURL("image/png");
  link.click();
}

function getDaysUntilVarshik() {
  const now = new Date();
  const target = new Date("2027-02-17T09:00:00+05:30");
  const diff = Math.ceil((target - now) / (1000 * 60 * 60 * 24));
  return diff > 0 ? diff : 0;
}

/* ================= VIEW 1: 2026-27 EXAMS HUB ================= */
function viewExams2026Hub() {
  const sch = EXAMS_2026_DATA.schedule;
  const triPapers = EXAMS_2026_DATA.papers.filter(p => p.examType === "trimasik");
  const ardhPapers = EXAMS_2026_DATA.papers.filter(p => p.examType === "ardhvarshik");
  const daysLeft = getDaysUntilVarshik();
  const hist = state.examTestHistory || [];

  let body = "";
  if (examsHubTab === "dates") {
    body = `
      <div class="card mb-12" style="border-color:rgba(56,189,248,0.45);">
        <div class="flex-between mb-12">
          <div>
            <span class="badge">📘 1. त्रैमासिक परीक्षा 2026-27 (पूर्ण हो चुकी)</span>
            <div class="card-title mt-12">${esc(sch.trimasik.name)}</div>
            <div class="card-desc" style="color:#e2e8f0;">
              📅 <strong>कब हुई थी:</strong> ${esc(sch.trimasik.range)} | ⏰ <strong>समय:</strong> ${esc(sch.trimasik.timing)}<br>
              📚 <strong>पाठ्यक्रम:</strong> ${esc(sch.trimasik.syllabus_note)}
            </div>
          </div>
        </div>
        <div style="overflow-x:auto;">
          <table class="data-table">
            <thead><tr><th>परीक्षा तिथि</th><th>दिन</th><th>विषय</th><th>पूर्णांक</th><th>पेपर व टेस्ट</th></tr></thead>
            <tbody>
              ${sch.trimasik.dates.map(d => `
                <tr>
                  <td><strong style="color:#fcd34d;">${esc(d.date)}</strong></td>
                  <td>${esc(d.day)}</td>
                  <td><strong>${esc(d.sub)}</strong></td>
                  <td>${esc(d.marks)}</td>
                  <td>
                    <button type="button" class="btn btn-primary" style="padding:4px 9px;font-size:12px;" onclick="openExamPaper('${d.subId}_tri_2026')">📖 हल पेपर</button>
                    <button type="button" class="btn btn-green" style="padding:4px 9px;font-size:12px;" onclick="startExamRetest('${d.subId}_tri_2026')">🚀 टेस्ट</button>
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="card mb-12" style="border-color:rgba(245,158,11,0.5);">
        <div class="flex-between mb-12">
          <div>
            <span class="badge badge-amber">📗 2. अर्धवार्षिक / छमाही परीक्षा 2026-27 (पूर्ण हो चुकी)</span>
            <div class="card-title mt-12">${esc(sch.ardhvarshik.name)}</div>
            <div class="card-desc" style="color:#e2e8f0;">
              📅 <strong>कब हुई थी:</strong> ${esc(sch.ardhvarshik.range)} | ⏰ <strong>समय:</strong> ${esc(sch.ardhvarshik.timing)}<br>
              📚 <strong>पाठ्यक्रम:</strong> ${esc(sch.ardhvarshik.syllabus_note)}
            </div>
          </div>
        </div>
        <div style="overflow-x:auto;">
          <table class="data-table">
            <thead><tr><th>परीक्षा तिथि</th><th>दिन</th><th>विषय</th><th>पूर्णांक</th><th>पेपर व टेस्ट</th></tr></thead>
            <tbody>
              ${sch.ardhvarshik.dates.map(d => `
                <tr>
                  <td><strong style="color:#fcd34d;">${esc(d.date)}</strong></td>
                  <td>${esc(d.day)}</td>
                  <td><strong>${esc(d.sub)}</strong></td>
                  <td>${esc(d.marks)}</td>
                  <td>
                    <button type="button" class="btn btn-amber" style="padding:4px 9px;font-size:12px;" onclick="openExamPaper('${d.subId}_ardh_2026')">📖 हल पेपर</button>
                    <button type="button" class="btn btn-green" style="padding:4px 9px;font-size:12px;" onclick="startExamRetest('${d.subId}_ardh_2026')">🚀 टेस्ट</button>
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="card" style="border-color:rgba(16,185,129,0.5);">
        <div class="flex-between mb-12">
          <div>
            <span class="badge badge-green">🏆 3. आगामी वार्षिक मुख्य परीक्षा 2027 (MPBSE आधिकारिक टाइम टेबल)</span>
            <div class="card-title mt-12">${esc(sch.varshik.name)}</div>
            <div class="card-desc" style="color:#e2e8f0;">
              📅 <strong>तिथियाँ:</strong> ${esc(sch.varshik.range)} | ⏰ <strong>समय:</strong> ${esc(sch.varshik.timing)}
            </div>
          </div>
          ${daysLeft > 0 ? `<span class="badge badge-amber" style="font-size:13px;padding:6px 12px;">⏳ लगभग ${daysLeft} दिन शेष</span>` : ""}
        </div>
        <div style="overflow-x:auto;">
          <table class="data-table">
            <thead><tr><th>मुख्य परीक्षा तिथि (2027)</th><th>दिन</th><th>विषय</th><th>सैद्धांतिक पूर्णांक</th></tr></thead>
            <tbody>
              ${sch.varshik.dates.map(d => `
                <tr>
                  <td><strong style="color:#6ee7b7;">${esc(d.date)}</strong></td>
                  <td>${esc(d.day)}</td>
                  <td><strong>${esc(d.sub)}</strong></td>
                  <td>${esc(d.marks)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  } else if (examsHubTab === "trimasik" || examsHubTab === "ardhvarshik") {
    const list = examsHubTab === "trimasik" ? triPapers : ardhPapers;
    const isTri = examsHubTab === "trimasik";
    body = `
      <div class="card mb-12" style="border-color:rgba(16,185,129,0.5);">
        <div class="card-title" style="color:#6ee7b7;font-size:14.5px;margin-bottom:6px;">🏛️ MP Board के पेपर कैसे बनते हैं और स्कूलों में कैसे आते हैं?</div>
        <div style="font-size:12.8px;color:#cbd5e1;line-height:1.65;">
          • <strong>राज्य स्तर (DPI भोपाल):</strong> मध्य प्रदेश के सभी सरकारी विद्यालयों (जैसे सांदीपनि विद्यालय / Govt HSS) के मुख्य विषयों के त्रैमासिक व अर्धवार्षिक पेपर <strong>लोक शिक्षण संचालनालय (DPI), भोपाल</strong> द्वारा राज्य स्तर पर बनाए व छपवाए जाते हैं।<br>
          • <strong>सेट (A, B, C, D) और QR कोड सुरक्षा:</strong> एक ही पेपर के 4 सेट (Set A, B, C, D) बनते हैं—जैसे आपके भूगोल पेपर पर कोड <strong>1261-26H1211-B</strong> लिखा है (26H = 2026 Half-Yearly, B = सेट B) और हर पेज पर सुरक्षा QR कोड होता है।<br>
          • <strong>जिला वितरण (DEO):</strong> ये सीलबंद बंडल भोपाल से हर जिले के <strong>DEO / उत्कृष्ट विद्यालय</strong> में भेजे जाते हैं, जहाँ से स्कूलों को मिलते हैं। अलग-अलग जिलों में अलग सेट (A/B/C/D) जा सकता है, पर सिलेबस व 20-प्रश्न का ब्लूप्रिंट एक ही रहता है।<br>
          • <strong>✅ सत्यापित असली पेपर:</strong> भूगोल अर्धवार्षिक 2026-27 में आपके मूल पेपर <strong>1261-26H1211-B</strong> के पेज 1–3 के सभी 18 प्रश्न (प्र.1, प्र.2, प्र.3) 100% हूबहू उत्तर सहित जोड़ दिए गए हैं!
        </div>
      </div>
      <div class="grid-cards">
        ${list.map(p => {
          const qCnt = p.mcqs.length + p.blanks.length + p.truefalse.length + p.match.length + p.oneword.length + p.short2.length + p.short3.length + p.long4.length;
          return `
            <div class="card" style="display:flex;flex-direction:column;justify-content:space-between;">
              <div>
                <div class="flex-between mb-12">
                  <span style="font-size:26px;">${p.icon}</span>
                  <span class="badge ${isTri ? '' : 'badge-amber'}">📅 ${esc(p.examDate)}</span>
                </div>
                <div class="card-title">${esc(p.subName)}</div>
                <div class="card-desc" style="color:#cbd5e1;margin-bottom:6px;">${esc(p.syllabusCovered)}</div>
                <div style="font-size:12px;color:#7dd3fc;font-weight:700;margin-bottom:12px;">
                  पूर्णांक: ${p.totalMarks} अंक • कुल ${qCnt} हल प्रश्न (खंड अ, ब, स, द)
                </div>
              </div>
              <div class="flex-row">
                <button type="button" class="btn btn-primary" style="flex:1;justify-content:center;" onclick="openExamPaper('${p.id}')">📖 पूरा हल पेपर</button>
                <button type="button" class="btn btn-green" style="flex:1;justify-content:center;" onclick="startExamRetest('${p.id}')">🚀 ऑनलाइन टेस्ट</button>
              </div>
            </div>
          `;
        }).join("")}
      </div>
    `;
  } else if (examsHubTab === "scores") {
    body = hist.length ? `
      <div class="card">
        <div class="card-title mb-12">📊 आपके 2026-27 पेपर री-टेस्ट का पूरा रिकॉर्ड</div>
        <div style="overflow-x:auto;">
          <table class="data-table">
            <thead><tr><th>दिनांक</th><th>परीक्षा व विषय</th><th>वस्तुनिष्ठ स्कोर</th><th>कुल स्कोर</th><th>प्रतिशत</th><th>पुनः अभ्यास</th></tr></thead>
            <tbody>
              ${hist.map(h => `
                <tr>
                  <td>${esc(h.date)}</td>
                  <td><strong>${esc(h.title)}</strong></td>
                  <td>${h.objGot} / ${h.objMax}</td>
                  <td><strong style="color:#6ee7b7;">${h.totalGot} / ${h.totalMax}</strong></td>
                  <td><span class="badge ${h.pct>=75?'badge-green':'badge-amber'}">${h.pct}%</span></td>
                  <td><button type="button" class="btn" style="padding:4px 9px;font-size:12px;" onclick="startExamRetest('${h.paperId}')">🔄 फिर दें</button></td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    ` : `
      <div class="card">
        <div class="card-title">अभी तक कोई 2026 पेपर टेस्ट नहीं दिया गया है।</div>
        <div class="card-desc mt-12">ऊपर <strong>त्रैमासिक पेपर</strong> या <strong>अर्धवार्षिक पेपर</strong> टैब खोलकर किसी भी विषय का <strong>🚀 ऑनलाइन टेस्ट</strong> शुरू करें।</div>
      </div>
    `;
  }

  return `
    <div class="exam-banner-card">
      <span class="badge badge-amber">📋 MP Board सत्र 2026–27 • वार्षिक परीक्षा 2027 महा-तैयारी</span>
      <h1 style="margin-top:6px;">📋 2026 त्रैमासिक व अर्धवार्षिक परीक्षा — सभी 5 विषयों के हल पेपर + ऑनलाइन टेस्ट</h1>
      <p style="margin-top:4px;color:#cbd5e1;font-size:13.5px;">
        • <strong>त्रैमासिक परीक्षा 2026:</strong> 07 से 17 सितंबर 2026 &nbsp;|&nbsp;
        <strong>अर्धवार्षिक परीक्षा 2026:</strong> 18 नवंबर से 01 दिसंबर 2026 &nbsp;|&nbsp;
        <strong>वार्षिक मुख्य परीक्षा 2027:</strong> 17 फरवरी से 19 मार्च 2027
      </p>
    </div>

    <div class="tabs">
      <button type="button" class="tab-btn ${examsHubTab==='dates'?'active':''}" onclick="setExamsHubTab('dates')">📅 परीक्षा तिथियाँ (कब हुईं/होंगी)</button>
      <button type="button" class="tab-btn ${examsHubTab==='trimasik'?'active':''}" onclick="setExamsHubTab('trimasik')">📘 त्रैमासिक पेपर 2026 (5 विषय)</button>
      <button type="button" class="tab-btn ${examsHubTab==='ardhvarshik'?'active':''}" onclick="setExamsHubTab('ardhvarshik')">📗 अर्धवार्षिक पेपर 2026 (5 विषय)</button>
      <button type="button" class="tab-btn ${examsHubTab==='scores'?'active':''}" onclick="setExamsHubTab('scores')">📊 मेरे टेस्ट स्कोर (${hist.length})</button>
    </div>

    ${body}
  `;
}

/* ================= VIEW 2: COMPLETE SECTION-BY-SECTION SOLVED PAPER ================= */
function viewExamPaperDetail(paperId) {
  const p = getExamPaperById(paperId);
  if (!p) return viewExams2026Hub();
  const ansCls = examHideAnswers ? "qa-a hidden-ans" : "qa-a";

  const secAHTML = `
    <div class="exam-sec-head">खंड 'अ' — वस्तुनिष्ठ प्रश्न (प्रश्न क्रमांक 1 से 5 — संपूर्ण हल सहित)</div>

    <div class="card mb-12">
      <div class="card-title" style="color:#7dd3fc;">प्र.1 सही विकल्प चुनकर लिखिए (6 × 1 = 6 अंक)</div>
      ${p.mcqs.map((m, i) => `
        <div class="qa-item mt-12">
          <div class="qa-q">${i + 1}. ${esc(m.q)}</div>
          <div style="font-size:13.2px;color:#cbd5e1;margin:6px 0;">
            ${m.opts.map((o, oi) => `<span class="chip">${["(अ)","(ब)","(स)","(द)"][oi]} ${esc(o)}</span>`).join("")}
          </div>
          <div class="${ansCls}"><strong>सही उत्तर:</strong> ${["(अ)","(ब)","(स)","(द)"][m.ans]} ${esc(m.opts[m.ans])}</div>
        </div>
      `).join("")}
    </div>

    <div class="card mb-12">
      <div class="card-title" style="color:#7dd3fc;">प्र.2 रिक्त स्थानों की पूर्ति कीजिए (6 × 1 = 6 अंक)</div>
      ${p.blanks.map((b, i) => `
        <div class="qa-item mt-12">
          <div class="qa-q">${i + 1}. ${esc(b.q)}</div>
          <div class="${ansCls}"><strong>सही उत्तर:</strong> ${esc(b.a)}</div>
        </div>
      `).join("")}
    </div>

    <div class="card mb-12">
      <div class="card-title" style="color:#7dd3fc;">प्र.3 सत्य / असत्य बताइए (6 × 1 = 6 अंक)</div>
      ${p.truefalse.map((t, i) => `
        <div class="qa-item mt-12">
          <div class="qa-q">${i + 1}. ${esc(t.q)}</div>
          <div class="${ansCls}"><strong>${t.ans ? '✅ सत्य' : '❌ असत्य'}</strong> — ${esc(t.exp)}</div>
        </div>
      `).join("")}
    </div>

    <div class="card mb-12">
      <div class="card-title" style="color:#7dd3fc;">प्र.4 सही जोड़ी मिलाइए (5 × 1 = 5 अंक — सीधा सही मिलान)</div>
      <div style="overflow-x:auto;">
        <table class="data-table">
          <thead><tr><th>स्तंभ 'अ' (प्रश्न)</th><th>स्तंभ 'ब' (सही उत्तर मिलान)</th></tr></thead>
          <tbody>
            ${p.match.map(m => `<tr><td><strong>${esc(m.left)}</strong></td><td style="color:${examHideAnswers?'transparent':'#6ee7b7'};font-weight:700;">${esc(m.right)}</td></tr>`).join("")}
          </tbody>
        </table>
      </div>
    </div>

    <div class="card mb-12">
      <div class="card-title" style="color:#7dd3fc;">प्र.5 एक शब्द / एक वाक्य में उत्तर लिखिए (5 × 1 = 5 अंक)</div>
      ${p.oneword.map((o, i) => `
        <div class="qa-item mt-12">
          <div class="qa-q">${i + 1}. ${esc(o.q)}</div>
          <div class="${ansCls}"><strong>उत्तर:</strong> ${esc(o.a)}</div>
        </div>
      `).join("")}
    </div>
  `;

  const secBHTML = `
    <div class="exam-sec-head">खंड 'ब' — अति लघु उत्तरीय प्रश्न (2 अंक • शब्द सीमा लगभग 30 शब्द)</div>
    ${p.short2.map((q, i) => `
      <div class="qa-item">
        <span class="badge badge-amber mb-12">प्र.${6 + i} • 2 अंक</span>
        <div class="qa-q">${esc(q.q)}</div>
        <div class="${ansCls}">${esc(q.a)}</div>
      </div>
    `).join("")}
  `;

  const secCHTML = `
    <div class="exam-sec-head">खंड 'स' — लघु उत्तरीय प्रश्न (3 अंक • शब्द सीमा लगभग 75 शब्द)</div>
    ${p.short3.map((q, i) => `
      <div class="qa-item">
        <span class="badge badge-purple mb-12">प्र.${6 + p.short2.length + i} • 3 अंक</span>
        <div class="qa-q">${esc(q.q)}</div>
        <div class="${ansCls}">${esc(q.a)}</div>
      </div>
    `).join("")}
  `;

  const secDHTML = `
    <div class="exam-sec-head">खंड 'द' — दीर्घ उत्तरीय / मानचित्र / पत्र-निबंध प्रश्न (4–5 अंक • शब्द सीमा लगभग 120 शब्द)</div>
    ${p.long4.map((q, i) => `
      <div class="qa-item">
        <span class="badge badge-green mb-12">प्र.${6 + p.short2.length + p.short3.length + i} • 4–5 अंक</span>
        <div class="qa-q">${esc(q.q)}</div>
        <div class="${ansCls}">${esc(q.a)}</div>
      </div>
    `).join("")}
  `;

  let rendered = "";
  if (examPaperSec === "all") rendered = secAHTML + secBHTML + secCHTML + secDHTML;
  else if (examPaperSec === "secA") rendered = secAHTML;
  else if (examPaperSec === "secB") rendered = secBHTML;
  else if (examPaperSec === "secC") rendered = secCHTML;
  else if (examPaperSec === "secD") rendered = secDHTML;

  return `
    <div class="exam-banner-card">
      <div class="flex-between">
        <div>
          <span class="badge badge-amber">📅 परीक्षा तिथि: ${esc(p.examDate)}</span>
          <span class="badge">⏰ ${esc(p.timing)}</span>
          <span class="badge badge-green">पूर्णांक: ${p.totalMarks} अंक</span>
          <h1 style="margin-top:8px;">${p.icon} ${esc(p.examTitle)}</h1>
          ${p.paperCode ? `<div style="margin-top:6px;"><span class="badge badge-green">✅ मूल पेपर कोड: ${esc(p.paperCode)} • ${esc(p.verifiedPages)}</span></div>` : ""}
          <p style="margin-top:6px;color:#cbd5e1;font-size:13px;">📚 पाठ्यक्रम: ${esc(p.syllabusCovered)}</p>
        </div>
      </div>
      <div class="flex-row mt-12">
        <button type="button" class="btn btn-green" onclick="startExamRetest('${p.id}')">🚀 इस पेपर का ऑनलाइन टेस्ट दें (Re-Test)</button>
        <button type="button" class="btn btn-primary" onclick="toggleExamHideAnswers()">
          ${examHideAnswers ? '👁️ सभी उत्तर दिखाएँ' : '🙈 उत्तर छिपाकर स्वयं अभ्यास करें'}
        </button>
      </div>
    </div>

    <div class="tabs">
      <button type="button" class="tab-btn ${examPaperSec==='all'?'active':''}" onclick="setExamPaperSec('all')">📄 पूरा पेपर (सभी खंड)</button>
      <button type="button" class="tab-btn ${examPaperSec==='secA'?'active':''}" onclick="setExamPaperSec('secA')">खंड-अ (वस्तुनिष्ठ)</button>
      <button type="button" class="tab-btn ${examPaperSec==='secB'?'active':''}" onclick="setExamPaperSec('secB')">खंड-ब (2 अंक)</button>
      <button type="button" class="tab-btn ${examPaperSec==='secC'?'active':''}" onclick="setExamPaperSec('secC')">खंड-स (3 अंक)</button>
      <button type="button" class="tab-btn ${examPaperSec==='secD'?'active':''}" onclick="setExamPaperSec('secD')">खंड-द (4–5 अंक)</button>
    </div>

    ${rendered}

    ${renderChapterCustomPhotos("paper_" + p.id)}
  `;
}

/* ================= VIEW 3: LIVE INTERACTIVE ONLINE RE-TEST MODE ================= */
function viewExamRetest(paperId) {
  const p = getExamPaperById(paperId);
  if (!p || !retestState || retestState.paperId !== paperId) {
    startExamRetest(paperId);
    return "";
  }
  const t = calcRetestTotals(p);

  if (retestState.submitted) {
    setTimeout(() => drawExamScoreCard(p, t), 80);
    return `
      <div class="section-title">🏆 ${esc(p.examTitle)} — आपका ऑनलाइन टेस्ट परिणाम</div>
      <div class="card mb-12" style="text-align:center;">
        <canvas id="examRetestCanvas" width="820" height="480" style="max-width:100%;height:auto;border-radius:12px;border:1px solid var(--border);"></canvas>
        <div class="flex-row mt-12" style="justify-content:center;">
          <button type="button" class="btn btn-green" onclick="downloadExamScoreCard()">⬇️ स्कोर कार्ड डाउनलोड करें (PNG)</button>
          <button type="button" class="btn btn-amber" onclick="startExamRetest('${p.id}')">🔄 यह टेस्ट दोबारा दें</button>
          <button type="button" class="btn btn-primary" onclick="openExamPaper('${p.id}')">📖 पूरा हल पेपर देखें</button>
        </div>
      </div>

      <div class="section-title">🔎 वस्तुनिष्ठ प्रश्नों की उत्तर समीक्षा (Answer Review)</div>
      ${p.mcqs.map((m, i) => {
        const picked = retestState.mcqAns[i];
        const ok = picked === m.ans;
        return `
          <div class="qa-item">
            <div class="qa-q">${i + 1}. ${esc(m.q)}</div>
            <div class="qa-a" style="border-left-color:${ok ? '#10b981' : '#ef4444'};">
              आपका उत्तर: <strong>${picked != null ? esc(m.opts[picked]) : 'छोड़ दिया'}</strong> ${ok ? '✅ सही (+1)' : '❌ गलत (0)'}<br>
              सही उत्तर: <strong style="color:#6ee7b7;">${esc(m.opts[m.ans])}</strong>
            </div>
          </div>
        `;
      }).join("")}
      ${p.truefalse.map((tf, i) => {
        const picked = retestState.tfAns[i];
        const ok = picked === tf.ans;
        return `
          <div class="qa-item">
            <div class="qa-q">सत्य/असत्य ${i + 1}: ${esc(tf.q)}</div>
            <div class="qa-a" style="border-left-color:${ok ? '#10b981' : '#ef4444'};">
              आपका उत्तर: <strong>${picked === true ? 'सत्य' : picked === false ? 'असत्य' : 'छोड़ दिया'}</strong> ${ok ? '✅ सही (+1)' : '❌ गलत (0)'}<br>
              सही व्याख्या: ${esc(tf.exp)}
            </div>
          </div>
        `;
      }).join("")}
    `;
  }

  const renderSelfCheckCard = (key, label, qText, aText, maxMarks) => {
    const isRev = !!retestState.revealed[key];
    const g = retestState.selfChecks[key];
    const half = maxMarks / 2;
    return `
      <div class="qa-item">
        <div class="flex-between mb-12">
          <span class="badge badge-amber">${esc(label)} (${maxMarks} अंक)</span>
          <button type="button" class="btn" style="padding:4px 10px;font-size:12px;" onclick="revealRetestItem('${key}')">${isRev ? '🙈 उत्तर छिपाएँ' : '👁️ मॉडल उत्तर देखें'}</button>
        </div>
        <div class="qa-q">${esc(qText)}</div>
        ${isRev ? `<div class="qa-a mt-12">${esc(aText)}</div>` : `<div style="font-size:12.5px;color:#94a3b8;margin-top:4px;">पहले अपना उत्तर मन में या कॉपी में लिखें, फिर मॉडल उत्तर देखकर नीचे स्वयं अंक दें।</div>`}
        <div class="tf-row">
          <button type="button" class="grade-btn ${g === maxMarks ? 'sel-ok' : ''}" onclick="gradeRetestSelf('${key}', ${maxMarks})">✅ सही था (+${maxMarks})</button>
          ${maxMarks >= 2 ? `<button type="button" class="grade-btn ${g === half ? 'sel-mid' : ''}" onclick="gradeRetestSelf('${key}', ${half})">🟡 आधा सही (+${half})</button>` : ""}
          <button type="button" class="grade-btn ${g === 0 ? 'sel-no' : ''}" onclick="gradeRetestSelf('${key}', 0)">❌ नहीं आया (0)</button>
        </div>
      </div>
    `;
  };

  return `
    <div class="exam-banner-card">
      <div class="flex-between">
        <div>
          <span class="badge badge-green">🚀 लाइव ऑनलाइन री-टेस्ट मोड</span>
          <h1 style="margin-top:6px;">${p.icon} ${esc(p.examTitle)}</h1>
          <p style="font-size:12.5px;color:#cbd5e1;">वस्तुनिष्ठ प्रश्न अपने आप जाँचे जाएंगे + लघु/दीर्घ प्रश्नों का मॉडल उत्तर देखकर स्वयं अंक दें।</p>
        </div>
        <div class="timer-pill">⏱️ शेष समय: <span id="retestTimerTxt">${formatExamTimer(retestState.secondsLeft)}</span></div>
      </div>
    </div>

    <div class="exam-sec-head">भाग 1 — सही विकल्प (ऑटो-चेक • 6 × 1 = 6 अंक)</div>
    ${p.mcqs.map((m, i) => `
      <div class="qa-item">
        <div class="qa-q">${i + 1}. ${esc(m.q)}</div>
        <div class="mt-12">
          ${m.opts.map((opt, oi) => `
            <button type="button" class="quiz-opt" style="${retestState.mcqAns[i]===oi ? 'border-color:#38bdf8;background:rgba(56,189,248,0.22);color:#fff;' : ''}" onclick="pickRetestMcq(${i}, ${oi})">
              ${["(अ)","(ब)","(स)","(द)"][oi]} ${esc(opt)}
            </button>
          `).join("")}
        </div>
      </div>
    `).join("")}

    <div class="exam-sec-head">भाग 2 — सत्य / असत्य (ऑटो-चेक • 6 × 1 = 6 अंक)</div>
    ${p.truefalse.map((tf, i) => `
      <div class="qa-item">
        <div class="qa-q">${i + 1}. ${esc(tf.q)}</div>
        <div class="tf-row">
          <button type="button" class="grade-btn ${retestState.tfAns[i]===true ? 'sel-ok' : ''}" onclick="pickRetestTf(${i}, true)">✅ सत्य (True)</button>
          <button type="button" class="grade-btn ${retestState.tfAns[i]===false ? 'sel-no' : ''}" onclick="pickRetestTf(${i}, false)">❌ असत्य (False)</button>
        </div>
      </div>
    `).join("")}

    <div class="exam-sec-head">भाग 3 — रिक्त स्थान एवं एक वाक्य उत्तर (स्व-जाँच • 11 अंक)</div>
    ${p.blanks.map((b, i) => renderSelfCheckCard("bl_" + i, "रिक्त स्थान " + (i+1), b.q, "सही उत्तर: " + b.a, 1)).join("")}
    ${p.oneword.map((o, i) => renderSelfCheckCard("ow_" + i, "एक वाक्य " + (i+1), o.q, o.a, 1)).join("")}

    <div class="exam-sec-head">भाग 4 — लघु एवं दीर्घ उत्तरीय प्रश्न (बोर्ड लेखन स्व-जाँच)</div>
    ${p.short2.map((q, i) => renderSelfCheckCard("s2_" + i, "2 अंक प्रश्न " + (i+1), q.q, q.a, 2)).join("")}
    ${p.short3.map((q, i) => renderSelfCheckCard("s3_" + i, "3 अंक प्रश्न " + (i+1), q.q, q.a, 3)).join("")}
    ${p.long4.map((q, i) => renderSelfCheckCard("l4_" + i, "4 अंक प्रश्न " + (i+1), q.q, q.a, 4)).join("")}

    <div class="card mt-12" style="text-align:center;border-color:rgba(16,185,129,0.6);">
      <div style="font-size:14px;color:#cbd5e1;margin-bottom:10px;">सभी प्रश्नों के उत्तर देने के बाद नीचे बटन दबाकर अपना फाइनल स्कोर कार्ड देखें:</div>
      <button type="button" class="btn btn-green" style="padding:12px 24px;font-size:15.5px;" onclick="submitExamRetest()">🏆 टेस्ट सबमिट करें व स्कोर कार्ड देखें</button>
    </div>
  `;
}



/* ================= MISSION 95% — DAILY, WEEKLY & SUBJECT-WISE ANNUAL REVISION ENGINE ================= */
const MISSION95_DATA = {"bank": [{"id": "m_geo_1", "sub": "geo", "w": 1, "q": "'मानव भूगोल अस्थिर पृथ्वी और क्रियाशील मानव के बीच परिवर्तनशील संबंधों का अध्ययन है।' यह परिभाषा किसने दी?", "opts": ["फ्रेडरिक रैटजेल", "एलन सी. सैंपल", "विडाल-डी-ला-ब्लाश", "ग्रिफिथ टेलर"], "ans": 1, "exp": "यह प्रसिद्ध परिभाषा अमेरिकी भूगोलवेत्ता एलन चर्चिल सैंपल ने दी थी।"}, {"id": "m_geo_2", "sub": "geo", "w": 1, "q": "'संभववाद' (Possibilism) शब्द का सर्वप्रथम प्रयोग किस विद्वान ने किया?", "opts": ["रैटजेल", "लूसियन फेब्रे", "हंटिंगटन", "ग्रिफिथ टेलर"], "ans": 1, "exp": "संभववाद शब्द का सर्वप्रथम प्रयोग फ्रांसीसी विद्वान लूसियन फेब्रे ने किया।"}, {"id": "m_geo_3", "sub": "geo", "w": 1, "q": "विश्व की लगभग 90 प्रतिशत जनसंख्या कितने प्रतिशत स्थल भाग पर निवास करती है?", "opts": ["50 प्रतिशत", "25 प्रतिशत", "10 प्रतिशत", "5 प्रतिशत"], "ans": 2, "exp": "विश्व की लगभग 90% जनसंख्या केवल 10% स्थल भाग पर निवास करती है।"}, {"id": "m_geo_4", "sub": "geo", "w": 1, "q": "अफ्रीका की 'कटंगा-जांबिया पेटी' किस खनिज के कारण सघन बसी हुई है?", "opts": ["कोयला", "तांबा", "सोना", "हीरा"], "ans": 1, "exp": "कटंगा-जांबिया पेटी तांबा खनन के कारण बड़ी आबादी को आकर्षित करती है।"}, {"id": "m_geo_5", "sub": "geo", "w": 2, "q": "संयुक्त राष्ट्र विकास कार्यक्रम (UNDP) किस वर्ष से प्रतिवर्ष मानव विकास प्रतिवेदन (HDR) प्रकाशित कर रहा है?", "opts": ["1985", "1990", "1995", "2000"], "ans": 1, "exp": "UNDP वर्ष 1990 से प्रतिवर्ष मानव विकास सूचकांक (HDI) रिपोर्ट जारी कर रहा है।"}, {"id": "m_geo_6", "sub": "geo", "w": 2, "q": "च्यूइंगगम को चूसने के बाद शेष बचा भाग 'चिकल' किस वृक्ष के दूध से बनता है?", "opts": ["रबड़ वृक्ष", "जैपोटा वृक्ष", "सिनकोना वृक्ष", "ताड़ वृक्ष"], "ans": 1, "exp": "चिकल (Chicle) जैपोटा वृक्ष के दूध से बनाया जाता है।"}, {"id": "m_geo_7", "sub": "geo", "w": 2, "q": "इंडोनेशिया और मलेशिया में स्थानांतरी (कर्तन एवं दहन) कृषि को किस नाम से जाना जाता है?", "opts": ["झूमिंग", "मिल्पा", "लदांग", "रोका"], "ans": 2, "exp": "इंडोनेशिया व मलेशिया में इसे लदांग, मेक्सिको में मिल्पा व उत्तर-पूर्व भारत में झूमिंग कहते हैं।"}, {"id": "m_geo_8", "sub": "geo", "w": 2, "q": "निम्नलिखित में से किस क्षेत्र को कभी 'विश्व की इस्पात राजधानी' और अब 'जंग का कटोरा' (Rust Bowl) कहा जाता है?", "opts": ["रूर प्रदेश", "पिट्सबर्ग", "जमशेदपुर", "टोक्यो-योकोहामा"], "ans": 1, "exp": "संयुक्त राज्य अमेरिका के पिट्सबर्ग क्षेत्र को अब 'जंग का कटोरा' कहा जाता है।"}, {"id": "m_geo_9", "sub": "geo", "w": 3, "q": "वे उद्योग जो किसी विशिष्ट कच्चे माल पर निर्भर नहीं करते और सड़क पहुँच वाले किसी भी स्थान पर लग सकते हैं, क्या कहलाते हैं?", "opts": ["आधारभूत उद्योग", "स्वच्छंद उद्योग (Footloose)", "कुटीर उद्योग", "खनिज उद्योग"], "ans": 1, "exp": "स्वच्छंद उद्योग हल्के पुर्जों का उपयोग करते हैं और प्रदूषण नहीं फैलाते।"}, {"id": "m_geo_10", "sub": "geo", "w": 3, "q": "विश्व का अकेला सबसे बड़ा तृतीयक क्रियाकलाप (सेवा क्षेत्र) कौन-सा है?", "opts": ["बैंकिंग", "पर्यटन", "बीमा", "परिवहन"], "ans": 1, "exp": "पर्यटन विश्व का सबसे बड़ा तृतीयक क्रियाकलाप है जो करोड़ों लोगों को रोजगार देता है।"}, {"id": "m_geo_11", "sub": "geo", "w": 3, "q": "कनाडा का 'पार-कैनेडियन रेलमार्ग' किन दो नगरों को आपस में जोड़ता है?", "opts": ["पर्थ से सिडनी", "सेंट पीटर्सबर्ग से व्लादिवोस्तोक", "हैलिफैक्स से वैंकूवर", "न्यूयॉर्क से सैन फ्रांसिस्को"], "ans": 2, "exp": "7,050 किमी लंबा पार-कैनेडियन रेलमार्ग पूर्व में हैलिफैक्स को पश्चिम में वैंकूवर से जोड़ता है।"}, {"id": "m_geo_12", "sub": "geo", "w": 3, "q": "अमेरिका की प्रसिद्ध 'बिग इंच' (Big Inch) पाइपलाइन द्वारा किसका परिवहन किया जाता है?", "opts": ["जल", "पेट्रोलियम", "दूध", "कोयला"], "ans": 1, "exp": "बिग इंच पाइपलाइन मैक्सिको की खाड़ी के तेल कुओं से उत्तर-पूर्वी राज्यों तक पेट्रोलियम पहुँचाती है।"}, {"id": "m_geo_13", "sub": "geo", "w": 4, "q": "'सन्नगर' (Conurbation) शब्दावली का सर्वप्रथम प्रयोग 1915 में किसने किया था?", "opts": ["जीन गॉटमैन", "पैट्रिक गिडीज", "ग्रिफिथ टेलर", "रैटजेल"], "ans": 1, "exp": "1915 में पैट्रिक गिडीज ने सन्नगर और 1957 में जीन गॉटमैन ने विश्वनगरी (Megalopolis) शब्द दिया।"}, {"id": "m_geo_14", "sub": "geo", "w": 4, "q": "भारत की जनगणना में 'मुख्य श्रमिक' वह व्यक्ति है जो एक वर्ष में कम-से-कम कितने दिन काम करता है?", "opts": ["100 दिन", "150 दिन", "183 दिन (6 माह)", "300 दिन"], "ans": 2, "exp": "183 दिन या अधिक कार्य करने वाले मुख्य श्रमिक और उससे कम कार्य करने वाले सीमांत श्रमिक कहलाते हैं।"}, {"id": "m_geo_15", "sub": "geo", "w": 5, "q": "भारत के किस राज्य में कॉफी (कहवा) का देश के कुल उत्पादन का दो-तिहाई से अधिक भाग पैदा होता है?", "opts": ["केरल", "तमिलनाडु", "कर्नाटक", "असम"], "ans": 2, "exp": "कर्नाटक भारत का सर्वाधिक कॉफी उत्पादक राज्य है (अरेबिका सर्वोत्तम किस्म है)।"}, {"id": "m_geo_16", "sub": "geo", "w": 5, "q": "राजस्थान में वर्षा जल संग्रहण के पारंपरिक भूमिगत ढाँचों को स्थानीय भाषा में क्या कहा जाता है?", "opts": ["बावड़ी", "कुंड या टांका", "लैगून", "कयाल"], "ans": 1, "exp": "राजस्थान में वर्षा जल संग्रहण के पारंपरिक भूमिगत टैंक कुंड या टांका कहलाते हैं।"}, {"id": "m_geo_17", "sub": "geo", "w": 6, "q": "भारत में सर्वप्रथम खनिज तेल (पेट्रोलियम) का उत्पादन किस स्थान पर शुरू हुआ था?", "opts": ["मुंबई हाई", "अंकलेश्वर", "डिगबोई (असम)", "कलोल"], "ans": 2, "exp": "असम का डिगबोई भारत का सबसे पुराना तेल क्षेत्र है।"}, {"id": "m_geo_18", "sub": "geo", "w": 6, "q": "राउरकेला इस्पात संयंत्र (ओडिशा) किस देश के सहयोग से स्थापित किया गया था?", "opts": ["रूस", "जर्मनी", "ब्रिटेन", "जापान"], "ans": 1, "exp": "द्वितीय योजना में राउरकेला (जर्मनी), भिलाई (रूस) और दुर्गापुर (ब्रिटेन) के सहयोग से बने।"}, {"id": "m_geo_19", "sub": "geo", "w": 7, "q": "निम्नलिखित में से किस भारतीय समुद्री पत्तन को 'अरब सागर की रानी' कहा जाता है?", "opts": ["मुंबई", "कांडला", "कोच्चि", "मर्मागाओ"], "ans": 2, "exp": "केरल के वेम्बनाद कयाल के मुहाने पर स्थित कोच्चि पत्तन को 'अरब सागर की रानी' कहते हैं।"}, {"id": "m_geo_20", "sub": "geo", "w": 8, "q": "वृत्त आरेख (Pie Diagram) में 1 प्रतिशत कितने डिग्री केंद्रीय कोण के बराबर होता है?", "opts": ["1.8°", "3.6°", "7.2°", "10°"], "ans": 1, "exp": "कुल वृत्त 360° = 100%, इसलिए 1% = 360 ÷ 100 = 3.6°।"}, {"id": "m_hist_1", "sub": "hist", "w": 1, "q": "सिंधु घाटी सभ्यता का प्रसिद्ध 'विशाल स्नानागार' (Great Bath) किस पुरास्थल से प्राप्त हुआ है?", "opts": ["हड़प्पा", "मोहनजोदड़ो", "लोथल", "कालीबंगा"], "ans": 1, "exp": "विशाल स्नानागार मोहनजोदड़ो के दुर्ग क्षेत्र से प्राप्त हुआ है।"}, {"id": "m_hist_2", "sub": "hist", "w": 1, "q": "हड़प्पा सभ्यता के बाट मुख्यतः किस पत्थर से बनाए जाते थे?", "opts": ["सेलखड़ी", "चर्ट (Chert)", "संगमरमर", "ग्रेनाइट"], "ans": 1, "exp": "बाट चर्ट पत्थर के घनाकार होते थे और मुहरें सेलखड़ी पत्थर की बनी होती थीं।"}, {"id": "m_hist_3", "sub": "hist", "w": 1, "q": "सम्राट अशोक ने अपने संदेशों के प्रचार हेतु किन विशेष अधिकारियों की नियुक्ति की थी?", "opts": ["अमात्य", "धम्म महामात्र", "अमर-नायक", "सैन्य प्रमुख"], "ans": 1, "exp": "अशोक ने धम्म के प्रचार हेतु 'धम्म महामात्र' नामक अधिकारियों की नियुक्ति की थी।"}, {"id": "m_hist_4", "sub": "hist", "w": 2, "q": "महाभारत में लगभग कितने श्लोकों का विशाल संग्रह है?", "opts": ["10 हजार", "50 हजार", "1 लाख से अधिक", "25 हजार"], "ans": 2, "exp": "महाभारत विश्व का सबसे बड़ा महाकाव्य है जिसमें 1 लाख से अधिक श्लोक हैं।"}, {"id": "m_hist_5", "sub": "hist", "w": 2, "q": "सातवाहन वंश के शासक अपने नाम के साथ किसका नाम जोड़ते थे?", "opts": ["पिता का", "माता का (मातृनाम)", "गुरु का", "राजधानी का"], "ans": 1, "exp": "जैसे 'गौतमीपुत्र सातकर्णि' — सातवाहन राजा मातृनाम से चिह्नित होते थे।"}, {"id": "m_hist_6", "sub": "hist", "w": 2, "q": "गौतम बुद्ध ने अपना प्रथम उपदेश किस स्थान पर दिया था?", "opts": ["बोधगया", "सारनाथ", "लुंबिनी", "कुशीनगर"], "ans": 1, "exp": "बुद्ध को ज्ञान बोधगया में और प्रथम उपदेश (धर्मचक्रप्रवर्तन) सारनाथ में हुआ।"}, {"id": "m_hist_7", "sub": "hist", "w": 3, "q": "मध्यकालीन यात्री अल-बिरूनी किस देश (वर्तमान) से भारत आया था?", "opts": ["मोरक्को", "फ्रांस", "उज्बेकिस्तान", "पुर्तगाल"], "ans": 2, "exp": "अल-बिरूनी का जन्म 973 ई. में ख्वारिज्म (वर्तमान उज्बेकिस्तान) में हुआ था।"}, {"id": "m_hist_8", "sub": "hist", "w": 3, "q": "इब्न बतूता किस सुल्तान के शासनकाल में भारत (दिल्ली) पहुँचा था?", "opts": ["अलाउद्दीन खिलजी", "मुहम्मद बिन तुगलक", "अकबर", "इल्तुतमिश"], "ans": 1, "exp": "14वीं सदी में मोरक्को से इब्न बतूता मुहम्मद बिन तुगलक के समय भारत आया था।"}, {"id": "m_hist_9", "sub": "hist", "w": 4, "q": "दक्षिण भारत (तमिलनाडु) के 'अलवार' संत किस देवता के उपासक थे?", "opts": ["शिव", "विष्णु", "ब्रह्मा", "सूर्य"], "ans": 1, "exp": "अलवार विष्णु भक्त (प्रसिद्ध स्त्री भक्त आंडाल) तथा नयनार शिव भक्त थे।"}, {"id": "m_hist_10", "sub": "hist", "w": 4, "q": "दिल्ली में किस प्रसिद्ध सूफी संत की दरगाह स्थित है जिन्हें 'महबूब-ए-इलाही' कहा जाता था?", "opts": ["ख्वाजा मुइनुद्दीन चिश्ती", "शेख निजामुद्दीन औलिया", "बाबा फरीद", "शेख सलीम चिश्ती"], "ans": 1, "exp": "शेख निजामुद्दीन औलिया की दरगाह दिल्ली में तथा ख्वाजा मुइनुद्दीन चिश्ती की अजमेर में है।"}, {"id": "m_hist_11", "sub": "hist", "w": 4, "q": "विजयनगर साम्राज्य किस नदी के तट पर बसा हुआ था?", "opts": ["कावेरी", "तुंगभद्रा", "गोदावरी", "नर्मदा"], "ans": 1, "exp": "1336 में हरिहर व बुक्का ने तुंगभद्रा नदी के तट पर विजयनगर स्थापित किया।"}, {"id": "m_hist_12", "sub": "hist", "w": 5, "q": "विजयनगर के किस मंदिर में विश्व प्रसिद्ध 'पत्थर का रथ' स्थित है?", "opts": ["विरूपाक्ष मंदिर", "विट्ठल मंदिर", "हजारा राम मंदिर", "मीनाक्षी मंदिर"], "ans": 1, "exp": "विट्ठल मंदिर परिसर में प्रसिद्ध पत्थर का रथ स्थित है।"}, {"id": "m_hist_13", "sub": "hist", "w": 5, "q": "मुगल काल में जो किसान दूसरे गाँव जाकर ठेके पर खेती करते थे, वे क्या कहलाते थे?", "opts": ["खुदकाश्त", "पाहि-काश्त", "जमींदार", "मुकद्दम"], "ans": 1, "exp": "अपने गाँव में खेती करने वाले खुदकाश्त और दूसरे गाँव जाने वाले पाहि-काश्त कहलाते थे।"}, {"id": "m_hist_14", "sub": "hist", "w": 6, "q": "राजमहल की पहाड़ियों में संथालों को बसने के लिए अंग्रेजों द्वारा दी गई भूमि क्या कहलाती थी?", "opts": ["जमीदारी", "दामिन-ए-कोह", "रैयतवाड़ी", "इस्तमरारी"], "ans": 1, "exp": "1832 में संथालों के लिए सीमांकित क्षेत्र को 'दामिन-ए-कोह' नाम दिया गया था।"}, {"id": "m_hist_15", "sub": "hist", "w": 6, "q": "1857 के विद्रोह में कानपुर का नेतृत्व किसने किया था?", "opts": ["कुँवर सिंह", "नाना साहेब", "तात्या टोपे", "बेगम हजरत महल"], "ans": 1, "exp": "कानपुर में नाना साहेब, झांसी में रानी लक्ष्मीबाई, अवध में बेगम हजरत महल व बिहार में कुँवर सिंह ने नेतृत्व किया।"}, {"id": "m_hist_16", "sub": "hist", "w": 7, "q": "महात्मा गांधी ने भारत में अपना पहला सफल सत्याग्रह 1917 में कहाँ किया था?", "opts": ["खेड़ा", "अहमदाबाद", "चंपारण (बिहार)", "दांडी"], "ans": 2, "exp": "1917 में राजकुमार शुक्ल के आग्रह पर गांधीजी ने चंपारण में नील किसानों का सत्याग्रह किया।"}, {"id": "m_hist_17", "sub": "hist", "w": 7, "q": "गांधीजी ने 12 मार्च 1930 को साबरमती आश्रम से कौन-सी ऐतिहासिक यात्रा प्रारंभ की?", "opts": ["असहयोग यात्रा", "दांडी यात्रा (नमक सत्याग्रह)", "भारत छोड़ो यात्रा", "चंपारण यात्रा"], "ans": 1, "exp": "6 अप्रैल 1930 को दांडी पहुँचकर गांधीजी ने नमक कानून तोड़ा था।"}, {"id": "m_hist_18", "sub": "hist", "w": 7, "q": "'करो या मरो' का प्रसिद्ध नारा महात्मा गांधी ने किस आंदोलन में दिया था?", "opts": ["असहयोग आंदोलन (1920)", "सविनय अवज्ञा (1930)", "भारत छोड़ो आंदोलन (1942)", "खिलाफत आंदोलन"], "ans": 2, "exp": "8 अगस्त 1942 को बंबई से भारत छोड़ो आंदोलन में 'करो या मरो' का नारा दिया गया।"}, {"id": "m_hist_19", "sub": "hist", "w": 8, "q": "संविधान सभा में 13 दिसंबर 1946 को ऐतिहासिक 'उद्देश्य प्रस्ताव' किसने प्रस्तुत किया था?", "opts": ["डॉ. भीमराव अंबेडकर", "डॉ. राजेंद्र प्रसाद", "पं. जवाहरलाल नेहरू", "सरदार पटेल"], "ans": 2, "exp": "पं. जवाहरलाल नेहरू ने उद्देश्य प्रस्ताव रखा जो आगे चलकर संविधान की प्रस्तावना बना।"}, {"id": "m_hist_20", "sub": "hist", "w": 8, "q": "भारतीय संविधान को बनने में कुल कितना समय लगा था?", "opts": ["2 वर्ष 11 माह 18 दिन", "3 वर्ष 2 माह 10 दिन", "1 वर्ष 11 माह 18 दिन", "2 वर्ष 6 माह 15 दिन"], "ans": 0, "exp": "संविधान 26 नवंबर 1949 को अंगीकृत और 26 जनवरी 1950 को लागू हुआ।"}, {"id": "m_pol_1", "sub": "pol", "w": 1, "q": "पश्चिमी सैन्य गठबंधन 'नाटो' (NATO) की स्थापना किस वर्ष हुई थी?", "opts": ["1945", "1949", "1955", "1961"], "ans": 1, "exp": "अप्रैल 1949 में अमेरिका के नेतृत्व में 12 देशों ने NATO की स्थापना की थी।"}, {"id": "m_pol_2", "sub": "pol", "w": 1, "q": "सोवियत संघ के अंतिम राष्ट्रपति कौन थे जिन्होंने पेरेस्त्रोइका व ग्लासनोस्त सुधार किए?", "opts": ["लेनिन", "स्टालिन", "मिखाइल गोर्बाचेव", "बोरिस येल्तसिन"], "ans": 2, "exp": "मिखाइल गोर्बाचेव 1985 में सोवियत कम्युनिस्ट पार्टी के महासचिव बने थे।"}, {"id": "m_pol_3", "sub": "pol", "w": 2, "q": "यूरोपीय संघ (EU) का गठन 1992 में किस संधि के माध्यम से हुआ था?", "opts": ["बैंकॉक संधि", "मास्ट्रिच संधि", "जिनेवा संधि", "पेरिस संधि"], "ans": 1, "exp": "7 फरवरी 1992 की मास्ट्रिच संधि से यूरोपीय संघ अस्तित्व में आया।"}, {"id": "m_pol_4", "sub": "pol", "w": 2, "q": "आसियान (ASEAN) में वर्तमान में दक्षिण-पूर्व एशिया के कुल कितने सदस्य देश हैं?", "opts": ["5", "8", "10", "15"], "ans": 2, "exp": "5 संस्थापक देशों के बाद 5 और देश जुड़े; कुल 10 प्रमुख सदस्य देश हैं (मुख्यालय जकार्ता)।"}, {"id": "m_pol_5", "sub": "pol", "w": 3, "q": "श्रीलंका में जातीय संघर्ष किन दो प्रमुख समुदायों के बीच चला था?", "opts": ["हिंदू व बौद्ध", "सिंहली व तमिल", "अरब व कुर्द", "पश्तून व ताजिक"], "ans": 1, "exp": "बहुसंख्यक सिंहली और तमिल अल्पसंख्यक (LTTE) के बीच लंबा संघर्ष चला।"}, {"id": "m_pol_6", "sub": "pol", "w": 3, "q": "भारत और पाकिस्तान के बीच 1960 की 'सिंधु जल संधि' किस अंतर्राष्ट्रीय संस्था की मध्यस्थता से हुई?", "opts": ["WTO", "विश्व बैंक (World Bank)", "IMF", "UNESCO"], "ans": 1, "exp": "विश्व बैंक की मध्यस्थता से 1960 में सिंधु जल समझौता हुआ था।"}, {"id": "m_pol_7", "sub": "pol", "w": 4, "q": "संयुक्त राष्ट्र संघ (UNO) का मुख्यालय कहाँ स्थित है?", "opts": ["जिनेवा", "न्यूयॉर्क (USA)", "द हेग", "लंदन"], "ans": 1, "exp": "UNO का मुख्यालय न्यूयॉर्क में और अंतर्राष्ट्रीय न्यायालय (ICJ) का द हेग में है।"}, {"id": "m_pol_8", "sub": "pol", "w": 4, "q": "संयुक्त राष्ट्र सुरक्षा परिषद में अस्थायी सदस्यों की संख्या कितनी होती है (कार्यकाल 2 वर्ष)?", "opts": ["5", "10", "15", "20"], "ans": 1, "exp": "कुल 15 सदस्य = 5 स्थायी (वीटो-धारक) + 10 अस्थायी सदस्य (2 वर्ष के लिए चुने जाते हैं)।"}, {"id": "m_pol_9", "sub": "pol", "w": 4, "q": "निम्न में से कौन-सा देश संयुक्त राष्ट्र सुरक्षा परिषद का स्थायी (वीटो) सदस्य नहीं है?", "opts": ["फ्रांस", "चीन", "जापान", "रूस"], "ans": 2, "exp": "5 स्थायी सदस्य USA, रूस, ब्रिटेन, फ्रांस व चीन हैं; जापान स्थायी सदस्य नहीं है।"}, {"id": "m_pol_10", "sub": "pol", "w": 5, "q": "जैविक हथियार संधि (BWC) किस वर्ष हस्ताक्षरित हुई थी?", "opts": ["1968", "1972", "1992", "1997"], "ans": 1, "exp": "BWC 1972 में तथा रासायनिक हथियार संधि (CWC) 1992 में हुई थी।"}, {"id": "m_pol_11", "sub": "pol", "w": 5, "q": "1992 के रियो पृथ्वी सम्मेलन में पर्यावरण विकास के लिए कौन-सा कार्य-नियम अपनाया गया?", "opts": ["एजेंडा-21", "क्योटो-10", "मिशन-2000", "मार्शल प्लान"], "ans": 0, "exp": "रियो सम्मेलन में सतत विकास हेतु 'एजेंडा-21' स्वीकार किया गया था।"}, {"id": "m_pol_12", "sub": "pol", "w": 5, "q": "भारत ने 1991 में कौन-सी नई आर्थिक नीति अपनाई जिसने वैश्वीकरण को गति दी?", "opts": ["पंचशील नीति", "उदारीकरण, निजीकरण व वैश्वीकरण (LPG)", "हरित क्रांति", "राष्ट्रीयकरण नीति"], "ans": 1, "exp": "1991 के आर्थिक सुधारों (LPG) ने भारतीय अर्थव्यवस्था को विश्व बाजार से जोड़ा।"}, {"id": "m_pol_13", "sub": "pol", "w": 6, "q": "हैदराबाद रियासत का भारत में विलय 1948 में किस सैन्य अभियान द्वारा हुआ?", "opts": ["ऑपरेशन विजय", "ऑपरेशन पोलो", "ऑपरेशन ब्लू स्टार", "ऑपरेशन मेघदूत"], "ans": 1, "exp": "सितंबर 1948 में ऑपरेशन पोलो द्वारा हैदराबाद का भारत में विलय हुआ।"}, {"id": "m_pol_14", "sub": "pol", "w": 6, "q": "1956 के राज्य पुनर्गठन अधिनियम के तहत भारत में कितने राज्य और केंद्रशासित प्रदेश बनाए गए?", "opts": ["14 राज्य व 6 केंद्रशासित प्रदेश", "28 राज्य व 8 केंद्रशासित प्रदेश", "16 राज्य व 5 केंद्रशासित प्रदेश", "12 राज्य व 4 केंद्रशासित प्रदेश"], "ans": 0, "exp": "1956 में भाषाई आधार पर 14 राज्य और 6 केंद्रशासित प्रदेश गठित किए गए थे।"}, {"id": "m_pol_15", "sub": "pol", "w": 6, "q": "भारत में 'नियोजन' हेतु योजना आयोग का गठन किस वर्ष किया गया था?", "opts": ["1947", "1950", "1952", "1956"], "ans": 1, "exp": "मार्च 1950 में योजना आयोग बना (1 जनवरी 2015 को नीति आयोग ने इसका स्थान लिया)।"}, {"id": "m_pol_16", "sub": "pol", "w": 7, "q": "1965 के भारत-पाक युद्ध के बाद 'जय जवान, जय किसान' का नारा किस प्रधानमंत्री ने दिया?", "opts": ["पं. जवाहरलाल नेहरू", "लाल बहादुर शास्त्री", "इंदिरा गांधी", "मोरारजी देसाई"], "ans": 1, "exp": "तत्कालीन प्रधानमंत्री लाल बहादुर शास्त्री ने 'जय जवान, जय किसान' का अमर नारा दिया।"}, {"id": "m_pol_17", "sub": "pol", "w": 7, "q": "1971 के युद्ध के बाद 1972 में 'शिमला समझौता' किन दो नेताओं के बीच हुआ था?", "opts": ["नेहरू व चाऊ एन लाई", "इंदिरा गांधी व जुल्फिकार अली भुट्टो", "शास्त्री व अयूब खान", "वाजपेयी व मुशर्रफ"], "ans": 1, "exp": "जुलाई 1972 में इंदिरा गांधी व पाक नेता जुल्फिकार अली भुट्टो ने शिमला समझौता किया।"}, {"id": "m_pol_18", "sub": "pol", "w": 7, "q": "1975 के आपातकाल की जाँच के लिए जनता पार्टी सरकार ने किस आयोग का गठन किया था?", "opts": ["मंडल आयोग", "शाह आयोग", "फजल अली आयोग", "सरकारिया आयोग"], "ans": 1, "exp": "न्यायमूर्ति जे.सी. शाह की अध्यक्षता में मई 1977 में शाह जाँच आयोग बना था।"}, {"id": "m_pol_19", "sub": "pol", "w": 8, "q": "किस संविधान संशोधन द्वारा आपातकाल के लिए 'आंतरिक गड़बड़ी' की जगह 'सशस्त्र विद्रोह' शब्द जोड़ा गया?", "opts": ["42वाँ संशोधन", "44वाँ संशोधन (1978)", "73वाँ संशोधन", "86वाँ संशोधन"], "ans": 1, "exp": "44वें संविधान संशोधन (1978) ने आपातकाल के दुरुपयोग को रोकने के लिए यह सुधार किया।"}, {"id": "m_pol_20", "sub": "pol", "w": 8, "q": "भारतीय संविधान का अनुच्छेद 370 किस राज्य को विशेष दर्जा देता था (जिसे 2019 में समाप्त किया गया)?", "opts": ["नागालैंड", "जम्मू-कश्मीर", "सिक्किम", "असम"], "ans": 1, "exp": "अगस्त 2019 में अनुच्छेद 370 के विशेष प्रावधान समाप्त कर जम्मू-कश्मीर व लद्दाख दो UT बने।"}, {"id": "m_hin_1", "sub": "hin", "w": 1, "q": "हरिवंशराय बच्चन की कविता 'आत्मपरिचय' उनके किस काव्य-संग्रह से ली गई है?", "opts": ["मधुशाला", "निशा निमंत्रण", "मधुबाला", "एकांत संगीत"], "ans": 1, "exp": "'आत्मपरिचय' और 'दिन जल्दी-जल्दी ढलता है' निशा निमंत्रण संग्रह से संकलित हैं।"}, {"id": "m_hin_2", "sub": "hin", "w": 1, "q": "'कविता के बहाने' कविता के रचनाकार कौन हैं?", "opts": ["आलोक धन्वा", "कुँवर नारायण", "रघुवीर सहाय", "उमाशंकर जोशी"], "ans": 1, "exp": "कुँवर नारायण ने कविता की उड़ान को चिड़िया व फूल से भी अनंत बताया है।"}, {"id": "m_hin_3", "sub": "hin", "w": 2, "q": "'कैमरे में बंद अपाहिज' कविता किसके प्रति संवेदनहीनता पर व्यंग्य करती है?", "opts": ["शिक्षकों की", "दूरदर्शन / मीडिया कर्मियों की", "किसानों की", "नेताओं की"], "ans": 1, "exp": "रघुवीर सहाय ने टीवी मीडिया की व्यावसायिक संवेदनहीनता पर करारा व्यंग्य किया है।"}, {"id": "m_hin_4", "sub": "hin", "w": 2, "q": "'बादल राग' कविता निराला के किस काव्य-संग्रह से ली गई है?", "opts": ["अनामिका", "परिमल", "गीतिका", "तुलसीदास"], "ans": 0, "exp": "'बादल राग' सूर्यकांत त्रिपाठी निराला के प्रसिद्ध संग्रह 'अनामिका' से है।"}, {"id": "m_hin_5", "sub": "hin", "w": 3, "q": "महादेवी वर्मा के अनुसार 'भक्तिन' की कितनी बेटियाँ थीं?", "opts": ["एक", "दो", "तीन", "चार"], "ans": 2, "exp": "भक्तिन की तीन बेटियाँ थीं, जिसके कारण ससुराल में उसके साथ भेदभाव होता था।"}, {"id": "m_hin_6", "sub": "hin", "w": 3, "q": "'बाजार दर्शन' पाठ में चूर्ण बेचने वाले संतोषी व्यक्ति का नाम क्या था?", "opts": ["यशोधर बाबू", "भगत जी", "किशनदा", "दत्ता जी राव"], "ans": 1, "exp": "भगत जी रोज केवल छह आने का चूर्ण बेचते थे और बाजार के जादू से पूरी तरह मुक्त थे।"}, {"id": "m_hin_7", "sub": "hin", "w": 4, "q": "'काले मेघा पानी दे' संस्मरण के लेखक कौन हैं?", "opts": ["जैनेंद्र कुमार", "धर्मवीर भारती", "हजारी प्रसाद द्विवेदी", "बाबासाहेब अंबेडकर"], "ans": 1, "exp": "धर्मवीर भारती ने इसमें इंदर सेना के माध्यम से लोक-विश्वास व विज्ञान का द्वंद्व दिखाया है।"}, {"id": "m_hin_8", "sub": "hin", "w": 4, "q": "'शिरीष के फूल' ललित निबंध के लेखक कौन हैं?", "opts": ["महादेवी वर्मा", "आचार्य हजारी प्रसाद द्विवेदी", "फणीश्वरनाथ रेणु", "रामचंद्र शुक्ल"], "ans": 1, "exp": "हजारी प्रसाद द्विवेदी ने शिरीष के वृक्ष को कालजयी अवधूत (धैर्य व अडिगता का प्रतीक) कहा है।"}, {"id": "m_hin_9", "sub": "hin", "w": 5, "q": "'श्रम विभाजन और जाति-प्रथा' निबंध के लेखक कौन हैं?", "opts": ["महात्मा गांधी", "डॉ. भीमराव अंबेडकर", "जवाहरलाल नेहरू", "प्रेमचंद"], "ans": 1, "exp": "यह डॉ. अंबेडकर के प्रसिद्ध भाषण 'एनिहिलेशन ऑफ कास्ट' पर आधारित है।"}, {"id": "m_hin_10", "sub": "hin", "w": 5, "q": "'पहलवान की ढोलक' में लुट्टन पहलवान के कितने पुत्र थे जो महामारी में चल बसे?", "opts": ["एक", "दो", "तीन", "चार"], "ans": 1, "exp": "लुट्टन के दोनों पहलवान बेटे मलेरिया व हैजे की महामारी में चल बसे थे।"}, {"id": "m_hin_11", "sub": "hin", "w": 6, "q": "'सिल्वर वैडिंग' में यशोधर बाबू के बड़े बेटे भूषण ने उन्हें शादी की 25वीं सालगिरह पर क्या उपहार दिया?", "opts": ["घड़ी", "ऊनी ड्रेसिंग गाउन", "साइकिल", "टीवी"], "ans": 1, "exp": "बड़े बेटे भूषण ने उन्हें ऊनी ड्रेसिंग गाउन उपहार में दिया था।"}, {"id": "m_hin_12", "sub": "hin", "w": 6, "q": "'जूझ' पाठ मूलतः किस भाषा के उपन्यास का हिंदी अनुवाद है?", "opts": ["गुजराती", "मराठी", "बंगाली", "पंजाबी"], "ans": 1, "exp": "आनंद यादव का 'जूझ' मूलतः मराठी भाषा का साहित्य अकादमी पुरस्कार प्राप्त उपन्यास है।"}, {"id": "m_hin_13", "sub": "hin", "w": 6, "q": "'अतीत में दबे पाँव' के अनुसार मोहनजोदड़ो के महाकुंड (स्नानागार) की गहराई लगभग कितनी है?", "opts": ["3 फुट", "7 फुट", "15 फुट", "20 फुट"], "ans": 1, "exp": "महाकुंड लगभग 40 फुट लंबा, 25 फुट चौड़ा और 7 फुट गहरा है।"}, {"id": "m_hin_14", "sub": "hin", "w": 7, "q": "करुण रस का स्थायी भाव क्या होता है?", "opts": ["क्रोध", "शोक", "भय", "विस्मय"], "ans": 1, "exp": "करुण रस का स्थायी भाव 'शोक' होता है।"}, {"id": "m_hin_15", "sub": "hin", "w": 7, "q": "वात्सल्य रस का स्थायी भाव क्या होता है?", "opts": ["निर्वेद", "वत्सलता (संतान विषयक रति)", "उत्साह", "हास"], "ans": 1, "exp": "संतान के प्रति स्नेह का भाव वात्सल्य रस (स्थायी भाव: वत्सलता) कहलाता है।"}, {"id": "m_hin_16", "sub": "hin", "w": 7, "q": "'कवित्त' (मनहरण कवित्त) किस प्रकार का छंद है और इसमें कुल कितने वर्ण होते हैं?", "opts": ["मात्रिक छंद, 24 मात्राएँ", "वार्णिक छंद, 31 वर्ण", "मात्रिक छंद, 16 मात्राएँ", "वार्णिक छंद, 22 वर्ण"], "ans": 1, "exp": "कवित्त एक वार्णिक छंद है जिसके प्रत्येक चरण में 31 वर्ण (16, 15 पर यति) होते हैं।"}, {"id": "m_hin_17", "sub": "hin", "w": 7, "q": "'नारी बीच सारी है कि सारी बीच नारी है' — इस पंक्ति में कौन-सा अलंकार है?", "opts": ["भ्रांतिमान", "संदेह", "यमक", "अनुप्रास"], "ans": 1, "exp": "अंत तक अनिश्चय (संदेह) बना रहने से यहाँ संदेह अलंकार है।"}, {"id": "m_hin_18", "sub": "hin", "w": 8, "q": "जहाँ वीरता, उत्साह या आवेश का वर्णन हो वहाँ कौन-सा काव्य गुण होता है?", "opts": ["माधुर्य गुण", "ओज गुण", "प्रसाद गुण", "शांत गुण"], "ans": 1, "exp": "वीर, रौद्र व भयानक रस की रचनाओं में 'ओज गुण' होता है।"}, {"id": "m_hin_19", "sub": "hin", "w": 8, "q": "समाचार लेखन के कितने 'ककार' (क्या, कौन, कहाँ, कब, क्यों, कैसे) होते हैं?", "opts": ["चार", "पाँच", "छह", "आठ"], "ans": 2, "exp": "समाचार लेखन के 6 ककार होते हैं—क्या, कौन, कहाँ, कब, क्यों और कैसे।"}, {"id": "m_hin_20", "sub": "hin", "w": 8, "q": "जो शब्द वाक्य में किसी पद के ठीक बाद लगकर उस पर विशेष बल देते हैं (जैसे: ही, भी, तो, तक), क्या कहलाते हैं?", "opts": ["उपसर्ग", "प्रत्यय", "निपात", "समास"], "ans": 2, "exp": "'ही, भी, तो, तक, मात्र' जैसे बलदायक अव्यय 'निपात' कहलाते हैं।"}, {"id": "m_eng_1", "sub": "eng", "w": 1, "q": "In 'The Last Lesson', what did M. Hamel write on the blackboard at the very end?", "opts": ["Good Bye", "Vive La France!", "Long Live Germany", "Learn French"], "ans": 1, "exp": "M. Hamel wrote 'Vive La France!' (Long Live France!) in large letters."}, {"id": "m_eng_2", "sub": "eng", "w": 1, "q": "Where does Saheb-e-Alam live in 'Lost Spring'?", "opts": ["Firozabad", "Seemapuri (Delhi)", "Dhaka", "Chandigarh"], "ans": 1, "exp": "Saheb lives in Seemapuri (on the periphery of Delhi), while Mukesh lives in Firozabad."}, {"id": "m_eng_3", "sub": "eng", "w": 1, "q": "Who said the famous quote quoted by Douglas in 'Deep Water': 'All we have to fear is fear itself'?", "opts": ["Abraham Lincoln", "Franklin D. Roosevelt", "Mahatma Gandhi", "Winston Churchill"], "ans": 1, "exp": "U.S. President Roosevelt said 'All we have to fear is fear itself.'"}, {"id": "m_eng_4", "sub": "eng", "w": 2, "q": "How much money did the peddler steal from the old crofter in 'The Rattrap'?", "opts": ["Ten kronor", "Twenty kronor", "Thirty kronor", "Fifty kronor"], "ans": 2, "exp": "He stole three wrinkled ten-kronor notes (30 kronor) hanging in a leather pouch."}, {"id": "m_eng_5", "sub": "eng", "w": 2, "q": "Where was the annual convention of the Indian National Congress held in Dec 1916 where Rajkumar Shukla met Gandhi?", "opts": ["Patna", "Lucknow", "Calcutta", "Bombay"], "ans": 1, "exp": "Rajkumar Shukla met Gandhi at the December 1916 Lucknow Congress session."}, {"id": "m_eng_6", "sub": "eng", "w": 3, "q": "In 'Poets and Pancakes', what was 'Pancake'?", "opts": ["A sweet dish", "The brand name of make-up material", "A camera lens", "A film studio"], "ans": 1, "exp": "Pancake was the brand name of the make-up material used heavily at Gemini Studios."}, {"id": "m_eng_7", "sub": "eng", "w": 3, "q": "Who wrote the famous novel 'The Name of the Rose' mentioned in 'The Interview'?", "opts": ["Rudyard Kipling", "Umberto Eco", "V.S. Naipaul", "H.G. Wells"], "ans": 1, "exp": "Italian scholar Umberto Eco explained how he wrote novels in empty spaces of time ('interstices')."}, {"id": "m_eng_8", "sub": "eng", "w": 3, "q": "In 'Going Places', which football star does Sophie fantasize about meeting?", "opts": ["Pele", "Danny Casey", "David Beckham", "Messi"], "ans": 1, "exp": "Sophie daydreams about meeting the young Irish football prodigy Danny Casey."}, {"id": "m_eng_9", "sub": "eng", "w": 4, "q": "In 'My Mother at Sixty-Six', where was the poet Kamala Das driving to?", "opts": ["Mumbai Airport", "Cochin Airport", "Delhi Station", "Chennai Port"], "ans": 1, "exp": "She was driving from her parent's home to Cochin Airport on a Friday morning."}, {"id": "m_eng_10", "sub": "eng", "w": 4, "q": "In 'Keeping Quiet', what does the poet say fishermen in the cold sea would not harm?", "opts": ["Sharks", "Whales", "Dolphins", "Turtles"], "ans": 1, "exp": "'Fishermen in the cold sea would not harm whales.'"}, {"id": "m_eng_11", "sub": "eng", "w": 4, "q": "In 'A Thing of Beauty', what does 'a bower quiet for us' mean?", "opts": ["A noisy street", "A shady peaceful shelter under trees", "A mountain peak", "A stormy ocean"], "ans": 1, "exp": "'Bower' means a pleasant shady place under trees that gives peace and sweet dreams."}, {"id": "m_eng_12", "sub": "eng", "w": 5, "q": "Who wrote the poem 'A Roadside Stand'?", "opts": ["John Keats", "Robert Frost", "Pablo Neruda", "Kamala Das"], "ans": 1, "exp": "Robert Frost expressed deep sympathy for poor rural villagers in 'A Roadside Stand'."}, {"id": "m_eng_13", "sub": "eng", "w": 5, "q": "In 'Aunt Jennifer's Tigers', what colour are Aunt Jennifer's embroidered tigers compared to?", "opts": ["Ruby", "Bright topaz (yellow gem)", "Emerald", "Diamond"], "ans": 1, "exp": "'Bright topaz denizens of a world of green' — bright yellow topaz stone."}, {"id": "m_eng_14", "sub": "eng", "w": 5, "q": "In 'The Third Level', what was the name of Charley's psychiatrist friend?", "opts": ["Sam Weiner", "Louisa", "Jack", "Tom"], "ans": 0, "exp": "His psychiatrist friend Sam Weiner called the third level a 'waking-dream wish fulfillment'."}, {"id": "m_eng_15", "sub": "eng", "w": 6, "q": "In 'Journey to the End of the Earth', what was the name of the Russian research vessel?", "opts": ["Titanic", "Akademik Shokalskiy", "Vostok", "Discovery"], "ans": 1, "exp": "Tishani Doshi travelled to Antarctica aboard the Russian vessel Akademik Shokalskiy."}, {"id": "m_eng_16", "sub": "eng", "w": 6, "q": "In 'The Enemy', what was the name of Dr. Sadao's wife?", "opts": ["Yumi", "Hana", "Edla", "Sophie"], "ans": 1, "exp": "Dr. Sadao met Hana in America and married her in Japan; she bravely helped him save the POW."}, {"id": "m_eng_17", "sub": "eng", "w": 7, "q": "Choose the correct article: 'He is __________ university professor.'", "opts": ["a", "an", "the", "no article"], "ans": 0, "exp": "'University' begins with the consonant sound 'yu', so 'a' is used (not 'an')."}, {"id": "m_eng_18", "sub": "eng", "w": 7, "q": "Fill in the blank with correct preposition: 'He is senior __________ me by two years.'", "opts": ["than", "to", "from", "with"], "ans": 1, "exp": "Words like senior, junior, superior, inferior, prefer always take 'to' (never 'than')."}, {"id": "m_eng_19", "sub": "eng", "w": 8, "q": "Choose the correct modal: '__________ you live long!' (Blessing / Wish)", "opts": ["Can", "May", "Must", "Should"], "ans": 1, "exp": "'May' is used to express wishes, prayers, and blessings."}, {"id": "m_eng_20", "sub": "eng", "w": 8, "q": "Change into Passive Voice: 'Someone has stolen my pen.'", "opts": ["My pen was stolen.", "My pen has been stolen.", "My pen is stolen.", "My pen had been stolen."], "ans": 1, "exp": "Present Perfect Active (has + V3) becomes Present Perfect Passive (has been + V3)."}], "weeks": [{"w": 1, "dates": "12 – 18 दिसंबर 2026", "title": "सप्ताह 1: मज़बूत नींव (Foundation Week)", "target": "भूगोल (खण्ड अ पाठ 1–3) • इतिहास (पाठ 1–2) • राजनीति (पाठ 1) • हिन्दी (आत्मपरिचय, भक्तिन) • English (Last Lesson, Lost Spring, Deep Water)", "writing": "रोज़ 2 लघु (3 अंक) + 1 दीर्घ (4 अंक) उत्तर बिना देखे लिखें।"}, {"w": 2, "dates": "19 – 25 दिसंबर 2026", "title": "सप्ताह 2: मानव विकास व कृषि-उद्योग", "target": "भूगोल (खण्ड अ पाठ 4–6) • इतिहास (पाठ 3–4 साँची) • राजनीति (पाठ 2 EU/ASEAN) • हिन्दी (बाजार दर्शन, कवितावली) • English (Rattrap, Indigo)", "writing": "आयु-लिंग पिरामिड व साँची स्तूप का चित्र कॉपी में अभ्यास करें।"}, {"w": 3, "dates": "26 दि. 2026 – 01 जन. 2027", "title": "सप्ताह 3: विश्व परिवहन, व्यापार व मध्यकाल", "target": "भूगोल (खण्ड अ पाठ 7–9) • इतिहास (पाठ 5 यात्री) • राजनीति (पाठ 3 SAARC) • हिन्दी (उषा, बादल राग) • English (Poets & Pancakes, Interview, Going Places)", "writing": "स्वेज बनाम पनामा नहर व विश्व मानचित्र के 10 मुख्य बिंदु भरें।"}, {"w": 4, "dates": "02 – 08 जनवरी 2027", "title": "सप्ताह 4: भारत जनसंख्या, प्रवास व UNO", "target": "भूगोल (खण्ड अ पाठ 10 + खण्ड ब पाठ 1–3) • इतिहास (पाठ 6–7 भक्ति-विजयनगर) • राजनीति (पाठ 4 UNO) • हिन्दी (काले मेघा, शिरीष) • English (Poems 1–3 Central Ideas)", "writing": "तीनों English Poems के Central Ideas बिना देखे लिखकर जाँचें।"}, {"w": 5, "dates": "09 – 15 जनवरी 2027", "title": "सप्ताह 5: भारतीय कृषि, जल व पर्यावरण", "target": "भूगोल (खण्ड ब पाठ 4–6) • इतिहास (पाठ 8 मुगल किसान) • राजनीति (पाठ 5 सुरक्षा व पर्यावरण) • हिन्दी (पहलवान की ढोलक, श्रम विभाजन) • English (Poems 4–5 + Third Level)", "writing": "छत वर्षा जल संग्रहण चित्र व भारत कृषि मानचित्र का अभ्यास।"}, {"w": 6, "dates": "16 – 22 जनवरी 2027", "title": "सप्ताह 6: खनिज, उद्योग, 1857 व रियासत विलय", "target": "भूगोल (खण्ड ब पाठ 7–9 इंदिरा गांधी नहर) • इतिहास (1857 विद्रोह) • राजनीति (पाठ 6 सरदार पटेल व रियासतें) • हिन्दी (वितान: सिल्वर वैडिंग, जूझ, अतीत) • English (Tiger King, Enemy, Antarctica)", "writing": "1857 के केंद्र व भारत के खनिज/इस्पात केंद्र मानचित्र पर भरें।"}, {"w": 7, "dates": "23 – 29 जनवरी 2027", "title": "सप्ताह 7: परिवहन, पत्तन, गांधीजी व व्याकरण", "target": "भूगोल (खण्ड ब पाठ 10–12 + सभी 12 पत्तन) • इतिहास (पाठ 9 गांधीजी व संविधान) • राजनीति (पाठ 7 विदेश नीति व आपातकाल) • हिन्दी (रस, छंद, अलंकार) • English (Grammar: Articles, Modals, Prepositions)", "writing": "स्वर्णिम चतुर्भुज + 12 पत्तन मानचित्र व 2 पत्र-निबंध लिखें।"}, {"w": 8, "dates": "30 जन. – 05 फर. 2027", "title": "सप्ताह 8: प्रैक्टिकल (30 अंक) व संपूर्ण व्याकरण", "target": "भूगोल खण्ड 'स' (सभी 10 प्रैक्टिकल + 20 Viva प्रश्न) • सभी 4 Arts प्रोजेक्ट फाइल फाइनल • हिन्दी व English लेखन कौशल (Notice, Poster, Letter, Essay)", "writing": "प्रैक्टिकल फाइल व फील्ड सर्वे रिपोर्ट शिक्षक से सत्यापित कराएँ (प्रैक्टिकल 01 फरवरी से शुरू!)।"}, {"w": 9, "dates": "06 – 16 फरवरी 2027", "title": "सप्ताह 9: फाइनल महा-मॉक टेस्ट (Mission 95% Lock!)", "target": "सभी 5 विषयों के 2026 त्रैमासिक व अर्धवार्षिक पेपर री-टेस्ट + कमजोर प्रश्न सुधार लैब को 0% गलती पर लाना + अंतिम 3-घंटे मॉडल पेपर अभ्यास।", "writing": "17 फरवरी से परीक्षा प्रारंभ (23 फर. हिन्दी, 26 फर. English, 11 मार्च राजनीति, 13 मार्च इतिहास, 19 मार्च भूगोल) — 7 घंटे नींद व शांत मन रखें!"}], "daily_habits": [{"id": "h1", "text": "आज के फोकस विषय के 1 अध्याय के पूर्ण पैराग्राफ व परिभाषाएँ समझकर पढ़ना"}, {"id": "h2", "text": "आज का 10-प्रश्नों वाला डेली रिवीजन टेस्ट देना (लक्ष्य: 9/10 या 10/10)"}, {"id": "h3", "text": "कॉपी में कम-से-कम 2 दीर्घ उत्तर (4 अंक) साफ हेडिंग व पॉइंट्स में बिना देखे लिखना"}, {"id": "h4", "text": "5 मानचित्र बिंदु / प्रमुख वर्ष / English Central Idea या सूत्र दोहराना"}], "blueprint": [{"sub": "भूगोल (Geography)", "theory": "70 अंक (28 वस्तुनिष्ठ + 32 लेखन + 10 मानचित्र)", "prac": "30 अंक (प्रैक्टिकल + सर्वे + Viva)", "plan": "27/28 Obj + 30/32 लेखन + 10/10 मानचित्र + 29/30 प्रैक्टिकल = 96/100"}, {"sub": "इतिहास (History)", "theory": "80 अंक (32 वस्तुनिष्ठ + 44 लेखन + 4 मानचित्र)", "prac": "20 अंक (प्रोजेक्ट कार्य)", "plan": "30/32 Obj + 42/44 लेखन + 4/4 मानचित्र + 19/20 प्रोजेक्ट = 95/100"}, {"sub": "राजनीति शास्त्र", "theory": "80 अंक (32 वस्तुनिष्ठ + 48 लेखन)", "prac": "20 अंक (प्रोजेक्ट कार्य)", "plan": "31/32 Obj + 44/48 पॉइंट-वाइज़ लेखन + 19/20 प्रोजेक्ट = 94/100"}, {"sub": "हिन्दी (Hindi)", "theory": "80 अंक (32 वस्तुनिष्ठ + 48 व्याकरण/गद्य/पद्य/पत्र-निबंध)", "prac": "20 अंक (प्रोजेक्ट कार्य)", "plan": "31/32 Obj + 45/48 शुद्ध वर्तनी लेखन + 19/20 प्रोजेक्ट = 95/100"}, {"sub": "अंग्रेज़ी (English)", "theory": "80 अंक (Unseen + Writing + Grammar + Flamingo/Vistas)", "prac": "20 अंक (प्रोजेक्ट कार्य)", "plan": "All 5 Central Ideas + Clean Notice/Letter/Grammar + 19/20 प्रोजेक्ट = 93/100"}]};

const SUB_META = {
  geo:  { name: "भूगोल (Geography)", short: "भूगोल", icon: "🌍", color: "#38bdf8" },
  hist: { name: "इतिहास (History)", short: "इतिहास", icon: "🏛️", color: "#f59e0b" },
  pol:  { name: "राजनीति शास्त्र (Political Sci.)", short: "राजनीति", icon: "⚖️", color: "#a78bfa" },
  hin:  { name: "हिन्दी (Hindi)", short: "हिन्दी", icon: "📖", color: "#10b981" },
  eng:  { name: "अंग्रेज़ी (English)", short: "English", icon: "🔤", color: "#f472b6" }
};
const SUB_KEYS = ["geo", "hist", "pol", "hin", "eng"];

let m95Tab = "daily"; // "daily" | "weekly" | "weak" | "report" | "strategy"
let m95Session = null;

function setM95Tab(t) {
  m95Tab = t;
  renderApp();
}

function getTodayKey() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function ensureM95State() {
  if (!state.mission95) state.mission95 = JSON.parse(JSON.stringify(DEFAULT_STATE.mission95));
  if (!state.mission95.subStats) state.mission95.subStats = { geo:{c:0,t:0}, hist:{c:0,t:0}, pol:{c:0,t:0}, hin:{c:0,t:0}, eng:{c:0,t:0} };
  SUB_KEYS.forEach(k => {
    if (!state.mission95.subStats[k]) state.mission95.subStats[k] = { c: 0, t: 0 };
  });
  if (!state.mission95.dailyHabits) state.mission95.dailyHabits = {};
  if (!state.mission95.weekScores) state.mission95.weekScores = {};
  if (!Array.isArray(state.mission95.weakIds)) state.mission95.weakIds = [];
  if (!Array.isArray(state.mission95.history)) state.mission95.history = [];
  return state.mission95;
}

/* Combine the 100 dedicated Mission-95 MCQs + 60 MCQs from 2026 Trimasik/Ardhvarshik papers = 160 verified MCQs! */
function getCombinedRevisionPool() {
  const pool = MISSION95_DATA.bank.slice();
  if (typeof EXAMS_2026_DATA !== "undefined" && EXAMS_2026_DATA.papers) {
    EXAMS_2026_DATA.papers.forEach(p => {
      const weekGuess = p.examType === "trimasik" ? 2 : 6;
      p.mcqs.forEach((mq, idx) => {
        pool.push({
          id: "ex_" + p.id + "_" + idx,
          sub: p.subId,
          w: weekGuess,
          q: mq.q,
          opts: mq.opts,
          ans: mq.ans,
          exp: "स्रोत: " + p.examTitle + " — सही उत्तर: " + mq.opts[mq.ans]
        });
      });
    });
  }
  // Auto-include ALL 126 objectives from ALL 28 Geography Chapters (Part A, B, C) for 100% full-book coverage!
  if (typeof APP_DATA !== "undefined" && APP_DATA.geo) {
    const allGeoAns = [];
    ["a", "b", "c"].forEach(pk => {
      (APP_DATA.geo[pk].chapters || []).forEach(ch => {
        (ch.objectives || []).forEach(ob => { if (ob.a) allGeoAns.push(ob.a); });
      });
    });
    ["a", "b", "c"].forEach(pk => {
      (APP_DATA.geo[pk].chapters || []).forEach(ch => {
        const wk = pk === "a" ? Math.min(4, Math.ceil(ch.no / 3)) : (pk === "b" ? Math.min(7, 4 + Math.ceil(ch.no / 4)) : 8);
        (ch.objectives || []).forEach((ob, oi) => {
          const choices = buildChoicesFromPool(ob.a, allGeoAns);
          const ansIdx = choices.indexOf(String(ob.a || "").trim());
          if (choices.length >= 2 && ansIdx >= 0) {
            pool.push({
              id: "ch_" + ch.id + "_" + oi,
              sub: "geo",
              chapId: ch.id,
              w: wk,
              q: ob.q,
              opts: choices,
              ans: ansIdx,
              exp: "अध्याय " + ch.no + " (" + ch.title + ") — सही उत्तर: " + ob.a
            });
          }
        });
      });
    });
  }
  return pool;
}

function launchChapterRevisionTest(partId, chapIdx) {
  const part = APP_DATA.geo[partId];
  if (!part || !part.chapters[chapIdx]) return;
  const ch = part.chapters[chapIdx];
  const fullPool = getCombinedRevisionPool();
  let selected = fullPool.filter(q => q.chapId === ch.id);
  if (selected.length < 5) {
    const extra = shuffleCopy(fullPool.filter(q => q.sub === "geo" && q.chapId !== ch.id));
    selected = selected.concat(extra.slice(0, 5 - selected.length));
  }
  stopM95Timer();
  m95Session = {
    mode: "subject",
    week: null,
    subId: "geo",
    title: "📝 अध्याय " + ch.no + " रिवीजन टेस्ट: " + ch.title,
    questions: shuffleCopy(selected),
    cur: 0,
    score: 0,
    answered: false,
    picked: -1,
    answersLog: [],
    done: false,
    secondsLeft: Math.max(5, selected.length) * 60,
    timerId: null
  };
  m95Session.timerId = setInterval(() => {
    if (!m95Session || m95Session.done) { stopM95Timer(); return; }
    m95Session.secondsLeft--;
    const tEl = document.getElementById("m95TimerTxt");
    if (tEl) tEl.textContent = formatExamTimer(m95Session.secondsLeft);
    if (m95Session.secondsLeft <= 0) finishM95Test();
  }, 1000);
  pushView({ view: "mission95_test", label: "अध्याय " + ch.no + " टेस्ट" });
}

function shuffleCopy(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function stopM95Timer() {
  if (m95Session && m95Session.timerId) {
    clearInterval(m95Session.timerId);
    m95Session.timerId = null;
  }
}

function launchM95Test(opts) {
  const m95 = ensureM95State();
  const fullPool = getCombinedRevisionPool();
  let selected = [];
  let title = "";
  let durationSec = 10 * 60;

  if (opts.mode === "daily") {
    // Daily 10-Question Smart Revision Test: prioritizes weak Qs + balanced 2 Qs from each of the 5 subjects!
    const weakSet = fullPool.filter(q => m95.weakIds.includes(q.id));
    selected = shuffleCopy(weakSet).slice(0, 3);
    SUB_KEYS.forEach(sk => {
      const subPool = shuffleCopy(fullPool.filter(q => q.sub === sk && !selected.some(s => s.id === q.id)));
      selected = selected.concat(subPool.slice(0, 2));
    });
    selected = shuffleCopy(selected).slice(0, 10);
    title = "🔥 आज का डेली 10-प्रश्न रिवीजन टेस्ट (" + new Date().toLocaleDateString("hi-IN") + ")";
    durationSec = 10 * 60;
  } else if (opts.mode === "weekly") {
    const wNum = opts.week || 1;
    const wObj = MISSION95_DATA.weeks.find(x => x.w === wNum) || MISSION95_DATA.weeks[0];
    if (wNum === 9) {
      // Week 9: Final Grand Mock — 25 Questions (5 from each of the 5 subjects)
      SUB_KEYS.forEach(sk => {
        selected = selected.concat(shuffleCopy(fullPool.filter(q => q.sub === sk)).slice(0, 5));
      });
      selected = shuffleCopy(selected);
      durationSec = 25 * 60;
    } else {
      // Week 1–8: 20 Questions prioritizing that week's syllabus + adjacent weeks
      const primary = shuffleCopy(fullPool.filter(q => q.w === wNum));
      const secondary = shuffleCopy(fullPool.filter(q => q.w !== wNum && Math.abs(q.w - wNum) <= 2));
      const rest = shuffleCopy(fullPool.filter(q => Math.abs(q.w - wNum) > 2));
      selected = primary.concat(secondary, rest).slice(0, 20);
      durationSec = 20 * 60;
    }
    title = "📆 " + wObj.title + " — वीकली महा-टेस्ट";
  } else if (opts.mode === "subject") {
    const sk = opts.subId || "all";
    if (sk === "all") {
      SUB_KEYS.forEach(k => {
        selected = selected.concat(shuffleCopy(fullPool.filter(q => q.sub === k)).slice(0, 5));
      });
      selected = shuffleCopy(selected);
      title = "🌟 सभी 5 विषय मिक्स सुपर रिवीजन टेस्ट (25 प्रश्न)";
      durationSec = 25 * 60;
    } else {
      selected = shuffleCopy(fullPool.filter(q => q.sub === sk)).slice(0, 15);
      title = SUB_META[sk].icon + " " + SUB_META[sk].name + " — 15-प्रश्न वार्षिक रिवीजन टेस्ट";
      durationSec = 15 * 60;
    }
  } else if (opts.mode === "weak") {
    selected = shuffleCopy(fullPool.filter(q => m95.weakIds.includes(q.id))).slice(0, 15);
    if (!selected.length) {
      alert("🎉 बधाई! आपके पास अभी कोई कमजोर (गलत) प्रश्न शेष नहीं है। नया डेली या वीकली टेस्ट दें!");
      return;
    }
    title = "🧠 कमजोर प्रश्न सुधार टेस्ट (" + selected.length + " प्रश्न)";
    durationSec = Math.max(5, selected.length) * 60;
  }

  stopM95Timer();
  m95Session = {
    mode: opts.mode,
    week: opts.week || null,
    subId: opts.subId || null,
    title: title,
    questions: selected,
    cur: 0,
    score: 0,
    answered: false,
    picked: -1,
    answersLog: [],
    done: false,
    secondsLeft: durationSec,
    timerId: null
  };

  m95Session.timerId = setInterval(() => {
    if (!m95Session || m95Session.done) { stopM95Timer(); return; }
    m95Session.secondsLeft--;
    const tEl = document.getElementById("m95TimerTxt");
    if (tEl) tEl.textContent = formatExamTimer(m95Session.secondsLeft);
    if (m95Session.secondsLeft <= 0) {
      finishM95Test();
    }
  }, 1000);

  pushView({ view: "mission95_test", label: title });
}

function pickM95Option(optIdx) {
  if (!m95Session || m95Session.answered || m95Session.done) return;
  const q = m95Session.questions[m95Session.cur];
  const m95 = ensureM95State();
  m95Session.answered = true;
  m95Session.picked = optIdx;
  const isOk = (optIdx === q.ans);

  // Update subject-wise stats & weak pool in real time
  if (!m95.subStats[q.sub]) m95.subStats[q.sub] = { c: 0, t: 0 };
  m95.subStats[q.sub].t++;
  if (isOk) {
    m95Session.score++;
    m95.subStats[q.sub].c++;
    m95.xp = (m95.xp || 0) + 10;
    m95.weakIds = m95.weakIds.filter(id => id !== q.id);
  } else {
    if (!m95.weakIds.includes(q.id)) m95.weakIds.push(q.id);
  }
  m95Session.answersLog.push({ q: q, picked: optIdx, isOk: isOk });
  saveState();
  renderApp();
}

function nextM95Question() {
  if (!m95Session) return;
  if (m95Session.cur + 1 < m95Session.questions.length) {
    m95Session.cur++;
    m95Session.answered = false;
    m95Session.picked = -1;
    if (m95Session.cur === Math.floor(m95Session.questions.length / 2)) {
      speakLiveMotivation("halfway");
    }
    renderApp();
    window.scrollTo(0, 0);
  } else {
    finishM95Test();
  }
}

function finishM95Test() {
  if (!m95Session || m95Session.done) return;
  stopM95Timer();
  m95Session.done = true;
  const m95 = ensureM95State();
  const total = m95Session.questions.length;
  const pct = total ? Math.round((m95Session.score / total) * 100) : 0;

  // Update Daily Streak if mode === 'daily'
  if (m95Session.mode === "daily") {
    const today = getTodayKey();
    if (m95.lastDailyDate !== today) {
      // Check if yesterday was completed to continue streak, else start/increment cleanly
      const yest = new Date();
      yest.setDate(yest.getDate() - 1);
      const yKey = yest.getFullYear() + "-" + String(yest.getMonth() + 1).padStart(2, "0") + "-" + String(yest.getDate()).padStart(2, "0");
      m95.streak = (m95.lastDailyDate === yKey) ? (m95.streak + 1) : Math.max(1, m95.streak === 0 ? 1 : 1);
      m95.lastDailyDate = today;
      m95.xp += 30;
    }
    // Auto-check Daily Habit h2
    if (!m95.dailyHabits[today]) m95.dailyHabits[today] = {};
    m95.dailyHabits[today]["h2"] = true;
  }

  // Record best Weekly Score
  if (m95Session.mode === "weekly" && m95Session.week) {
    const prev = m95.weekScores[m95Session.week] || 0;
    if (pct >= prev) m95.weekScores[m95Session.week] = pct;
    m95.xp += 50;
  }

  m95.history.unshift({
    date: new Date().toLocaleDateString("hi-IN"),
    title: m95Session.title,
    score: m95Session.score,
    total: total,
    pct: pct
  });
  if (m95.history.length > 30) m95.history.pop();
  saveState();
  renderApp();
  speakLiveMotivation(pct >= 85 ? "topper" : "finish");
  window.scrollTo(0, 0);
}

function toggleDailyHabit(habitId) {
  const m95 = ensureM95State();
  const today = getTodayKey();
  if (!m95.dailyHabits[today]) m95.dailyHabits[today] = {};
  m95.dailyHabits[today][habitId] = !m95.dailyHabits[today][habitId];
  if (m95.dailyHabits[today][habitId]) m95.xp += 5;
  saveState();
  renderApp();
}

function getOverallM95Readiness() {
  const m95 = ensureM95State();
  let c = 0, t = 0;
  SUB_KEYS.forEach(k => {
    c += (m95.subStats[k] ? m95.subStats[k].c : 0);
    t += (m95.subStats[k] ? m95.subStats[k].t : 0);
  });
  return { c, t, pct: t ? Math.round((c / t) * 100) : 0 };
}

function drawM95ReportCanvas() {
  const cv = document.getElementById("m95ReportCanvas");
  if (!cv) return;
  const m95 = ensureM95State();
  const ov = getOverallM95Readiness();
  const ctx = cv.getContext("2d");
  const W = cv.width, H = cv.height;

  const grad = ctx.createLinearGradient(0, 0, W, H);
  grad.addColorStop(0, "#061126");
  grad.addColorStop(0.55, "#0e1d3b");
  grad.addColorStop(1, "#221506");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  ctx.strokeStyle = "#f59e0b"; ctx.lineWidth = 6; ctx.strokeRect(16, 16, W - 32, H - 32);
  ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2; ctx.strokeRect(26, 26, W - 52, H - 52);

  ctx.textAlign = "center";
  ctx.fillStyle = "#38bdf8"; ctx.font = "bold 20px sans-serif";
  ctx.fillText("AASHENEE • MP BOARD CLASS 12TH ARTS (2026-27)", W / 2, 66);

  ctx.fillStyle = "#fcd34d"; ctx.font = "bold 32px sans-serif";
  ctx.fillText("🎯 MISSION 95% — BOARD READINESS REPORT", W / 2, 110);

  ctx.fillStyle = "#ffffff"; ctx.font = "bold 26px sans-serif";
  ctx.fillText(state.profile.name + "  |  " + state.profile.school, W / 2, 152, W - 100);

  // Summary strip
  const wkDone = Object.keys(m95.weekScores || {}).length;
  ctx.fillStyle = "rgba(56,189,248,0.14)";
  ctx.fillRect(55, 174, W - 110, 56);
  ctx.strokeStyle = "#38bdf8";
  ctx.strokeRect(55, 174, W - 110, 56);
  ctx.fillStyle = "#6ee7b7"; ctx.font = "bold 20px sans-serif";
  ctx.fillText(`कुल शुद्धता: ${ov.pct}%   |   डेली स्ट्रीक: ${m95.streak} दिन   |   वीकली टेस्ट: ${wkDone}/9   |   XP: ${m95.xp}`, W / 2, 209);

  // Subject bars
  ctx.textAlign = "left";
  SUB_KEYS.forEach((sk, i) => {
    const y = 266 + i * 36;
    const st = m95.subStats[sk] || { c: 0, t: 0 };
    const spct = st.t ? Math.round((st.c / st.t) * 100) : 0;
    ctx.fillStyle = "#f1f5f9"; ctx.font = "bold 17px sans-serif";
    ctx.fillText(SUB_META[sk].short, 64, y);

    ctx.fillStyle = "#060b18";
    ctx.fillRect(182, y - 16, 450, 22);
    ctx.strokeStyle = "#1e2d4d";
    ctx.strokeRect(182, y - 16, 450, 22);

    ctx.fillStyle = SUB_META[sk].color;
    ctx.fillRect(182, y - 16, Math.round(4.5 * spct), 22);

    ctx.fillStyle = "#fcd34d"; ctx.font = "bold 16px sans-serif";
    ctx.fillText(`${spct}% (${st.c}/${st.t})`, 648, y, 130);
  });

  ctx.textAlign = "center";
  ctx.fillStyle = "#cbd5e1"; ctx.font = "bold 15px sans-serif";
  ctx.fillText(`लक्ष्य: 90% – 95% (MPBSE वार्षिक परीक्षा 2027)  |  दिनांक: ${new Date().toLocaleDateString("en-IN")}`, W / 2, 452, W - 96);
}

function downloadM95ReportPNG() {
  const cv = document.getElementById("m95ReportCanvas");
  if (!cv) return;
  const link = document.createElement("a");
  link.download = "AASHENEE_Mission95_ReportCard.png";
  link.href = cv.toDataURL("image/png");
  link.click();
}

/* ================= VIEW: MISSION 95% HUB ================= */
function viewMission95Hub() {
  const m95 = ensureM95State();
  const ov = getOverallM95Readiness();
  const daysLeft = getDaysUntilVarshik();
  const today = getTodayKey();
  const todayHabits = m95.dailyHabits[today] || {};
  const todayDone = (m95.lastDailyDate === today);
  const wkDoneCount = Object.keys(m95.weekScores || {}).length;
  const fullPoolCount = getCombinedRevisionPool().length;

  // Daily rotating focus subject based on day-of-year
  const dayIndex = Math.floor(Date.now() / (1000 * 60 * 60 * 24)) % 5;
  const focusKey = SUB_KEYS[dayIndex];
  const focusSub = SUB_META[focusKey];

  let body = "";
  if (m95Tab === "daily") {
    body = `
      <div class="card mb-12" style="border-color:${todayDone ? 'rgba(16,185,129,0.6)' : 'rgba(245,158,11,0.6)'};">
        <div class="flex-between">
          <div>
            <span class="badge ${todayDone ? 'badge-green' : 'badge-amber'}">${todayDone ? '✅ आज का डेली टेस्ट पूर्ण!' : '🔥 आज का अनिवार्य डेली टेस्ट'}</span>
            <div class="card-title mt-12">आज का फोकस विषय: ${focusSub.icon} ${esc(focusSub.name)} + सभी 5 विषय मिक्स</div>
            <div class="card-desc" style="color:#cbd5e1;">रोज़ केवल 10 मिनट देकर 10 बोर्ड प्रश्न हल करें — हर सही उत्तर के साथ तुरंत व्याख्या मिलेगी और गलत प्रश्न अपने आप सुधार लैब में जुड़ेंगे।</div>
          </div>
          <div class="flex-row">
            <button type="button" class="btn btn-amber" style="padding:10px 14px;font-size:13.5px;" onclick="launchM95Test({mode:'daily'})">
              ${todayDone ? '🔄 10-MCQ डेली टेस्ट' : '🚀 डेली 10-MCQ टेस्ट'}
            </button>
            <button type="button" class="btn btn-green" style="padding:10px 14px;font-size:13.5px;" onclick="launchBoard28Test('all')">
              🏆 28-अंक पूरा 5-फॉर्मेट टेस्ट (मार्कशीट सहित)
            </button>
          </div>
        </div>
      </div>

      <div class="card mb-12" style="border:1.5px solid rgba(56,189,248,0.55);background:linear-gradient(135deg,#091a34,#0e172a);">
        <div class="flex-between mb-12">
          <div>
            <span class="badge badge-green">🏆 असली वार्षिक परीक्षा पैटर्न • 28 अंक • 100% ऑटो-चेक + HD मार्कशीट सर्टिफिकेट</span>
            <div class="card-title mt-12">📝 सभी 5 बोर्ड फॉर्मेट वाला पूर्ण रिवीजन टेस्ट (सही विकल्प + खाली स्थान + सत्य/असत्य + सही जोड़ी + एक वाक्य)</div>
            <div class="card-desc" style="color:#cbd5e1;">किसी भी विषय को चुनें — सभी 5 फॉर्मेट हल करने पर आपका <strong>असली मार्कशीट जैसा HD सर्टिफिकेट कार्ड</strong> बनेगा जिसे आप सीधे <strong>गैलरी में डाउनलोड</strong> या <strong>WhatsApp पर शेयर</strong> कर सकती हैं!</div>
          </div>
        </div>
        <div class="flex-row">
          <button type="button" class="btn btn-primary" onclick="launchBoard28Test('geo')">🌍 भूगोल (28 अंक)</button>
          <button type="button" class="btn btn-primary" onclick="launchBoard28Test('hist')">🏛️ इतिहास (28 अंक)</button>
          <button type="button" class="btn btn-primary" onclick="launchBoard28Test('pol')">⚖️ राजनीति (28 अंक)</button>
          <button type="button" class="btn btn-primary" onclick="launchBoard28Test('hin')">📖 हिन्दी (28 अंक)</button>
          <button type="button" class="btn btn-primary" onclick="launchBoard28Test('eng')">🔤 English (28 अंक)</button>
          <button type="button" class="btn btn-amber" onclick="launchBoard28Test('all')">🌟 5-विषय मिक्स (28 अंक)</button>
        </div>
      </div>

      <div class="card mb-12">
        <div class="card-title mb-12" style="color:#7dd3fc;">✅ आज के 4 सुनहरे 95% नियम (रोज़ टिक करें — +5 XP प्रति कार्य)</div>
        ${MISSION95_DATA.daily_habits.map(h => {
          const checked = !!todayHabits[h.id];
          return `
            <div class="habit-row ${checked ? 'done' : ''}" onclick="toggleDailyHabit('${h.id}')">
              <span style="font-size:18px;">${checked ? '✅' : '⬜'}</span>
              <span style="font-weight:600;">${esc(h.text)}</span>
            </div>
          `;
        }).join("")}
      </div>

      <div class="section-title">📚 विषय-वार वार्षिक रिवीजन टेस्ट (सभी 5 विषय — कुल ${fullPoolCount} सत्यापित बोर्ड प्रश्न)</div>
      <div class="grid-cards">
        ${SUB_KEYS.map(sk => {
          const meta = SUB_META[sk];
          const st = m95.subStats[sk] || { c: 0, t: 0 };
          const spct = st.t ? Math.round((st.c / st.t) * 100) : 0;
          return `
            <div class="card">
              <div class="flex-between mb-12">
                <span style="font-size:26px;">${meta.icon}</span>
                <span class="badge">${st.t ? spct + '% शुद्धता' : 'नया टेस्ट'}</span>
              </div>
              <div class="card-title">${esc(meta.name)}</div>
              <div class="card-desc">15 बोर्ड-स्तरीय वस्तुनिष्ठ प्रश्न • 15 मिनट टाइमर • तुरंत व्याख्या</div>
              <button type="button" class="btn btn-primary mt-12" style="width:100%;justify-content:center;" onclick="launchM95Test({mode:'subject', subId:'${sk}'})">🚀 15-प्रश्न टेस्ट शुरू करें</button>
            </div>
          `;
        }).join("")}
        <div class="card" style="border-color:rgba(245,158,11,0.55);background:linear-gradient(135deg,#101d38,#1f1606);">
          <div class="flex-between mb-12">
            <span style="font-size:26px;">🌟</span>
            <span class="badge badge-amber">मेगा रिवीजन</span>
          </div>
          <div class="card-title">सभी 5 विषय मिक्स महा-टेस्ट</div>
          <div class="card-desc">हर विषय के 5-5 प्रश्न (कुल 25 प्रश्न • 25 मिनट) — असली बोर्ड तैयारी जाँचें!</div>
          <button type="button" class="btn btn-amber mt-12" style="width:100%;justify-content:center;" onclick="launchM95Test({mode:'subject', subId:'all'})">🚀 25-प्रश्न मिक्स टेस्ट दें</button>
        </div>
      </div>
    `;
  } else if (m95Tab === "weekly") {
    body = `
      <div class="card mb-12" style="border-color:rgba(56,189,248,0.45);">
        <div class="card-title" style="color:#7dd3fc;">📆 12 दिसंबर 2026 से 16 फरवरी 2027 तक — संपूर्ण 9-सप्ताह का वार्षिक मिशन</div>
        <div class="card-desc" style="color:#e2e8f0;margin-top:4px;">हर सप्ताह तय पाठ्यक्रम का रिवीजन करें और हर रविवार उस सप्ताह का <strong>20-प्रश्न वीकली महा-टेस्ट</strong> दें। लक्ष्य: प्रत्येक वीकली टेस्ट में <strong>90%+ स्कोर</strong> हासिल करना!</div>
      </div>
      ${MISSION95_DATA.weeks.map(wk => {
        const sc = m95.weekScores[wk.w];
        const passed = (sc != null && sc >= 85);
        return `
          <div class="card mb-12" style="border-color:${passed ? 'rgba(16,185,129,0.6)' : (wk.w===9 ? 'rgba(245,158,11,0.6)' : 'var(--border)')};">
            <div class="flex-between mb-12">
              <div>
                <span class="badge badge-amber">📅 ${esc(wk.dates)}</span>
                ${sc != null ? `<span class="badge ${sc>=85?'badge-green':'badge-purple'}">🏆 सर्वश्रेष्ठ स्कोर: ${sc}%</span>` : `<span class="badge">सप्ताह ${wk.w}</span>`}
                <div class="card-title mt-12">${esc(wk.title)}</div>
              </div>
              <button type="button" class="btn ${wk.w===9?'btn-amber':'btn-green'}" onclick="launchM95Test({mode:'weekly', week:${wk.w}})">
                🚀 सप्ताह ${wk.w} वीकली टेस्ट (${wk.w===9 ? '25 प्रश्न' : '20 प्रश्न'})
              </button>
            </div>
            <div class="qa-a" style="margin-bottom:8px;"><strong>📚 इस सप्ताह का 5-विषय रिवीजन लक्ष्य:</strong><br>${esc(wk.target)}</div>
            <div style="font-size:13px;color:#fcd34d;font-weight:700;">✍️ लेखन व मानचित्र कार्य: ${esc(wk.writing)}</div>
          </div>
        `;
      }).join("")}
    `;
  } else if (m95Tab === "weak") {
    const fullPool = getCombinedRevisionPool();
    const weakList = fullPool.filter(q => m95.weakIds.includes(q.id));
    body = `
      <div class="card mb-12" style="border-color:${weakList.length ? 'rgba(239,68,68,0.5)' : 'rgba(16,185,129,0.5)'};">
        <div class="flex-between">
          <div>
            <div class="card-title" style="color:${weakList.length ? '#fca5a5' : '#6ee7b7'};">🧠 कमजोर (गलत हुए) प्रश्नों की सुधार लैब — वर्तमान में ${weakList.length} प्रश्न</div>
            <div class="card-desc" style="color:#e2e8f0;margin-top:4px;">जो भी सवाल आप डेली या वीकली टेस्ट में गलत करेंगी, वह अपने आप यहाँ जमा हो जाएगा। जब आप उसे सुधार टेस्ट में सही कर देंगी, तो वह यहाँ से हट जाएगा—यही 95% लाने का सबसे पक्का फार्मूला है!</div>
          </div>
          ${weakList.length ? `<button type="button" class="btn btn-amber" onclick="launchM95Test({mode:'weak'})">🔁 अभी सुधार टेस्ट दें (${weakList.length} प्रश्न)</button>` : ""}
        </div>
      </div>
      ${weakList.length ? weakList.map((q, i) => `
        <div class="qa-item">
          <div class="flex-between mb-12">
            <span class="badge">${SUB_META[q.sub] ? SUB_META[q.sub].icon + ' ' + SUB_META[q.sub].short : q.sub}</span>
            <span class="badge badge-amber">रिवीजन अनिवार्य</span>
          </div>
          <div class="qa-q">${i + 1}. ${esc(q.q)}</div>
          <div class="qa-a"><strong>सही उत्तर:</strong> ${esc(q.opts[q.ans])}<br><span style="font-size:12.8px;color:#94a3b8;">💡 ${esc(q.exp)}</span></div>
        </div>
      `).join("") : `
        <div class="card" style="text-align:center;padding:24px;">
          <div style="font-size:34px;">🎉</div>
          <div class="card-title mt-12">शाबाश! अभी कोई भी गलत प्रश्न लंबित नहीं है।</div>
          <div class="card-desc mt-12">रोज़ नया डेली या वीकली टेस्ट देकर अपनी तैयारी 95%+ तक पहुँचाएँ।</div>
        </div>
      `}
    `;
  } else if (m95Tab === "report") {
    setTimeout(drawM95ReportCanvas, 80);
    body = `
      <div class="card mb-12" style="text-align:center;">
        <div class="card-title mb-12">🏆 आपका मिशन 95% प्रोग्रेस रिपोर्ट कार्ड (PNG डाउनलोड करें)</div>
        <canvas id="m95ReportCanvas" width="820" height="500" style="max-width:100%;height:auto;border-radius:12px;border:1px solid var(--border);"></canvas>
        <div class="flex-row mt-12" style="justify-content:center;">
          <button type="button" class="btn btn-green" onclick="downloadM95ReportPNG()">⬇️ मिशन 95% रिपोर्ट कार्ड डाउनलोड (PNG)</button>
        </div>
      </div>

      <div class="section-title">📊 विषय-वार शुद्धता (Subject-Wise Mastery)</div>
      ${SUB_KEYS.map(sk => {
        const meta = SUB_META[sk];
        const st = m95.subStats[sk] || { c: 0, t: 0 };
        const spct = st.t ? Math.round((st.c / st.t) * 100) : 0;
        return `
          <div class="sub-meter-row">
            <div class="flex-between">
              <strong>${meta.icon} ${esc(meta.name)}</strong>
              <span style="font-size:13px;color:#fcd34d;font-weight:800;">${spct}% (${st.c}/${st.t} सही)</span>
            </div>
            <div class="progress-bar-wrap"><div class="progress-bar-fill" style="width:${spct}%;background:${meta.color};"></div></div>
          </div>
        `;
      }).join("")}

      ${m95.history.length ? `
        <div class="card mt-12">
          <div class="card-title mb-12">📜 पिछले डेली व वीकली टेस्ट का इतिहास</div>
          <div style="overflow-x:auto;">
            <table class="data-table">
              <thead><tr><th>दिनांक</th><th>टेस्ट का नाम</th><th>स्कोर</th><th>प्रतिशत</th></tr></thead>
              <tbody>
                ${m95.history.map(h => `<tr><td>${esc(h.date)}</td><td><strong>${esc(h.title)}</strong></td><td>${h.score}/${h.total}</td><td><span class="badge ${h.pct>=85?'badge-green':'badge-amber'}">${h.pct}%</span></td></tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      ` : ""}
    `;
  } else if (m95Tab === "strategy") {
    body = `
      <div class="card mb-12" style="border-color:rgba(245,158,11,0.5);">
        <div class="card-title" style="color:#fcd34d;">🎯 MP Board कक्षा 12वीं Arts में 90% से 95% लाने का पक्का अंक गणित</div>
        <div style="overflow-x:auto;">
          <table class="data-table">
            <thead><tr><th>विषय</th><th>लिखित पेपर</th><th>प्रैक्टिकल / प्रोजेक्ट</th><th>95% लाने का लक्ष्य फॉर्मूला</th></tr></thead>
            <tbody>
              ${MISSION95_DATA.blueprint.map(b => `<tr><td><strong>${esc(b.sub)}</strong></td><td>${esc(b.theory)}</td><td>${esc(b.prac)}</td><td style="color:#6ee7b7;font-weight:700;">${esc(b.plan)}</td></tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>
      <div class="card">
        <div class="card-title" style="color:#7dd3fc;">🏆 टॉपर कॉपी लेखन के 6 अचूक नियम</div>
        <div class="qa-a mt-12">1. वस्तुनिष्ठ प्रश्न (28–32 अंक) 100% सही करना सबसे आसान रास्ता है — रोज़ इसी ऐप से 10 MCQs का डेली टेस्ट दें।
2. प्रैक्टिकल (भूगोल 30 अंक) व अन्य 4 विषयों के प्रोजेक्ट (20-20 अंक) में पूरे अंक पक्के करें — ऐप के 'प्रयोगात्मक कॉपी' सेक्शन से साफ फाइल बनाएँ।
3. हर 3 व 4 अंक के उत्तर को पैराग्राफ की जगह हेडिंग + 1, 2, 3, 4 बुलेट पॉइंट्स में लिखें और मुख्य शब्द अंडरलाइन करें।
4. भूगोल में 10 अंक (5 विश्व + 5 भारत) और इतिहास में 4 अंक मानचित्र के पक्के होते हैं — हमारे 'चित्र व मानचित्र एटलस' से हफ्ते में दो बार नक्शा भरें।
5. English में सभी 5 Poems के Central Ideas, Notice, Poster, Application और Grammar (Articles, Modals, Prepositions, Passive Voice) रटकर नहीं बल्कि लिखकर पक्के करें।
6. 2026 के त्रैमासिक व अर्धवार्षिक पेपर (विशेषकर सेट B 1261-26H1211-B) के सभी प्रश्न वार्षिक परीक्षा के लिए अति संभावित हैं—उनका री-टेस्ट अवश्य दें।</div>
      </div>
    `;
  }

  return `
    <div class="m95-hero">
      <div class="flex-between">
        <div>
          <span class="badge badge-amber">🏆 MP Board वार्षिक परीक्षा 2027 • 17 फरवरी से प्रारंभ</span>
          <h1 style="margin-top:6px;font-size:21px;">🎯 मिशन 95% — वार्षिक परीक्षा डेली व वीकली रिवीजन टेस्ट</h1>
          <p style="font-size:13.5px;color:#cbd5e1;margin-top:4px;">सभी 5 विषयों (भूगोल, इतिहास, राजनीति, हिन्दी, अंग्रेज़ी) के <strong>${fullPoolCount} सत्यापित बोर्ड प्रश्न</strong> • रोज़ 10 मिनट डेली टेस्ट + हर रविवार वीकली महा-टेस्ट।</p>
        </div>
      </div>
      <div class="m95-stats-grid">
        <div class="m95-stat"><div class="m95-stat-val">${daysLeft} दिन</div><div class="m95-stat-lbl">⏳ वार्षिक परीक्षा शेष</div></div>
        <div class="m95-stat"><div class="m95-stat-val" style="color:#6ee7b7;">${ov.pct}%</div><div class="m95-stat-lbl">📊 कुल तैयारी शुद्धता</div></div>
        <div class="m95-stat"><div class="m95-stat-val" style="color:#38bdf8;">🔥 ${m95.streak}</div><div class="m95-stat-lbl">लगातार डेली स्ट्रीक</div></div>
        <div class="m95-stat"><div class="m95-stat-val" style="color:#ddd6fe;">${wkDoneCount} / 9</div><div class="m95-stat-lbl">📆 वीकली महा-टेस्ट</div></div>
        <div class="m95-stat"><div class="m95-stat-val" style="color:#fca5a5;">${m95.weakIds.length}</div><div class="m95-stat-lbl">🧠 सुधार हेतु प्रश्न</div></div>
      </div>
    </div>

    <div class="tabs">
      <button type="button" class="tab-btn ${m95Tab==='daily'?'active':''}" onclick="setM95Tab('daily')">🔥 डेली मिशन व विषय टेस्ट</button>
      <button type="button" class="tab-btn ${m95Tab==='weekly'?'active':''}" onclick="setM95Tab('weekly')">📆 9-सप्ताह वीकली टेस्ट</button>
      <button type="button" class="tab-btn ${m95Tab==='weak'?'active':''}" onclick="setM95Tab('weak')">🧠 कमजोर प्रश्न सुधार (${m95.weakIds.length})</button>
      <button type="button" class="tab-btn ${m95Tab==='report'?'active':''}" onclick="setM95Tab('report')">📊 95% रिपोर्ट कार्ड</button>
      <button type="button" class="tab-btn ${m95Tab==='strategy'?'active':''}" onclick="setM95Tab('strategy')">🏆 95% टॉपर ब्लूप्रिंट</button>
    </div>

    ${body}
  `;
}

/* ================= VIEW: LIVE MISSION 95% TEST RUNNER ================= */
function viewMission95Test() {
  if (!m95Session) return viewMission95Hub();
  const total = m95Session.questions.length;

  if (m95Session.done) {
    const pct = total ? Math.round((m95Session.score / total) * 100) : 0;
    const verdict = pct >= 90
      ? "🏆 शानदार! आप 95% टॉपर स्तर पर हैं!"
      : pct >= 75
        ? "⭐ बहुत बढ़िया! थोड़ा और अभ्यास आपको 90%+ पहुँचा देगा।"
        : "📖 चिंता न करें — आपके गलत सवाल 'कमजोर प्रश्न सुधार लैब' में सेव हो गए हैं, उन्हें दोबारा हल करें!";
    return `
      <div class="m95-hero" style="text-align:center;">
        <span class="badge badge-green">✅ टेस्ट पूर्ण हुआ</span>
        <h1 style="margin-top:8px;">${esc(m95Session.title)}</h1>
        <div style="font-size:44px;font-weight:900;color:${pct>=85?'#6ee7b7':'#fcd34d'};margin:12px 0;">
          ${m95Session.score} / ${total}  (${pct}%)
        </div>
        <p style="font-size:14.5px;color:#e2e8f0;font-weight:700;">${verdict}</p>
        <div class="flex-row mt-12" style="justify-content:center;">
          <button type="button" class="btn btn-amber" onclick="launchM95Test({mode:m95Session.mode, week:m95Session.week, subId:m95Session.subId})">🔄 यह टेस्ट दोबारा दें</button>
          <button type="button" class="btn btn-green" onclick="m95Tab='report';goRoot('mission95');">📊 95% रिपोर्ट कार्ड देखें</button>
          <button type="button" class="btn btn-primary" onclick="m95Tab='weak';goRoot('mission95');">🧠 कमजोर प्रश्न सुधारें</button>
        </div>
      </div>

      <div class="section-title">🔎 सभी प्रश्नों की उत्तर समीक्षा (तुरंत सीखें)</div>
      ${m95Session.answersLog.map((log, i) => `
        <div class="qa-item">
          <div class="flex-between mb-12">
            <span class="badge">${SUB_META[log.q.sub] ? SUB_META[log.q.sub].icon + ' ' + SUB_META[log.q.sub].short : log.q.sub}</span>
            <span class="badge ${log.isOk?'badge-green':'badge-amber'}">${log.isOk ? '✅ सही (+10 XP)' : '❌ गलत (सुधार लैब में जुड़ा)'}</span>
          </div>
          <div class="qa-q">${i + 1}. ${esc(log.q.q)}</div>
          <div class="qa-a" style="border-left-color:${log.isOk?'#10b981':'#ef4444'};">
            आपका उत्तर: <strong>${esc(log.q.opts[log.picked])}</strong><br>
            सही उत्तर: <strong style="color:#6ee7b7;">${esc(log.q.opts[log.q.ans])}</strong><br>
            <span style="font-size:12.8px;color:#cbd5e1;">💡 ${esc(log.q.exp)}</span>
          </div>
        </div>
      `).join("")}
    `;
  }

  const q = m95Session.questions[m95Session.cur];
  const subMeta = SUB_META[q.sub] || { icon: "📚", short: q.sub };
  const progPct = Math.round(((m95Session.cur + (m95Session.answered ? 1 : 0)) / total) * 100);

  return `
    <div class="strict-test-banner">
      <div>
        <strong style="color:#fcd34d;font-size:13.5px;">🔒 सख्त टेस्ट लॉक:</strong>
        <span style="font-size:12.5px;color:#e2e8f0;">टेस्ट पूरा होने तक अन्य बटन लॉक हैं ताकि ध्यान न भटके।</span>
      </div>
      <button type="button" class="btn btn-danger" style="padding:5px 10px;font-size:12px;" onclick="forceAbortActiveTest()">🔓 टेस्ट छोड़ें</button>
    </div>
    <div class="flex-between mb-12">
      <span class="badge badge-amber">प्रश्न ${m95Session.cur + 1} / ${total}</span>
      <span class="badge">${subMeta.icon} ${esc(subMeta.short)}</span>
      <span class="badge badge-green">स्कोर: ${m95Session.score}</span>
      <span class="timer-pill">⏱️ <span id="m95TimerTxt">${formatExamTimer(m95Session.secondsLeft)}</span></span>
    </div>
    <div class="progress-bar-wrap mb-12"><div class="progress-bar-fill" style="width:${progPct}%"></div></div>

    <div class="card">
      <div style="font-size:17.5px;font-weight:800;color:#fff;margin-bottom:14px;line-height:1.5;">${esc(q.q)}</div>
      ${q.opts.map((opt, idx) => {
        let cls = "quiz-opt";
        if (m95Session.answered) {
          if (idx === q.ans) cls += " correct";
          else if (idx === m95Session.picked) cls += " wrong";
        }
        return `<button type="button" class="${cls}" onclick="pickM95Option(${idx})">${["(अ)","(ब)","(स)","(द)"][idx]} ${esc(opt)}</button>`;
      }).join("")}

      ${m95Session.answered ? `
        <div class="qa-a mt-12" style="border-left-color:${m95Session.picked === q.ans ? '#10b981' : '#ef4444'};">
          <strong style="color:${m95Session.picked === q.ans ? '#6ee7b7' : '#fca5a5'};">
            ${m95Session.picked === q.ans ? '✅ बिल्कुल सही उत्तर! (+10 XP)' : '❌ गलत उत्तर! सही उत्तर: ' + esc(q.opts[q.ans])}
          </strong><br>
          💡 ${esc(q.exp)}
        </div>
        <div class="flex-between mt-12">
          <button type="button" class="btn btn-danger" onclick="finishM95Test()">⏹️ अभी समाप्त करें</button>
          <button type="button" class="btn btn-primary" onclick="nextM95Question()">${m95Session.cur + 1 < total ? 'अगला प्रश्न ➡️' : 'फाइनल परिणाम देखें 🏆'}</button>
        </div>
      ` : ""}
    </div>
  `;
}



/* ================= V11 ENGINE: 28-MARK 5-FORMAT BOARD TEST + HD MARKSHEET CERTIFICATE + BA GUIDE + AUTO REMINDERS ================= */
const BA_GUIDE_DATA = {"nep_structure": [{"year": "प्रथम वर्ष (1st Year — Sem 1 & 2)", "award": "UG Certificate (अंडरग्रेजुएट सर्टिफिकेट)", "credits": "40 क्रेडिट", "focus": "कॉलेज सिलेबस समझना, NCERT नींव मजबूत करना, कंप्यूटर बेसिक्स व रोज़ अखबार पढ़ने की आदत।"}, {"year": "द्वितीय वर्ष (2nd Year — Sem 3 & 4)", "award": "UG Diploma (अंडरग्रेजुएट डिप्लोमा)", "credits": "80 क्रेडिट", "focus": "प्रमुख विषय (Major) की गहराई, UPSC/MPPSC स्टैंडर्ड पुस्तकें, सेमिनार व उत्तर लेखन अभ्यास।"}, {"year": "तृतीय वर्ष (3rd Year — Sem 5 & 6)", "award": "B.A. Degree (स्नातक डिग्री — पूर्ण)", "credits": "120 क्रेडिट", "focus": "MPPSC, UPSC, SSC, Banking, B.Ed या LL.B प्रवेश परीक्षा की अंतिम तैयारी व मॉक टेस्ट।"}, {"year": "चतुर्थ वर्ष (4th Year — वैकल्पिक)", "award": "B.A. Honours / Research डिग्री", "credits": "160 क्रेडिट", "focus": "रिसर्च प्रोजेक्ट व उच्च अध्ययन—इसके बाद सीधे 1-वर्षीय M.A. अथवा NET/PhD का रास्ता खुलता है।"}], "subject_types": [{"type": "1. Major Subject (मुख्य विषय — 1)", "desc": "यह आपका सबसे प्रमुख विषय होता है जिसके 2 पेपर प्रति वर्ष/सेमेस्टर होते हैं। जिस विषय में आप आगे M.A., प्रोफेसर (NET) या UPSC वैकल्पिक विषय लेना चाहती हैं, उसे ही Major चुनें (जैसे भूगोल, इतिहास या राजनीति विज्ञान)।"}, {"type": "2. Minor Subject (गौण विषय — 1)", "desc": "यह आपका दूसरा महत्वपूर्ण सहायक विषय होता है (जैसे यदि Major भूगोल है, तो Minor राजनीति विज्ञान या इतिहास चुन सकती हैं)।"}, {"type": "3. Open Elective (वैकल्पिक विषय — 1)", "desc": "यह आप अपनी रुचि के अनुसार कला के अलावा अन्य संकाय से भी चुन सकती हैं—जैसे अर्थशास्त्र, समाजशास्त्र, मनोविज्ञान, कंप्यूटर एप्लीकेशन या लोक प्रशासन।"}, {"type": "4. Vocational Course (व्यावसायिक कौशल — 1)", "desc": "NEP 2020 के तहत हर विद्यार्थी को एक रोजगारपरक कौशल विषय चुनना होता है—जैसे वेब डिजाइनिंग, व्यक्तित्व विकास, पर्यटन प्रबंधन, जैविक खेती या डेस्कटॉप पब्लिशिंग।"}, {"type": "5. Foundation Course (आधार पाठ्यक्रम — अनिवार्य)", "desc": "यह सभी BA विद्यार्थियों के लिए अनिवार्य है—हिन्दी भाषा, अंग्रेज़ी भाषा, पर्यावरण अध्ययन, योग एवं ध्यान तथा भारतीय संस्कृति व महिला सशक्तिकरण।"}, {"type": "6. Internship / Field Project (प्रोजेक्ट कार्य)", "desc": "प्रत्येक वर्ष के अंत में एक छोटा सा प्रैक्टिकल फील्ड प्रोजेक्ट या सामुदायिक इंटर्नशिप रिपोर्ट जमा करनी होती है (बिल्कुल 12वीं के फील्ड सर्वे की तरह)।"}], "career_combos": [{"career": "IAS / IPS (UPSC) एवं MPPSC (Deputy Collector / DSP)", "icon": "🏛️", "combo": "Major: भूगोल या राजनीति विज्ञान | Minor: इतिहास | Elective: अर्थशास्त्र या लोक प्रशासन", "why": "UPSC व MPPSC के सामान्य अध्ययन (GS) का 65% से अधिक सिलेबस इन्हीं 4 विषयों से आता है। 12वीं Arts के बाद यही सबसे शक्तिशाली कॉम्बिनेशन है!", "next": "BA के साथ 3 साल तक NCERT + स्टैंडर्ड बुक्स + करंट अफेयर्स पढ़ें; 21 वर्ष पूर्ण होते ही परीक्षा दें।"}, {"career": "सरकारी स्कूल शिक्षक (MP TET Varg-1, 2) / कॉलेज प्रोफेसर (NET)", "icon": "👩‍🏫", "combo": "Major: जिस विषय का शिक्षक बनना हो (भूगोल / हिन्दी / इतिहास / अंग्रेज़ी) + Minor: शिक्षाशास्त्र/इतिहास", "why": "Varg-1 (उच्च माध्यमिक शिक्षक) के लिए उसी विषय में MA + B.Ed आवश्यक है, जबकि Varg-2 के लिए BA + B.Ed या 12वीं के बाद सीधे 4-वर्षीय BA B.Ed (Integrated) चुन सकती हैं।", "next": "BA के बाद B.Ed (2 वर्ष) या MA + UGC NET (असिस्टेंट प्रोफेसर हेतु) करें।"}, {"career": "अधिवक्ता (Advocate) / सिविल जज (Judiciary)", "icon": "⚖️", "combo": "12वीं के बाद सीधे 5-वर्षीय B.A. LL.B (CLAT / MP कॉलेज) अथवा BA (राजनीति विज्ञान + इतिहास + अर्थशास्त्र) के बाद 3-वर्षीय LL.B", "why": "राजनीति विज्ञान का संविधान ज्ञान कानून की पढ़ाई और MP Civil Judge परीक्षा में बहुत मजबूत आधार देता है।", "next": "कानून स्नातक के बाद Bar Council पंजीकरण या MP Civil Judge परीक्षा की तैयारी करें।"}, {"career": "SSC CGL / बैंकिंग / रेलवे / MP पटवारी व पुलिस SI", "icon": "💼", "combo": "Major: अर्थशास्त्र या भूगोल | Minor: राजनीति विज्ञान | Elective: कंप्यूटर एप्लीकेशन (या PGDCA साथ में)", "why": "इन परीक्षाओं में सामान्य ज्ञान, अंग्रेज़ी, गणित, रीजनिंग और कंप्यूटर पूछा जाता है; BA के साथ रोज़ 2 घंटे प्रतियोगी अभ्यास के लिए पर्याप्त समय मिल जाता है।", "next": "BA 2nd/3rd Year से ही रोज़ ऑनलाइन मॉक टेस्ट व कंप्यूटर डिप्लोमा (CPCT/DCA) पूरा करें।"}], "admission_steps": ["चरण 1 (मई–जून 2027): MP Board 12वीं का रिजल्ट आते ही मध्य प्रदेश उच्च शिक्षा विभाग के आधिकारिक पोर्टल (e-Pravesh MP Online) पर ऑनलाइन पंजीकरण (Registration) कराएँ।", "चरण 2 (चॉइस फिलिंग): कम-से-कम 5 से 10 कॉलेजों के विकल्प भरें—अपने जिले के सरकारी महाविद्यालय (जैसे शासकीय महाविद्यालय निवास / मंडला / जबलपुर) को पहली प्राथमिकता दें क्योंकि सरकारी कॉलेज की फीस बहुत कम होती है।", "चरण 3 (दस्तावेज़ सत्यापन): ऑनलाइन ई-सत्यापन अथवा निकटतम सरकारी कॉलेज (Help Centre) में जाकर अपने मूल दस्तावेज़ों का सत्यापन कराएँ।", "चरण 4 (मेरिट लिस्ट व फीस): 12वीं के प्रतिशत के आधार पर अलॉटमेंट लेटर जारी होगा। निर्धारित तिथि तक ऑनलाइन प्रवेश शुल्क जमा कर अपना कॉलेज प्रवेश पक्का करें। (12वीं में 90%+ अंक होने पर मनपसंद टॉप सरकारी कॉलेज पहली ही सूची में मिल जाता है!)"], "documents": [{"id": "doc_1", "text": "कक्षा 10वीं एवं 12वीं की मूल अंकसूची (Marksheet) व फोटोकॉपी"}, {"id": "doc_2", "text": "विद्यालय का स्थानांतरण प्रमाण-पत्र (T.C.) एवं चरित्र प्रमाण-पत्र (Character Certificate)"}, {"id": "doc_3", "text": "स्थायी जाति प्रमाण-पत्र (SC / ST / OBC — डिजिटल प्रमाण-पत्र)"}, {"id": "doc_4", "text": "मध्य प्रदेश मूल निवासी प्रमाण-पत्र (Domicile) एवं नवीनतम आय प्रमाण-पत्र (Income)"}, {"id": "doc_5", "text": "समग्र आईडी (Samagra ID), आधार कार्ड (मोबाइल लिंक) व स्वयं का बैंक खाता पासबुक"}, {"id": "doc_6", "text": "4 नवीनतम पासपोर्ट साइज फोटो एवं सक्रिय ईमेल आईडी / मोबाइल नंबर"}], "scholarships": [{"name": "मुख्यमंत्री मेधावी विद्यार्थी योजना (MMVY)", "desc": "MP Board 12वीं में उच्च प्रतिशत अंक प्राप्त करने वाले पात्र विद्यार्थियों को उच्च शिक्षा की ट्यूशन फीस में सरकारी सहायता (नवीनतम पात्रता प्रतिशत हेतु आधिकारिक एमपी शिक्षा पोर्टल जाँचें)।"}, {"name": "गाँव की बेटी योजना (मध्य प्रदेश)", "desc": "ग्रामीण क्षेत्र से कक्षा 12वीं प्रथम श्रेणी (60%+) में उत्तीर्ण कर कॉलेज में प्रवेश लेने वाली छात्राओं को प्रतिवर्ष प्रोत्साहन छात्रवृत्ति दी जाती है।"}, {"name": "प्रतिभा किरण योजना", "desc": "शहरी क्षेत्र की बीपीएल परिवार की प्रथम श्रेणी से 12वीं उत्तीर्ण छात्राओं के उच्च अध्ययन हेतु सरकारी छात्रवृत्ति।"}, {"name": "पोस्ट-मैट्रिक छात्रवृत्ति (SC / ST / OBC)", "desc": "MP MPTAAS पोर्टल द्वारा अनुसूचित जाति, अनुसूचित जनजाति व पिछड़ा वर्ग के पात्र कॉलेज विद्यार्थियों को वार्षिक छात्रवृत्ति व आवास सहायता।"}], "college_exam_tips": ["• कॉलेज में अब केवल अंतिम परीक्षा ही नहीं बल्कि 'CCE (आंतरिक मूल्यांकन / Assignment)' के अंक भी जुड़ते हैं—असाइनमेंट समय पर साफ जमा करें।", "• कॉलेज में 75% उपस्थिति (Attendance) का नियम रहता है, इसलिए नियमित कक्षाएँ और पुस्तकालय (Library) का लाभ उठाएँ।", "• BA 1st Year से ही अपनी अंग्रेज़ी बोलने-लिखने की क्षमता और बेसिक कंप्यूटर (MS Word, Excel, Typing) जरूर सीखें।", "• 12वीं में जो नोट्स और मानचित्र अभ्यास आप इस AASHENEE ऐप से कर रही हैं, वे आपके BA 1st Year और UPSC/MPPSC तक सीधे काम आएँगे!"]};
const REMINDER_DEFAULTS = {"enabled": false, "sound": true, "slots": [{"id": "r1", "time": "05:30", "title": "🌅 सुबह की पढ़ाई (कठिन विषय)", "desc": "भूगोल / राजनीति शास्त्र / अंग्रेज़ी के 1 अध्याय के पैराग्राफ व परिभाषाएँ समझकर पढ़ें (1.5 घंटे)।", "active": true}, {"id": "r2", "time": "16:30", "title": "✍️ लेखन व मानचित्र अभ्यास", "desc": "कॉपी में 2 दीर्घ उत्तरीय (4 अंक) प्रश्न बिना देखे लिखें और 5 मानचित्र बिंदु भरें (1 घंटा)।", "active": true}, {"id": "r3", "time": "19:30", "title": "🎯 डेली 28-अंक वार्षिक रिवीजन टेस्ट", "desc": "AASHENEE ऐप में आज का 5-फॉर्मेट (MCQ, खाली स्थान, जोड़ी, सत्य/असत्य, एक वाक्य) टेस्ट दें!", "active": true}, {"id": "r4", "time": "21:30", "title": "🧠 नाइट क्विक रिकॉल (सोने से पहले)", "desc": "आज गलत हुए प्रश्नों की सुधार लैब व फ्लैशकार्ड 20 मिनट दोहराएँ और समय पर सोएँ।", "active": true}], "sundayTime": "10:00", "firedLog": {}};

let board28Session = null;
let baTab = "what"; // "what" | "combos" | "admission" | "plan"
let reminderLoopStarted = false;

/* ---------- A. 28-MARK COMPLETE 5-FORMAT BOARD REVISION TEST ---------- */
function stopBoard28Timer() {
  if (board28Session && board28Session.timerId) {
    clearInterval(board28Session.timerId);
    board28Session.timerId = null;
  }
}

function cleanShortChoice(str) {
  return String(str || "").trim();
}

function buildChoicesFromPool(correctVal, poolVals) {
  const norm = s => String(s || "").trim();
  const c = norm(correctVal);
  const uniq = [];
  shuffleCopy(poolVals).forEach(v => {
    const t = norm(v);
    if (t && t !== c && !uniq.includes(t)) uniq.push(t);
  });
  const choices = shuffleCopy([c].concat(uniq.slice(0, 3)));
  return choices;
}

function launchBoard28Test(subId) {
  stopBoard28Timer();
  const isAll = (subId === "all");
  const papers = isAll
    ? EXAMS_2026_DATA.papers
    : EXAMS_2026_DATA.papers.filter(p => p.subId === subId);

  // 1. MCQs (6 marks)
  const fullMcqs = getCombinedRevisionPool().filter(q => isAll || q.sub === subId);
  const mcqs = shuffleCopy(fullMcqs).slice(0, 6);

  // 2. Blanks (6 marks) with smart 4-choice word chips from same subject pool
  const allBlanks = [];
  papers.forEach(p => p.blanks.forEach(b => allBlanks.push({ q: b.q, a: b.a, sub: p.subId })));
  const blankAnswerPool = allBlanks.map(x => x.a);
  const blanks = shuffleCopy(allBlanks).slice(0, 6).map(b => ({
    q: b.q,
    a: b.a,
    sub: b.sub,
    choices: buildChoicesFromPool(b.a, blankAnswerPool)
  }));

  // 3. True/False (6 marks)
  const allTf = [];
  papers.forEach(p => p.truefalse.forEach(t => allTf.push({ q: t.q, ans: t.ans, exp: t.exp, sub: p.subId })));
  const truefalse = shuffleCopy(allTf).slice(0, 6);

  // 4. Match the Columns (5 marks) — pick 1 clean 5-pair block from subject (or mixed unique 5 pairs)
  let matchPairs = [];
  if (!isAll && papers.length) {
    const chosenPaper = papers[Math.floor(Math.random() * papers.length)];
    matchPairs = chosenPaper.match.slice(0, 5).map(m => ({ left: m.left, right: m.right }));
  } else {
    const allM = [];
    papers.forEach(p => p.match.forEach(m => allM.push({ left: m.left.replace(/^\d+\.\s*/, ""), right: m.right })));
    const usedR = new Set();
    shuffleCopy(allM).forEach(m => {
      if (matchPairs.length < 5 && !usedR.has(m.right)) {
        usedR.add(m.right);
        matchPairs.push({ left: (matchPairs.length + 1) + ". " + m.left, right: m.right });
      }
    });
  }
  const matchRightOptions = shuffleCopy(matchPairs.map(m => m.right));

  // 5. One-Word / One-Sentence (5 marks) with 4-choice selector + full ideal answer
  const allOw = [];
  papers.forEach(p => p.oneword.forEach(o => allOw.push({ q: o.q, a: o.a, sub: p.subId })));
  const owAnswerPool = allOw.map(x => x.a);
  const oneword = shuffleCopy(allOw).slice(0, 5).map(o => ({
    q: o.q,
    a: o.a,
    sub: o.sub,
    choices: buildChoicesFromPool(o.a, owAnswerPool)
  }));

  const subTitle = isAll ? "सभी 5 विषय महा-मिक्स (All Arts)" : (SUB_META[subId] ? SUB_META[subId].name : subId);
  board28Session = {
    subId: subId,
    subTitle: subTitle,
    certId: "ASH-" + String(Date.now()).slice(-6),
    mcqs: mcqs,
    blanks: blanks,
    truefalse: truefalse,
    matchPairs: matchPairs,
    matchRightOptions: matchRightOptions,
    oneword: oneword,
    ansMcq: {},
    ansBlank: {},
    ansTf: {},
    ansMatch: {},
    ansOw: {},
    submitted: false,
    secondsLeft: 25 * 60,
    timerId: null
  };

  board28Session.timerId = setInterval(() => {
    if (!board28Session || board28Session.submitted) { stopBoard28Timer(); return; }
    board28Session.secondsLeft--;
    const tEl = document.getElementById("b28TimerTxt");
    if (tEl) tEl.textContent = formatExamTimer(board28Session.secondsLeft);
    if (board28Session.secondsLeft <= 0) submitBoard28Test();
  }, 1000);

  pushView({ view: "board28_test", label: "28-अंक बोर्ड टेस्ट: " + subTitle });
}

function b28PickMcq(i, oi) {
  if (!board28Session || board28Session.submitted) return;
  board28Session.ansMcq[i] = oi;
  renderApp();
}
function b28PickBlank(i, ci) {
  if (!board28Session || board28Session.submitted) return;
  board28Session.ansBlank[i] = board28Session.blanks[i].choices[ci];
  renderApp();
}
function b28PickTf(i, val) {
  if (!board28Session || board28Session.submitted) return;
  board28Session.ansTf[i] = val;
  renderApp();
}
function b28PickMatchIdx(i, optIdx) {
  if (!board28Session || board28Session.submitted) return;
  const val = board28Session.matchRightOptions[optIdx];
  if (val === undefined) return;
  board28Session.ansMatch[i] = (board28Session.ansMatch[i] === val) ? "" : val;
  renderApp();
}
function b28PickOw(i, ci) {
  if (!board28Session || board28Session.submitted) return;
  board28Session.ansOw[i] = board28Session.oneword[i].choices[ci];
  renderApp();
}

function calcBoard28Scores() {
  const s = board28Session;
  let mGot = 0, bGot = 0, tfGot = 0, matGot = 0, owGot = 0;
  s.mcqs.forEach((q, i) => { if (s.ansMcq[i] === q.ans) mGot++; });
  s.blanks.forEach((b, i) => { if (s.ansBlank[i] === b.a) bGot++; });
  s.truefalse.forEach((t, i) => { if (s.ansTf[i] === t.ans) tfGot++; });
  s.matchPairs.forEach((m, i) => { if (s.ansMatch[i] === m.right) matGot++; });
  s.oneword.forEach((o, i) => { if (s.ansOw[i] === o.a) owGot++; });
  const totalGot = mGot + bGot + tfGot + matGot + owGot;
  const totalMax = s.mcqs.length + s.blanks.length + s.truefalse.length + s.matchPairs.length + s.oneword.length;
  const pct = totalMax ? Math.round((totalGot / totalMax) * 1000) / 10 : 0;
  let grade = "C", division = "PRACTICE MORE", isPerfect = (totalGot === totalMax && totalMax > 0);
  if (isPerfect) { grade = "A++"; division = "100% GOLD MERIT TOPPER"; }
  else if (pct >= 90) { grade = "A+"; division = "DISTINCTION (90%+ TOPPER)"; }
  else if (pct >= 75) { grade = "A"; division = "FIRST DIVISION (HONOURS)"; }
  else if (pct >= 60) { grade = "B+"; division = "FIRST DIVISION"; }
  else if (pct >= 45) { grade = "B"; division = "SECOND DIVISION"; }
  return { mGot, bGot, tfGot, matGot, owGot, totalGot, totalMax, pct, grade, division, isPerfect };
}

function submitBoard28Test() {
  if (!board28Session || board28Session.submitted) return;
  stopBoard28Timer();
  board28Session.submitted = true;
  const sc = calcBoard28Scores();
  const m95 = ensureM95State();
  m95.xp = (m95.xp || 0) + (sc.totalGot * 5) + (sc.isPerfect ? 100 : 0);

  // Update daily streak too!
  const today = getTodayKey();
  if (m95.lastDailyDate !== today) {
    m95.streak = (m95.streak || 0) + 1;
    m95.lastDailyDate = today;
  }
  if (!m95.dailyHabits[today]) m95.dailyHabits[today] = {};
  m95.dailyHabits[today]["h2"] = true;

  // Update subject stats from MCQs
  board28Session.mcqs.forEach((q, i) => {
    const sk = q.sub || "geo";
    if (!m95.subStats[sk]) m95.subStats[sk] = { c: 0, t: 0 };
    m95.subStats[sk].t++;
    if (board28Session.ansMcq[i] === q.ans) {
      m95.subStats[sk].c++;
      m95.weakIds = m95.weakIds.filter(id => id !== q.id);
    } else if (q.id && !m95.weakIds.includes(q.id)) {
      m95.weakIds.push(q.id);
    }
  });

  if (!Array.isArray(state.board28History)) state.board28History = [];
  state.board28History.unshift({
    certId: board28Session.certId,
    date: new Date().toLocaleDateString("hi-IN"),
    subTitle: board28Session.subTitle,
    got: sc.totalGot,
    max: sc.totalMax,
    pct: sc.pct,
    grade: sc.grade
  });
  if (state.board28History.length > 25) state.board28History.pop();
  saveState();
  renderApp();
  setTimeout(drawOfficialMarksheetCard, 90);
  speakLiveMotivation(sc.pct >= 85 ? "topper" : "finish");
  window.scrollTo(0, 0);
}

/* ---------- OFFICIAL MARKSHEET-STYLE HD CERTIFICATE CARD (1000x1360 PNG) ---------- */
function drawOfficialMarksheetCard() {
  const cv = document.getElementById("officialMarksheetCanvas");
  if (!cv || !board28Session) return;
  const sc = calcBoard28Scores();
  const p = state.profile;
  const ctx = cv.getContext("2d");
  const W = cv.width, H = cv.height;

  // Cream-gold official marksheet parchment look with dark navy royal header!
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, "#08142b");
  bg.addColorStop(0.24, "#0d1f42");
  bg.addColorStop(0.241, "#fefcf5");
  bg.addColorStop(1, "#f7f1e1");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Subtle diagonal watermark on parchment
  ctx.save();
  ctx.translate(W / 2, H * 0.62);
  ctx.rotate(-0.32);
  ctx.fillStyle = "rgba(180, 130, 30, 0.06)";
  ctx.font = "900 84px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("AASHENEE MERIT", 0, 0);
  ctx.restore();

  // Outer Royal Gold & Navy Double Borders
  ctx.strokeStyle = "#b45309";
  ctx.lineWidth = 10;
  ctx.strokeRect(18, 18, W - 36, H - 36);
  ctx.strokeStyle = "#0ea5e9";
  ctx.lineWidth = 3;
  ctx.strokeRect(32, 32, W - 64, H - 64);

  // Draw Official AASHENEE Logo Emblem in Header
  const logoImg = new Image();
  logoImg.onload = function() {
    ctx.drawImage(logoImg, 62, 58, 108, 108);
  };
  logoImg.src = AASHENEE_LOGO_URI;

  // Header Typography
  ctx.textAlign = "center";
  ctx.fillStyle = "#fcd34d";
  ctx.font = "bold 20px sans-serif";
  ctx.fillText("★ AASHENEE DIGITAL EDUCATION • MP BOARD CLASS 12TH ARTS ★", W / 2 + 24, 86);

  ctx.fillStyle = "#ffffff";
  ctx.font = "900 36px sans-serif";
  ctx.fillText("MERIT CERTIFICATE & MARKSHEET", W / 2 + 24, 134);

  ctx.fillStyle = "#7dd3fc";
  ctx.font = "bold 21px sans-serif";
  ctx.fillText("वार्षिक परीक्षा 2026-27 • संपूर्ण 5-फॉर्मेट रिवीजन अंकसूची", W / 2 + 24, 174);

  // Top-right Cert ID Pill
  ctx.fillStyle = "rgba(255,255,255,0.12)";
  ctx.fillRect(W - 265, 206, 205, 36);
  ctx.strokeStyle = "#f59e0b";
  ctx.lineWidth = 1.5;
  ctx.strokeRect(W - 265, 206, 205, 36);
  ctx.fillStyle = "#fde68a";
  ctx.font = "bold 16px monospace";
  ctx.textAlign = "center";
  ctx.fillText("CERT NO: " + board28Session.certId, W - 162, 230);

  // Top-left Exam Date
  ctx.textAlign = "left";
  ctx.fillStyle = "#e2e8f0";
  ctx.font = "bold 17px sans-serif";
  ctx.fillText("दिनांक (Date): " + new Date().toLocaleDateString("en-IN"), 66, 230);

  // Gold Ribbon Divider
  ctx.fillStyle = "#f59e0b";
  ctx.fillRect(34, 266, W - 68, 6);

  // Student Details Box (Official Marksheet Style)
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(60, 294, W - 120, 176);
  ctx.strokeStyle = "#1e3a5f";
  ctx.lineWidth = 2;
  ctx.strokeRect(60, 294, W - 120, 176);

  ctx.textAlign = "left";
  ctx.fillStyle = "#475569"; ctx.font = "bold 17px sans-serif";
  ctx.fillText("विद्यार्थी का नाम (Student Name):", 84, 334);
  ctx.fillStyle = "#0f172a"; ctx.font = "900 24px sans-serif";
  ctx.fillText(p.name || "विद्यार्थी", 380, 334, 540);

  ctx.fillStyle = "#475569"; ctx.font = "bold 17px sans-serif";
  ctx.fillText("विद्यालय (School):", 84, 374);
  ctx.fillStyle = "#0f172a"; ctx.font = "bold 20px sans-serif";
  ctx.fillText(p.school || "Sandipani Vidyalaya, Hathitara", 380, 374, 540);

  ctx.fillStyle = "#475569"; ctx.font = "bold 17px sans-serif";
  ctx.fillText("कक्षा व संकाय (Class & Stream):", 84, 412);
  ctx.fillStyle = "#0f172a"; ctx.font = "bold 19px sans-serif";
  ctx.fillText(p.className || "कक्षा 12वीं (Arts — MP Board)", 380, 412);

  ctx.fillStyle = "#475569"; ctx.font = "bold 17px sans-serif";
  ctx.fillText("परीक्षा विषय (Subject):", 84, 450);
  ctx.fillStyle = "#0369a1"; ctx.font = "900 20px sans-serif";
  ctx.fillText(board28Session.subTitle, 380, 450);

  // Official Statement of Marks Table
  const tblX = 60, tblY = 496, tblW = W - 120;
  const colX = [tblX, tblX + 440, tblX + 585, tblX + 730, tblX + tblW];

  // Table Header
  ctx.fillStyle = "#0f2347";
  ctx.fillRect(tblX, tblY, tblW, 48);
  ctx.fillStyle = "#fcd34d";
  ctx.font = "bold 18px sans-serif";
  ctx.textAlign = "left";
  ctx.fillText("प्रश्नों का खण्ड (Board Exam Section)", colX[0] + 16, tblY + 30);
  ctx.textAlign = "center";
  ctx.fillText("पूर्णांक", (colX[1] + colX[2]) / 2, tblY + 30);
  ctx.fillText("प्राप्तांक", (colX[2] + colX[3]) / 2, tblY + 30);
  ctx.fillText("स्थिति", (colX[3] + colX[4]) / 2, tblY + 30);

  const rows = [
    ["प्र.1 सही विकल्प (MCQs)", board28Session.mcqs.length, sc.mGot],
    ["प्र.2 रिक्त स्थान (Fill in Blanks)", board28Session.blanks.length, sc.bGot],
    ["प्र.3 सत्य / असत्य (True / False)", board28Session.truefalse.length, sc.tfGot],
    ["प्र.4 सही जोड़ी (Match Columns)", board28Session.matchPairs.length, sc.matGot],
    ["प्र.5 एक वाक्य उत्तर (One Word)", board28Session.oneword.length, sc.owGot]
  ];

  rows.forEach((r, idx) => {
    const ry = tblY + 48 + idx * 54;
    ctx.fillStyle = idx % 2 === 0 ? "#ffffff" : "#f1f5f9";
    ctx.fillRect(tblX, ry, tblW, 54);
    ctx.strokeStyle = "#cbd5e1";
    ctx.lineWidth = 1.2;
    ctx.strokeRect(tblX, ry, tblW, 54);

    ctx.textAlign = "left";
    ctx.fillStyle = "#0f172a"; ctx.font = "bold 18px sans-serif";
    ctx.fillText(r[0], colX[0] + 16, ry + 34);

    ctx.textAlign = "center";
    ctx.fillStyle = "#334155"; ctx.font = "bold 19px sans-serif";
    ctx.fillText("0" + r[1], (colX[1] + colX[2]) / 2, ry + 34);

    ctx.fillStyle = r[2] === r[1] ? "#047857" : "#0369a1";
    ctx.font = "900 21px sans-serif";
    ctx.fillText((r[2] < 10 ? "0" : "") + r[2], (colX[2] + colX[3]) / 2, ry + 34);

    ctx.fillStyle = r[2] === r[1] ? "#059669" : (r[2] >= r[1] * 0.6 ? "#d97706" : "#dc2626");
    ctx.font = "bold 16px sans-serif";
    ctx.fillText(r[2] === r[1] ? "★ 100%" : (r[2] >= r[1] * 0.6 ? "PASS" : "REVISE"), (colX[3] + colX[4]) / 2, ry + 34);
  });

  // Vertical Table Grid Lines
  ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 1.2;
  for (let ci = 1; ci <= 3; ci++) {
    ctx.beginPath();
    ctx.moveTo(colX[ci], tblY);
    ctx.lineTo(colX[ci], tblY + 48 + rows.length * 54);
    ctx.stroke();
  }

  // Grand Total Row
  const totY = tblY + 48 + rows.length * 54;
  ctx.fillStyle = "#081833";
  ctx.fillRect(tblX, totY, tblW, 64);
  ctx.strokeStyle = "#f59e0b"; ctx.lineWidth = 2.5;
  ctx.strokeRect(tblX, totY, tblW, 64);

  ctx.textAlign = "left";
  ctx.fillStyle = "#fcd34d"; ctx.font = "900 22px sans-serif";
  ctx.fillText("महायोग (GRAND TOTAL)", colX[0] + 16, totY + 40);

  ctx.textAlign = "center";
  ctx.fillStyle = "#ffffff"; ctx.font = "900 23px sans-serif";
  ctx.fillText(String(sc.totalMax), (colX[1] + colX[2]) / 2, totY + 40);
  ctx.fillStyle = "#6ee7b7"; ctx.font = "900 26px sans-serif";
  ctx.fillText(String(sc.totalGot), (colX[2] + colX[3]) / 2, totY + 40);
  ctx.fillStyle = "#fcd34d"; ctx.font = "900 22px sans-serif";
  ctx.fillText(sc.pct + "%", (colX[3] + colX[4]) / 2, totY + 40);

  // Result Banner + Merit Gold Seal
  const resY = totY + 92;
  ctx.fillStyle = sc.isPerfect ? "#fef3c7" : "#e0f2fe";
  ctx.fillRect(60, resY, W - 310, 146);
  ctx.strokeStyle = sc.isPerfect ? "#d97706" : "#0284c7";
  ctx.lineWidth = 2.5;
  ctx.strokeRect(60, resY, W - 310, 146);

  ctx.textAlign = "left";
  ctx.fillStyle = "#475569"; ctx.font = "bold 17px sans-serif";
  ctx.fillText("परीक्षा परिणाम (RESULT STATUS):", 84, resY + 38);
  ctx.fillStyle = sc.isPerfect ? "#b45309" : "#0369a1";
  ctx.font = "900 26px sans-serif";
  ctx.fillText(sc.division, 84, resY + 78);

  ctx.fillStyle = "#0f172a"; ctx.font = "bold 20px sans-serif";
  ctx.fillText(`श्रेणी (Grade): ${sc.grade}   |   लक्ष्य: ${p.goal || 'Mission 95%'}`, 84, resY + 120);

  // Embossed Circular Official Gold/Blue Merit Seal on Right
  const sealX = W - 148, sealY = resY + 73;
  ctx.beginPath();
  ctx.arc(sealX, sealY, 72, 0, Math.PI * 2);
  ctx.fillStyle = sc.isPerfect ? "#f59e0b" : (sc.pct >= 90 ? "#0284c7" : "#10b981");
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = "#78350f";
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(sealX, sealY, 60, 0, Math.PI * 2);
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 2;
  ctx.setLineDash([4, 3]);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.textAlign = "center";
  ctx.fillStyle = "#ffffff";
  ctx.font = "900 26px sans-serif";
  ctx.fillText(sc.isPerfect ? "100%" : sc.pct + "%", sealX, sealY - 4);
  ctx.font = "bold 13px sans-serif";
  ctx.fillText(sc.isPerfect ? "GOLD MERIT" : (sc.pct >= 90 ? "DISTINCTION" : "VERIFIED"), sealX, sealY + 18);
  ctx.font = "bold 11px sans-serif";
  ctx.fillText("★ AASHENEE ★", sealX, sealY + 36);

  // Signatures Strip at Bottom
  const sigY = H - 142;
  ctx.strokeStyle = "#64748b"; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(85, sigY); ctx.lineTo(315, sigY); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(385, sigY); ctx.lineTo(615, sigY); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(685, sigY); ctx.lineTo(915, sigY); ctx.stroke();

  ctx.fillStyle = "#1e293b"; ctx.font = "bold 16px sans-serif"; ctx.textAlign = "center";
  ctx.fillText("विद्यार्थी के हस्ताक्षर", 200, sigY + 26);
  ctx.fillText("अभिभावक / मार्गदर्शक", 500, sigY + 26);
  ctx.fillText("AASHENEE डिजिटल सत्यापन", 800, sigY + 26);

  ctx.fillStyle = "#0369a1"; ctx.font = "italic bold 19px serif";
  ctx.fillText(p.name ? p.name.split(" ")[0] : "Student", 200, sigY - 10);
  ctx.fillStyle = "#b45309"; ctx.font = "bold 17px sans-serif";
  ctx.fillText("✓ VERIFIED 2026-27", 800, sigY - 10);

  // Footer Bar
  ctx.fillStyle = "#0f172a";
  ctx.font = "bold 14px sans-serif";
  ctx.fillText("AASHENEE • MP Board Class 12th Arts Digital Study Portal • 100% Original & Copyright-Free", W / 2, H - 56);
}

function downloadOfficialMarksheetPNG() {
  const cv = document.getElementById("officialMarksheetCanvas");
  if (!cv || !board28Session) return;
  const link = document.createElement("a");
  const safeName = (state.profile.name || "AASHENEE").replace(/[^A-Za-z0-9]/g, "_");
  link.download = `${safeName}_Marksheet_${board28Session.certId}.png`;
  link.href = cv.toDataURL("image/png");
  link.click();
  const st = document.getElementById("shareCertMsg");
  if (st) st.textContent = "✅ HD मार्कशीट PNG आपकी गैलरी / Downloads फ़ोल्डर में सेव हो गई!";
}

function buildMarksheetShareText() {
  const sc = calcBoard28Scores();
  const p = state.profile;
  return `🏆 *AASHENEE — MP Board 12th Arts Marksheet Certificate*\n` +
    `👤 *विद्यार्थी:* ${p.name}\n` +
    `🏫 *विद्यालय:* ${p.school}\n` +
    `📚 *विषय:* ${board28Session.subTitle}\n` +
    `📊 *प्राप्तांक:* *${sc.totalGot} / ${sc.totalMax} (${sc.pct}%)* — Grade: *${sc.grade}*\n` +
    `🏅 *परिणाम:* ${sc.division}\n` +
    `• सही विकल्प: ${sc.mGot}/6 | रिक्त स्थान: ${sc.bGot}/6 | सत्य-असत्य: ${sc.tfGot}/6 | सही जोड़ी: ${sc.matGot}/5 | एक वाक्य: ${sc.owGot}/5\n` +
    `🔖 Cert No: ${board28Session.certId} • मिशन 95% (वार्षिक परीक्षा 2027)`;
}

async function shareMarksheetImageNative() {
  const cv = document.getElementById("officialMarksheetCanvas");
  const st = document.getElementById("shareCertMsg");
  if (!cv || !board28Session) return;
  const shareText = buildMarksheetShareText();
  try {
    const blob = await new Promise(res => cv.toBlob(res, "image/png"));
    const file = new File([blob], `AASHENEE_Marksheet_${board28Session.certId}.png`, { type: "image/png" });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      await navigator.share({
        title: "AASHENEE Marksheet Certificate",
        text: shareText,
        files: [file]
      });
      if (st) st.textContent = "✅ सर्टिफिकेट फोटो शेयर किया गया!";
      return;
    }
  } catch (e) {}
  // Graceful fallback: download PNG to Gallery + open WhatsApp message!
  downloadOfficialMarksheetPNG();
  if (st) st.textContent = "📥 मार्कशीट फोटो गैलरी में सेव हो गई! अब नीचे 'WhatsApp पर भेजें' दबाएँ या गैलरी से फोटो अटैच करें।";
}

function shareMarksheetWhatsApp() {
  const text = buildMarksheetShareText();
  const url = "https://api.whatsapp.com/send?text=" + encodeURIComponent(text);
  window.open(url, "_blank");
}

/* ---------- VIEW: 28-MARK COMPLETE 5-FORMAT BOARD REVISION TEST ---------- */
function viewBoard28Test() {
  if (!board28Session) return viewMission95Hub();
  const s = board28Session;

  if (s.submitted) {
    const sc = calcBoard28Scores();
    setTimeout(drawOfficialMarksheetCard, 90);
    return `
      <div class="m95-hero" style="text-align:center;">
        <span class="badge ${sc.isPerfect ? 'badge-amber' : 'badge-green'}">${sc.isPerfect ? '🥇 बधाई! 100% PERFECT GOLD MERIT!' : '✅ 28-अंक बोर्ड रिवीजन टेस्ट पूर्ण'}</span>
        <h1 style="margin-top:8px;">${esc(s.subTitle)} — आपका आधिकारिक मार्कशीट सर्टिफिकेट</h1>
        <p style="font-size:14px;color:#e2e8f0;margin-top:4px;">स्कोर: <strong style="color:#6ee7b7;font-size:18px;">${sc.totalGot} / ${sc.totalMax} (${sc.pct}%)</strong> • Grade: <strong style="color:#fcd34d;">${sc.grade}</strong></p>
      </div>

      <div class="card mb-12" style="text-align:center;">
        <canvas id="officialMarksheetCanvas" width="1000" height="1360" style="max-width:100%;max-height:760px;height:auto;border-radius:12px;border:2px solid #f59e0b;box-shadow:0 12px 32px rgba(0,0,0,0.5);"></canvas>
        <div class="flex-row mt-12" style="justify-content:center;">
          <button type="button" class="btn btn-amber" style="padding:10px 16px;" onclick="downloadOfficialMarksheetPNG()">⬇️ गैलरी में सेव करें (HD PNG)</button>
          <button type="button" class="btn btn-primary" style="padding:10px 16px;" onclick="shareMarksheetImageNative()">📤 फोटो सीधे शेयर करें</button>
          <button type="button" class="btn wa-btn" style="padding:10px 16px;" onclick="shareMarksheetWhatsApp()">🟢 WhatsApp पर रिजल्ट भेजें</button>
        </div>
        <div id="shareCertMsg" style="font-size:13px;color:#6ee7b7;font-weight:700;margin-top:8px;"></div>
        <div class="flex-row mt-12" style="justify-content:center;">
          <button type="button" class="btn" onclick="launchBoard28Test('${s.subId}')">🔄 नया 28-अंक टेस्ट दोबारा दें</button>
          <button type="button" class="btn" onclick="goRoot('mission95')">🏠 मिशन 95% डैशबोर्ड</button>
        </div>
      </div>

      <div class="section-title">🔎 सभी 28 प्रश्नों की संपूर्ण उत्तर कुंजी (Answer Key Review)</div>

      <div class="exam-sec-head">प्र.1 सही विकल्प समीक्षा (${sc.mGot} / ${s.mcqs.length})</div>
      ${s.mcqs.map((q, i) => {
        const ok = (s.ansMcq[i] === q.ans);
        return `<div class="qa-item"><div class="qa-q">${i+1}. ${esc(q.q)}</div><div class="qa-a" style="border-left-color:${ok?'#10b981':'#ef4444'};">आपका उत्तर: <strong>${s.ansMcq[i]!=null ? esc(q.opts[s.ansMcq[i]]) : 'नहीं चुना'}</strong> ${ok?'✅':'❌'}<br>सही उत्तर: <strong style="color:#6ee7b7;">${esc(q.opts[q.ans])}</strong><br><span style="font-size:12.5px;color:#94a3b8;">💡 ${esc(q.exp)}</span></div></div>`;
      }).join("")}

      <div class="exam-sec-head">प्र.2 रिक्त स्थान समीक्षा (${sc.bGot} / ${s.blanks.length})</div>
      ${s.blanks.map((b, i) => {
        const ok = (s.ansBlank[i] === b.a);
        return `<div class="qa-item"><div class="qa-q">${i+1}. ${esc(b.q)}</div><div class="qa-a" style="border-left-color:${ok?'#10b981':'#ef4444'};">आपने भरा: <strong>${esc(s.ansBlank[i] || 'खाली छोड़ा')}</strong> ${ok?'✅':'❌'} | सही उत्तर: <strong style="color:#6ee7b7;">${esc(b.a)}</strong></div></div>`;
      }).join("")}

      <div class="exam-sec-head">प्र.3 सत्य / असत्य समीक्षा (${sc.tfGot} / ${s.truefalse.length})</div>
      ${s.truefalse.map((t, i) => {
        const ok = (s.ansTf[i] === t.ans);
        return `<div class="qa-item"><div class="qa-q">${i+1}. ${esc(t.q)}</div><div class="qa-a" style="border-left-color:${ok?'#10b981':'#ef4444'};">आपका उत्तर: <strong>${s.ansTf[i]===true?'सत्य':s.ansTf[i]===false?'असत्य':'छोड़ दिया'}</strong> ${ok?'✅':'❌'}<br>सही उत्तर: ${esc(t.exp)}</div></div>`;
      }).join("")}

      <div class="exam-sec-head">प्र.4 सही जोड़ी समीक्षा (${sc.matGot} / ${s.matchPairs.length})</div>
      <div class="card mb-12" style="overflow-x:auto;">
        <table class="data-table">
          <thead><tr><th>स्तंभ 'अ'</th><th>आपका मिलान</th><th>सही मिलान</th></tr></thead>
          <tbody>
            ${s.matchPairs.map((m, i) => {
              const ok = (s.ansMatch[i] === m.right);
              return `<tr><td><strong>${esc(m.left)}</strong></td><td style="color:${ok?'#6ee7b7':'#fca5a5'};">${esc(s.ansMatch[i] || 'नहीं चुना')} ${ok?'✅':'❌'}</td><td style="color:#6ee7b7;font-weight:700;">${esc(m.right)}</td></tr>`;
            }).join("")}
          </tbody>
        </table>
      </div>

      <div class="exam-sec-head">प्र.5 एक शब्द / एक वाक्य उत्तर समीक्षा (${sc.owGot} / ${s.oneword.length})</div>
      ${s.oneword.map((o, i) => {
        const ok = (s.ansOw[i] === o.a);
        return `<div class="qa-item"><div class="qa-q">${i+1}. ${esc(o.q)}</div><div class="qa-a" style="border-left-color:${ok?'#10b981':'#ef4444'};">आपका उत्तर: <strong>${esc(s.ansOw[i] || 'नहीं चुना')}</strong> ${ok?'✅':'❌'}<br>सही उत्तर: <strong style="color:#6ee7b7;">${esc(o.a)}</strong></div></div>`;
      }).join("")}
    `;
  }

  return `
    <div class="strict-test-banner">
      <div>
        <strong style="color:#fcd34d;font-size:13.5px;">🔒 सख्त टेस्ट लॉक:</strong>
        <span style="font-size:12.5px;color:#e2e8f0;">28-अंक टेस्ट पूरा होने तक बाकी सेक्शन लॉक हैं।</span>
      </div>
      <button type="button" class="btn btn-danger" style="padding:5px 10px;font-size:12px;" onclick="forceAbortActiveTest()">🔓 टेस्ट छोड़ें</button>
    </div>
    <div class="exam-banner-card">
      <div class="flex-between">
        <div>
          <span class="badge badge-amber">🏆 MP Board वार्षिक परीक्षा पैटर्न • कुल 28 अंक</span>
          <h1 style="margin-top:6px;">📝 ${esc(s.subTitle)} — पूर्ण 5-फॉर्मेट रिवीजन टेस्ट</h1>
          <p style="font-size:12.8px;color:#cbd5e1;">सभी 5 खण्ड हल कर नीचे <strong>सबमिट</strong> दबाएँ — 100% सही करने पर <strong>🥇 GOLD MERIT मार्कशीट सर्टिफिकेट</strong> मिलेगा!</p>
        </div>
        <div class="timer-pill">⏱️ शेष समय: <span id="b28TimerTxt">${formatExamTimer(s.secondsLeft)}</span></div>
      </div>
    </div>

    <!-- SECTION 1: MCQs -->
    <div class="exam-sec-head">प्र.1 सही विकल्प चुनकर लिखिए (6 × 1 = 6 अंक)</div>
    ${s.mcqs.map((q, i) => `
      <div class="qa-item">
        <div class="qa-q">${i + 1}. ${esc(q.q)}</div>
        <div class="mt-12">
          ${q.opts.map((opt, oi) => `
            <button type="button" class="quiz-opt" style="${s.ansMcq[i]===oi ? 'border-color:#38bdf8;background:rgba(56,189,248,0.24);color:#fff;' : ''}" onclick="b28PickMcq(${i}, ${oi})">
              ${["(अ)","(ब)","(स)","(द)"][oi]} ${esc(opt)}
            </button>
          `).join("")}
        </div>
      </div>
    `).join("")}

    <!-- SECTION 2: FILL IN THE BLANKS -->
    <div class="exam-sec-head">प्र.2 रिक्त स्थानों (खाली स्थान) की पूर्ति कीजिए (6 × 1 = 6 अंक)</div>
    ${s.blanks.map((b, i) => {
      const chosen = s.ansBlank[i] || "";
      const renderedQ = esc(b.q).replace(/_(3,)/g, `<span class="blank-fill-pill">${chosen ? esc(chosen) : '________'}</span>`);
      return `
        <div class="qa-item">
          <div class="qa-q">${i + 1}. ${renderedQ}</div>
          <div style="font-size:12px;color:#94a3b8;margin-top:6px;">नीचे से सही शब्द पर टैप कर खाली स्थान भरें:</div>
          <div class="mt-12">
            ${b.choices.map((ch, ci) => `<button type="button" class="chip-choice ${chosen===ch?'selected':''}" onclick="b28PickBlank(${i}, ${ci})">${esc(ch)}</button>`).join("")}
          </div>
        </div>
      `;
    }).join("")}

    <!-- SECTION 3: TRUE / FALSE -->
    <div class="exam-sec-head">प्र.3 सत्य / असत्य चुनिए (6 × 1 = 6 अंक)</div>
    ${s.truefalse.map((t, i) => `
      <div class="qa-item">
        <div class="qa-q">${i + 1}. ${esc(t.q)}</div>
        <div class="tf-row">
          <button type="button" class="grade-btn ${s.ansTf[i]===true?'sel-ok':''}" onclick="b28PickTf(${i}, true)">✅ सत्य (True)</button>
          <button type="button" class="grade-btn ${s.ansTf[i]===false?'sel-no':''}" onclick="b28PickTf(${i}, false)">❌ असत्य (False)</button>
        </div>
      </div>
    `).join("")}

    <!-- SECTION 4: MATCH THE COLUMNS -->
    <div class="exam-sec-head">प्र.4 सही जोड़ी मिलाइए (5 × 1 = 5 अंक)</div>
    <div class="card mb-12">
      <div style="font-size:12.5px;color:#94a3b8;margin-bottom:8px;">स्तंभ 'अ' के सामने स्तंभ 'ब' की सही जोड़ी चुनें:</div>
      <div style="overflow-x:auto;">
        <div>
          ${s.matchPairs.map((m, i) => {
            const chosen = s.ansMatch[i] || "";
            const usedElsewhere = new Set(Object.entries(s.ansMatch).filter(([k, v]) => Number(k) !== i && v).map(([, v]) => v));
            return `
              <div class="match-row-card">
                <div class="match-left-head">
                  <strong style="color:#fff;font-size:14px;">(${i+1}) ${esc(m.left)}</strong>
                  <span class="match-chosen-pill">${chosen ? '✓ ' + esc(chosen) : 'नीचे से सही जोड़ी टैप करें'}</span>
                </div>
                <div class="match-chip-wrap">
                  ${s.matchRightOptions.map((ro, oi) => `<button type="button" class="match-chip-btn ${chosen===ro?'selected':(usedElsewhere.has(ro)?'used-other':'')}" onclick="b28PickMatchIdx(${i}, ${oi})">${esc(ro)}</button>`).join("")}
                </div>
              </div>
            `;
          }).join("")}
        </div>
      </div>
    </div>

    <!-- SECTION 5: ONE WORD / ONE SENTENCE -->
    <div class="exam-sec-head">प्र.5 एक शब्द / एक वाक्य में उत्तर चुनिए (5 × 1 = 5 अंक)</div>
    ${s.oneword.map((o, i) => {
      const chosen = s.ansOw[i] || "";
      return `
        <div class="qa-item">
          <div class="qa-q">${i + 1}. ${esc(o.q)}</div>
          <div class="mt-12">
            ${o.choices.map((ch, ci) => `
              <button type="button" class="quiz-opt" style="font-size:13.5px;padding:10px 12px;${chosen===ch ? 'border-color:#38bdf8;background:rgba(56,189,248,0.24);color:#fff;' : ''}" onclick="b28PickOw(${i}, ${ci})">
                ${["(अ)","(ब)","(स)","(द)"][ci]} ${esc(ch)}
              </button>
            `).join("")}
          </div>
        </div>
      `;
    }).join("")}

    <div class="card mt-12" style="text-align:center;border:2px solid rgba(16,185,129,0.65);">
      <div style="font-size:14px;color:#cbd5e1;margin-bottom:10px;">सभी 5 खण्ड (28 अंक) पूरे होने पर नीचे बटन दबाकर अपना <strong>आधिकारिक मार्कशीट सर्टिफिकेट</strong> प्राप्त करें:</div>
      <button type="button" class="btn btn-green" style="padding:13px 26px;font-size:15.5px;" onclick="submitBoard28Test()">🏆 सबमिट करें व मार्कशीट सर्टिफिकेट बनाएँ</button>
    </div>
  `;
}

/* ---------- B. B.A. (AFTER 12TH ARTS) COMPLETE COLLEGE GUIDE ---------- */
function setBaTab(t) {
  baTab = t;
  renderApp();
}

function toggleBaDoc(docId) {
  if (!state.baDocsDone) state.baDocsDone = {};
  state.baDocsDone[docId] = !state.baDocsDone[docId];
  saveState();
  renderApp();
}

function viewBaGuide() {
  const ba = BA_GUIDE_DATA;
  const docsDone = state.baDocsDone || {};
  const doneCnt = ba.documents.filter(d => docsDone[d.id]).length;

  let body = "";
  if (baTab === "what") {
    body = `
      <div class="card mb-12" style="border-color:rgba(56,189,248,0.45);">
        <div class="card-title" style="color:#7dd3fc;">🎓 नई शिक्षा नीति (NEP 2020 — मध्य प्रदेश) के अनुसार B.A. का 3 से 4 वर्षीय ढाँचा</div>
        <div style="overflow-x:auto;">
          <table class="data-table">
            <thead><tr><th>कॉलेज वर्ष</th><th>प्राप्त योग्यता</th><th>क्रेडिट</th><th>क्या-क्या करना चाहिए</th></tr></thead>
            <tbody>
              ${ba.nep_structure.map(n => `<tr><td><strong style="color:#fcd34d;">${esc(n.year)}</strong></td><td><strong style="color:#6ee7b7;">${esc(n.award)}</strong></td><td>${esc(n.credits)}</td><td>${esc(n.focus)}</td></tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="section-title">📚 B.A. कॉलेज में आपको कौन-कौन से 6 प्रकार के विषय लेने होते हैं?</div>
      ${ba.subject_types.map(st => `
        <div class="qa-item">
          <div class="qa-q" style="color:#fcd34d;">${esc(st.type)}</div>
          <div class="qa-a">${esc(st.desc)}</div>
        </div>
      `).join("")}
    `;
  } else if (baTab === "combos") {
    body = `
      <div class="mb-12" style="font-size:13.5px;color:#cbd5e1;">💡 अपने ड्रीम करियर के हिसाब से 12वीं के तुरंत बाद कॉलेज में सही विषय कॉम्बिनेशन चुनना आधी सफलता पक्की कर देता है:</div>
      ${ba.career_combos.map(c => `
        <div class="card mb-12" style="border-color:rgba(245,158,11,0.45);">
          <div class="card-title" style="font-size:16.5px;color:#fcd34d;">${c.icon} ${esc(c.career)}</div>
          <div class="qa-a mt-12" style="border-left-color:#38bdf8;"><strong>सर्वश्रेष्ठ BA विषय कॉम्बिनेशन:</strong> ${esc(c.combo)}</div>
          <div style="font-size:13.5px;color:#e2e8f0;margin-top:8px;"><strong>क्यों चुनें:</strong> ${esc(c.why)}</div>
          <div style="font-size:13px;color:#6ee7b7;font-weight:700;margin-top:6px;">➡️ अगला कदम: ${esc(c.next)}</div>
        </div>
      `).join("")}
    `;
  } else if (baTab === "admission") {
    body = `
      <div class="card mb-12" style="border-color:rgba(16,185,129,0.5);">
        <div class="card-title" style="color:#6ee7b7;">🏛️ मध्य प्रदेश सरकारी कॉलेज एडमिशन प्रक्रिया (MP e-Pravesh — 4 आसान चरण)</div>
        <div class="mt-12">
          ${ba.admission_steps.map(s => `<div class="qa-a mb-12">${esc(s)}</div>`).join("")}
        </div>
      </div>

      <div class="card mb-12">
        <div class="flex-between mb-12">
          <div class="card-title" style="color:#7dd3fc;">📂 कॉलेज एडमिशन हेतु जरूरी दस्तावेज़ चेकलिस्ट (${doneCnt} / ${ba.documents.length} तैयार)</div>
        </div>
        ${ba.documents.map(d => {
          const ok = !!docsDone[d.id];
          return `<div class="habit-row ${ok?'done':''}" onclick="toggleBaDoc('${d.id}')"><span style="font-size:18px;">${ok?'✅':'⬜'}</span><span>${esc(d.text)}</span></div>`;
        }).join("")}
      </div>

      <div class="section-title">💰 मध्य प्रदेश की प्रमुख सरकारी कॉलेज छात्रवृत्तियाँ (Scholarships)</div>
      <div class="grid-cards">
        ${ba.scholarships.map(sc => `
          <div class="card" style="border-color:rgba(245,158,11,0.4);">
            <div class="card-title" style="color:#fcd34d;">🏅 ${esc(sc.name)}</div>
            <div class="card-desc" style="color:#e2e8f0;margin-top:6px;">${esc(sc.desc)}</div>
          </div>
        `).join("")}
      </div>
    `;
  } else if (baTab === "plan") {
    body = `
      <div class="card mb-12" style="border-color:rgba(167,139,250,0.5);">
        <div class="card-title" style="color:#ddd6fe;">🚀 कॉलेज जीवन में टॉप करने और सरकारी नौकरी पाने के सुनहरे नियम</div>
        <div class="mt-12">${ba.college_exam_tips.map(t => `<div style="margin-bottom:9px;font-size:14px;color:#e2e8f0;">${esc(t)}</div>`).join("")}</div>
      </div>
      <div class="card">
        <div class="card-title" style="color:#fcd34d;">📅 12वीं रिजल्ट से BA फाइनल तक का टाइमलाइन</div>
        <div class="qa-a mt-12">• फरवरी–मार्च 2027: MP Board 12वीं वार्षिक परीक्षा में 90%–95% अंक लाएँ।
• अप्रैल–मई 2027: रिजल्ट के बाद e-Pravesh पर सरकारी कॉलेज फॉर्म भरें व छात्रवृत्ति दस्तावेज़ तैयार रखें।
• जुलाई 2027 (BA 1st Year): Major/Minor विषय चुनें, NCERT + बेसिक कंप्यूटर (DCA/CPCT) शुरू करें।
• जुलाई 2028 (BA 2nd Year): MPPSC / UPSC / Teacher / Law की मुख्य तैयारी व उत्तर लेखन।
• जुलाई 2029 (BA 3rd Year): 21 वर्ष की आयु होते ही सीधे MPPSC/UPSC/SSC परीक्षा में सफलता हासिल करें!</div>
      </div>
    `;
  }

  return `
    <div class="hero-banner" style="border-color:rgba(167,139,250,0.55);">
      <span class="badge badge-purple">🎓 12वीं Arts के बाद आगे की पूरी राह (MP Higher Education — NEP 2020)</span>
      <h1 style="margin-top:6px;">🎓 B.A. (Bachelor of Arts) संपूर्ण कॉलेज व करियर गाइड</h1>
      <p>12वीं के बाद कॉलेज में क्या-क्या होता है, कौन-से विषय चुनने चाहिए, सरकारी कॉलेज में एडमिशन कैसे होता है और छात्रवृत्ति कैसे मिलती है—सब पहले से जानें!</p>
    </div>

    <div class="tabs">
      <button type="button" class="tab-btn ${baTab==='what'?'active':''}" onclick="setBaTab('what')">📘 BA क्या है व विषय प्रकार</button>
      <button type="button" class="tab-btn ${baTab==='combos'?'active':''}" onclick="setBaTab('combos')">🎯 बेस्ट विषय कॉम्बिनेशन</button>
      <button type="button" class="tab-btn ${baTab==='admission'?'active':''}" onclick="setBaTab('admission')">🏛️ एडमिशन, दस्तावेज़ व छात्रवृत्ति</button>
      <button type="button" class="tab-btn ${baTab==='plan'?'active':''}" onclick="setBaTab('plan')">🚀 3-साल का कॉलेज प्लान</button>
    </div>

    ${body}
  `;
}

/* ---------- C. SMART AUTO-STUDY NOTIFICATION & CALENDAR ALARM ENGINE ---------- */
function ensureReminderState() {
  if (!state.reminders || !Array.isArray(state.reminders.slots)) {
    state.reminders = JSON.parse(JSON.stringify(REMINDER_DEFAULTS));
  }
  if (!state.reminders.firedLog) state.reminders.firedLog = {};
  return state.reminders;
}

function playSoftChime() {
  const rem = ensureReminderState();
  if (!rem.sound) return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    [523.25, 659.25, 783.99].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.08, ctx.currentTime + i * 0.14);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.14 + 0.35);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + i * 0.14);
      osc.stop(ctx.currentTime + i * 0.14 + 0.36);
    });
  } catch (e) {}
}

function triggerStudyNotification(title, desc) {
  // 1. Always show crisp in-app alert banner + chime
  const toast = document.getElementById("studyReminderToast");
  const tEl = document.getElementById("studyReminderTitle");
  const dEl = document.getElementById("studyReminderDesc");
  if (tEl) tEl.textContent = title;
  if (dEl) dEl.textContent = desc;
  if (toast) toast.classList.add("show");
  playSoftChime();

  // 2. Also fire real OS Web Notification if permission granted
  try {
    if ("Notification" in window && Notification.permission === "granted") {
      new Notification("AASHENEE: " + title, {
        body: desc,
        icon: AASHENEE_LOGO_URI
      });
    }
  } catch (e) {}
}

function closeStudyReminderToast() {
  const toast = document.getElementById("studyReminderToast");
  if (toast) toast.classList.remove("show");
}

async function enableAutoNotifications() {
  const rem = ensureReminderState();
  rem.enabled = true;
  if ("Notification" in window) {
    try {
      const perm = await Notification.requestPermission();
      if (perm === "granted") {
        triggerStudyNotification("🎉 ऑटो पढ़ाई नोटिफिकेशन चालू हो गया!", "अब हर तय समय पर AASHENEE आपको पढ़ाई और 28-अंक रिवीजन टेस्ट की याद दिलाएगा।");
      } else {
        triggerStudyNotification("✅ इन-ऐप रिमाइंडर चालू!", "ब्राउज़र अलर्ट ब्लॉक है, पर ऐप खुला रहने पर अलार्म बजेगा। बैकग्राउंड अलार्म हेतु नीचे से '.ics कैलेंडर फाइल' अपने फोन में जोड़ें।");
      }
    } catch (e) {
      triggerStudyNotification("✅ इन-ऐप रिमाइंडर चालू!", "ऐप में पढ़ाई का समय होने पर अलर्ट व घंटी बजेगी।");
    }
  } else {
    triggerStudyNotification("✅ इन-ऐप रिमाइंडर चालू!", "ऐप में पढ़ाई का समय होने पर अलर्ट व घंटी बजेगी। फोन बंद रहने पर अलार्म हेतु '.ics कैलेंडर फाइल' डाउनलोड करें।");
  }
  saveState();
  startReminderWatcher();
updateVoiceBtnUI();
syncVoiceToneUI();
  checkAndTriggerBirthdayWelcome();
if (state.auth && state.auth.loggedIn && state.appLock && state.appLock.enabled && state.appLock.pin) { lockAppNow(); }
setTimeout(() => checkCloudUpdates(true), 2500);
  renderApp();
}

function disableAutoNotifications() {
  const rem = ensureReminderState();
  rem.enabled = false;
  saveState();
  renderApp();
}

function updateReminderSlotTime(idx, newTime) {
  const rem = ensureReminderState();
  if (rem.slots[idx] && newTime) {
    rem.slots[idx].time = newTime;
    saveState();
  }
}

function toggleReminderSlot(idx) {
  const rem = ensureReminderState();
  if (rem.slots[idx]) {
    rem.slots[idx].active = !rem.slots[idx].active;
    saveState();
    renderApp();
  }
}

function startReminderWatcher() {
  if (reminderLoopStarted) return;
  reminderLoopStarted = true;
  setInterval(() => {
    const rem = ensureReminderState();
    if (!rem.enabled) return;
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    const curHM = hh + ":" + mm;
    const today = getTodayKey();

    rem.slots.forEach(sl => {
      const fKey = today + "_" + sl.id;
      if (sl.active && sl.time === curHM && !rem.firedLog[fKey]) {
        rem.firedLog[fKey] = true;
        saveState();
        triggerStudyNotification(sl.title, sl.desc);
      }
    });

    // Sunday Weekly Mega Test Reminder
    if (now.getDay() === 0 && rem.sundayTime === curHM) {
      const sKey = today + "_sunday";
      if (!rem.firedLog[sKey]) {
        rem.firedLog[sKey] = true;
        saveState();
        triggerStudyNotification("📆 रविवार वीकली महा-टेस्ट का समय!", "AASHENEE ऐप खोलकर आज का 20-प्रश्न वीकली टेस्ट व 28-अंक मार्कशीट टेस्ट दें!");
      }
    }
  }, 25000);
}

/* Generate genuine .ICS Calendar File with all 4 Daily + Sunday Weekly recurring Alarms (Works even when phone/browser is closed!) */
function downloadCalendarRemindersICS() {
  const rem = ensureReminderState();
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//AASHENEE//MP Board 12th Arts Mission 95//HI",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH"
  ];

  const today = new Date();
  const y = today.getFullYear();
  const m = String(today.getMonth() + 1).padStart(2, "0");
  const d = String(today.getDate()).padStart(2, "0");
  const startDate = `${y}${m}${d}`;

  rem.slots.forEach((sl, idx) => {
    if (!sl.active) return;
    const parts = (sl.time || "06:00").split(":");
    const hh = parts[0] || "06";
    const mm = parts[1] || "00";
    const endH = String((parseInt(hh, 10) + 1) % 24).padStart(2, "0");
    lines.push(
      "BEGIN:VEVENT",
      `UID:aashene-daily-${sl.id}@mpboard2027`,
      `DTSTART:${startDate}T${hh}${mm}00`,
      `DTEND:${startDate}T${endH}${mm}00`,
      "RRULE:FREQ=DAILY;UNTIL=20270319T235959",
      `SUMMARY:AASHENEE: ${sl.title}`,
      `DESCRIPTION:${sl.desc}`,
      "BEGIN:VALARM",
      "TRIGGER:-PT5M",
      "ACTION:DISPLAY",
      `DESCRIPTION:${sl.title}`,
      "END:VALARM",
      "END:VEVENT"
    );
  });

  // Weekly Sunday Mega Test Event
  const sParts = (rem.sundayTime || "10:00").split(":");
  const sh = sParts[0] || "10";
  const sm = sParts[1] || "00";
  lines.push(
    "BEGIN:VEVENT",
    "UID:aashene-weekly-sunday@mpboard2027",
    `DTSTART:${startDate}T${sh}${sm}00`,
    `DTEND:${startDate}T${String((parseInt(sh,10)+1)%24).padStart(2,"0")}${sm}00`,
    "RRULE:FREQ=WEEKLY;BYDAY=SU;UNTIL=20270319T235959",
    "SUMMARY:AASHENEE: रविवार वीकली महा-टेस्ट (Mission 95%)",
    "DESCRIPTION:सभी 5 विषयों का वीकली महा-टेस्ट और 28-अंक वार्षिक रिवीजन टेस्ट दें।",
    "BEGIN:VALARM",
    "TRIGGER:-PT10M",
    "ACTION:DISPLAY",
    "DESCRIPTION:रविवार वीकली महा-टेस्ट का समय हो गया!",
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR"
  );

  const blob = new Blob([lines.join("\r\n")], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.download = "AASHENEE_Mission95_AutoReminders.ics";
  link.href = url;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

function viewRemindersHub() {
  const rem = ensureReminderState();
  const perm = ("Notification" in window) ? Notification.permission : "unsupported";
  const permBadge = perm === "granted"
    ? '<span class="badge badge-green">🟢 ब्राउज़र नोटिफिकेशन अनुमति प्राप्त</span>'
    : '<span class="badge badge-amber">🔔 कैलेंडर + इन-ऐप अलर्ट रेडी</span>';

  return `
    <div class="hero-banner" style="border-color:rgba(245,158,11,0.55);">
      <div class="flex-between">
        <div>
          ${permBadge}
          <h1 style="margin-top:6px;">🔔 ऑटो पढ़ाई नोटिफिकेशन व स्मार्ट रिमाइंडर सिस्टम</h1>
          <p>वार्षिक परीक्षा 2027 में <strong>90%–95%</strong> लाने का वैज्ञानिक शेड्यूल: <strong>रोज़ 4 स्मार्ट सत्र (कुल 4.5 घंटे सेल्फ-स्टडी)</strong> + <strong>हर रविवार वीकली महा-टेस्ट</strong>।</p>
        </div>
        <div class="flex-row">
          ${rem.enabled
            ? `<button type="button" class="btn btn-danger" onclick="disableAutoNotifications()">🔕 अलार्म बंद करें</button>`
            : `<button type="button" class="btn btn-green" onclick="enableAutoNotifications()">🔔 ऑटो नोटिफिकेशन चालू करें</button>`
          }
          <button type="button" class="btn btn-primary" onclick="triggerStudyNotification('🎯 टेस्ट रिमाइंडर सफल!', 'ठीक इसी तरह पढ़ाई व 28-अंक रिवीजन टेस्ट के समय आपको अलर्ट मिलेगा!')">🔊 टेस्ट अलर्ट देखें</button>
        </div>
      </div>
    </div>

    <div class="card mb-12" style="border-color:rgba(16,185,129,0.55);background:linear-gradient(135deg,#09201c,#0c162b);">
      <div class="flex-between">
        <div>
          <span class="badge badge-green">⭐ सबसे भरोसेमंद तरीका (ऐप बंद होने पर भी फोन खुद अलर्ट भेजेगा!)</span>
          <div class="card-title mt-12">📅 अपने फोन कैलेंडर (Google Calendar) में सभी दैनिक व साप्ताहिक अलार्म 1-क्लिक में जोड़ें</div>
          <div class="card-desc" style="color:#e2e8f0;margin-top:4px;">ऑफ़लाइन HTML फ़ाइल बंद होने पर ब्राउज़र अलर्ट नहीं भेज पाता, लेकिन यह <strong>.ics कैलेंडर फाइल</strong> डाउनलोड कर खोलते ही आपके फोन के कैलेंडर में <strong>19 मार्च 2027 (आखिरी बोर्ड पेपर)</strong> तक के सभी दैनिक और रविवार टेस्ट के ऑटो-अलार्म अपने आप सेट हो जाएँगे!</div>
        </div>
        <button type="button" class="btn btn-amber" style="padding:11px 16px;" onclick="downloadCalendarRemindersICS()">📥 फोन कैलेंडर अलार्म (.ics) डाउनलोड करें</button>
      </div>
    </div>

    <div class="section-title">⏰ हमारे द्वारा तय किया गया सर्वश्रेष्ठ 95% दैनिक शेड्यूल (आप समय बदल भी सकती हैं)</div>
    ${rem.slots.map((sl, i) => `
      <div class="slot-card">
        <div class="flex-between">
          <div>
            <div style="font-weight:800;font-size:15px;color:#fcd34d;">${esc(sl.title)}</div>
            <div style="font-size:13px;color:#cbd5e1;margin-top:3px;">${esc(sl.desc)}</div>
          </div>
          <div class="flex-row">
            <input type="time" class="input-field" style="width:128px;padding:6px 9px;" value="${esc(sl.time)}" onchange="updateReminderSlotTime(${i}, this.value)">
            <button type="button" class="btn ${sl.active ? 'btn-green' : ''}" onclick="toggleReminderSlot(${i})">${sl.active ? '✅ चालू' : '⬜ बंद'}</button>
          </div>
        </div>
      </div>
    `).join("")}

    <div class="slot-card" style="border-color:rgba(167,139,250,0.5);">
      <div class="flex-between">
        <div>
          <div style="font-weight:800;font-size:15px;color:#ddd6fe;">📆 हर रविवार — साप्ताहिक महा-टेस्ट रिमाइंडर</div>
          <div style="font-size:13px;color:#cbd5e1;margin-top:3px;">हर रविवार सुबह 10:00 बजे पिछले 6 दिनों के सिलेबस का 20-प्रश्न वीकली टेस्ट व 28-अंक मार्कशीट टेस्ट।</div>
        </div>
        <span class="badge badge-purple" style="font-size:13px;padding:6px 12px;">रविवार • 10:00 AM</span>
      </div>
    </div>

${renderDailySubjectPlanCard()}

    <div class="card mt-12">
      <div class="card-title" style="color:#7dd3fc;">📊 कितना पढ़ना चाहिए? (बचे हुए 68 दिनों का आदर्श गणित)</div>
      <div class="qa-a mt-12">• <strong>रोज़ कितना पढ़ना है:</strong> स्कूल के अलावा मात्र <strong>4 से 4.5 घंटे</strong> (4 छोटे हिस्सों में बाँटकर—सुबह 1.5 घंटा + शाम 1 घंटा लेखन + 45 मिनट टेस्ट + 30 मिनट नाइट रिवीजन)। लगातार 6 घंटे बैठने से थकान होती है, टुकड़ों में पढ़ने से 2 गुना याद रहता है।
• <strong>हफ्ते में कितने टेस्ट:</strong> रोज़ 1 छोटा डेली टेस्ट (10–15 मिनट) + हर रविवार 1 बड़ा वीकली टेस्ट + सप्ताह में 2 बार <strong>28-अंक पूर्ण 5-फॉर्मेट बोर्ड टेस्ट</strong> (मार्कशीट सर्टिफिकेट वाला)।
• <strong>नींद व आराम:</strong> रात 10:15 से सुबह 5:00 बजे तक पूरी 6.5–7 घंटे की नींद लें ताकि दिमाग याद किए गए उत्तरों को स्थायी रूप से सेव कर सके।</div>
    </div>
  `;
}



/* ================= V12 ENGINE: STRICT FOCUS LOCK + SMART NON-ROTE UNDERSTANDING & BOARD WRITING ================= */
const V12_DATA = {"focus_sessions": [{"id": "fs_1", "time": "05:30 – 07:00 AM", "mins": 90, "title": "🌅 सत्र 1: सुबह की गहन पढ़ाई (कठिन विषय)", "desc": "भूगोल, राजनीति शास्त्र या अंग्रेज़ी के 1 अध्याय को बिना रट्टा मारे कहानी व कीवर्ड से समझकर पढ़ें।"}, {"id": "fs_2", "time": "04:30 – 05:30 PM", "mins": 60, "title": "✍️ सत्र 2: लेखन व मानचित्र अभ्यास", "desc": "कॉपी में 2 दीर्घ (4 अंक) उत्तर अपने शब्दों में हेडिंग व पॉइंट्स के साथ लिखें तथा 5 मानचित्र बिंदु भरें।"}, {"id": "fs_3", "time": "07:30 – 08:15 PM", "mins": 45, "title": "🎯 सत्र 3: 28-अंक वार्षिक रिवीजन टेस्ट", "desc": "मिशन 95% में 5-फॉर्मेट (MCQ, खाली स्थान, सत्य-असत्य, जोड़ी, एक वाक्य) टेस्ट देकर मार्कशीट बनाएँ।"}, {"id": "fs_4", "time": "09:30 – 10:00 PM", "mins": 30, "title": "🧠 सत्र 4: नाइट क्विक रिकॉल (सोने से पहले)", "desc": "कमजोर प्रश्न सुधार लैब और फ्लैशकार्ड दोहराएँ ताकि पूरा दिन पढ़ा हुआ दिमाग में पक्का सेव हो जाए।"}, {"id": "fs_quick", "time": "कभी भी", "mins": 15, "title": "⚡ त्वरित 15-मिनट फोकस सत्र", "desc": "छोटे रिवीजन या 10-MCQ डेली टेस्ट के लिए तुरंत फोकस लॉक शुरू करें।"}], "ratta_vs_samajh": [{"basis": "परीक्षा में प्रश्न घुमाकर आने पर", "ratta": "रट्टा मारने वाला छात्र अटक जाता है और उत्तर भूल जाता है।", "samajh": "समझकर पढ़ने वाला छात्र प्रश्न का भाव पकड़कर तुरंत सटीक उत्तर लिख देता है।"}, {"basis": "याद रहने की अवधि", "ratta": "2–3 दिन में दिमाग से निकल जाता है, परीक्षा हॉल में तनाव बढ़ता है।", "samajh": "कहानी व चित्र की तरह महीनों तक याद रहता है (BA व प्रतियोगी परीक्षा में भी काम आता है)।"}, {"basis": "उत्तर की गुणवत्ता", "ratta": "एक जैसा लंबा पैराग्राफ—जाँचने वाले को मुख्य बिंदु नहीं दिखते।", "samajh": "साफ हेडिंग, 1-2-3 पॉइंट्स, उदाहरण व चित्र—सीधे 4 में से 4 अंक मिलते हैं!"}, {"basis": "समय और थकान", "ratta": "एक ही पेज 20 बार रटने से सिरदर्द व बोरियत होती है।", "samajh": "1 बार समझकर 4 कीवर्ड याद करने में आधा समय लगता है और पढ़ाई में मन लगता है।"}], "smart_methods": [{"icon": "🔑", "title": "1. कीवर्ड हुक विधि (Keyword Hook — पूरा पैराग्राफ कभी मत रटें!)", "desc": "किसी भी 4-अंक वाले उत्तर की 15 लाइनें रटने के बजाय केवल 4–5 मुख्य शब्द (Keywords) याद रखें। बाकी वाक्य अपनी सरल हिन्दी/अंग्रेज़ी में खुद बना लें।", "example": "उदाहरण — 'मानव विकास के चार स्तंभ' के लिए केवल 4 शब्द याद रखें: [समता • सतत पोषणीयता • उत्पादकता • सशक्तिकरण] → बस! इन 4 शब्दों से आप 120 शब्दों का शानदार उत्तर बिना रटे लिख देंगी!"}, {"icon": "🎬", "title": "2. कहानी व फिल्म विधि (Story Visualization)", "desc": "इतिहास (हड़प्पा, साँची, 1857, गांधीजी), हिन्दी ('भक्तिन', 'सिल्वर वैडिंग', 'जूझ') और English ('The Rattrap', 'Indigo', 'The Enemy') के पाठों को किताब नहीं बल्कि एक 5-मिनट की फिल्म मानकर पढ़ें।", "example": "उदाहरण — 'The Rattrap' को फिल्म की तरह याद करें: गरीब फेरीवाला → दुनिया को चूहेदानी समझता है → 30 क्रोनर चुराता है → एडला की दया उसे बदल देती है → वह पैसे लौटाकर 'Captain von Stahle' लिखता है।"}, {"icon": "🗺️", "title": "3. चित्र व मानचित्र मेमोरी (Visual Diagram Method)", "desc": "दिमाग शब्दों से 10 गुना तेजी से चित्र याद रखता है। भूगोल में जनसंख्या, नहर, कृषि या उद्योग पढ़ते समय हमारे 'एटलस' का चित्र आँखों के सामने लाएँ।", "example": "उदाहरण — 'स्वेज बनाम पनामा नहर' रटने के बजाय नक्शे में देखें: स्वेज (मिस्र, समतल, 160 किमी, लॉक नहीं) और पनामा (मध्य अमेरिका, 72 किमी, 6 लॉक) — 10 सेकंड में पक्का!"}, {"icon": "👩‍🏫", "title": "4. टीचर ट्रिक (Feynman तकनीक — खुद शिक्षक बन जाएँ!)", "desc": "एक पैराग्राफ पढ़ने के बाद किताब बंद करें और 1 मिनट तक जोर से ऐसे समझाएँ जैसे आप अपने छोटे भाई-बहन को पढ़ा रही हों। जहाँ अटकें, बस वही 2 लाइनें दोबारा पढ़ें।", "example": "नियम: यदि आप किसी टॉपिक को सरल भाषा में किसी 10 साल के बच्चे को समझा सकती हैं, तो आप बोर्ड परीक्षा में उस पर 100% अंक लाएँगी!"}], "copy_comparisons": [{"sub": "🌍 भूगोल (4 अंक — 120 शब्द)", "q": "प्रश्न: भारत में भू-निम्नीकरण (Land Degradation) को कम करने के चार उपाय लिखिए।", "bad": "भू-निम्नीकरण का मतलब जमीन खराब होना होता है इसे रोकने के लिए पेड़ लगाना चाहिए और पानी बचाना चाहिए और खाद कम डालना चाहिए और तालाब बनाना चाहिए जिससे मिट्टी बची रहे और फसल अच्छी हो जाए...", "bad_marks": "2 / 4 अंक (कोई हेडिंग नहीं, कोई उदाहरण नहीं, एक ही उलझा पैराग्राफ)", "good": "भू-निम्नीकरण का अर्थ: कृषि भूमि की उर्वरता और उत्पादकता में स्थायी या अस्थायी कमी आना भू-निम्नीकरण कहलाता है।\n\nइसे रोकने के 4 प्रमुख उपाय:\n1. सघन वृक्षारोपण व चारागाह संरक्षण: खाली भूमि पर पेड़ लगाकर व अति-चराई रोककर मृदा अपरदन कम किया जा सकता है।\n2. जल-संभर प्रबंधन (Watershed): चेक-डैम व तालाब बनाकर बहते वर्षा जल को रोकना (उदाहरण: मध्य प्रदेश के झाबुआ जिले में भील समुदाय की 'हलमा' परंपरा से 20% भूमि पुनर्जीवित हुई)।\n3. जैविक खाद का उपयोग: रासायनिक उर्वरकों व कीटनाशकों के स्थान पर कम्पोस्ट व हरी खाद अपनाना।\n4. संतुलित सिंचाई: अति-सिंचाई रोककर जलभराव व मृदा लवणता नियंत्रित करना।\n\nनिष्कर्ष: जन-भागीदारी व वैज्ञानिक कृषि से भूमि को पुनः उपजाऊ बनाया जा सकता है।", "good_marks": "4 / 4 पूरे अंक! (परिभाषा + 4 हेडिंग + म.प्र. झाबुआ का उदाहरण + निष्कर्ष)"}, {"sub": "⚖️ राजनीति शास्त्र (4 अंक — 120 शब्द)", "q": "प्रश्न: संयुक्त राष्ट्र सुरक्षा परिषद में भारत की स्थायी सदस्यता के पक्ष में चार तर्क दीजिए।", "bad": "भारत बहुत बड़ा देश है और यहाँ बहुत लोग रहते हैं भारत अच्छा देश है और हमेशा शांति चाहता है इसलिए भारत को स्थायी सदस्य बनना चाहिए।", "bad_marks": "1.5 / 4 अंक (तथ्यहीन व सामान्य वाक्य)", "good": "परिचय: संयुक्त राष्ट्र सुरक्षा परिषद में 21वीं सदी के अनुसार सुधार आवश्यक है और भारत स्थायी सदस्यता का सर्वाधिक योग्य दावेदार है:\n\n1. विशाल जनसंख्या व सबसे बड़ा लोकतंत्र: भारत विश्व की सर्वाधिक आबादी वाला व सबसे स्थिर लोकतांत्रिक राष्ट्र है।\n2. संयुक्त राष्ट्र शांति अभियानों में अग्रणी: भारत ने UN Peacekeeping Force में ऐतिहासिक व अनुकरणीय योगदान दिया है।\n3. उभरती हुई आर्थिक शक्ति: भारत विश्व की सबसे तेजी से बढ़ती प्रमुख अर्थव्यवस्थाओं में शामिल है।\n4. नियमित वित्तीय योगदान: भारत ने कभी UN के बजट भुगतान में चूक नहीं की और विकासशील देशों की सशक्त आवाज है।\n\nनिष्कर्ष: भारत के शामिल होने से सुरक्षा परिषद अधिक लोकतांत्रिक व प्रतिनिधि बनेगी।", "good_marks": "4 / 4 पूरे अंक! (सटीक कीवर्ड + 4 ठोस तर्क + साफ प्रस्तुति)"}, {"sub": "🔤 English (3 Marks — Central Idea)", "q": "Q: Write the Central Idea of the poem 'A Thing of Beauty'.", "bad": "A thing of beauty is a joy forever. Nature is very good. Sun moon trees give us happiness. We should love nature.", "bad_marks": "1.5 / 3 Marks (Too short, poet name missing, weak vocabulary)", "good": "Poem: 'A Thing of Beauty'  |  Poet: John Keats\n\nCentral Idea:\nIn the poem 'A Thing of Beauty', the romantic poet John Keats conveys that true beauty is a permanent source of joy whose loveliness increases with time and never fades into nothingness. Even though human life is full of sadness, disappointment, and dark days, natural beauties—the sun, the moon, shady trees, daffodils, clear streams, and inspiring tales of noble ancestors—remove gloom from our spirits and give us eternal peace and hope.", "good_marks": "3 / 3 Full Marks! (Poet name + key phrases + crisp structure)"}], "board_time_rules": [{"qtype": "वस्तुनिष्ठ प्रश्न (प्र.1 से प्र.5)", "marks": "28–32 अंक", "limit": "1 शब्द / विकल्प", "time": "25–30 मिनट", "tip": "सबसे पहले इन्हें साफ व सही क्रम में हल करें—यहीं से 30% अंक पक्के होते हैं।"}, {"qtype": "अति लघु उत्तरीय (2 अंक)", "marks": "16 अंक", "limit": "लगभग 30 शब्द (3–4 पंक्तियाँ)", "time": "25 मिनट", "tip": "केवल सटीक परिभाषा या 2 छोटे पॉइंट्स लिखें; अनावश्यक लंबा न खींचें।"}, {"qtype": "लघु उत्तरीय (3 अंक)", "marks": "12 अंक", "limit": "लगभग 75 शब्द", "time": "25 मिनट", "tip": "1 लाइन परिचय + 3 स्पष्ट बुलेट पॉइंट्स (मुख्य शब्द अंडरलाइन करें)।"}, {"qtype": "दीर्घ उत्तरीय (4 अंक)", "marks": "12–16 अंक", "limit": "लगभग 120 शब्द", "time": "45 मिनट", "tip": "परिचय + 4 हेडिंग पॉइंट्स + 1 उदाहरण/छोटा चित्र + 2-लाइन निष्कर्ष।"}, {"qtype": "मानचित्र / पत्र-निबंध", "marks": "10 अंक", "limit": "सटीक स्थान व प्रारूप", "time": "20 मिनट", "tip": "मानचित्र पेंसिल से भरें, नीचे संकेत (Index) लिखें व कॉपी के बीच में मजबूती से बाँधें।"}, {"qtype": "अंतिम कॉपी जाँच (Revision)", "marks": "बोनस +5–8 अंक!", "limit": "सभी प्रश्न जाँचें", "time": "अंतिम 15 मिनट", "tip": "छूटे प्रश्न, रोल नंबर, प्रश्न संख्या व मुख्य शब्दों पर पेंसिल अंडरलाइन जाँचें।"}], "rescue_steps": ["1. घबराएँ नहीं और प्रश्न कभी खाली न छोड़ें: MP Board में स्टेप-मार्किंग होती है—संबंधित सही बिंदु लिखने पर भी अंक मिलते हैं।", "2. प्रश्न में छिपे 2 मुख्य शब्दों (Keywords) को पेंसिल से गोला करें—जैसे यदि पूछा 'हरित क्रांति के पर्यावरणीय दुष्प्रभाव', तो कीवर्ड हैं 'हरित क्रांति' + 'पर्यावरण नुकसान'।", "3. अपने आसपास के जीवन से जोड़ें: सोचें खेती में ज्यादा रासायनिक खाद व पानी डालने से क्या होता है? (मिट्टी की उर्वरता घटना, भू-जल स्तर गिरना, जलभराव व लवणता, रसायन प्रदूषण) — बस यही 4 पॉइंट्स हेडिंग बनाकर लिख दें!", "4. अंतर वाला प्रश्न आते ही 3-कॉलम तालिका (आधार | पक्ष 1 | पक्ष 2) बनाएँ—टेबल में लिखा उत्तर हमेशा 100% अंक दिलाता है।", "5. उत्तर के नीचे 20 सेकंड में एक साफ छोटा बॉक्स-आरेख या उदाहरण जोड़ दें—परीक्षक को पता चल जाता है कि छात्र ने रट्टा नहीं मारा बल्कि विषय को गहराई से समझा है।"], "practice_prompts": [{"id": "wp_geo", "sub": "भूगोल (4 अंक • लक्ष्य: 80–120 शब्द)", "q": "नव-निश्चयवाद (रुको और जाओ निश्चयवाद) क्या है? इसकी प्रमुख विशेषताएँ अपने शब्दों में लिखिए।", "minWords": 45, "targetWords": 100, "keywords": ["टेलर", "ग्रिफिथ", "मध्यम", "ट्रैफिक", "सिग्नल", "रुको", "पर्यावरण", "सतत", "प्रकृति", "विकास"], "model": "परिचय: ऑस्ट्रेलियाई भूगोलवेत्ता ग्रिफिथ टेलर ने पर्यावरणीय निश्चयवाद और संभववाद के बीच एक मध्यम मार्ग प्रस्तुत किया, जिसे 'नव-निश्चयवाद' या 'रुको और जाओ निश्चयवाद' कहते हैं।\n\nमुख्य विशेषताएँ:\n1. ट्रैफिक सिग्नल उदाहरण: लाल बत्ती का अर्थ 'रुको', पीली का 'तैयार हो जाओ' और हरी का 'जाओ' है।\n2. संतुलित दृष्टिकोण: यह न तो प्रकृति की पूर्ण दासता मानता है और न ही प्रकृति के अंधाधुंध शोषण की अनुमति देता है।\n3. सतत विकास: मनुष्य प्रकृति के नियमों का पालन करके ही सुरक्षित विकास कर सकता है।\n4. पर्यावरण रक्षा: यह ग्लोबल वार्मिंग व प्रदूषण से बचने का वैज्ञानिक रास्ता दिखाता है।"}, {"id": "wp_hist", "sub": "इतिहास (4 अंक • लक्ष्य: 80–120 शब्द)", "q": "1857 के विद्रोह के प्रमुख राजनीतिक, आर्थिक एवं तात्कालिक कारण अपने शब्दों में लिखिए।", "minWords": 45, "targetWords": 100, "keywords": ["डलहौजी", "हड़प", "अवध", "लगान", "बंदोबस्त", "कारतूस", "चर्बी", "एनफील्ड", "मंगल", "उद्योग"], "model": "1857 का प्रथम स्वतंत्रता संग्राम भारतीयों के वर्षों के असंतोष का परिणाम था:\n1. राजनीतिक कारण: लॉर्ड डलहौजी की हड़प नीति (झांसी, सतारा, नागपुर) और कुशासन के आरोप में अवध का विलय।\n2. आर्थिक कारण: भारी भू-राजस्व, स्थायी बंदोबस्त और ब्रिटिश नीतियों से भारतीय हस्तशिल्प उद्योगों का विनाश।\n3. सामाजिक-धार्मिक कारण: भारतीय परंपराओं में हस्तक्षेप और धर्मांतरण का भय।\n4. तात्कालिक कारण: नई एनफील्ड राइफल में गाय व सूअर की चर्बी लगे कारतूसों के प्रयोग से सैनिकों (मंगल पांडे) में भारी आक्रोश भड़क उठा।"}, {"id": "wp_pol", "sub": "राजनीति शास्त्र (3 अंक • लक्ष्य: 55–85 शब्द)", "q": "भारत और चीन के बीच हुए 'पंचशील समझौते' (1954) के पाँचों सिद्धांत लिखिए।", "minWords": 30, "targetWords": 70, "keywords": ["1954", "अखंडता", "संप्रभुता", "अनाक्रमण", "हस्तक्षेप", "समानता", "शांतिपूर्ण", "सह-अस्तित्व"], "model": "29 अप्रैल 1954 को भारत (पं. नेहरू) और चीन (चाऊ एन लाई) के बीच शांतिपूर्ण संबंधों हेतु पंचशील के पाँच सिद्धांत तय हुए:\n1. एक-दूसरे की क्षेत्रीय अखंडता और संप्रभुता का सम्मान।\n2. परस्पर अनाक्रमण (एक-दूसरे पर हमला न करना)।\n3. एक-दूसरे के आंतरिक मामलों में हस्तक्षेप न करना।\n4. समानता और परस्पर लाभ।\n5. शांतिपूर्ण सह-अस्तित्व।"}, {"id": "wp_eng", "sub": "English (3 Marks • Target: 50–80 words)", "q": "Write the Central Idea of the poem 'Keeping Quiet' in your own simple English words.", "minWords": 30, "targetWords": 65, "keywords": ["pablo", "neruda", "twelve", "silence", "introspection", "peace", "nature", "brotherhood", "war", "death"], "model": "In the poem 'Keeping Quiet', Pablo Neruda appeals to all human beings to count up to twelve and stay completely silent and still. This brief pause is not total inactivity or death; rather, it is a moment of peaceful self-introspection. Stopping our selfish rush will end wars, protect nature, and help humanity understand universal brotherhood and inner peace."}]};

let focusState = {
  active: false,
  sessionId: null,
  title: "",
  totalSecs: 0,
  secsLeft: 0,
  breaks: 0,
  timerId: null,
  wakeLock: null
};

let smartTab = "methods"; // "methods" | "compare" | "rescue" | "practice"
let activePracticeIdx = 0;
let practiceDraft = "";
let practiceResult = null;

/* ---------- A. ACTIVE TEST & FOCUS SESSION EXIT GUARD ---------- */
function isTestCurrentlyLocked() {
  const cur = navStack[navStack.length - 1];
  if (!cur) return false;
  if (cur.view === "board28_test" && board28Session && !board28Session.submitted) return true;
  if (cur.view === "mission95_test" && m95Session && !m95Session.done) return true;
  if (cur.view === "exam_retest" && retestState && !retestState.submitted) return true;
  return false;
}

let testLockAlertTimer = null;

function showStrictTestLockNotice(customMsg) {
  let bar = document.getElementById("strictTestLockToast");
  if (!bar) {
    bar = document.createElement("div");
    bar.id = "strictTestLockToast";
    bar.style.cssText = "position:fixed;top:14px;left:50%;transform:translateX(-50%);z-index:160;width:min(94vw,460px);background:linear-gradient(135deg,#450a0a,#0f172a);border:2px solid #f59e0b;border-radius:14px;padding:12px 15px;box-shadow:0 14px 40px rgba(0,0,0,0.8);display:none;";
    document.body.appendChild(bar);
  }
  bar.innerHTML = `
    <div style="font-weight:800;color:#fcd34d;font-size:13.5px;">🔒 टेस्ट लॉक सक्रिय — अन्य सेक्शन लॉक हैं!</div>
    <div style="font-size:12.8px;color:#f8fafc;margin-top:4px;">${esc(customMsg || "अभी आपका रिवीजन टेस्ट चल रहा है। पहले इसी टेस्ट को पूरा सबमिट करें, तभी दूसरे सेक्शन खुलेंगे।")}</div>
  `;
  bar.style.display = "block";
  playSoftChime();
  if (testLockAlertTimer) clearTimeout(testLockAlertTimer);
  testLockAlertTimer = setTimeout(() => { bar.style.display = "none"; }, 3600);
}

function allowLeavingActiveTest(target) {
  if (isTestCurrentlyLocked()) {
    showStrictTestLockNotice("गलती से इधर-उधर क्लिक न हो, इसलिए टेस्ट पूरा होने तक बाकी सेक्शन लॉक रखे गए हैं।");
    return false;
  }
  return true;
}

function forceAbortActiveTest() {
  if (!confirm("क्या आप सचमुच यह टेस्ट बीच में छोड़कर बाहर निकलना चाहती हैं? (अधूरा टेस्ट सेव नहीं होगा)")) return;
  stopM95Timer();
  stopBoard28Timer();
  if (m95Session && !m95Session.done) m95Session.done = true;
  if (board28Session && !board28Session.submitted) board28Session.submitted = true;
  goRoot("home");
}

async function enterFocusFullscreen() {
  try {
    const el = document.documentElement;
    if (!document.fullscreenElement) {
      if (el.requestFullscreen) await el.requestFullscreen();
      else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen();
    }
  } catch (e) {}
  try {
    if ("wakeLock" in navigator && !focusState.wakeLock) {
      focusState.wakeLock = await navigator.wakeLock.request("screen");
    }
  } catch (e) {}
}

function releaseFocusHardware() {
  try {
    if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen();
  } catch (e) {}
  try {
    if (focusState.wakeLock) {
      focusState.wakeLock.release();
      focusState.wakeLock = null;
    }
  } catch (e) {}
}

function updateFocusBarUI() {
  const bar = document.getElementById("focusLockBar");
  if (!bar) return;
  if (!focusState.active) {
    bar.classList.remove("active");
    return;
  }
  bar.classList.add("active");
  const tEl = document.getElementById("focusBarTitle");
  const tmEl = document.getElementById("focusBarTimer");
  const bEl = document.getElementById("focusBarBreaks");
  if (tEl) tEl.textContent = focusState.title;
  if (tmEl) tmEl.textContent = formatExamTimer(focusState.secsLeft);
  if (bEl) bEl.textContent = focusState.breaks > 0 ? ("⚠️ भटकाव: " + focusState.breaks) : "✅ 100% एकाग्र";
}

function startFocusSession(sessionId, customMins) {
  const sess = V12_DATA.focus_sessions.find(s => s.id === sessionId) || {
    id: "custom",
    title: "🔒 कस्टम फोकस अध्ययन सत्र",
    mins: customMins || 30
  };
  const mins = customMins || sess.mins || 30;
  if (focusState.timerId) clearInterval(focusState.timerId);

  focusState.active = true;
  focusState.sessionId = sess.id;
  focusState.title = sess.title;
  focusState.totalSecs = mins * 60;
  focusState.secsLeft = mins * 60;
  focusState.breaks = 0;

  enterFocusFullscreen();
  updateFocusBarUI();
  closeFocusShieldModal();

  focusState.timerId = setInterval(() => {
    if (!focusState.active) {
      clearInterval(focusState.timerId);
      focusState.timerId = null;
      return;
    }
    focusState.secsLeft--;
    updateFocusBarUI();
    if (focusState.secsLeft <= 0) {
      completeFocusSession();
    }
  }, 1000);

  renderApp();
}

function completeFocusSession() {
  if (focusState.timerId) { clearInterval(focusState.timerId); focusState.timerId = null; }
  const minsDone = Math.round(focusState.totalSecs / 60);
  const breaks = focusState.breaks;
  const titleDone = focusState.title;
  const sessId = focusState.sessionId;
  focusState.active = false;
  releaseFocusHardware();
  updateFocusBarUI();

  // Award XP & Save to focusHistory
  const m95 = ensureM95State();
  const focusScore = Math.max(40, 100 - breaks * 15);
  m95.xp = (m95.xp || 0) + 50;
  if (!Array.isArray(state.focusHistory)) state.focusHistory = [];
  state.focusHistory.unshift({
    date: new Date().toLocaleDateString("hi-IN"),
    title: titleDone,
    mins: minsDone,
    breaks: breaks,
    score: focusScore
  });
  if (state.focusHistory.length > 25) state.focusHistory.pop();

  // Auto-mark daily habit if matching session
  const today = getTodayKey();
  if (!m95.dailyHabits[today]) m95.dailyHabits[today] = {};
  if (sessId === "fs_1") m95.dailyHabits[today]["h1"] = true;
  if (sessId === "fs_2") m95.dailyHabits[today]["h3"] = true;
  if (sessId === "fs_4") m95.dailyHabits[today]["h4"] = true;
  saveState();

  playSoftChime();
  const modal = document.getElementById("focusShieldModal");
  const box = document.getElementById("focusShieldBox");
  if (modal && box) {
    box.style.borderColor = "#10b981";
    box.innerHTML = `
      <div style="font-size:44px;">🏆</div>
      <h2 style="color:#6ee7b7;margin-top:8px;">शाबाश! फोकस सत्र सफलतापूर्वक पूर्ण!</h2>
      <p style="font-size:14px;color:#e2e8f0;margin-top:8px;"><strong>${esc(titleDone)}</strong> (${minsDone} मिनट) पूरा हो गया है। अब आप ऐप आराम से बंद कर सकती हैं।</p>
      <div class="qa-a mt-12" style="text-align:center;">एकाग्रता स्कोर: <strong>${focusScore}%</strong> • ध्यान भटकाव: <strong>${breaks}</strong> • बोनस: <strong>+50 XP</strong></div>
      <button type="button" class="btn btn-green mt-12" style="padding:10px 20px;" onclick="closeFocusShieldModal()">✅ बहुत बढ़िया!</button>
    `;
    modal.classList.add("open");
  }
  renderApp();
}

function openSafeUnlockModal() {
  const modal = document.getElementById("focusShieldModal");
  const box = document.getElementById("focusShieldBox");
  if (!modal || !box) return;
  box.style.borderColor = "#f59e0b";
  box.innerHTML = `
    <div style="font-size:36px;">🔒</div>
    <h2 style="color:#fcd34d;margin-top:6px;">क्या आप सचमुच समय से पहले लॉक खोलना चाहती हैं?</h2>
    <p style="font-size:13.2px;color:#cbd5e1;margin-top:6px;">अभी सत्र पूरा होने में <strong>${formatExamTimer(focusState.secsLeft)}</strong> शेष हैं। 95% लक्ष्य के लिए सत्र पूरा करना सर्वश्रेष्ठ है।</p>
    <div style="margin-top:14px;text-align:left;">
      <label class="field-label">आपातकालीन अनलॉक हेतु नीचे बॉक्स में <strong>UNLOCK</strong> लिखें:</label>
      <input type="text" id="safeUnlockInp" class="input-field" placeholder="UNLOCK लिखें...">
      <div id="safeUnlockErr" style="font-size:12px;color:#fca5a5;margin-top:5px;"></div>
    </div>
    <div class="flex-row mt-12" style="justify-content:center;">
      <button type="button" class="btn btn-green" onclick="closeFocusShieldModal();enterFocusFullscreen();">📚 पढ़ाई जारी रखें</button>
      <button type="button" class="btn btn-danger" onclick="confirmSafeUnlock()">🔓 अभी अनलॉक करें</button>
    </div>
  `;
  modal.classList.add("open");
}

function confirmSafeUnlock() {
  const val = (document.getElementById("safeUnlockInp") ? document.getElementById("safeUnlockInp").value : "").trim().toUpperCase();
  if (val !== "UNLOCK" && val !== "समाप्त") {
    const e = document.getElementById("safeUnlockErr");
    if (e) e.textContent = "कृपया पुष्टि के लिए बॉक्स में UNLOCK लिखें (या पढ़ाई जारी रखें)।";
    return;
  }
  if (focusState.timerId) { clearInterval(focusState.timerId); focusState.timerId = null; }
  focusState.active = false;
  releaseFocusHardware();
  updateFocusBarUI();
  closeFocusShieldModal();
  renderApp();
}

function closeFocusShieldModal() {
  const modal = document.getElementById("focusShieldModal");
  if (modal) modal.classList.remove("open");
}

function showFocusBreakWarning() {
  const modal = document.getElementById("focusShieldModal");
  const box = document.getElementById("focusShieldBox");
  if (!modal || !box) return;
  box.style.borderColor = "#ef4444";
  box.innerHTML = `
    <div style="font-size:40px;">⚠️</div>
    <h2 style="color:#fca5a5;margin-top:6px;">ध्यान भटकाव चेतावनी! (Focus Break #${focusState.breaks})</h2>
    <p style="font-size:13.8px;color:#e2e8f0;margin-top:8px;">आप पढ़ाई/टेस्ट के बीच में ऐप से बाहर गई थीं। अभी <strong>${formatExamTimer(focusState.secsLeft)}</strong> शेष हैं। फोन में अन्य ऐप न खोलें—सीधे पढ़ाई में लौटें!</p>
    <div class="flex-row mt-12" style="justify-content:center;">
      <button type="button" class="btn btn-green" style="padding:10px 18px;" onclick="closeFocusShieldModal();enterFocusFullscreen();">🎯 वापस फुलस्क्रीन पढ़ाई में लौटें</button>
    </div>
  `;
  modal.classList.add("open");
}

// Global Browser Exit Guard & Tab-Switch Focus Monitor
window.addEventListener("beforeunload", function(e) {
  if (focusState.active || isTestCurrentlyLocked()) {
    e.preventDefault();
    e.returnValue = "आपका पढ़ाई सत्र / रिवीजन टेस्ट अभी चल रहा है!";
    return e.returnValue;
  }
});

document.addEventListener("visibilitychange", function() {
  if (document.hidden && (focusState.active || isTestCurrentlyLocked())) {
    if (focusState.active) {
      focusState.breaks++;
      updateFocusBarUI();
    }
  } else if (!document.hidden && focusState.active && focusState.breaks > 0) {
    playSoftChime();
    showFocusBreakWarning();
  }
});

/* ---------- VIEW: FOCUS LOCK HUB ---------- */
function viewFocusLockHub() {
  const hist = state.focusHistory || [];
  return `
    <div class="hero-banner" style="border-color:rgba(239,68,68,0.55);background:linear-gradient(135deg,#1d0d1c,#0c1830);">
      <span class="badge badge-amber">🔒 बिना भटकाव वार्षिक परीक्षा मोड (Distraction-Free Study)</span>
      <h1 style="margin-top:6px;">🔒 फोकस लॉक मोड — टाइमटेबल सत्र व टेस्ट सुरक्षा</h1>
      <p>जब आप यहाँ से अपना टाइमटेबल सत्र शुरू करेंगी, तो ऐप <strong>फुलस्क्रीन लॉक</strong> में चला जाएगा, स्क्रीन बंद नहीं होगी, टैब बदलने पर <strong>भटकाव चेतावनी</strong> बजेगी और सत्र पूरा होने तक बाहर निकलने पर सुरक्षा अलर्ट मिलेगा।</p>
    </div>

    ${focusState.active ? `
      <div class="card mb-12" style="border:2px solid #10b981;text-align:center;">
        <span class="badge badge-green">🟢 फोकस लॉक अभी चालू है</span>
        <div class="card-title mt-12" style="font-size:18px;">${esc(focusState.title)}</div>
        <div style="font-size:38px;font-weight:900;color:#fcd34d;font-family:monospace;margin:8px 0;">${formatExamTimer(focusState.secsLeft)}</div>
        <div class="flex-row" style="justify-content:center;">
          <button type="button" class="btn btn-primary" onclick="enterFocusFullscreen()">⛶ फुलस्क्रीन रखें</button>
          <button type="button" class="btn btn-amber" onclick="goRoot('geo')">🌍 भूगोल पुस्तक पढ़ें</button>
          <button type="button" class="btn btn-green" onclick="launchBoard28Test('all')">📝 28-अंक टेस्ट दें</button>
        </div>
      </div>
    ` : ""}

    <div class="section-title">⏱️ अपने दैनिक टाइमटेबल का फोकस सत्र चुनकर लॉक शुरू करें</div>
    <div class="grid-cards mb-12">
      ${V12_DATA.focus_sessions.map(s => `
        <div class="card" style="display:flex;flex-direction:column;justify-content:space-between;">
          <div>
            <div class="flex-between mb-12">
              <span class="badge badge-amber">⏰ ${esc(s.time)}</span>
              <span class="badge badge-green">${s.mins} मिनट</span>
            </div>
            <div class="card-title">${esc(s.title)}</div>
            <div class="card-desc" style="color:#cbd5e1;margin-bottom:12px;">${esc(s.desc)}</div>
          </div>
          <button type="button" class="btn btn-green" style="width:100%;justify-content:center;" onclick="startFocusSession('${s.id}')">🔒 ${s.mins} मिनट फोकस लॉक शुरू करें</button>
        </div>
      `).join("")}
    </div>

    <div class="card mb-12" style="border:1.5px solid rgba(56,189,248,0.55);background:linear-gradient(135deg,#091933,#0c1426);">
      <div class="card-title" style="color:#7dd3fc;">📱 महत्वपूर्ण तकनीकी जानकारी: अन्य कॉल, WhatsApp नोटिफिकेशन व कंट्रोल सेंटर 100% कैसे बंद करें?</div>
      <div style="font-size:13.2px;color:#e2e8f0;line-height:1.75;margin-top:8px;">
        <strong>ईमानदार सच्चाई:</strong> Android और iPhone सुरक्षा नियमों (जैसे आपातकालीन कॉल 112/100/108 की सुरक्षा) के कारण कोई भी वेब/HTML फाइल अकेले फोन के कॉल या सिस्टम कंट्रोल सेंटर को ब्लॉक नहीं कर सकती। लेकिन इस ऐप के <strong>फोकस लॉक</strong> के साथ फोन की ये <strong>2 सरकारी/इनबिल्ट सेटिंग</strong> (केवल 10 सेकंड लगते हैं) चालू करते ही <strong>कॉल, अन्य नोटिफिकेशन और कंट्रोल सेंटर 100% बंद हो जाते हैं:</strong>
      </div>
      <div class="qa-a mt-12" style="border-left-color:#f59e0b;"><strong>कदम 1 — DND (परेशान न करें / Do Not Disturb) चालू करें (कॉल व अन्य नोटिफिकेशन बंद):</strong>
• अपने Android (Infinix / Redmi / Realme / Samsung) फोन में ऊपर से पैनल नीचे खींचें और <strong>DND (चाँद का आइकन 🌙)</strong> ऑन कर दें।
• इससे पढ़ाई के समय कोई भी WhatsApp, Instagram, YouTube नोटिफिकेशन या सामान्य कॉल स्क्रीन पर नहीं आएगी (आपातकालीन कॉल सुरक्षित रहती है)।</div>
      <div class="qa-a mt-12" style="border-left-color:#10b981;"><strong>कदम 2 — Android 'App Pinning / Screen Pinning' (कंट्रोल सेंटर नीचे न आए व ऐप बंद न हो):</strong>
• फोन की <strong>Settings → Security (या Privacy) → App Pinning / Screen Pinning</strong> में जाकर इसे <strong>ON</strong> करें।
• अब AASHENEE ऐप खोलें → नीचे वाला चौकोर <strong>Recent Apps</strong> बटन दबाएँ → ऐप के ऊपर बने आइकन पर टैप कर <strong>📌 Pin (पिन करें)</strong> दबा दें।
• <strong>कमाल:</strong> अब पढ़ाई पूरी होने तक न Control Center नीचे आएगा, न Home/Back से कोई दूसरा ऐप खुलेगा! (सत्र पूरा होने पर पिन हटाने के लिए Back + Recent बटन एक साथ दबाएँ)।
• <em>iPhone उपयोगकर्ता:</em> Settings → Accessibility → Guided Access (ON) करें और ऐप में Side बटन 3 बार दबाएँ।</div>
    </div>

    ${hist.length ? `
      <div class="card">
        <div class="card-title mb-12">🏅 आपके पूर्ण किए गए फोकस सत्र (${hist.length})</div>
        <div style="overflow-x:auto;">
          <table class="data-table">
            <thead><tr><th>दिनांक</th><th>सत्र</th><th>अवधि</th><th>भटकाव</th><th>एकाग्रता स्कोर</th></tr></thead>
            <tbody>
              ${hist.map(h => `<tr><td>${esc(h.date)}</td><td><strong>${esc(h.title)}</strong></td><td>${h.mins} मिनट</td><td>${h.breaks}</td><td><span class="badge badge-green">${h.score}%</span></td></tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>
    ` : ""}
  `;
}

/* ---------- B. SMART NON-ROTE UNDERSTANDING & BOARD EXAM WRITING HUB ---------- */
function setSmartTab(t) {
  smartTab = t;
  renderApp();
}

function selectPracticePrompt(idx) {
  activePracticeIdx = idx;
  practiceDraft = "";
  practiceResult = null;
  renderApp();
}

function evaluatePracticeAnswer() {
  const ta = document.getElementById("practiceAnswerBox");
  practiceDraft = ta ? ta.value : "";
  const pr = V12_DATA.practice_prompts[activePracticeIdx];
  const clean = practiceDraft.trim();
  if (!clean) {
    alert("कृपया पहले अपने शब्दों में कुछ पंक्तियाँ लिखें, फिर जाँच बटन दबाएँ!");
    return;
  }
  const words = clean.split(/\s+/).filter(Boolean);
  const wordCount = words.length;
  const lower = clean.toLowerCase();
  const matched = pr.keywords.filter(kw => lower.includes(kw.toLowerCase()));
  const missed = pr.keywords.filter(kw => !lower.includes(kw.toLowerCase()));
  const hasPoints = /(\n|\b1\.|\b2\.|•|-)/.test(clean);

  // Score out of 10: Words (3) + Keywords (5) + Clean Structure/Points (2)
  const wordScore = wordCount >= pr.minWords ? (wordCount <= pr.targetWords + 55 ? 3 : 2.5) : Math.round((wordCount / pr.minWords) * 3 * 10) / 10;
  const kwRatio = Math.min(1, matched.length / Math.max(4, Math.ceil(pr.keywords.length * 0.55)));
  const kwScore = Math.round(kwRatio * 5 * 10) / 10;
  const fmtScore = hasPoints ? 2 : 1;
  const totalScore = Math.min(10, Math.round((wordScore + kwScore + fmtScore) * 10) / 10);

  practiceResult = {
    wordCount, matched, missed, hasPoints, totalScore
  };
  renderApp();
}

function viewSmartWritingHub() {
  const d = V12_DATA;
  let body = "";

  if (smartTab === "methods") {
    body = `
      <div class="card mb-12" style="border-color:rgba(245,158,11,0.5);">
        <div class="card-title" style="color:#fcd34d;">⚖️ रट्टा मारना बनाम समझकर पढ़ना — असली अंतर देखें</div>
        <div style="overflow-x:auto;">
          <table class="data-table">
            <thead><tr><th>आधार</th><th style="color:#fca5a5;">❌ रट्टा मारने वाला तरीका</th><th style="color:#6ee7b7;">✅ समझकर पढ़ने वाला टॉपर तरीका</th></tr></thead>
            <tbody>
              ${d.ratta_vs_samajh.map(r => `<tr><td><strong>${esc(r.basis)}</strong></td><td>${esc(r.ratta)}</td><td style="color:#d1fae5;">${esc(r.samajh)}</td></tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="section-title">🧠 बिना रट्टा मारे हर अध्याय हमेशा याद रखने के 4 वैज्ञानिक तरीके</div>
      ${d.smart_methods.map(m => `
        <div class="card mb-12" style="border-color:rgba(56,189,248,0.4);">
          <div class="card-title" style="color:#7dd3fc;font-size:16px;">${m.icon} ${esc(m.title)}</div>
          <div style="font-size:14px;color:#e2e8f0;margin:6px 0 10px;">${esc(m.desc)}</div>
          <div class="qa-a" style="border-left-color:#f59e0b;color:#fde68a;">${esc(m.example)}</div>
        </div>
      `).join("")}
    `;
  } else if (smartTab === "compare") {
    body = `
      <div class="card mb-12" style="border-color:rgba(16,185,129,0.5);">
        <div class="card-title" style="color:#6ee7b7;">⏱️ वार्षिक परीक्षा 3 घंटे (180 मिनट) का सटीक समय व शब्द-सीमा प्लान</div>
        <div style="overflow-x:auto;">
          <table class="data-table">
            <thead><tr><th>प्रश्न प्रकार</th><th>अंक</th><th>शब्द सीमा</th><th>समय</th><th>टॉपर टिप</th></tr></thead>
            <tbody>
              ${d.board_time_rules.map(t => `<tr><td><strong>${esc(t.qtype)}</strong></td><td style="color:#fcd34d;font-weight:700;">${esc(t.marks)}</td><td>${esc(t.limit)}</td><td><strong>${esc(t.time)}</strong></td><td>${esc(t.tip)}</td></tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="section-title">✍️ लाइव तुलना: रट्टा उत्तर (आधे अंक) बनाम समझकर लिखा 95% टॉपर उत्तर (पूरे अंक)</div>
      ${d.copy_comparisons.map(c => `
        <div class="card mb-12">
          <span class="badge badge-amber mb-12">${esc(c.sub)}</span>
          <div class="qa-q">${esc(c.q)}</div>
          <div class="copy-cmp-grid">
            <div class="copy-bad">
              <div style="font-weight:800;color:#fca5a5;margin-bottom:6px;">❌ रट्टा / साधारण कॉपी</div>
              <div style="font-size:13.5px;color:#e2e8f0;white-space:pre-line;">${esc(c.bad)}</div>
              <div style="margin-top:8px;font-size:12.5px;font-weight:800;color:#f87171;">परिणाम: ${esc(c.bad_marks)}</div>
            </div>
            <div class="copy-good">
              <div style="font-weight:800;color:#6ee7b7;margin-bottom:6px;">✅ 95% टॉपर कॉपी (समझकर लिखा)</div>
              <div style="font-size:13.5px;color:#f1f5f9;white-space:pre-line;">${esc(c.good)}</div>
              <div style="margin-top:8px;font-size:12.5px;font-weight:800;color:#34d399;">परिणाम: ${esc(c.good_marks)}</div>
            </div>
          </div>
        </div>
      `).join("")}
    `;
  } else if (smartTab === "rescue") {
    body = `
      <div class="card mb-12" style="border-color:rgba(245,158,11,0.55);">
        <div class="card-title" style="color:#fcd34d;">🆘 परीक्षा हॉल में सवाल घुमाकर आ जाए या उत्तर भूल जाएँ तो क्या करें? (5-स्टेप बचाव सूत्र)</div>
        <div class="mt-12">
          ${d.rescue_steps.map(st => `<div class="qa-a mb-12" style="border-left-color:#38bdf8;">${esc(st)}</div>`).join("")}
        </div>
      </div>
      <div class="card">
        <div class="card-title" style="color:#6ee7b7;">📐 बोर्ड कॉपी को सुंदर व जाँचने योग्य बनाने के 5 नियम</div>
        <div class="qa-a mt-12">1. हर उत्तर की शुरुआत स्पष्ट प्रश्न संख्या से करें (जैसे: <strong>उत्तर क्रमांक 14</strong>) और बीच में 2 लाइनें खाली छोड़ें।
2. मुख्य हेडिंग काले पेन से लिखें, विवरण नीले पेन से लिखें और मुख्य तारीख/नाम/आंकड़ों के नीचे पेंसिल से सीधी रेखा (Underline) खींचें।
3. अंतर पूछने पर कभी पैराग्राफ न लिखें—हमेशा स्केल से 3 कॉलम (आधार | पक्ष 1 | पक्ष 2) की सारणी बनाएँ।
4. पहले 4 पेज सबसे साफ व बिना कांट-छांट के लिखें—इससे परीक्षक पर 'टॉपर छात्र' की मजबूत छाप पड़ती है।
5. यदि कोई शब्द गलत लिख जाए, तो उस पर गोला-काला न करें—केवल एक सीधी हल्की रेखा (<s>गलत</s>) से काटकर आगे बढ़ जाएँ।</div>
      </div>
    `;
  } else if (smartTab === "practice") {
    const pr = d.practice_prompts[activePracticeIdx] || d.practice_prompts[0];
    body = `
      <div class="card mb-12" style="border-color:rgba(56,189,248,0.5);">
        <div class="card-title" style="color:#7dd3fc;">📝 लाइव उत्तर लेखन अभ्यास पैड (किताब रटे बिना अपने शब्दों में लिखें!)</div>
        <div class="flex-row mt-12 mb-12">
          ${d.practice_prompts.map((item, idx) => `
            <button type="button" class="btn ${idx===activePracticeIdx?'btn-amber':''}" onclick="selectPracticePrompt(${idx})">${esc(item.sub.split(' ')[0])} प्र.${idx+1}</button>
          `).join("")}
        </div>
        <span class="badge badge-green mb-12">${esc(pr.sub)}</span>
        <div class="qa-q">${esc(pr.q)}</div>
        <textarea id="practiceAnswerBox" class="input-field mt-12" rows="7" placeholder="रट्टा नहीं—जो आपने समझा है उसे 1, 2, 3 पॉइंट्स में अपनी सरल भाषा में यहाँ लिखें...">${esc(practiceDraft)}</textarea>
        <div class="flex-row mt-12">
          <button type="button" class="btn btn-green" onclick="evaluatePracticeAnswer()">🔍 मेरी कॉपी जाँचें (Topper Check)</button>
          <button type="button" class="btn" onclick="document.getElementById('practiceModelBox').classList.toggle('hidden-ans')">👁️ आदर्श टॉपर उत्तर देखें</button>
        </div>

        ${practiceResult ? `
          <div class="card mt-12" style="border-color:${practiceResult.totalScore>=7.5?'#10b981':'#f59e0b'};background:#071226;">
            <div class="flex-between">
              <strong style="font-size:16px;color:#fcd34d;">🏆 आपका कॉपी स्कोर: ${practiceResult.totalScore} / 10</strong>
              <span class="badge ${practiceResult.wordCount>=pr.minWords?'badge-green':'badge-amber'}">शब्द संख्या: ${practiceResult.wordCount} शब्द</span>
            </div>
            <div style="font-size:13px;color:#e2e8f0;margin-top:8px;">
              • <strong>शामिल मुख्य कीवर्ड (${practiceResult.matched.length}):</strong> <span style="color:#6ee7b7;">${practiceResult.matched.length ? practiceResult.matched.join(", ") : "कोई मुख्य कीवर्ड नहीं मिला"}</span><br>
              • <strong>इन्हें भी जोड़ें तो 100% अंक मिलेंगे:</strong> <span style="color:#fcd34d;">${practiceResult.missed.slice(0, 5).join(", ") || "शाबाश! सभी प्रमुख कीवर्ड शामिल हैं!"}</span><br>
              • <strong>प्रस्तुति (Points/Heading):</strong> ${practiceResult.hasPoints ? '✅ बढ़िया! आपने पॉइंट्स/पैराग्राफ बनाए हैं।' : '💡 सुझाव: उत्तर को 1, 2, 3 पॉइंट्स में अलग-अलग पंक्तियों में लिखें।'}
            </div>
          </div>
        ` : ""}

        <div id="practiceModelBox" class="qa-a hidden-ans mt-12"><strong>✅ आदर्श टॉपर उत्तर (तुलना हेतु):</strong>\n${esc(pr.model)}</div>
      </div>
    `;
  }

  return `
    <div class="hero-banner" style="border-color:rgba(16,185,129,0.55);background:linear-gradient(135deg,#07221f,#0f172a);">
      <span class="badge badge-green">🧠 स्मार्ट स्टडी व 95% बोर्ड कॉपी गाइड</span>
      <h1 style="margin-top:6px;">🧠 रट्टा मारना छोड़ें — समझकर पढ़ें और वार्षिक परीक्षा में 95% कॉपी लिखें</h1>
      <p>जो छात्र रट्टा मारते हैं वे परीक्षा हॉल में सवाल थोड़ा बदलते ही भूल जाते हैं। यहाँ सीखें कम समय में गहराई से समझने और पूरे अंक पाने वाली टॉपर कॉपी लिखने की असली कला!</p>
    </div>

    <div class="tabs">
      <button type="button" class="tab-btn ${smartTab==='methods'?'active':''}" onclick="setSmartTab('methods')">🧠 बिना रट्टा 4 सूत्र</button>
      <button type="button" class="tab-btn ${smartTab==='compare'?'active':''}" onclick="setSmartTab('compare')">✍️ रट्टा vs टॉपर कॉपी</button>
      <button type="button" class="tab-btn ${smartTab==='rescue'?'active':''}" onclick="setSmartTab('rescue')">🆘 भूलने पर बचाव सूत्र</button>
      <button type="button" class="tab-btn ${smartTab==='practice'?'active':''}" onclick="setSmartTab('practice')">📝 लाइव उत्तर जाँच पैड</button>
    </div>

    ${body}
  `;
}



/* ================= V14 ENGINE: LIVE HINDI VOICE MOTIVATION + CLOUD JSON AUTO-UPDATE ================= */
const MOTIVATION_LINES = {
  start: [
    "शाबाश! शांत मन से हर प्रश्न ध्यान से पढ़ें, आप 95 प्रतिशत जरूर ला सकती हैं।",
    "बहुत बढ़िया शुरुआत! रट्टा नहीं, अपनी समझ से हर उत्तर चुनें।"
  ],
  halfway: [
    "आधा पड़ाव पार हो चुका है! बस इसी एकाग्रता से आगे बढ़ें, आप शानदार कर रही हैं।",
    "शाबाश! आधा टेस्ट पूरा हो गया, हर सही सवाल आपको 95 प्रतिशत के करीब ले जा रहा है।"
  ],
  topper: [
    "अद्भुत प्रदर्शन! आपकी मेहनत रंग ला रही है, यही टॉपर बनने की असली पहचान है!",
    "बधाई हो! इतना शानदार स्कोर बताता है कि वार्षिक परीक्षा में 95 प्रतिशत पक्का है!"
  ],
  finish: [
    "बहुत बढ़िया प्रयास! जो सवाल गलत हुए हैं उन्हें सुधार लैब में एक बार दोहरा लें, अगली बार पूरे अंक आएंगे।",
    "हर टेस्ट आपको पहले से मजबूत बनाता है। हार मत मानिए, रोज़ का अभ्यास आपको टॉपर बनाएगा!"
  ],
  manual: [
    "याद रखिए, सफलता एक दिन में नहीं मिलती, लेकिन रोज़ की ईमानदार मेहनत से एक दिन जरूर मिलती है!",
    "बोर्ड परीक्षा कोई डर नहीं, बल्कि अपनी काबिलियत दिखाने का सबसे बड़ा अवसर है। आप कर सकती हैं!",
    "कमज़ोर प्रश्नों से घबराएं नहीं, उन्हें समझकर हल करें—वही आपके सबसे बड़े अंक दिलाएंगे!"
  ]
};

function updateVoiceBtnUI() {
  const btn = document.getElementById("voiceTopBtn");
  if (!btn) return;
  const on = state.voiceMotivation !== false;
  btn.textContent = on ? "🔊 मोटिवेशन" : "🔇 शांत मोड";
  btn.style.borderColor = on ? "rgba(16,185,129,0.55)" : "var(--border)";
}

function toggleVoiceMotivation() {
  state.voiceMotivation = (state.voiceMotivation === false);
  saveState();
  updateVoiceBtnUI();
  if (state.voiceMotivation) {
    speakLiveMotivation("manual", true);
  } else {
    try { if ("speechSynthesis" in window) window.speechSynthesis.cancel(); } catch (e) {}
  }
}

function speakLiveMotivation(category, force) {
  if (!force && state.voiceMotivation === false) return;
  const arr = MOTIVATION_LINES[category] || MOTIVATION_LINES.manual;
  const line = arr[Math.floor(Math.random() * arr.length)];
  try {
    if (hasNativeSpeechAPI()) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(line);
      applySmartVoiceSettings(u, "hi-IN");
      window.speechSynthesis.speak(u);
    } else {
      speakTextUniversal(line, "मोटिवेशन", null);
    }
  } catch (e) {}
}

/* ---------- CLOUD JSON AUTO-UPDATE ENGINE (Class-wise Papers/Notes/BA Sync) ---------- */
function ensureCloudSyncState() {
  if (!state.cloudSync) state.cloudSync = { url: "", lastSync: "", version: "14.0", syncedItems: [] };
  if (!Array.isArray(state.cloudSync.syncedItems)) state.cloudSync.syncedItems = [];
  return state.cloudSync;
}

function saveCloudSyncUrl() {
  const inp = document.getElementById("cloudUrlInp");
  const cs = ensureCloudSyncState();
  cs.url = inp ? inp.value.trim() : "";
  saveState();
  checkCloudUpdates(false);
}

async function checkCloudUpdates(silent) {
  const cs = ensureCloudSyncState();
  const stEl = document.getElementById("cloudSyncStatus");
  if (!cs.url) {
    if (!silent && stEl) stEl.innerHTML = '<span style="color:#fcd34d;">कृपया पहले अपना GitHub/Netlify <code>update.json</code> लिंक सेव करें।</span>';
    return;
  }
  if (!navigator.onLine) {
    if (!silent && stEl) stEl.innerHTML = '<span style="color:#fca5a5;">अभी इंटरनेट बंद है — ऑनलाइन होते ही ऐप अपने आप अपडेट चेक कर लेगा।</span>';
    return;
  }
  if (!silent && stEl) stEl.innerHTML = '<span style="color:#7dd3fc;">🔄 ऑनलाइन नया अपडेट जाँचा जा रहा है...</span>';
  try {
    const res = await fetch(cs.url + (cs.url.includes("?") ? "&" : "?") + "t=" + Date.now(), { cache: "no-store" });
    if (!res.ok) throw new Error("HTTP " + res.status);
    const data = await res.json();
    if (Array.isArray(data.items)) {
      cs.syncedItems = data.items;
    }
    if (data.version) cs.version = String(data.version);
    cs.lastSync = new Date().toLocaleString("hi-IN");
    saveState();
    if (!silent) {
      if (stEl) stEl.innerHTML = `<span style="color:#6ee7b7;">✅ अपडेट सफल! वर्ज़न ${esc(cs.version)} • कुल ${cs.syncedItems.length} ऑनलाइन आइटम सिंक हुए।</span>`;
      renderApp();
    }
  } catch (err) {
    if (!silent && stEl) stEl.innerHTML = `<span style="color:#fca5a5;">❌ अपडेट लिंक खुल नहीं सका (${esc(err.message)})। कृपया सही पब्लिक JSON URL जाँचें।</span>`;
  }
}

function viewCloudUpdateHub() {
  const cs = ensureCloudSyncState();
  const sampleJson = JSON.stringify({
    version: "14.1",
    className: "12th Arts / B.A. 1st Year",
    items: [
      {
        classTag: "12वीं Arts",
        type: "नया मॉडल पेपर 2027",
        title: "भूगोल वार्षिक संभावित पेपर सेट-1",
        content: "यहाँ नए प्रश्न और उत्तर लिखें — यह हर विद्यार्थी के ऐप में अपने आप दिख जाएगा।"
      },
      {
        classTag: "B.A. 1st Year",
        type: "कॉलेज नोट्स",
        title: "B.A. भूगोल सेमेस्टर-1 महत्वपूर्ण प्रश्न",
        content: "जैसे ही छात्रा B.A. में जाएगी, नए विषय और नोट्स इसी तरह बिना नया APK भेजे जुड़ते रहेंगे।"
      }
    ]
  }, null, 2);

  return `
    <div class="hero-banner" style="border-color:rgba(56,189,248,0.55);">
      <span class="badge">☁️ क्लाउड ऑटो-अपडेट सिस्टम (Bina Naya APK Bheje)</span>
      <h1 style="margin-top:6px;">☁️ ऑनलाइन ऑटो-अपडेट व लाइव मोटिवेशन सेटिंग</h1>
      <p>एक बार अपना <code>update.json</code> लिंक यहाँ सेव कर दें — फिर आप जब भी नए पेपर, नोट्स या अगली कक्षा (B.A.) का मैटर उस फाइल में जोड़ेंगे, सभी यूज़र्स के इंस्टॉल ऐप में इंटरनेट मिलते ही अपने आप अपडेट हो जाएगा!</p>
    </div>

    <div class="card mb-12" style="border-color:rgba(16,185,129,0.5);">
      <div class="flex-between">
        <div>
          <div class="card-title" style="color:#6ee7b7;">🔊 लाइव हिंदी वॉइस मोटिवेशन (टेस्ट के बीच में)</div>
          <div class="card-desc">चालू रखने पर टेस्ट के आधे पड़ाव और परिणाम पर ऐप आपको हिंदी आवाज़ में छोटा मोटिवेशन सुनाएगा (पढ़ाई के बीच में ध्यान भंग नहीं करेगा)।</div>
        </div>
        <div class="flex-row">
          <button type="button" class="btn ${state.voiceMotivation !== false ? 'btn-green' : ''}" onclick="toggleVoiceMotivation()">${state.voiceMotivation !== false ? '🔊 अभी चालू है' : '🔇 अभी बंद है'}</button>
          <button type="button" class="btn btn-amber" onclick="speakLiveMotivation('manual', true)">🎤 अभी सुनें</button>
        </div>
      </div>
    </div>

    <div class="card mb-12">
      <div class="card-title" style="color:#7dd3fc;">🔗 क्लाउड अपडेट लिंक सेटअप (GitHub Pages / Netlify)</div>
      <label class="field-label mt-12">अपनी पब्लिक <code>update.json</code> फाइल का URL डालें:</label>
      <div class="flex-row">
        <input type="url" id="cloudUrlInp" class="input-field" style="flex:1;" value="${esc(cs.url)}" placeholder="https://your-site.netlify.app/update.json">
        <button type="button" class="btn btn-primary" onclick="saveCloudSyncUrl()">💾 सेव व अपडेट जाँचें</button>
      </div>
      <div id="cloudSyncStatus" style="font-size:13px;margin-top:8px;font-weight:700;">
        ${cs.lastSync ? `<span style="color:#6ee7b7;">✅ अंतिम सिंक: ${esc(cs.lastSync)} (वर्ज़न ${esc(cs.version)})</span>` : '<span style="color:#94a3b8;">अभी कोई ऑनलाइन लिंक सेट नहीं है (ऐप 100% ऑफ़लाइन मोड में चल रहा है)।</span>'}
      </div>
    </div>

    ${cs.syncedItems.length ? `
      <div class="section-title">📥 ऑनलाइन सिंक किए गए नए पेपर व नोट्स (${cs.syncedItems.length})</div>
      ${cs.syncedItems.map(it => `
        <div class="qa-item">
          <div class="flex-between mb-12">
            <span class="badge badge-amber">${esc(it.classTag || 'अपडेट')}</span>
            <span class="badge badge-green">${esc(it.type || 'नया मैटर')}</span>
          </div>
          <div class="qa-q">${esc(it.title || '')}</div>
          <div class="qa-a">${esc(it.content || '')}</div>
        </div>
      `).join("")}
    ` : ""}

    <div class="card">
      <div class="card-title" style="color:#fcd34d;">📄 अपनी <code>update.json</code> फाइल का तैयार नमूना (GitHub/Netlify पर डालें)</div>
      <pre style="background:#060a14;border:1px solid var(--border);border-radius:10px;padding:12px;overflow-x:auto;font-size:12px;color:#bae6fd;margin-top:8px;">${esc(sampleJson)}</pre>
    </div>
  `;
}



/* ================= V15 ENGINE: UNIVERSAL EVERY-SECTION SPEAKER (EXACT SAME WORKING VOICE ENGINE) ================= */
let univSpeakRate = 0.92;
let univSpeakQueue = [];
let univSpeakActive = false;
let activeMiniBtn = null;

function setSpeakSpeed(val) {
  const n = parseFloat(val);
  if (!isNaN(n) && n >= 0.6 && n <= 1.5) univSpeakRate = n;
}

function updateUniversalSpeakerUI(isSpeaking, label) {
  const playBtn = document.getElementById("speakPageBtn");
  const stopBtn = document.getElementById("stopSpeakBtn");
  const stTxt = document.getElementById("speakStatusTxt");
  if (playBtn) playBtn.style.display = isSpeaking ? "none" : "inline-flex";
  if (stopBtn) stopBtn.style.display = isSpeaking ? "inline-flex" : "none";
  if (stTxt) {
    stTxt.textContent = isSpeaking
      ? ("🔊 बोल रहा है: " + (label || "कृपया ध्यान से सुनें..."))
      : "💡 किसी भी निबंध, पत्र या प्रश्न पर 🔊 दबाकर सुनकर पढ़ें";
    stTxt.style.color = isSpeaking ? "#6ee7b7" : "#7dd3fc";
  }
}

let univAudioPlayer = null;
let univSpeechWatchdog = null;
let _nativeSpeechBroken = false;
let _audioUnlocked = false;
let _lastVoiceEngineUsed = "";

const SILENT_WAV_URI = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA";

function unlockAudioForWebView() {
  if (_audioUnlocked) return;
  try {
    if (!univAudioPlayer) univAudioPlayer = new Audio();
    univAudioPlayer.src = SILENT_WAV_URI;
    univAudioPlayer.volume = 0.01;
    const p = univAudioPlayer.play();
    if (p && typeof p.then === "function") {
      p.then(() => {
        try { univAudioPlayer.pause(); univAudioPlayer.volume = 1.0; } catch (e) {}
        _audioUnlocked = true;
      }).catch(() => {});
    } else {
      _audioUnlocked = true;
      univAudioPlayer.volume = 1.0;
    }
  } catch (e) {}
  try {
    if (hasNativeSpeechAPI()) window.speechSynthesis.getVoices();
  } catch (e) {}
}

document.addEventListener("pointerdown", unlockAudioForWebView, { passive: true });
document.addEventListener("touchstart", unlockAudioForWebView, { passive: true });
document.addEventListener("click", unlockAudioForWebView, { passive: true });

function clearSpeechWatchdog() {
  if (univSpeechWatchdog) {
    clearTimeout(univSpeechWatchdog);
    univSpeechWatchdog = null;
  }
}

function hasNativeSpeechAPI() {
  return (typeof window !== "undefined" && "speechSynthesis" in window && typeof SpeechSynthesisUtterance !== "undefined");
}

function tryAndroidNativeBridgeSpeak(text, lang) {
  try {
    if (window.AndroidTTS && typeof window.AndroidTTS.speak === "function") {
      window.AndroidTTS.speak(text, lang || "hi-IN");
      _lastVoiceEngineUsed = "Android Native TTS";
      return true;
    }
    if (window.Android && typeof window.Android.speak === "function") {
      window.Android.speak(text);
      _lastVoiceEngineUsed = "Android Bridge";
      return true;
    }
    if (window.TTS && typeof window.TTS.speak === "function") {
      window.TTS.speak(text);
      _lastVoiceEngineUsed = "App TTS Bridge";
      return true;
    }
    if (window.NativeTTS && typeof window.NativeTTS.speak === "function") {
      window.NativeTTS.speak(text, lang || "hi-IN");
      _lastVoiceEngineUsed = "Native TTS";
      return true;
    }
    if (window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.tts) {
      window.webkit.messageHandlers.tts.postMessage({ text: text, lang: lang || "hi-IN" });
      _lastVoiceEngineUsed = "WebKit TTS Bridge";
      return true;
    }
  } catch (e) {}
  return false;
}

function stopAndroidNativeBridge() {
  try {
    if (window.AndroidTTS && typeof window.AndroidTTS.stop === "function") window.AndroidTTS.stop();
    if (window.Android && typeof window.Android.stopSpeak === "function") window.Android.stopSpeak();
    if (window.TTS && typeof window.TTS.stop === "function") window.TTS.stop();
    if (window.NativeTTS && typeof window.NativeTTS.stop === "function") window.NativeTTS.stop();
  } catch (e) {}
}

function stopUniversalSpeech() {
  univSpeakActive = false;
  univSpeakQueue = [];
  clearSpeechWatchdog();
  if (activeMiniBtn) {
    activeMiniBtn.classList.remove("speaking");
    activeMiniBtn.textContent = "🔊 सुनें";
    activeMiniBtn = null;
  }
  stopAndroidNativeBridge();
  try {
    if (hasNativeSpeechAPI()) window.speechSynthesis.cancel();
  } catch (e) {}
  try {
    if (univAudioPlayer) {
      univAudioPlayer.onended = null;
      univAudioPlayer.onerror = null;
      univAudioPlayer.pause();
      univAudioPlayer.removeAttribute("src");
    }
  } catch (e) {}
  updateUniversalSpeakerUI(false);
}

function detectSpeechLang(txt) {
  const devanagari = (txt.match(/[\u0900-\u097F]/g) || []).length;
  const latin = (txt.match(/[A-Za-z]/g) || []).length;
  return (latin > devanagari * 2 && devanagari < 10) ? "en-IN" : "hi-IN";
}

function splitIntoSpeechChunks(rawText) {
  const cleaned = String(rawText || "")
    .replace(/[🔊⏹️🔇✅❌⭐🏆🔥🎯📌💡📚🌍🏛️⚖️📖🔤🧪📋🧠🔔🔒🎓⚡🐢🎙️✨🎂🎉🙈👁️🚨📅🌐]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (!cleaned) return [];
  const rawParts = cleaned.replace(/([।.?!])\s+/g, "$1\n").split("\n");
  const chunks = [];
  const pushWithLimit = (str) => {
    let s = str.trim();
    while (s.length > 140) {
      let cut = s.lastIndexOf(" ", 140);
      if (cut < 35) cut = 140;
      chunks.push(s.slice(0, cut).trim());
      s = s.slice(cut).trim();
    }
    if (s) chunks.push(s);
  };
  let buf = "";
  rawParts.forEach(p => {
    p = p.trim();
    if (!p) return;
    if ((buf + " " + p).length > 140) {
      if (buf) pushWithLimit(buf);
      buf = p;
    } else {
      buf = buf ? (buf + " " + p) : p;
    }
  });
  if (buf) pushWithLimit(buf);
  return chunks;
}

function playAudioFallbackChunk(chunk, label, endpointIdx) {
  if (!univSpeakActive) return;
  const idx = endpointIdx || 0;
  const langShort = detectSpeechLang(chunk).startsWith("en") ? "en" : "hi";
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
      st.textContent = "🔇 आवाज़ नहीं चली: फ़ोन Settings → Text-to-Speech में Google Speech चालू करें या इंटरनेट ऑन करें";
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
    univAudioPlayer.playbackRate = Math.max(0.75, Math.min(1.25, rate));
    univAudioPlayer.onplaying = () => {
      _lastVoiceEngineUsed = "Online Clear Audio";
    };
    univAudioPlayer.onended = () => {
      if (univSpeakActive) speakNextChunk(label);
    };
    univAudioPlayer.onerror = () => {
      if (univSpeakActive) playAudioFallbackChunk(chunk, label, idx + 1);
    };
    const p = univAudioPlayer.play();
    if (p && typeof p.catch === "function") {
      p.catch(() => {
        if (univSpeakActive) playAudioFallbackChunk(chunk, label, idx + 1);
      });
    }
  } catch (e) {
    if (univSpeakActive) playAudioFallbackChunk(chunk, label, idx + 1);
  }
}

function speakNextChunk(label) {
  clearSpeechWatchdog();
  if (!univSpeakActive || !univSpeakQueue.length) {
    stopUniversalSpeech();
    return;
  }
  const chunk = univSpeakQueue.shift();
  const langCode = detectSpeechLang(chunk);

  // Tier 1: Native Android APK TTS Bridge (if exposed by APK wrapper)
  if (tryAndroidNativeBridgeSpeak(chunk, langCode)) {
    const estMs = Math.max(1800, Math.round((chunk.length * 78) / Math.max(0.7, univSpeakRate)));
    univSpeechWatchdog = setTimeout(() => {
      if (univSpeakActive) speakNextChunk(label);
    }, estMs);
    return;
  }

  // Tier 2: Web Speech API with Smart Voice Fallback + Redmi/MIUI WebView Silence Watchdog
  if (hasNativeSpeechAPI() && !_nativeSpeechBroken) {
    try {
      let started = false;
      let finished = false;
      const u = new SpeechSynthesisUtterance(chunk);
      applySmartVoiceSettings(u, langCode);

      // If no Hindi voice exists on this device, gracefully pick any Indian/English/default system voice
      if (!u.voice && cachedVoices && cachedVoices.length) {
        const fbVoice = cachedVoices.find(v => /en[-_]in/i.test(v.lang || "")) || cachedVoices[0];
        if (fbVoice) {
          u.voice = fbVoice;
          u.lang = fbVoice.lang || langCode;
        }
      }

      u.onstart = () => {
        started = true;
        _lastVoiceEngineUsed = "Device Speech Engine";
        clearSpeechWatchdog();
      };
      u.onend = () => {
        if (finished) return;
        finished = true;
        clearSpeechWatchdog();
        if (univSpeakActive) speakNextChunk(label);
      };
      u.onerror = () => {
        if (finished) return;
        finished = true;
        clearSpeechWatchdog();
        if (univSpeakActive) {
          _nativeSpeechBroken = true;
          playAudioFallbackChunk(chunk, label, 0);
        }
      };

      try { window.speechSynthesis.resume(); } catch (e) {}
      window.speechSynthesis.speak(u);
      try { window.speechSynthesis.resume(); } catch (e) {}

      // Watchdog: Android APK WebView (e.g., Redmi 9) often accepts speak() silently without firing onstart/onerror!
      univSpeechWatchdog = setTimeout(() => {
        if (!started && !finished && univSpeakActive) {
          let actuallySpeaking = false;
          try { actuallySpeaking = !!(window.speechSynthesis && window.speechSynthesis.speaking); } catch (e) {}
          if (!actuallySpeaking) {
            finished = true;
            _nativeSpeechBroken = true;
            try { window.speechSynthesis.cancel(); } catch (e) {}
            playAudioFallbackChunk(chunk, label, 0);
          }
        }
      }, 1150);
      return;
    } catch (e) {
      _nativeSpeechBroken = true;
    }
  }

  // Tier 3: Multi-Endpoint Online Clear Audio Fallback (works inside APK WebView)
  playAudioFallbackChunk(chunk, label, 0);
}

function speakTextUniversal(rawText, label, btnEl) {
  unlockAudioForWebView();
  if (btnEl && activeMiniBtn === btnEl && univSpeakActive) {
    stopUniversalSpeech();
    return;
  }
  stopUniversalSpeech();
  const chunks = splitIntoSpeechChunks(rawText);
  if (!chunks.length) return;
  univSpeakQueue = chunks;
  univSpeakActive = true;
  if (btnEl) {
    activeMiniBtn = btnEl;
    btnEl.classList.add("speaking");
    btnEl.textContent = "⏹️ रोकें";
  }
  updateUniversalSpeakerUI(true, label);
  speakNextChunk(label);
}

function testUniversalVoiceEngine() {
  _nativeSpeechBroken = false; // Re-test native engine cleanly on user request
  unlockAudioForWebView();
  speakTextUniversal(
    "नमस्ते! AASHENEE ऐप की आवाज़ बिल्कुल साफ़ काम कर रही है। अब आप बिना किसी रुकावट के पढ़ और सुन सकते हैं।",
    "आवाज़ परीक्षण (Voice Test)",
    null
  );
}

function speakCurrentSection() {
  const el = document.getElementById("appView");
  if (!el) return;
  // Clone and strip buttons, hidden answers, SVGs, scripts, footers so only clean readable study text is spoken!
  const clone = el.cloneNode(true);
  clone.querySelectorAll("button, .hidden-ans, .bi-en, .eng-hi-sub, .emg-en-note, svg, canvas, footer, select, input, textarea, .tabs, .mini-speak-btn").forEach(n => n.remove());
  const txt = (clone.innerText || clone.textContent || "").trim();
  const cur = navStack[navStack.length - 1];
  speakTextUniversal(txt, cur ? cur.label : "पूरा सेक्शन", null);
}

function attachSectionSpeakers() {
  const el = document.getElementById("appView");
  if (!el) return;

  // 1. Add 🔊 सुनें to every Geography textbook paragraph block
  el.querySelectorAll(".book-para-block").forEach(block => {
    const head = block.querySelector(".book-para-heading");
    if (!head || head.querySelector(".mini-speak-btn")) return;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "mini-speak-btn";
    btn.textContent = "🔊 सुनें";
    btn.onclick = function(ev) {
      ev.stopPropagation();
      const clone = block.cloneNode(true);
      clone.querySelectorAll("button, .bi-en, .eng-hi-sub, svg").forEach(n => n.remove());
      speakTextUniversal(clone.innerText || clone.textContent, head.textContent.replace("🔊 सुनें", "").trim(), btn);
    };
    head.appendChild(btn);
  });

  // 2. Add 🔊 सुनें to every Q&A / VVI / Exam Paper / BA Guide item
  el.querySelectorAll(".qa-item").forEach(item => {
    const qEl = item.querySelector(".qa-q");
    if (!qEl || qEl.querySelector(".mini-speak-btn")) return;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "mini-speak-btn";
    btn.textContent = "🔊 सुनें";
    btn.onclick = function(ev) {
      ev.stopPropagation();
      const clone = item.cloneNode(true);
      clone.querySelectorAll("button, .hidden-ans, .bi-en, svg, select").forEach(n => n.remove());
      speakTextUniversal(clone.innerText || clone.textContent, "प्रश्न व उत्तर", btn);
    };
    qEl.appendChild(btn);
  });

  // 3. Add 🔊 सुनें to every Practical Copy sheet
  el.querySelectorAll(".copy-sheet").forEach(sheet => {
    const h2 = sheet.querySelector("h2, h3");
    if (!h2 || h2.querySelector(".mini-speak-btn")) return;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "mini-speak-btn";
    btn.textContent = "🔊 सुनें";
    btn.onclick = function(ev) {
      ev.stopPropagation();
      const clone = sheet.cloneNode(true);
      clone.querySelectorAll("button, .bi-en, .eng-hi-sub, svg").forEach(n => n.remove());
      speakTextUniversal(clone.innerText || clone.textContent, h2.textContent.replace("🔊 सुनें", "").trim(), btn);
    };
    h2.appendChild(btn);
  });
}



/* ================= V16 ENGINE: DEEP NATURAL VOICE TUNING + AUTO BEST NEURAL VOICE SELECTOR ================= */
let cachedVoices = [];
const VOICE_TONE_PRESETS = {
  natural: { pitch: 1.00, rateMul: 1.00, label: "साफ प्राकृतिक" },
  soft:    { pitch: 0.95, rateMul: 0.95, label: "शांत व सौम्य" },
  clear:   { pitch: 1.05, rateMul: 1.04, label: "स्पष्ट" }
};

function loadSmartVoices() {
  try {
    if ("speechSynthesis" in window) {
      const list = window.speechSynthesis.getVoices();
      if (list && list.length) cachedVoices = list;
    }
  } catch (e) {}
}

if ("speechSynthesis" in window) {
  loadSmartVoices();
  try {
    window.speechSynthesis.onvoiceschanged = loadSmartVoices;
  } catch (e) {}
}

function pickBestNaturalVoice(langCode) {
  if (!cachedVoices.length) loadSmartVoices();
  if (!cachedVoices.length) return null;
  const targetPrefix = (langCode || "hi-IN").toLowerCase().slice(0, 2);
  const candidates = cachedVoices.filter(v => (v.lang || "").toLowerCase().startsWith(targetPrefix));
  if (!candidates.length) return null;

  // Rank highest-quality human-like / neural / Google / Microsoft voices first
  const scoreVoice = (v) => {
    const n = (v.name || "").toLowerCase();
    const l = (v.lang || "").toLowerCase();
    let s = 0;
    if (l === (langCode || "hi-IN").toLowerCase()) s += 30;
    if (n.includes("natural") || n.includes("neural") || n.includes("wavenet")) s += 50;
    if (n.includes("madhur") || n.includes("swara") || n.includes("heera") || n.includes("hemant")) s += 40;
    if (n.includes("google")) s += 35;
    if (n.includes("online") || n.includes("network")) s += 20;
    if (n.includes("male") || n.includes("deep")) s += 10;
    if (n.includes("espeak") || n.includes("compact")) s -= 30;
    return s;
  };

  candidates.sort((a, b) => scoreVoice(b) - scoreVoice(a));
  return candidates[0];
}

function setSpeakTone(toneKey) {
  if (!VOICE_TONE_PRESETS[toneKey]) toneKey = "natural";
  state.voiceTone = toneKey;
  saveState();
}

function syncVoiceToneUI() {
  const sel = document.getElementById("speakToneSel");
  if (sel) sel.value = (state.voiceTone && VOICE_TONE_PRESETS[state.voiceTone]) ? state.voiceTone : "natural";
}

function applySmartVoiceSettings(utterance, langCode) {
  const toneKey = (state && state.voiceTone && VOICE_TONE_PRESETS[state.voiceTone]) ? state.voiceTone : "natural";
  const preset = VOICE_TONE_PRESETS[toneKey];
  const bestVoice = pickBestNaturalVoice(langCode);
  if (bestVoice) utterance.voice = bestVoice;
  utterance.lang = bestVoice ? bestVoice.lang : (langCode || "hi-IN");
  utterance.pitch = preset.pitch;
  utterance.rate = Math.max(0.7, Math.min(1.35, univSpeakRate * preset.rateMul));
}



/* ================= OPTIONAL 4-DIGIT STUDENT PIN APP LOCK ================= */
function ensureAppLockState() {
  if (!state.appLock) state.appLock = { enabled: false, pin: "" };
  return state.appLock;
}

function enableStudentAppLock() {
  const inp = document.getElementById("newPinInp");
  const msg = document.getElementById("pinSetMsg");
  const pin = (inp ? inp.value : "").replace(/\D/g, "");
  if (pin.length !== 4) {
    if (msg) { msg.style.color = "#fca5a5"; msg.textContent = "कृपया ठीक 4 अंकों का नंबर (जैसे: 1234) डालें।"; }
    return;
  }
  const al = ensureAppLockState();
  al.enabled = true;
  al.pin = pin;
  saveState();
  renderApp();
  const msg2 = document.getElementById("pinSetMsg");
  if (msg2) { msg2.style.color = "#6ee7b7"; msg2.textContent = "✅ ऐप लॉक चालू हो गया! अब अगली बार ऐप खोलने पर आपका 4-अंक PIN पूछेगा।"; }
}

function disableStudentAppLock() {
  const al = ensureAppLockState();
  al.enabled = false;
  al.pin = "";
  saveState();
  renderApp();
}

function lockAppNow() {
  const al = ensureAppLockState();
  if (!al.enabled || !al.pin) return;
  const ov = document.getElementById("pinLockOverlay");
  const inp = document.getElementById("pinUnlockInput");
  const err = document.getElementById("pinUnlockErr");
  if (inp) inp.value = "";
  if (err) err.textContent = "";
  if (ov) ov.classList.add("open");
  setTimeout(() => { if (inp) inp.focus(); }, 100);
}

function verifyStudentPin() {
  const al = ensureAppLockState();
  const inp = document.getElementById("pinUnlockInput");
  const err = document.getElementById("pinUnlockErr");
  const val = (inp ? inp.value : "").trim();
  if (val === al.pin) {
    const ov = document.getElementById("pinLockOverlay");
    if (ov) ov.classList.remove("open");
    if (inp) inp.value = "";
    if (err) err.textContent = "";
  } else {
    if (err) err.textContent = "❌ गलत PIN! कृपया सही 4 अंकों का PIN डालें।";
    if (inp) { inp.value = ""; inp.focus(); }
  }
}

function resetForgottenPin() {
  if (confirm("क्या आप सचमुच अपना ऐप लॉक PIN हटाना चाहती हैं? (आपका कोई भी पढ़ाई डेटा डिलीट नहीं होगा)")) {
    const al = ensureAppLockState();
    al.enabled = false;
    al.pin = "";
    saveState();
    const ov = document.getElementById("pinLockOverlay");
    if (ov) ov.classList.remove("open");
    renderApp();
  }
}



const DEFAULT_SUBJECT_TIME_SLOTS = [
  { time: "05:30", sub: "भूगोल (Geography)", tip: "मानचित्र, परिभाषाएँ व 4-अंक वाले उत्तर समझें" },
  { time: "07:00", sub: "अंग्रेज़ी (English)", tip: "Central Idea, Grammar व पाठ का भाव समझें" },
  { time: "16:30", sub: "इतिहास व राजनीति शास्त्र", tip: "सन्/घटनाएँ, अंतर तालिका व पॉइंट्स लिखें" },
  { time: "18:00", sub: "हिन्दी (Hindi)", tip: "काव्य/गद्य भाव, पत्र, निबंध व व्याकरण अभ्यास" },
  { time: "19:30", sub: "28-अंक रिवीजन टेस्ट", tip: "लॉक मोड में टेस्ट दें व गलत प्रश्नों को सुधारें" }
];

function ensureDailySubjectPlan() {
  if (!state.dailySubjectPlan) {
    state.dailySubjectPlan = { enabled: false, slots: JSON.parse(JSON.stringify(DEFAULT_SUBJECT_TIME_SLOTS)) };
  }
  if (!Array.isArray(state.dailySubjectPlan.slots) || !state.dailySubjectPlan.slots.length) {
    state.dailySubjectPlan.slots = JSON.parse(JSON.stringify(DEFAULT_SUBJECT_TIME_SLOTS));
  }
  return state.dailySubjectPlan;
}

function toggleDailySubjectPlan(onOff) {
  const sp = ensureDailySubjectPlan();
  sp.enabled = !!onOff;
  saveState();
  renderApp();
}

function updateSubjectSlotTime(idx, val) {
  const sp = ensureDailySubjectPlan();
  if (sp.slots[idx] && val) {
    sp.slots[idx].time = val;
    saveState();
  }
}

function updateSubjectSlotName(idx, val) {
  const sp = ensureDailySubjectPlan();
  if (sp.slots[idx]) {
    sp.slots[idx].sub = val;
    saveState();
  }
}

function renderDailySubjectPlanCard() {
  const sp = ensureDailySubjectPlan();
  return `
    <div class="card mt-12" style="border-color:rgba(56,189,248,0.55);">
      <div class="flex-between mb-12">
        <div>
          <div class="card-title" style="color:#7dd3fc;">📚 वैकल्पिक विषय-समय टाइमटेबल (दिन में किस समय कौन-सा विषय पढ़ें)</div>
          <div class="card-desc">यह आपकी सुविधा के लिए है — चाहें तो चालू करें, चाहें तो बंद रखें या समय/विषय खुद बदलें।</div>
        </div>
        <button type="button" class="btn ${sp.enabled ? 'btn-green' : ''}" onclick="toggleDailySubjectPlan(!state.dailySubjectPlan.enabled)">
          ${sp.enabled ? '✅ टाइमटेबल चालू है' : '⬜ टाइमटेबल बंद है'}
        </button>
      </div>
      ${sp.slots.map((s, idx) => `
        <div class="subj-slot-row">
          <div class="flex-between">
            <div class="flex-row" style="flex:1;">
              <input type="time" class="input-field" style="width:126px;padding:6px 8px;" value="${esc(s.time)}" onchange="updateSubjectSlotTime(${idx}, this.value)">
              <input type="text" class="input-field" style="max-width:250px;padding:6px 10px;font-weight:700;" value="${esc(s.sub)}" onchange="updateSubjectSlotName(${idx}, this.value)">
            </div>
            <span style="font-size:12.5px;color:#cbd5e1;">💡 ${esc(s.tip)}</span>
          </div>
        </div>
      `).join("")}
    </div>
  `;
}



/* ================= PERSONAL DETAILS HIDE / PRIVACY MODE ================= */
function isPersonalHidden() {
  return !!(typeof state !== "undefined" && state && state.privacyHidePersonal === true);
}

function maskPersonalText(val, fallbackLabel) {
  if (!val) return "";
  if (isPersonalHidden()) return fallbackLabel || "🔒 छिपाया गया";
  return val;
}

function togglePrivacyHidePersonal() {
  if (!state) return;
  state.privacyHidePersonal = !isPersonalHidden();
  saveState();
  renderApp();
}



/* ================= BIRTHDAY WELCOME CARD ENGINE (DOB: 12 SEPTEMBER) ================= */
let bdayShownThisSession = false;

function isStudentBirthdayToday() {
  const dobStr = (state && state.profile && state.profile.dob) ? String(state.profile.dob).trim() : "";
  if (!dobStr) return false;
  const parts = dobStr.split("-");
  if (parts.length !== 3) return false;
  const m = parseInt(parts[1], 10);
  const d = parseInt(parts[2], 10);
  const now = new Date();
  return (now.getMonth() + 1 === m && now.getDate() === d);
}

function openBirthdayWelcomeCard(forceShow) {
  const modal = document.getElementById("bdayModal");
  const titleEl = document.getElementById("bdayGreetingTitle");
  if (!modal) return;
  const stuName = (state && state.profile && state.profile.name) ? state.profile.name : "विद्यार्थी";
  if (titleEl) titleEl.textContent = "🎂 शुभ जन्मदिन, " + stuName + "!";
  if (!forceShow && bdayShownThisSession) return;
  bdayShownThisSession = true;
  modal.classList.add("open");
}

function closeBirthdayModal() {
  const modal = document.getElementById("bdayModal");
  if (modal) modal.classList.remove("open");
}

function speakBirthdayWish() {
  const stuName = (state && state.profile && state.profile.name) ? state.profile.name : "विद्यार्थी";
  const wishText = "जन्मदिन की बहुत-बहुत बधाई, " + stuName + "! आपका नया साल खुशियों, अच्छे स्वास्थ्य, शांत मन और पढ़ाई में शानदार सफलता से भरा रहे। आप जो भी लक्ष्य चुनें, उसमें आगे बढ़ें।";
  speakTextUniversal(wishText, "जन्मदिन की शुभकामना", null);
}

function checkAndTriggerBirthdayWelcome() {
  if (isStudentBirthdayToday()) {
    setTimeout(() => openBirthdayWelcomeCard(false), 700);
  }
}



/* ================= VARSHIK PARIKSHA (30/60-DAY FULL BOOK REVISION & TWISTED BOARD TEST SYSTEM) ================= */
/* VARSHIK_EXTRA_BANKS loaded from data/exams_data.js */

const VARSHIK_SUBJECTS = [
  { id: "geo",  name: "भूगोल (Geography)",         short: "भूगोल",   icon: "🌍", totalMarks: 70, objMarks: 28, subjMarks: 42, practical: 30 },
  { id: "hist", name: "इतिहास (History)",          short: "इतिहास",  icon: "🏛️", totalMarks: 80, objMarks: 32, subjMarks: 48, practical: 20 },
  { id: "pol",  name: "राजनीति विज्ञान (Pol Sci)", short: "राजनीति", icon: "⚖️", totalMarks: 80, objMarks: 32, subjMarks: 48, practical: 20 },
  { id: "hin",  name: "हिंदी (Hindi)",             short: "हिंदी",   icon: "📖", totalMarks: 80, objMarks: 32, subjMarks: 48, practical: 20 },
  { id: "eng",  name: "अंग्रेज़ी (English)",        short: "अंग्रेज़ी", icon: "🔤", totalMarks: 80, objMarks: 32, subjMarks: 48, practical: 20 }
];

let vpUI = {
  tab: "autovoice",     // "autovoice" | "plan" | "drill" | "fullpaper" | "custom" | "report"
  planFilterSub: "all", // "all" | "geo" | "hist" | "pol" | "hin" | "eng"
  drillSub: "geo",
  customSub: "geo",
  customChaps: []
};
let vpActiveRev = null;
let vpActiveTest = null;
let vpTimerHandle = null;

function ensureVarshikState() {
  if (!state.varshik) {
    state.varshik = {
      planDays: 30,
      revDone: {},
      dayTestDone: {},
      fullPaperHistory: [],
      twistSeed: 1
    };
  }
  if (!state.varshik.planDays) state.varshik.planDays = 30;
  if (!state.varshik.revDone) state.varshik.revDone = {};
  if (!state.varshik.dayTestDone) state.varshik.dayTestDone = {};
  if (!state.varshik.fullPaperHistory) state.varshik.fullPaperHistory = [];
  if (!state.varshik.twistSeed) state.varshik.twistSeed = 1;
  return state.varshik;
}

// Build unified catalog of ALL 57 chapters across all 5 subjects directly from APP_DATA + VARSHIK_EXTRA_BANKS
function cleanVarshikMatchLeft(rawQ) {
  let s = String(rawQ || "").trim();
  s = s.replace(/\([^)]*\/[^)]*\)/g, ""); // remove inline option lists like (A / B / C)
  s = s.replace(/^निम्नलिखित में से\s*/g, "").replace(/^निम्न में से\s*/g, "");
  s = s.replace(/(किसे कहा जाता है|किसे कहते हैं|किसे माना जाता है|किसने प्रस्तुत की|किसने किया|किसने की थी|किसने की|किसने लिखा|किसने दी|किस देश में है|किस राज्य में है|किस राज्य में होता है|किस राज्य में|किस महाद्वीप में है|किस नगर में है|किस स्थान पर स्थित है|कहाँ स्थित है|कहाँ है|कहाँ से कहाँ तक चली थी|कहाँ खुली|कब हुई थी|कब हुआ था|कब हुई|कब बना|कब शुरू हुआ|कब लागू हुआ|कौन-सा है|कौन-सी है|कौन-से हैं|कौन हैं|कौन था|कौन थे|क्या कहा जाता है|क्या कहलाता है|क्या कहलाती है|क्या कहते हैं|क्या है|क्या था|क्या होगा|कितना था|कितनी होती है|कितने वर्गों में बाँटा है|क्यों है|किससे संबंधित है|किसके बीच होता है|किस प्रकार का है|किस प्रकार का उद्योग है|किस प्रकार के पत्तन हैं|किस नाम से जाना जाता था|किस बैराज से निकाली गई है|किस वर्ष प्रस्तुत किया|किस वर्ष हुई थी|किस वर्ष प्रकाशित हुई|किन दो सागरों को जोड़ती है|किन दो महासागरों को जोड़ती है|किन दो स्थानों को जोड़ता है|किन दो सिरों को जोड़ता है|किन दो शहरों को जोड़ता है|किस खनिज के लिए प्रसिद्ध है|किस इकाई में मापा जाता है|किसके सहयोग से स्थापित किया गया|किसके सहयोग से स्थापित हुआ)[?？।\s]*$/g, "");
  s = s.replace(/[?？]+$/g, "").replace(/\s+/g, " ").trim();
  if (s.length > 54) s = s.slice(0, 52).trim() + "…";
  return s || String(rawQ || "").slice(0, 46);
}

function getVarshikCatalog() {
  const catalog = [];
  // 1. Geography (28 chapters: a=10, b=12, c=6)
  ["a", "b", "c"].forEach(pid => {
    const part = APP_DATA.geo[pid];
    const partShort = pid === "a" ? "खण्ड अ" : (pid === "b" ? "खण्ड ब" : "खण्ड स (प्रैक्टिकल)");
    part.chapters.forEach((ch, idx) => {
      const facts = [];
      (ch.objectives || []).forEach(o => {
        const cleanLeft = cleanVarshikMatchLeft(o.q);
        facts.push({
          term: cleanLeft,
          matchLeft: cleanLeft,
          matchRight: o.a,
          ans: o.a,
          q: o.q,
          stmt: cleanLeft + " — " + o.a + "।"
        });
      });
      (ch.definitions || []).forEach(d => {
        const shortMean = String(d.meaning || "").trim();
        facts.push({
          term: d.term,
          matchLeft: d.term,
          matchRight: shortMean.length > 78 ? (shortMean.slice(0, 75) + "...") : shortMean,
          ans: d.term,
          q: "किसे कहते हैं: '" + shortMean + "'?",
          stmt: d.term + " का अर्थ है: " + shortMean
        });
      });
      const qas = (ch.qa || []).map(x => ({ marks: x.marks || 3, q: x.q, a: x.a }));
      if (ch.diff && ch.diff.rows && ch.diff.rows.length) {
        const diffAns = ch.diff.rows.map((r, i) => (i + 1) + ". " + r.join(" — ")).join("\n");
        qas.push({ marks: 3, q: ch.diff.title + " में प्रमुख अंतर लिखिए।", a: diffAns });
      }
      catalog.push({
        uid: "geo_" + pid + "_" + idx,
        subId: "geo",
        subName: "भूगोल",
        partLabel: partShort,
        chapNo: ch.no || (idx + 1),
        title: partShort + " • अध्याय " + (ch.no || (idx + 1)) + ": " + ch.title,
        shortTitle: ch.title,
        paragraphs: (ch.paragraphs || []).map(p => ({ heading: p.heading, text: p.text })),
        definitions: ch.definitions || [],
        facts: facts,
        qas: qas,
        diff: ch.diff || null,
        map: ch.map || []
      });
    });
  });

  // 2. Other 4 Subjects (Hist 9, Pol 7, Hin 7, Eng 6)
  (APP_DATA.other_subjects || []).forEach(sub => {
    const bank = VARSHIK_EXTRA_BANKS[sub.id] || {};
    const cFacts = bank.chapterFacts || [];
    const extraQas = bank.extraSubjective || [];
    (sub.chapters || []).forEach((ch, idx) => {
      const facts = (cFacts[idx] || []).slice();
      const qas = [];
      (ch.qa || []).forEach(x => {
        qas.push({ marks: x.marks || 4, q: x.q, a: x.a });
      });
      extraQas.filter(e => e.ch === idx).forEach(e => {
        qas.push({ marks: e.marks || 3, q: e.q, a: e.a });
      });
      catalog.push({
        uid: sub.id + "_" + idx,
        subId: sub.id,
        subName: (VARSHIK_SUBJECTS.find(s => s.id === sub.id) || { short: sub.name }).short,
        partLabel: sub.name,
        chapNo: idx + 1,
        title: ch.title,
        shortTitle: ch.title,
        paragraphs: [{ heading: ch.title, text: ch.para || "" }],
        definitions: [],
        facts: facts,
        qas: qas,
        diff: null,
        map: []
      });
    });
  });
  return catalog;
}

// Seeded PRNG so Re-Twist produces genuinely different orders/formats every click
function vpRandFactory(seed) {
  let s = (seed * 9301 + 49297) % 233280;
  return function() {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

function vpShuffle(arr, rng) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Build 30-Day or 60-Day complete schedule covering ALL 57 chapters across all 5 subjects!
function buildVarshikSchedule(planDays) {
  const catalog = getVarshikCatalog();
  const bySub = { geo: [], hist: [], pol: [], hin: [], eng: [] };
  catalog.forEach(c => { if (bySub[c.subId]) bySub[c.subId].push(c); });

  // Interleave subjects in balanced order so all 5 books advance together
  const interleaved = [];
  const queues = [bySub.geo.slice(), bySub.hist.slice(), bySub.pol.slice(), bySub.hin.slice(), bySub.eng.slice()];
  // Geo has 28 chapters (~3x others), so take 2 Geo per round + 1 each of Hist, Pol, Hin, Eng
  while (queues.some(q => q.length > 0)) {
    if (queues[0].length) interleaved.push(queues[0].shift());
    if (queues[0].length) interleaved.push(queues[0].shift());
    if (queues[1].length) interleaved.push(queues[1].shift());
    if (queues[2].length) interleaved.push(queues[2].shift());
    if (queues[3].length) interleaved.push(queues[3].shift());
    if (queues[4].length) interleaved.push(queues[4].shift());
  }

  const days = [];
  if (planDays === 30) {
    // Days 1..25 cover ALL 57 chapters (2 to 3 chapters/day)
    const studyDays = 25;
    let cursor = 0;
    for (let d = 1; d <= studyDays; d++) {
      const remainingCh = interleaved.length - cursor;
      const remainingDays = studyDays - d + 1;
      const take = Math.ceil(remainingCh / remainingDays);
      const chaps = interleaved.slice(cursor, cursor + take);
      cursor += take;
      const subs = Array.from(new Set(chaps.map(c => c.subId)));
      days.push({
        day: d,
        type: "study",
        title: "दिन " + d + " — पाठ रिवीज़न व घुमा-फिरा टेस्ट",
        subIds: subs,
        chapters: chaps
      });
    }
    // Days 26..30: 5 Full Annual Board Papers (70/80 Marks)
    VARSHIK_SUBJECTS.forEach((s, i) => {
      days.push({
        day: 26 + i,
        type: "fullpaper",
        subId: s.id,
        subIds: [s.id],
        title: "दिन " + (26 + i) + " — पूर्ण वार्षिक बोर्ड पेपर: " + s.name + " (" + s.totalMarks + " अंक)",
        chapters: bySub[s.id]
      });
    });
  } else {
    // 60-Day Plan:
    // Days 1..50: 45 Study Days (covering all 57 chapters comfortably, 1-2/day) + 5 Mega Weekly Revision Days (every 10th day)
    let cursor = 0;
    const studyDaySlots = [];
    for (let d = 1; d <= 50; d++) {
      if (d % 10 !== 0) studyDaySlots.push(d);
    }
    const totalStudySlots = studyDaySlots.length; // 45
    let usedStudyCount = 0;
    let recentChaps = [];

    for (let d = 1; d <= 50; d++) {
      if (d % 10 === 0) {
        const reviewSet = recentChaps.slice(-10);
        days.push({
          day: d,
          type: "mega_rev",
          title: "दिन " + d + " — साप्ताहिक महा-रिवीज़न टेस्ट (पिछले 9 दिनों के सभी पाठ)",
          subIds: Array.from(new Set(reviewSet.map(c => c.subId))),
          chapters: reviewSet
        });
      } else {
        const remCh = interleaved.length - cursor;
        const remSlots = totalStudySlots - usedStudyCount;
        const take = Math.max(1, Math.ceil(remCh / remSlots));
        const chaps = interleaved.slice(cursor, cursor + take);
        cursor += take;
        usedStudyCount++;
        recentChaps = recentChaps.concat(chaps);
        days.push({
          day: d,
          type: "study",
          title: "दिन " + d + " — गहन पाठ रिवीज़न व टेस्ट",
          subIds: Array.from(new Set(chaps.map(c => c.subId))),
          chapters: chaps
        });
      }
    }
    // Days 51..55: Subject-wise Full Book Mega Revision
    VARSHIK_SUBJECTS.forEach((s, i) => {
      days.push({
        day: 51 + i,
        type: "book_rev",
        subId: s.id,
        subIds: [s.id],
        title: "दिन " + (51 + i) + " — संपूर्ण पुस्तक महा-रिवीज़न: " + s.name,
        chapters: bySub[s.id]
      });
    });
    // Days 56..60: All 5 Full Annual Board Papers (70/80 Marks)
    VARSHIK_SUBJECTS.forEach((s, i) => {
      days.push({
        day: 56 + i,
        type: "fullpaper",
        subId: s.id,
        subIds: [s.id],
        title: "दिन " + (56 + i) + " — पूर्ण वार्षिक बोर्ड पेपर: " + s.name + " (" + s.totalMarks + " अंक)",
        chapters: bySub[s.id]
      });
    });
  }
  return days;
}

// ================= TWISTED BOARD PAPER GENERATOR (100% TEXTBOOK-ONLY) =================
function generateTwistedBoardPaper(options) {
  // options: { mode: "day"|"fullpaper"|"custom", title, subId, chapters, seed, dayKey }
  const catalog = getVarshikCatalog();
  const rng = vpRandFactory(options.seed || 1);
  const selectedChaps = options.chapters && options.chapters.length ? options.chapters : catalog.slice(0, 3);
  const primarySubId = options.subId || (selectedChaps[0] ? selectedChaps[0].subId : "geo");
  const subMeta = VARSHIK_SUBJECTS.find(s => s.id === primarySubId) || VARSHIK_SUBJECTS[0];

  // Collect facts ONLY from selected chapters (100% textbook-grounded!)
  let chFacts = [];
  selectedChaps.forEach(ch => {
    (ch.facts || []).forEach(f => {
      chFacts.push(Object.assign({ chapTitle: ch.shortTitle, subId: ch.subId }, f));
    });
  });

  // Distractor pool from the SAME subject(s) so distractors are realistic & syllabus-safe
  const allowedSubs = new Set(selectedChaps.map(c => c.subId));
  const distractorPool = [];
  catalog.filter(c => allowedSubs.has(c.subId)).forEach(c => {
    (c.facts || []).forEach(f => {
      if (f.ans && f.ans.length <= 45) distractorPool.push(f.ans);
    });
  });
  const uniqueDistractors = Array.from(new Set(distractorPool));

  const shuffledFacts = vpShuffle(chFacts, rng);
  // Target counts based on mode:
  // Full paper: Geo = 28 obj (6+6+6+5+5) + 42 subj = 70 marks | Others = 32 obj (7+6+6+7+6) + 48 subj = 80 marks
  // Daily/Custom test: crisp complete 5-format + subjective paper (all 5 objective types + 2/3/4 mark Q&As)
  const isFull = (options.mode === "fullpaper");
  const isGeo = (primarySubId === "geo");
  const counts = isFull
    ? (isGeo
        ? { mcq: 6, blank: 6, tf: 6, match: 5, oneword: 5, q2: 6, q3: 4, q4: 3, mapOrSpec: 6 }
        : { mcq: 7, blank: 6, tf: 6, match: 7, oneword: 6, q2: 7, q3: 4, q4: 3, mapOrSpec: 10 })
    : { mcq: 4, blank: 4, tf: 4, match: 4, oneword: 4, q2: 2, q3: 2, q4: 1, mapOrSpec: 1 };

  // Helper to cycle through shuffledFacts if fewer facts exist (still twisting formats!)
  let fCursor = 0;
  function nextFact() {
    if (!shuffledFacts.length) return null;
    const item = shuffledFacts[fCursor % shuffledFacts.length];
    fCursor++;
    return item;
  }

  function pickDistractors(correctAns, n) {
    const pool = vpShuffle(uniqueDistractors.filter(d => d !== correctAns), rng);
    const out = pool.slice(0, n);
    while (out.length < n) out.push("इनमें से कोई नहीं (" + (out.length + 1) + ")");
    return out;
  }

  // 1. सही विकल्प चुनिए (MCQ)
  const mcqs = [];
  for (let i = 0; i < counts.mcq; i++) {
    const f = nextFact();
    if (!f) break;
    const dist = pickDistractors(f.ans, 3);
    const opts = vpShuffle([f.ans, ...dist], rng);
    mcqs.push({
      id: "mcq_" + i,
      q: f.q,
      chap: f.chapTitle,
      opts: opts,
      ansIdx: opts.indexOf(f.ans),
      ansText: f.ans
    });
  }

  // 2. रिक्त स्थान की पूर्ति कीजिए (Fill in the Blanks)
  const blanks = [];
  for (let i = 0; i < counts.blank; i++) {
    const f = nextFact();
    if (!f) break;
    let prompt = f.stmt || f.q;
    if (prompt.includes(f.ans)) {
      prompt = prompt.replace(f.ans, "____________");
    } else {
      prompt = f.q.replace(/[?？]+$/, "") + " : ____________";
    }
    const chips = vpShuffle([f.ans, ...pickDistractors(f.ans, 3)], rng);
    blanks.push({
      id: "blk_" + i,
      prompt: prompt,
      chap: f.chapTitle,
      chips: chips,
      ansText: f.ans
    });
  }

  // 3. सत्य / असत्य लिखिए (True / False — smart twisting!)
  const tfs = [];
  for (let i = 0; i < counts.tf; i++) {
    const f = nextFact();
    if (!f) break;
    const makeTrue = (i % 2 === 0) ? (rng() > 0.35) : (rng() > 0.65);
    let statement = "";
    let reason = "";
    if (makeTrue) {
      statement = (f.stmt && f.stmt.length > 12) ? f.stmt : (f.term + " का सही संबंध '" + f.ans + "' से है।");
      reason = "यह कथन सत्य है (" + f.chapTitle + ")।";
    } else {
      const fake = pickDistractors(f.ans, 1)[0];
      if (f.stmt && f.stmt.includes(f.ans)) {
        statement = f.stmt.replace(f.ans, fake);
      } else {
        statement = f.q.replace(/[?？]+$/, "") + " — इसका सही उत्तर '" + fake + "' है।";
      }
      reason = "असत्य! सही उत्तर '" + f.ans + "' है (" + f.chapTitle + ")।";
    }
    tfs.push({
      id: "tf_" + i,
      statement: statement,
      chap: f.chapTitle,
      isTrue: makeTrue,
      reason: reason
    });
  }

  // 4. सही जोड़ी बनाइए (Match the Columns)
  const matchPairs = [];
  const usedLeft = new Set();
  const usedRight = new Set();
  for (let i = 0; i < Math.max(shuffledFacts.length, counts.match * 4) && matchPairs.length < counts.match; i++) {
    const f = nextFact();
    if (!f) break;
    const leftTxt = cleanVarshikMatchLeft(f.matchLeft || f.term || f.q);
    const rightTxt = String(f.matchRight || f.ans || "").trim();
    if (!leftTxt || !rightTxt) continue;
    if (normHinEng(leftTxt) === normHinEng(rightTxt)) continue;
    if (usedLeft.has(leftTxt) || usedRight.has(rightTxt)) continue;
    usedLeft.add(leftTxt);
    usedRight.add(rightTxt);
    matchPairs.push({
      id: "m_" + matchPairs.length,
      left: leftTxt,
      right: rightTxt,
      chap: f.chapTitle
    });
  }
  const matchRightOptions = vpShuffle(matchPairs.map(p => p.right), rng);

  // 5. एक शब्द या एक वाक्य में उत्तर दीजिए (One Word / Sentence)
  const onewords = [];
  for (let i = 0; i < counts.oneword; i++) {
    const f = nextFact();
    if (!f) break;
    onewords.push({
      id: "ow_" + i,
      q: f.q,
      chap: f.chapTitle,
      ansText: f.ans
    });
  }

  // Subjective Q&As (2, 3, 4 marks) strictly from selected chapters!
  let pool2 = [], pool3 = [], pool4 = [];
  selectedChaps.forEach(ch => {
    (ch.qas || []).forEach(q => {
      const obj = { marks: q.marks || 3, q: q.q, a: q.a, chap: ch.shortTitle };
      if (obj.marks <= 2) pool2.push(obj);
      else if (obj.marks === 3) pool3.push(obj);
      else pool4.push(obj);
    });
    (ch.definitions || []).forEach(d => {
      pool2.push({ marks: 2, q: "'" + d.term + "' को परिभाषित कीजिए।", a: d.term + ": " + d.meaning, chap: ch.shortTitle });
    });
  });

  // If any mark bucket is short in a single-day slice, borrow from same subject's other chapters ONLY if fullpaper, else adapt from chapter QAs
  const allSubjPool = vpShuffle([...pool2, ...pool3, ...pool4], rng);
  function pickSubjective(bucket, wantCount, targetMarks) {
    let src = vpShuffle(bucket, rng);
    if (src.length < wantCount * 2) {
      // supplement with other QAs from the same selected chapters
      src = src.concat(allSubjPool.filter(x => !src.includes(x)));
    }
    const out = [];
    for (let i = 0; i < wantCount && src.length; i++) {
      const mainQ = src[(i * 2) % src.length];
      const orQ = src.length > 1 ? src[(i * 2 + 1) % src.length] : null;
      out.push({
        id: "sq_" + targetMarks + "_" + i,
        marks: targetMarks,
        main: mainQ,
        orItem: (orQ && orQ.q !== mainQ.q) ? orQ : null
      });
    }
    return out;
  }

  const subj2 = pickSubjective(pool2, counts.q2, 2);
  const subj3 = pickSubjective(pool3, counts.q3, 3);
  const subj4 = pickSubjective(pool4, counts.q4, 4);

  // Special / Map Section (Geography map / History map / Hindi unseen-vyakhya-parichay-letter-essay / English passage-grammar-writing / Pol Sci orgs)
  let specialItems = [];
  if (primarySubId === "geo") {
    const mapPool = [];
    selectedChaps.forEach(ch => {
      (ch.map || []).forEach(m => mapPool.push({ place: m, chap: ch.shortTitle }));
    });
    const pickedMaps = vpShuffle(mapPool, rng).slice(0, isFull ? 5 : 4);
    if (pickedMaps.length) {
      specialItems.push({
        id: "sp_geo_map",
        tag: "मानचित्र कार्य (भूगोल)",
        marks: isFull ? 5 : 4,
        q: "भारत / विश्व के रेखा-मानचित्र में निम्नलिखित महत्वपूर्ण स्थानों को दर्शाइए:\n" + pickedMaps.map((m, i) => (i + 1) + ". " + m.place).join("\n"),
        a: "मानचित्र जाँच सूची:\n" + pickedMaps.map((m, i) => (i + 1) + ". " + m.place + " (पाठ: " + m.chap + ")").join("\n") + "\n💡 अभ्यास के लिए ऐप के '🗺️ चित्र व मानचित्र एटलस' सेक्शन में स्थान देखें।"
      });
    }
  } else {
    const extraBank = VARSHIK_EXTRA_BANKS[primarySubId];
    if (extraBank && extraBank.specialSection) {
      const sp = extraBank.specialSection;
      if (sp.type === "map") {
        const pickM = vpShuffle(sp.items, rng).slice(0, 4);
        specialItems.push({
          id: "sp_hist_map",
          tag: sp.title,
          marks: 4,
          q: "भारत के मानचित्र पर निम्नलिखित ऐतिहासिक स्थलों को दर्शाइए:\n" + pickM.map((m, i) => (i + 1) + ". " + m.place).join("\n"),
          a: pickM.map((m, i) => (i + 1) + ". " + m.place + " — " + m.hint).join("\n")
        });
      } else {
        const takeSp = isFull ? sp.items : sp.items.slice(0, 2);
        takeSp.forEach((it, idx) => {
          specialItems.push({
            id: "sp_item_" + idx,
            tag: it.tag || sp.title,
            marks: isFull ? (idx === 0 ? 3 : (idx === 1 ? 3 : 4)) : 4,
            q: it.q,
            a: it.a
          });
        });
      }
    }
  }

  const objTotal = mcqs.length + blanks.length + tfs.length + matchPairs.length + onewords.length;
  const subjTotal =
    subj2.reduce((a, b) => a + b.marks, 0) +
    subj3.reduce((a, b) => a + b.marks, 0) +
    subj4.reduce((a, b) => a + b.marks, 0) +
    specialItems.reduce((a, b) => a + b.marks, 0);

  return {
    mode: options.mode,
    dayKey: options.dayKey || "",
    title: options.title || (subMeta.name + " — वार्षिक बोर्ड टेस्ट"),
    subId: primarySubId,
    subName: subMeta.name,
    seed: options.seed || 1,
    chapters: selectedChaps,
    mcqs, blanks, tfs, matchPairs, matchRightOptions, onewords,
    subj2, subj3, subj4, specialItems,
    objTotal,
    subjTotal,
    grandTotal: objTotal + subjTotal,
    ans: { mcq: {}, blank: {}, tf: {}, match: {}, oneword: {}, subjSelf: {}, subjText: {} },
    submitted: false,
    secondsLeft: isFull ? (180 * 60) : (35 * 60),
    result: null
  };
}

function stopVpTimer() {
  if (vpTimerHandle) { clearInterval(vpTimerHandle); vpTimerHandle = null; }
}

function startVpTimer() {
  stopVpTimer();
  vpTimerHandle = setInterval(() => {
    if (!vpActiveTest || vpActiveTest.submitted) { stopVpTimer(); return; }
    if (vpActiveTest.secondsLeft > 0) {
      vpActiveTest.secondsLeft--;
      const el = document.getElementById("vpTimerPill");
      if (el) el.textContent = "⏱️ " + formatVpClock(vpActiveTest.secondsLeft);
    } else {
      stopVpTimer();
      submitVarshikTest();
    }
  }, 1000);
}

function formatVpClock(sec) {
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  const pad = n => String(n).padStart(2, "0");
  return h > 0 ? (pad(h) + ":" + pad(m) + ":" + pad(s)) : (pad(m) + ":" + pad(s));
}

// ================= LAUNCHERS =================
function setVarshikPlanDays(days) {
  const v = ensureVarshikState();
  v.planDays = days;
  saveState();
  renderApp();
}

function setVarshikTab(t) {
  vpUI.tab = t;
  renderApp();
}

function openDayRevision(planDays, dayNum) {
  const sched = buildVarshikSchedule(planDays);
  const dObj = sched.find(x => x.day === dayNum);
  if (!dObj) return;
  vpActiveRev = {
    planDays: planDays,
    day: dayNum,
    title: dObj.title,
    chapters: dObj.chapters,
    dayKey: planDays + "_" + dayNum
  };
  pushView({ view: "varshik_rev", label: "दिन " + dayNum + " रिवीज़न" });
}

function openDayTest(planDays, dayNum, forceRetwist) {
  const v = ensureVarshikState();
  if (forceRetwist) { v.twistSeed = (v.twistSeed || 1) + 7; saveState(); }
  const sched = buildVarshikSchedule(planDays);
  const dObj = sched.find(x => x.day === dayNum);
  if (!dObj) return;
  const mode = dObj.type === "fullpaper" ? "fullpaper" : "day";
  vpActiveTest = generateTwistedBoardPaper({
    mode: mode,
    title: dObj.title,
    subId: dObj.subId || (dObj.subIds && dObj.subIds[0]) || "geo",
    chapters: dObj.chapters,
    seed: (v.twistSeed || 1) * 31 + dayNum * 13,
    dayKey: planDays + "_" + dayNum
  });
  startVpTimer();
  pushView({ view: "varshik_test", label: "दिन " + dayNum + " टेस्ट" });
}

function startFullAnnualPaper(subId) {
  const v = ensureVarshikState();
  v.twistSeed = (v.twistSeed || 1) + 5;
  saveState();
  const catalog = getVarshikCatalog().filter(c => c.subId === subId);
  const subMeta = VARSHIK_SUBJECTS.find(s => s.id === subId) || VARSHIK_SUBJECTS[0];
  vpActiveTest = generateTwistedBoardPaper({
    mode: "fullpaper",
    title: "पूर्ण वार्षिक बोर्ड पेपर: " + subMeta.name + " (" + subMeta.totalMarks + " अंक)",
    subId: subId,
    chapters: catalog,
    seed: v.twistSeed * 19 + subId.charCodeAt(0),
    dayKey: "full_" + subId
  });
  startVpTimer();
  pushView({ view: "varshik_test", label: subMeta.short + " पूर्ण पेपर" });
}

function toggleCustomChap(uid) {
  const idx = vpUI.customChaps.indexOf(uid);
  if (idx >= 0) vpUI.customChaps.splice(idx, 1);
  else vpUI.customChaps.push(uid);
  renderApp();
}

function selectAllCustomChaps(subId) {
  const catalog = getVarshikCatalog().filter(c => c.subId === subId);
  vpUI.customChaps = catalog.map(c => c.uid);
  renderApp();
}

function launchCustomVarshik(kind) {
  const catalog = getVarshikCatalog();
  let chaps = catalog.filter(c => vpUI.customChaps.includes(c.uid));
  if (!chaps.length) {
    chaps = catalog.filter(c => c.subId === vpUI.customSub);
  }
  const subMeta = VARSHIK_SUBJECTS.find(s => s.id === vpUI.customSub) || VARSHIK_SUBJECTS[0];
  if (kind === "rev") {
    vpActiveRev = {
      planDays: 0,
      day: 0,
      title: subMeta.name + " — चयनित " + chaps.length + " पाठों का रिवीज़न",
      chapters: chaps,
      dayKey: "custom_" + vpUI.customSub
    };
    pushView({ view: "varshik_rev", label: subMeta.short + " रिवीज़न" });
  } else {
    const v = ensureVarshikState();
    v.twistSeed = (v.twistSeed || 1) + 11;
    saveState();
    vpActiveTest = generateTwistedBoardPaper({
      mode: chaps.length >= 6 ? "fullpaper" : "custom",
      title: subMeta.name + " — " + chaps.length + " पाठों का घुमा-फिरा बोर्ड टेस्ट",
      subId: vpUI.customSub,
      chapters: chaps,
      seed: v.twistSeed * 23,
      dayKey: "custom_" + vpUI.customSub
    });
    startVpTimer();
    pushView({ view: "varshik_test", label: subMeta.short + " घुमा-फिरा टेस्ट" });
  }
}

function retwistCurrentVpTest() {
  if (!vpActiveTest) return;
  const v = ensureVarshikState();
  v.twistSeed = (v.twistSeed || 1) + 13;
  saveState();
  const prev = vpActiveTest;
  vpActiveTest = generateTwistedBoardPaper({
    mode: prev.mode,
    title: prev.title,
    subId: prev.subId,
    chapters: prev.chapters,
    seed: v.twistSeed * 37,
    dayKey: prev.dayKey
  });
  startVpTimer();
  renderApp();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function markChapRevised(uid) {
  const v = ensureVarshikState();
  v.revDone[uid] = !v.revDone[uid];
  saveState();
  renderApp();
}

// ================= TEST INTERACTION HANDLERS =================
function vpSetMcq(qid, idx) {
  if (!vpActiveTest || vpActiveTest.submitted) return;
  vpActiveTest.ans.mcq[qid] = idx;
  renderApp();
}
function vpSetBlankIdx(qid, chipIdx) {
  if (!vpActiveTest || vpActiveTest.submitted) return;
  const qObj = (vpActiveTest.blanks || []).find(b => b.id === qid);
  if (!qObj || !qObj.chips || qObj.chips[chipIdx] === undefined) return;
  vpActiveTest.ans.blank[qid] = qObj.chips[chipIdx];
  renderApp();
}
function vpSetTf(qid, boolVal) {
  if (!vpActiveTest || vpActiveTest.submitted) return;
  vpActiveTest.ans.tf[qid] = boolVal;
  renderApp();
}
function vpSetMatchIdx(qid, optIdx) {
  if (!vpActiveTest || vpActiveTest.submitted) return;
  const val = vpActiveTest.matchRightOptions[optIdx];
  if (val === undefined) return;
  vpActiveTest.ans.match[qid] = (vpActiveTest.ans.match[qid] === val) ? "" : val;
  renderApp();
}
function vpSetOneWord(qid, val) {
  if (!vpActiveTest || vpActiveTest.submitted) return;
  vpActiveTest.ans.oneword[qid] = val;
}
function vpSetSubjText(qid, val) {
  if (!vpActiveTest) return;
  vpActiveTest.ans.subjText[qid] = val;
}
function vpSetSubjSelf(qid, marks) {
  if (!vpActiveTest) return;
  vpActiveTest.ans.subjSelf[qid] = marks;
  if (vpActiveTest.submitted) recomputeVpScores();
  renderApp();
}

function normHinEng(s) {
  return String(s || "").toLowerCase().replace(/[\s.,।()\-–—'"?!:]/g, "").trim();
}

function isOneWordMatch(userVal, correctVal) {
  const u = normHinEng(userVal);
  const c = normHinEng(correctVal);
  if (!u || u.length < 2) return false;
  if (c.includes(u) && u.length >= Math.min(3, c.length)) return true;
  if (u.includes(c) && c.length >= 2) return true;
  // Check keyword overlap
  const cWords = String(correctVal || "").toLowerCase().split(/[\s,()/—-]+/).filter(w => w.length >= 3);
  return cWords.some(w => u.includes(normHinEng(w)));
}

function recomputeVpScores() {
  const t = vpActiveTest;
  if (!t) return;
  let objGot = 0;
  let mcqGot = 0, blkGot = 0, tfGot = 0, mGot = 0, owGot = 0;
  t.mcqs.forEach(q => { if (t.ans.mcq[q.id] === q.ansIdx) { mcqGot++; objGot++; } });
  t.blanks.forEach(q => { if (normHinEng(t.ans.blank[q.id]) === normHinEng(q.ansText)) { blkGot++; objGot++; } });
  t.tfs.forEach(q => { if (t.ans.tf[q.id] === q.isTrue) { tfGot++; objGot++; } });
  t.matchPairs.forEach(q => { if (t.ans.match[q.id] === q.right) { mGot++; objGot++; } });
  t.onewords.forEach(q => { if (isOneWordMatch(t.ans.oneword[q.id], q.ansText)) { owGot++; objGot++; } });

  let subjGot = 0;
  const allSubj = [...t.subj2, ...t.subj3, ...t.subj4, ...t.specialItems];
  allSubj.forEach(q => {
    const g = Number(t.ans.subjSelf[q.id]);
    if (!isNaN(g) && g > 0) subjGot += Math.min(q.marks, g);
  });
  const totalGot = objGot + subjGot;
  const pct = t.grandTotal ? Math.round((totalGot / t.grandTotal) * 100) : 0;
  t.result = { objGot, mcqGot, blkGot, tfGot, mGot, owGot, subjGot, totalGot, pct };
}

function submitVarshikTest() {
  if (!vpActiveTest) return;
  stopVpTimer();
  vpActiveTest.submitted = true;
  recomputeVpScores();
  const v = ensureVarshikState();
  const r = vpActiveTest.result;
  const today = new Date().toLocaleDateString("hi-IN");
  if (vpActiveTest.dayKey && vpActiveTest.dayKey.includes("_") && !vpActiveTest.dayKey.startsWith("custom_") && !vpActiveTest.dayKey.startsWith("full_")) {
    v.dayTestDone[vpActiveTest.dayKey] = { score: r.totalGot, max: vpActiveTest.grandTotal, pct: r.pct, date: today };
  }
  // Mark chapters as revised too if score >= 50%
  if (r.pct >= 40) {
    (vpActiveTest.chapters || []).forEach(c => { v.revDone[c.uid] = true; });
  }
  v.fullPaperHistory.unshift({
    title: vpActiveTest.title,
    subId: vpActiveTest.subId,
    subName: vpActiveTest.subName,
    score: r.totalGot,
    max: vpActiveTest.grandTotal,
    objGot: r.objGot,
    objMax: vpActiveTest.objTotal,
    subjGot: r.subjGot,
    subjMax: vpActiveTest.subjTotal,
    pct: r.pct,
    date: today
  });
  if (v.fullPaperHistory.length > 40) v.fullPaperHistory.length = 40;
  if (typeof recordSubjectScoreForConsolidated === "function") {
    recordSubjectScoreForConsolidated(vpActiveTest.subId, r.totalGot, vpActiveTest.grandTotal);
  }
  saveState();
  renderApp();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ================= MAIN HUB VIEW =================
function viewVarshikHub() {
  const v = ensureVarshikState();
  const catalog = getVarshikCatalog();
  const totalChaps = catalog.length;
  const revCount = catalog.filter(c => v.revDone[c.uid]).length;
  const revPct = totalChaps ? Math.round((revCount / totalChaps) * 100) : 0;
  const sched = buildVarshikSchedule(v.planDays);
  const doneDays = sched.filter(d => v.dayTestDone[v.planDays + "_" + d.day]).length;

  let body = "";
  if (vpUI.tab === "autovoice") {
    body = renderAutoVoiceCardsGrid(catalog);
  } else if (vpUI.tab === "plan") {
    const filteredDays = vpUI.planFilterSub === "all"
      ? sched
      : sched.filter(d => (d.subIds || []).includes(vpUI.planFilterSub));

    body = `
      <div class="card mb-12">
        <div class="flex-between">
          <div>
            <div style="font-weight:800;font-size:15px;color:#fff;">📅 अपना रिवीज़न प्लान चुनें (सभी 5 किताबें, कुल ${totalChaps} अध्याय)</div>
            <div style="font-size:12.5px;color:#94a3b8;margin-top:2px;">30 दिन में तेज़ तैयारी या 60 दिन में गहराई से एक-एक पाठ का रिवीज़न + घुमा-फिरा टेस्ट</div>
          </div>
          <div class="flex-row">
            <button type="button" class="vp-pill-tab ${v.planDays===30?'active':''}" onclick="setVarshikPlanDays(30)">⚡ 30-दिन प्लान</button>
            <button type="button" class="vp-pill-tab ${v.planDays===60?'active':''}" onclick="setVarshikPlanDays(60)">📘 60-दिन प्लान</button>
          </div>
        </div>
        <div class="flex-row mt-12">
          <span style="font-size:12.5px;color:#94a3b8;font-weight:700;">विषय फ़िल्टर:</span>
          <button type="button" class="btn ${vpUI.planFilterSub==='all'?'btn-primary':''}" style="padding:4px 10px;font-size:12px;" onclick="vpUI.planFilterSub='all';renderApp();">सभी 5 विषय</button>
          ${VARSHIK_SUBJECTS.map(s => `<button type="button" class="btn ${vpUI.planFilterSub===s.id?'btn-primary':''}" style="padding:4px 10px;font-size:12px;" onclick="vpUI.planFilterSub='${s.id}';renderApp();">${s.icon} ${s.short}</button>`).join("")}
        </div>
      </div>

      ${filteredDays.map(d => {
        const dk = v.planDays + "_" + d.day;
        const doneInfo = v.dayTestDone[dk];
        const isFull = d.type === "fullpaper";
        const chapBadges = d.type === "fullpaper"
          ? `<span class="badge badge-amber">🏆 संपूर्ण पुस्तक — ${d.chapters.length} अध्याय</span>`
          : (d.chapters || []).slice(0, 4).map(c => `<span class="chip">${esc(c.subName)}: ${esc(c.shortTitle.slice(0, 34))}${c.shortTitle.length>34?'...':''}</span>`).join("") + (d.chapters.length > 4 ? `<span class="chip">+${d.chapters.length-4} और पाठ</span>` : "");
        return `
          <div class="vp-day-card ${doneInfo ? 'done' : (isFull ? 'fullpaper' : '')}">
            <div class="flex-between">
              <div>
                <span class="badge ${doneInfo ? 'badge-green' : (isFull ? 'badge-amber' : '')}">
                  ${doneInfo ? '✅ पूर्ण (' + doneInfo.score + '/' + doneInfo.max + ' • ' + doneInfo.pct + '%)' : (isFull ? '🏆 पूर्ण बोर्ड पेपर' : '📅 दिन ' + d.day)}
                </span>
                <div style="font-weight:800;font-size:15px;color:#fff;margin-top:5px;">${esc(d.title)}</div>
              </div>
              <div class="flex-row">
                <button type="button" class="btn btn-primary" style="padding:6px 11px;font-size:12.5px;" onclick="openDayRevision(${v.planDays}, ${d.day})">📖 रिवीज़न करें</button>
                <button type="button" class="btn btn-green" style="padding:6px 11px;font-size:12.5px;" onclick="startDayAutoVoiceTest(${v.planDays}, ${d.day})">🎙️ ऑटो-वॉइस टेस्ट</button>
                <button type="button" class="btn btn-amber" style="padding:6px 11px;font-size:12.5px;" onclick="openDayTest(${v.planDays}, ${d.day}, false)">📝 पूरा पेपर</button>
                ${doneInfo ? `<button type="button" class="btn btn-green" style="padding:6px 10px;font-size:12px;" onclick="openDayTest(${v.planDays}, ${d.day}, true)">🔄 घुमाकर फिर दें</button>` : ''}
              </div>
            </div>
            <div class="mt-12">${chapBadges}</div>
          </div>
        `;
      }).join("")}
    `;
  } else if (vpUI.tab === "drill") {
    const selSub = VARSHIK_SUBJECTS.find(s => s.id === vpUI.drillSub) || VARSHIK_SUBJECTS[0];
    const subChaps = catalog.filter(c => c.subId === vpUI.drillSub);
    const totalFacts = subChaps.reduce((a, c) => a + (c.facts ? c.facts.length : 0), 0);
    const cnt2 = subChaps.reduce((a, c) => a + (c.qas ? c.qas.filter(q => (q.marks||3) <= 2).length : 0) + (c.definitions ? c.definitions.length : 0), 0);
    const cnt3 = subChaps.reduce((a, c) => a + (c.qas ? c.qas.filter(q => (q.marks||3) === 3).length : 0), 0);
    const cnt4 = subChaps.reduce((a, c) => a + (c.qas ? c.qas.filter(q => (q.marks||3) >= 4).length : 0), 0);
    const cntMap = vpUI.drillSub === "geo"
      ? subChaps.reduce((a, c) => a + (c.map ? c.map.length : 0), 0)
      : ((VARSHIK_EXTRA_BANKS[vpUI.drillSub] && VARSHIK_EXTRA_BANKS[vpUI.drillSub].specialSection) ? VARSHIK_EXTRA_BANKS[vpUI.drillSub].specialSection.items.length : 0);

    function getDrillBadgeCount(tid) {
      if (["mcq","blank","tf","oneword"].includes(tid)) return totalFacts + " प्रश्न";
      if (tid === "match") return Math.max(1, Math.floor(totalFacts / 5)) + " सेट (" + totalFacts + " जोड़ी)";
      if (tid === "q2") return cnt2 + " प्रश्न";
      if (tid === "q3") return cnt3 + " प्रश्न";
      if (tid === "q4") return cnt4 + " प्रश्न";
      return cntMap + (vpUI.drillSub === "geo" ? " स्थान" : " खंड");
    }

    body = `
      <div class="card mb-12" style="border-color:rgba(56,189,248,0.55);">
        <div style="font-weight:800;font-size:15.5px;color:#fde047;">⚡ संपूर्ण विषय — एक-एक प्रश्न प्रकार का महाअभ्यास (पूरी किताब से घुमा-फिरा कर)</div>
        <p style="font-size:12.8px;color:#cbd5e1;margin-top:4px;">नीचे कोई भी विषय चुनें, फिर केवल <strong>संपूर्ण सही विकल्प</strong>, केवल <strong>संपूर्ण रिक्त स्थान</strong>, केवल <strong>सत्य/असत्य</strong>, केवल <strong>सही जोड़ी</strong>, केवल <strong>एक शब्द उत्तर</strong> या केवल <strong>2 / 3 / 4 अंक वाले प्रश्न</strong> एक साथ रिवीज़न और टेस्ट करें!</p>
        <div class="flex-row mt-12">
          ${VARSHIK_SUBJECTS.map(s => `<button type="button" class="vp-pill-tab ${vpUI.drillSub===s.id?'active':''}" onclick="vpUI.drillSub='${s.id}';renderApp();">${s.icon} ${s.short}</button>`).join("")}
        </div>
        <div style="font-size:12.5px;color:#6ee7b7;font-weight:700;margin-top:10px;">चयनित विषय: ${selSub.icon} ${selSub.name} — सभी ${subChaps.length} पाठ शामिल (${totalFacts} एक-अंकीय तथ्य + ${cnt2+cnt3+cnt4} बड़े प्रश्न)</div>
      </div>

      <div class="grid-cards">
        ${VP_DRILL_TYPES.map(dt => `
          <div class="card" style="border-color:rgba(56,189,248,0.35);">
            <div class="flex-between">
              <span style="font-size:24px;">${dt.icon}</span>
              <span class="badge badge-amber">${getDrillBadgeCount(dt.id)}</span>
            </div>
            <div class="card-title mt-12">${dt.label}</div>
            <div class="card-desc">${dt.desc}</div>
            <div class="flex-row mt-12">
              <button type="button" class="btn btn-primary" style="flex:1;justify-content:center;padding:7px 6px;font-size:12px;" onclick="openMasterDrill('${vpUI.drillSub}','${dt.id}','rev',false)">📖 रिवीज़न</button>
              <button type="button" class="btn btn-green" style="flex:1;justify-content:center;padding:7px 6px;font-size:12px;" onclick="startAutoVoiceTest('${vpUI.drillSub}','${dt.id==='special'?'big':dt.id}',true)">🎙️ वॉइस टेस्ट</button>
              <button type="button" class="btn btn-amber" style="flex:1;justify-content:center;padding:7px 6px;font-size:12px;" onclick="openMasterDrill('${vpUI.drillSub}','${dt.id}','test',true)">📝 शीट टेस्ट</button>
            </div>
          </div>
        `).join("")}
      </div>
    `;
  } else if (vpUI.tab === "fullpaper") {
    body = `
      <div class="card mb-12" style="border-color:rgba(245,158,11,0.5);">
        <div style="font-weight:800;font-size:15.5px;color:#fde047;">🏆 असली MP बोर्ड पैटर्न — पूर्ण वार्षिक परीक्षा पेपर (70 व 80 अंक)</div>
        <p style="font-size:13px;color:#cbd5e1;margin-top:4px;">हर बार पेपर शुरू करने पर पूरी किताब के सभी पाठों से प्रश्न <strong>घुमा-फिरा कर</strong> (सही विकल्प, खाली स्थान, सत्य/असत्य, सही जोड़ी, एक शब्द उत्तर + 2, 3, 4 अंक के प्रश्न + मानचित्र / भाषा विशेष खंड) तैयार होते हैं।</p>
      </div>
      <div class="grid-cards">
        ${VARSHIK_SUBJECTS.map(s => {
          const sChaps = catalog.filter(c => c.subId === s.id).length;
          return `
            <div class="card" style="border-color:rgba(56,189,248,0.4);">
              <span class="card-icon">${s.icon}</span>
              <span class="badge badge-amber" style="margin-bottom:6px;">लिखित ${s.totalMarks} अंक (वस्तुनिष्ठ ${s.objMarks} + बड़े प्रश्न ${s.subjMarks})</span>
              <div class="card-title">${s.name}</div>
              <div class="card-desc">पूरी किताब के सभी ${sChaps} पाठ शामिल • 5 वस्तुनिष्ठ प्रकार + 2/3/4 अंक (अथवा सहित) + ${s.id==='geo'||s.id==='hist'?'मानचित्र कार्य':'अपठित/व्याकरण/लेखन'}</div>
              <button type="button" class="btn btn-amber mt-12" style="width:100%;justify-content:center;" onclick="startFullAnnualPaper('${s.id}')">🚀 ${s.totalMarks} अंक का पेपर शुरू करें</button>
            </div>
          `;
        }).join("")}
      </div>
    `;
  } else if (vpUI.tab === "custom") {
    const subChaps = catalog.filter(c => c.subId === vpUI.customSub);
    const subMeta = VARSHIK_SUBJECTS.find(s => s.id === vpUI.customSub) || VARSHIK_SUBJECTS[0];
    body = `
      <div class="card mb-12">
        <div style="font-weight:800;font-size:15.5px;color:#7dd3fc;">📚 अपनी मर्ज़ी का विषय व पाठ चुनें — रिवीज़न या घुमा-फिरा टेस्ट</div>
        <p style="font-size:12.8px;color:#94a3b8;margin-top:4px;">नीचे विषय चुनें और जिन पाठों का टेस्ट देना है उन पर टिक करें (यदि कोई टिक न करें तो पूरी किताब का टेस्ट बनेगा)।</p>
        <div class="flex-row mt-12">
          ${VARSHIK_SUBJECTS.map(s => `<button type="button" class="vp-pill-tab ${vpUI.customSub===s.id?'active':''}" onclick="vpUI.customSub='${s.id}';vpUI.customChaps=[];renderApp();">${s.icon} ${s.short}</button>`).join("")}
        </div>
        <div class="flex-between mt-12">
          <strong style="font-size:13.5px;color:#fde047;">${subMeta.name} — कुल ${subChaps.length} पाठ (चयनित: ${vpUI.customChaps.length})</strong>
          <div class="flex-row">
            <button type="button" class="btn" style="padding:5px 10px;font-size:12px;" onclick="selectAllCustomChaps('${vpUI.customSub}')">✅ सभी पाठ चुनें</button>
            <button type="button" class="btn" style="padding:5px 10px;font-size:12px;" onclick="vpUI.customChaps=[];renderApp();">साफ़ करें</button>
          </div>
        </div>
        <div class="mt-12" style="max-height:310px;overflow-y:auto;padding-right:4px;">
          ${subChaps.map(c => {
            const checked = vpUI.customChaps.includes(c.uid);
            const isRev = !!v.revDone[c.uid];
            return `
              <div class="habit-row ${checked?'done':''}" onclick="toggleCustomChap('${c.uid}')">
                <span style="font-size:16px;">${checked ? '☑️' : '⬜'}</span>
                <div style="flex:1;">
                  <strong>${esc(c.title)}</strong>
                  <div style="font-size:11.5px;color:#94a3b8;">तथ्य: ${c.facts.length} • प्रश्न-उत्तर: ${c.qas.length} ${isRev ? '• ✅ रिवाइज़्ड' : ''}</div>
                </div>
              </div>
            `;
          }).join("")}
        </div>
        <div class="flex-row mt-12">
          <button type="button" class="btn btn-primary" style="flex:1;justify-content:center;padding:10px;" onclick="launchCustomVarshik('rev')">📖 चयनित पाठों का रिवीज़न</button>
          <button type="button" class="btn btn-amber" style="flex:1;justify-content:center;padding:10px;" onclick="launchCustomVarshik('test')">📝 घुमा-फिरा बोर्ड टेस्ट दें</button>
        </div>
      </div>
    `;
  } else {
    // Report Card Tab
    body = `
      <div class="card mb-12">
        <div style="font-weight:800;font-size:15.5px;color:#7dd3fc;">📊 विषय-वार संपूर्ण पुस्तक रिवीज़न प्रगति</div>
        <div class="mt-12">
          ${VARSHIK_SUBJECTS.map(s => {
            const sc = catalog.filter(c => c.subId === s.id);
            const sd = sc.filter(c => v.revDone[c.uid]).length;
            const sp = sc.length ? Math.round((sd / sc.length) * 100) : 0;
            return `
              <div class="sub-meter-row">
                <div class="flex-between" style="font-size:13.5px;">
                  <strong>${s.icon} ${s.name}</strong>
                  <span style="color:#6ee7b7;font-weight:800;">${sd}/${sc.length} पाठ (${sp}%)</span>
                </div>
                <div class="progress-bar-wrap"><div class="progress-bar-fill" style="width:${sp}%"></div></div>
              </div>
            `;
          }).join("")}
        </div>
      </div>
      <div class="card">
        <div style="font-weight:800;font-size:15.5px;color:#fde047;">📝 दिए गए वार्षिक व दैनिक टेस्ट का इतिहास (${v.fullPaperHistory.length})</div>
        ${v.fullPaperHistory.length ? v.fullPaperHistory.map(h => `
          <div class="qa-item mt-12">
            <div class="flex-between">
              <strong style="color:#fff;font-size:14px;">${esc(h.title)}</strong>
              <span class="badge ${h.pct>=75?'badge-green':(h.pct>=50?'badge-amber':'')}">${h.score}/${h.max} (${h.pct}%)</span>
            </div>
            <div style="font-size:12px;color:#94a3b8;margin-top:4px;">📅 ${esc(h.date)} • वस्तुनिष्ठ: ${h.objGot}/${h.objMax} • लिखने वाले प्रश्न: ${h.subjGot}/${h.subjMax}</div>
          </div>
        `).join("") : `<p style="font-size:13px;color:#94a3b8;margin-top:8px;">अभी तक कोई वार्षिक टेस्ट सबमिट नहीं किया गया है। ऊपर '30/60 दिन प्लान' या 'पूर्ण वार्षिक पेपर' से पहला टेस्ट शुरू करें!</p>`}
      </div>
    `;
  }

  return `
    <div class="vp-hero">
      <span class="badge badge-amber">🏆 MP Board कक्षा 12वीं Arts • संपूर्ण पुस्तक तैयारी</span>
      <h1 style="font-size:20px;font-weight:900;color:#fff;margin-top:8px;">वार्षिक परीक्षा रिवीज़न व घुमा-फिरा टेस्ट केंद्र</h1>
      <p style="font-size:13.5px;color:#e2e8f0;margin-top:4px;">सभी 5 विषयों (भूगोल, इतिहास, राजनीति, हिंदी, अंग्रेज़ी) के <strong>सभी ${totalChaps} पाठों</strong> का 30 या 60 दिन में पूर्ण रिवीज़न और असली बोर्ड पैटर्न के सभी 5 वस्तुनिष्ठ + 2, 3, 4 अंक व मानचित्र/लेखन प्रश्नों का अभ्यास।</p>
      <div class="m95-stats-grid">
        <div class="m95-stat"><div class="m95-stat-val">${revCount}/${totalChaps}</div><div class="m95-stat-lbl">रिवाइज़ किए गए पाठ (${revPct}%)</div></div>
        <div class="m95-stat"><div class="m95-stat-val">${doneDays}/${v.planDays}</div><div class="m95-stat-lbl">${v.planDays}-दिन प्लान पूर्ण</div></div>
        <div class="m95-stat"><div class="m95-stat-val">${v.fullPaperHistory.length}</div><div class="m95-stat-lbl">कुल बोर्ड टेस्ट दिए</div></div>
      </div>
    </div>

    <div class="tabs">
      <button type="button" class="tab-btn ${vpUI.tab==='autovoice'?'active':''}" style="${vpUI.tab==='autovoice'?'':'border-color:rgba(16,185,129,0.55);color:#6ee7b7;'}" onclick="setVarshikTab('autovoice')">🎙️ ऑटो-वॉइस टैप टेस्ट</button>
      <button type="button" class="tab-btn ${vpUI.tab==='plan'?'active':''}" onclick="setVarshikTab('plan')">📅 30/60 दिन प्लान</button>
      <button type="button" class="tab-btn ${vpUI.tab==='drill'?'active':''}" onclick="setVarshikTab('drill')">⚡ संपूर्ण विषय: प्रश्न-प्रकार अभ्यास</button>
      <button type="button" class="tab-btn ${vpUI.tab==='fullpaper'?'active':''}" onclick="setVarshikTab('fullpaper')">🏆 पूर्ण बोर्ड पेपर (70/80)</button>
      <button type="button" class="tab-btn ${vpUI.tab==='custom'?'active':''}" onclick="setVarshikTab('custom')">📚 पाठ चुनकर टेस्ट</button>
      <button type="button" class="tab-btn ${vpUI.tab==='report'?'active':''}" onclick="setVarshikTab('report')">📊 रिपोर्ट कार्ड</button>
    </div>

    ${body}
  `;
}

// ================= REVISION VIEW =================
function viewVarshikRevision() {
  if (!vpActiveRev) return viewVarshikHub();
  const v = ensureVarshikState();
  const r = vpActiveRev;
  return `
    <div class="vp-hero">
      <span class="badge badge-green">📖 पाठ-वार संपूर्ण रिवीज़न मोड (100% किताब के भीतर से)</span>
      <h2 style="font-size:18.5px;color:#fff;margin-top:6px;">${esc(r.title)}</h2>
      <p style="font-size:13px;color:#cbd5e1;margin-top:4px;">नीचे दिए गए पाठों के मुख्य तथ्य, परिभाषाएँ और प्रश्न-उत्तर ध्यान से पढ़ें (या 🔊 दबाकर सुनें), फिर सीधे इन्हीं पाठों का घुमा-फिरा बोर्ड टेस्ट दें।</p>
      <div class="flex-row mt-12">
        ${r.day > 0
          ? `<button type="button" class="btn btn-amber" onclick="openDayTest(${r.planDays}, ${r.day}, false)">📝 रिवीज़न पूरा — अब आज का टेस्ट दें</button>`
          : `<button type="button" class="btn btn-amber" onclick="launchCustomVarshik('test')">📝 अब इन्हीं पाठों का घुमा-फिरा टेस्ट दें</button>`}
      </div>
    </div>

    ${r.chapters.map((ch, idx) => {
      const isDone = !!v.revDone[ch.uid];
      return `
        <div class="card mb-12" style="border-color:${isDone ? '#10b981' : 'var(--border)'};">
          <div class="flex-between mb-12">
            <div>
              <span class="badge">${esc(ch.subName)}</span>
              <h3 style="font-size:16px;color:#38bdf8;margin-top:4px;">${idx + 1}. ${esc(ch.title)}</h3>
            </div>
            <button type="button" class="btn ${isDone ? 'btn-green' : ''}" style="padding:5px 10px;font-size:12px;" onclick="markChapRevised('${ch.uid}')">
              ${isDone ? '✅ रिवीज़न पूर्ण' : '⬜ पूर्ण चिह्नित करें'}
            </button>
          </div>

          <div class="book-reader" style="padding:13px;">
            ${(ch.paragraphs || []).map(p => `
              <div class="book-para-block">
                <div class="book-para-heading">${esc(p.heading)}</div>
                <div class="book-para-text">${esc(p.text)}</div>
              </div>
            `).join("")}
          </div>

          ${ch.facts && ch.facts.length ? `
            <div class="mt-12">
              <strong style="color:#fde047;font-size:14px;">⚡ परीक्षा-उपयोगी एक-अंकीय तथ्य (${ch.facts.length}):</strong>
              <div class="mt-12">
                ${ch.facts.map(f => `<div class="qa-item" style="padding:9px 12px;margin-bottom:6px;"><strong style="color:#7dd3fc;">• ${esc(f.q)}</strong><div style="color:#a7f3d0;font-size:13.5px;margin-top:2px;">उत्तर: ${esc(f.ans)}</div></div>`).join("")}
              </div>
            </div>
          ` : ''}

          ${ch.qas && ch.qas.length ? `
            <div class="mt-12">
              <strong style="color:#6ee7b7;font-size:14px;">✍️ महत्वपूर्ण बोर्ड प्रश्न-उत्तर (2, 3 व 4 अंक):</strong>
              <div class="mt-12">
                ${ch.qas.map(q => `
                  <div class="qa-item">
                    <div class="qa-q"><span class="badge badge-amber" style="margin-right:6px;">${q.marks} अंक</span>${esc(q.q)}</div>
                    <div class="qa-a">${esc(q.a)}</div>
                  </div>
                `).join("")}
              </div>
            </div>
          ` : ''}

          ${ch.map && ch.map.length ? `
            <div class="mt-12">
              <strong style="color:#c4b5fd;font-size:13.5px;">🗺️ मानचित्र के महत्वपूर्ण स्थान:</strong>
              <div class="mt-12">${ch.map.map(m => `<span class="chip">📍 ${esc(m)}</span>`).join("")}</div>
            </div>
          ` : ''}
        </div>
      `;
    }).join("")}

    <div class="card" style="text-align:center;border-color:rgba(245,158,11,0.6);">
      <strong style="color:#fde047;font-size:15px;">🎉 सभी पाठों का रिवीज़न देख लिया?</strong>
      <div class="mt-12">
        ${r.day > 0
          ? `<button type="button" class="btn btn-amber" style="padding:10px 18px;font-size:14.5px;" onclick="openDayTest(${r.planDays}, ${r.day}, false)">🚀 अब आज का घुमा-फिरा बोर्ड टेस्ट शुरू करें</button>`
          : `<button type="button" class="btn btn-amber" style="padding:10px 18px;font-size:14.5px;" onclick="launchCustomVarshik('test')">🚀 अब घुमा-फिरा बोर्ड टेस्ट शुरू करें</button>`}
      </div>
    </div>
  `;
}

// ================= TWISTED BOARD TEST VIEW =================
function viewVarshikTest() {
  if (!vpActiveTest) return viewVarshikHub();
  const t = vpActiveTest;
  const subDone = t.submitted;
  const res = t.result;

  const scoreBanner = subDone && res ? renderProfessionalMarksheetHTML(
    buildVarshikMarksheetData("test"),
    `<button type="button" class="btn btn-amber" onclick="retwistCurrentVpTest()">🔄 घुमाकर नया पेपर बनाएँ</button>
     <button type="button" class="btn btn-primary" onclick="goRoot('varshik_hub')">🏠 वार्षिक केंद्र</button>`,
    t.subjTotal > 0 ? "💡 नीचे बड़े लिखने वाले प्रश्नों के मॉडल उत्तर देखकर अपने स्व-अंक चुनें — ऊपर की मार्कशीट अपने आप अपडेट होती जाएगी!" : ""
  ) : "";

  function renderSubjBlock(list, sectionHeading, wordHint) {
    if (!list || !list.length) return "";
    const totalM = list.reduce((a, b) => a + b.marks, 0);
    return `
      <div class="vp-sec-title">
        <span>${sectionHeading} (${wordHint})</span>
        <span class="badge badge-amber">${list.length} प्रश्न • ${totalM} अंक</span>
      </div>
      ${list.map((item, idx) => {
        const chosenM = t.ans.subjSelf[item.id];
        const txtVal = t.ans.subjText[item.id] || "";
        const gradeOpts = item.marks === 2 ? [2, 1, 0] : (item.marks === 3 ? [3, 2, 1, 0] : [4, 3, 2, 1, 0]);
        return `
          <div class="vp-q-card">
            <div class="qa-q"><span class="badge badge-amber" style="margin-right:6px;">${item.marks} अंक</span>प्र.${idx+1}: ${esc(item.main.q)}</div>
            ${item.orItem ? `<div class="vp-or-divider">— अथवा (OR) —</div><div class="qa-q" style="color:#bae6fd;">${esc(item.orItem.q)}</div>` : ''}
            <textarea class="input-field mt-12" rows="3" placeholder="यहाँ अपना संक्षिप्त उत्तर लिखकर अभ्यास करें (या अपनी कॉपी में लिखें)..." oninput="vpSetSubjText('${item.id}', this.value)">${esc(txtVal)}</textarea>
            ${subDone ? `
              <div class="qa-a mt-12">
                <strong style="color:#6ee7b7;">✅ आदर्श बोर्ड उत्तर (मुख्य प्रश्न):</strong>\n${esc(item.main.a)}
                ${item.orItem ? `\n\n<strong style="color:#7dd3fc;">✅ अथवा प्रश्न का आदर्श उत्तर:</strong>\n` + esc(item.orItem.a) : ''}
              </div>
              <div class="flex-row mt-12">
                <span style="font-size:12.5px;color:#fde047;font-weight:700;">स्व-अंक दें:</span>
                ${gradeOpts.map(gm => `<button type="button" class="grade-btn ${chosenM===gm ? (gm===item.marks?'sel-ok':(gm>0?'sel-mid':'sel-no')) : ''}" onclick="vpSetSubjSelf('${item.id}', ${gm})">${gm}/${item.marks} अंक</button>`).join("")}
              </div>
            ` : ''}
          </div>
        `;
      }).join("")}
    `;
  }

  return `
    <div class="vp-hero">
      <div class="flex-between">
        <div>
          <span class="badge badge-amber">📝 MP बोर्ड पैटर्न • 100% किताब के पाठों से घुमाए गए प्रश्न</span>
          <h2 style="font-size:18px;color:#fff;margin-top:6px;">${esc(t.title)}</h2>
          <div style="font-size:12.5px;color:#cbd5e1;margin-top:3px;">कुल अंक: <strong>${t.grandTotal}</strong> (वस्तुनिष्ठ ${t.objTotal} + लिखने वाले ${t.subjTotal}) • शामिल पाठ: ${t.chapters.length}</div>
        </div>
        <div class="flex-row">
          <span class="timer-pill" id="vpTimerPill">⏱️ ${formatVpClock(t.secondsLeft)}</span>
          <button type="button" class="btn btn-green" style="padding:6px 11px;font-size:12.5px;" onclick="retwistCurrentVpTest()">🔄 नए घुमाए प्रश्न बनाएँ</button>
        </div>
      </div>
    </div>

    ${scoreBanner}

    <!-- 1. सही विकल्प चुनिए -->
    <div class="vp-sec-title">
      <span>प्रश्न 1. सही विकल्प चुनिए (MCQs)</span>
      <span class="badge">${t.mcqs.length} × 1 = ${t.mcqs.length} अंक</span>
    </div>
    ${t.mcqs.map((q, i) => {
      const picked = t.ans.mcq[q.id];
      const ok = subDone && picked === q.ansIdx;
      return `
        <div class="vp-q-card ${subDone ? (ok ? 'res-ok' : 'res-bad') : ''}">
          <div class="qa-q">(${i+1}) ${esc(q.q)}</div>
          ${q.opts.map((op, oi) => {
            let cls = "quiz-opt";
            if (subDone) {
              if (oi === q.ansIdx) cls += " correct";
              else if (picked === oi) cls += " wrong";
            } else if (picked === oi) {
              cls += " correct";
            }
            return `<button type="button" class="${cls}" style="padding:9px 12px;font-size:13.5px;" onclick="vpSetMcq('${q.id}', ${oi})">${String.fromCharCode(2309 + oi)}. ${esc(op)}</button>`;
          }).join("")}
          ${subDone ? `<div style="font-size:12.5px;color:${ok?'#6ee7b7':'#fca5a5'};margin-top:4px;">${ok ? '✅ बिल्कुल सही!' : '❌ सही उत्तर: ' + esc(q.ansText)} <span style="color:#94a3b8;">(पाठ: ${esc(q.chap)})</span></div>` : ''}
        </div>
      `;
    }).join("")}

    <!-- 2. रिक्त स्थान की पूर्ति कीजिए -->
    <div class="vp-sec-title">
      <span>प्रश्न 2. रिक्त स्थान की पूर्ति कीजिए (खाली स्थान)</span>
      <span class="badge">${t.blanks.length} × 1 = ${t.blanks.length} अंक</span>
    </div>
    ${t.blanks.map((q, i) => {
      const val = t.ans.blank[q.id] || "";
      const ok = subDone && normHinEng(val) === normHinEng(q.ansText);
      return `
        <div class="vp-q-card ${subDone ? (ok ? 'res-ok' : 'res-bad') : ''}">
          <div class="qa-q">(${i+1}) ${esc(q.prompt).replace("____________", '<span class="blank-fill-pill">' + (val ? esc(val) : '______') + '</span>')}</div>
          <div class="mt-12">
            ${q.chips.map((ch, ci) => `<button type="button" class="chip-choice ${val===ch?'selected':''}" onclick="vpSetBlankIdx('${q.id}', ${ci})">${esc(ch)}</button>`).join("")}
          </div>
          ${subDone ? `<div style="font-size:12.5px;color:${ok?'#6ee7b7':'#fca5a5'};margin-top:6px;">${ok ? '✅ सही भरा!' : '❌ सही शब्द: ' + esc(q.ansText)}</div>` : ''}
        </div>
      `;
    }).join("")}

    <!-- 3. सत्य / असत्य लिखिए -->
    <div class="vp-sec-title">
      <span>प्रश्न 3. सत्य / असत्य लिखिए (घुमाए गए कथन)</span>
      <span class="badge">${t.tfs.length} × 1 = ${t.tfs.length} अंक</span>
    </div>
    ${t.tfs.map((q, i) => {
      const val = t.ans.tf[q.id];
      const ok = subDone && val === q.isTrue;
      return `
        <div class="vp-q-card ${subDone ? (ok ? 'res-ok' : 'res-bad') : ''}">
          <div class="qa-q">(${i+1}) ${esc(q.statement)}</div>
          <div class="tf-row">
            <button type="button" class="btn ${val===true?'btn-green':''}" style="padding:6px 14px;" onclick="vpSetTf('${q.id}', true)">✅ सत्य</button>
            <button type="button" class="btn ${val===false?'btn-danger':''}" style="padding:6px 14px;" onclick="vpSetTf('${q.id}', false)">❌ असत्य</button>
          </div>
          ${subDone ? `<div style="font-size:12.5px;color:${ok?'#6ee7b7':'#fca5a5'};margin-top:6px;">${ok ? '✅ सही पहचाना!' : '❌ गलत!'} ${esc(q.reason)}</div>` : ''}
        </div>
      `;
    }).join("")}

    <!-- 4. सही जोड़ी बनाइए -->
    <div class="vp-sec-title">
      <span>प्रश्न 4. सही जोड़ी बनाइए (कॉलम 'अ' से कॉलम 'ब')</span>
      <span class="badge">${t.matchPairs.length} × 1 = ${t.matchPairs.length} अंक</span>
    </div>
    <div>
      ${t.matchPairs.map((p, i) => {
        const chosen = t.ans.match[p.id] || "";
        const ok = subDone && chosen === p.right;
        const usedElsewhere = new Set(Object.entries(t.ans.match).filter(([k, v]) => k !== p.id && v).map(([, v]) => v));
        return `
          <div class="match-row-card ${subDone ? (ok ? 'res-ok' : 'res-bad') : ''}">
            <div class="match-left-head">
              <strong style="color:#fff;font-size:14.2px;">(${i+1}) ${esc(p.left)}</strong>
              <span class="match-chosen-pill">${chosen ? '✓ ' + esc(chosen) : 'कॉलम ब से टैप करें'}</span>
            </div>
            <div class="match-chip-wrap">
              ${t.matchRightOptions.map((opt, oi) => `<button type="button" class="match-chip-btn ${chosen===opt?'selected':(usedElsewhere.has(opt)?'used-other':'')}" ${subDone?'disabled':''} onclick="vpSetMatchIdx('${p.id}', ${oi})">${esc(opt)}</button>`).join("")}
            </div>
            ${subDone ? `<div style="font-size:12.5px;margin-top:7px;color:${ok?'#6ee7b7':'#fca5a5'};">${ok ? '✅ बिल्कुल सही जोड़ी!' : '❌ सही जोड़ी: ' + esc(p.right)}</div>` : ''}
          </div>
        `;
      }).join("")}
    </div>

    <!-- 5. एक शब्द / एक वाक्य में उत्तर दीजिए -->
    <div class="vp-sec-title">
      <span>प्रश्न 5. एक शब्द या एक वाक्य में उत्तर दीजिए</span>
      <span class="badge">${t.onewords.length} × 1 = ${t.onewords.length} अंक</span>
    </div>
    ${t.onewords.map((q, i) => {
      const val = t.ans.oneword[q.id] || "";
      const ok = subDone && isOneWordMatch(val, q.ansText);
      return `
        <div class="vp-q-card ${subDone ? (ok ? 'res-ok' : 'res-bad') : ''}">
          <div class="qa-q">(${i+1}) ${esc(q.q)}</div>
          <input class="input-field mt-12" ${subDone?'readonly':''} value="${esc(val)}" placeholder="एक शब्द या एक वाक्य में उत्तर लिखें..." oninput="vpSetOneWord('${q.id}', this.value)">
          ${subDone ? `<div style="font-size:12.5px;color:${ok?'#6ee7b7':'#fde047'};margin-top:6px;">${ok ? '✅ सही उत्तर!' : '📌 मॉडल उत्तर:'} <strong>${esc(q.ansText)}</strong></div>` : ''}
        </div>
      `;
    }).join("")}

    <!-- 6, 7, 8: Subjective 2, 3, 4 Mark Questions -->
    ${renderSubjBlock(t.subj2, "अति लघु उत्तरीय प्रश्न (2-2 अंक)", "शब्द सीमा: लगभग 30 शब्द")}
    ${renderSubjBlock(t.subj3, "लघु उत्तरीय प्रश्न (3-3 अंक)", "शब्द सीमा: लगभग 75 शब्द")}
    ${renderSubjBlock(t.subj4, "दीर्घ उत्तरीय / विश्लेषणात्मक प्रश्न (4-4 अंक)", "शब्द सीमा: लगभग 120 शब्द")}

    <!-- 9: Special / Map Section -->
    ${t.specialItems && t.specialItems.length ? `
      <div class="vp-sec-title">
        <span>विशेष बोर्ड खंड (मानचित्र कार्य / अपठित / व्याकरण / पत्र-निबंध)</span>
        <span class="badge badge-amber">${t.specialItems.reduce((a,b)=>a+b.marks,0)} अंक</span>
      </div>
      ${t.specialItems.map((sp, idx) => {
        const chosenM = t.ans.subjSelf[sp.id];
        const txtVal = t.ans.subjText[sp.id] || "";
        const gradeOpts = [sp.marks, Math.max(1, sp.marks-1), Math.floor(sp.marks/2), 0].filter((v,i,a)=>a.indexOf(v)===i);
        return `
          <div class="vp-q-card">
            <span class="badge badge-purple" style="margin-bottom:6px;">${esc(sp.tag)} • ${sp.marks} अंक</span>
            <div class="qa-q" style="white-space:pre-line;">${esc(sp.q)}</div>
            <textarea class="input-field mt-12" rows="4" placeholder="अपना उत्तर यहाँ या अपनी अभ्यास कॉपी में लिखें..." oninput="vpSetSubjText('${sp.id}', this.value)">${esc(txtVal)}</textarea>
            ${subDone ? `
              <div class="qa-a mt-12"><strong style="color:#6ee7b7;">✅ आदर्श उत्तर / जाँच सूची:</strong>\n${esc(sp.a)}</div>
              <div class="flex-row mt-12">
                <span style="font-size:12.5px;color:#fde047;font-weight:700;">स्व-अंक दें:</span>
                ${gradeOpts.map(gm => `<button type="button" class="grade-btn ${chosenM===gm ? (gm===sp.marks?'sel-ok':(gm>0?'sel-mid':'sel-no')) : ''}" onclick="vpSetSubjSelf('${sp.id}', ${gm})">${gm}/${sp.marks} अंक</button>`).join("")}
              </div>
            ` : ''}
          </div>
        `;
      }).join("")}
    ` : ''}

    <div class="card mt-12" style="text-align:center;border-color:rgba(16,185,129,0.6);">
      ${!subDone
        ? `<button type="button" class="btn btn-green" style="padding:12px 24px;font-size:15.5px;" onclick="submitVarshikTest()">✅ पेपर जमा करें व परिणाम + आदर्श उत्तर देखें</button>`
        : `<div class="flex-row" style="justify-content:center;">
             <button type="button" class="btn btn-amber" style="padding:10px 18px;" onclick="retwistCurrentVpTest()">🔄 इन्हीं पाठों से घुमाकर नया पेपर बनाएँ</button>
             <button type="button" class="btn btn-primary" style="padding:10px 18px;" onclick="goRoot('varshik_hub')">📅 30/60-दिन प्लान पर वापस जाएँ</button>
           </div>`}
    </div>
  `;
}


/* ================= FULL-BOOK QUESTION-TYPE MASTER DRILL (ALL 5 SUBJECTS) ================= */
const VP_DRILL_TYPES = [
  { id: "mcq",     icon: "☑️", label: "संपूर्ण सही विकल्प (MCQs)",        marks: 1, desc: "पूरी किताब के सभी पाठों से बने सही विकल्प — घुमा-फिरा कर" },
  { id: "blank",   icon: "📝", label: "संपूर्ण रिक्त स्थान (खाली स्थान)", marks: 1, desc: "पूरी किताब के सभी पाठों के खाली स्थान एक साथ" },
  { id: "tf",      icon: "✅", label: "संपूर्ण सत्य / असत्य",             marks: 1, desc: "पूरी किताब से बने सही और घुमाए हुए गलत कथन" },
  { id: "match",   icon: "🔗", label: "संपूर्ण सही जोड़ी बनाइए",          marks: 1, desc: "पूरी किताब के सभी पाठों की जोड़ियाँ (सेट-वार)" },
  { id: "oneword", icon: "⚡", label: "संपूर्ण एक शब्द / एक वाक्य उत्तर",  marks: 1, desc: "पूरी किताब के सभी एक-अंकीय प्रश्न एक साथ" },
  { id: "q2",      icon: "2️⃣", label: "संपूर्ण 2 अंक वाले प्रश्न",         marks: 2, desc: "पूरी किताब के सभी अति लघु उत्तरीय प्रश्न (~30 शब्द)" },
  { id: "q3",      icon: "3️⃣", label: "संपूर्ण 3 अंक वाले प्रश्न",         marks: 3, desc: "पूरी किताब के सभी लघु उत्तरीय प्रश्न (~75 शब्द)" },
  { id: "q4",      icon: "4️⃣", label: "संपूर्ण 4 अंक वाले प्रश्न",         marks: 4, desc: "पूरी किताब के सभी दीर्घ उत्तरीय प्रश्न (~120 शब्द)" },
  { id: "special", icon: "🗺️", label: "मानचित्र / भाषा विशेष खंड",         marks: 4, desc: "पूरी किताब के मानचित्र बिंदु या अपठित/व्याख्या/पत्र/निबंध/व्याकरण" }
];

let vpActiveDrill = null;

function openMasterDrill(subId, qType, mode, retwist) {
  const v = ensureVarshikState();
  if (retwist) { v.twistSeed = (v.twistSeed || 1) + 17; saveState(); }
  const seed = (v.twistSeed || 1) * 41 + subId.charCodeAt(0) * 7 + qType.charCodeAt(0) * 3;
  const rng = vpRandFactory(seed);

  const catalog = getVarshikCatalog().filter(c => c.subId === subId);
  const subMeta = VARSHIK_SUBJECTS.find(s => s.id === subId) || VARSHIK_SUBJECTS[0];
  const typeMeta = VP_DRILL_TYPES.find(t => t.id === qType) || VP_DRILL_TYPES[0];

  // Collect ALL facts across the entire subject's chapters
  const allFacts = [];
  catalog.forEach(ch => {
    (ch.facts || []).forEach(f => {
      allFacts.push(Object.assign({ chapTitle: ch.shortTitle, chapFull: ch.title }, f));
    });
  });

  const distractorPool = Array.from(new Set(allFacts.map(f => f.ans).filter(a => a && a.length <= 55)));
  function pickD(correctAns, n) {
    const pool = vpShuffle(distractorPool.filter(d => d !== correctAns), rng);
    const out = pool.slice(0, n);
    while (out.length < n) out.push("इनमें से कोई नहीं (" + (out.length + 1) + ")");
    return out;
  }

  const shuffledFacts = vpShuffle(allFacts, rng);
  let items = [];
  let matchSets = [];

  if (qType === "mcq") {
    items = shuffledFacts.map((f, i) => {
      const opts = vpShuffle([f.ans, ...pickD(f.ans, 3)], rng);
      return { id: "dm_" + i, q: f.q, chap: f.chapTitle, opts, ansIdx: opts.indexOf(f.ans), ansText: f.ans };
    });
  } else if (qType === "blank") {
    items = shuffledFacts.map((f, i) => {
      let prompt = f.stmt || f.q;
      if (prompt.includes(f.ans)) prompt = prompt.replace(f.ans, "____________");
      else prompt = f.q.replace(/[?？]+$/, "") + " : ____________";
      const chips = vpShuffle([f.ans, ...pickD(f.ans, 3)], rng);
      return { id: "db_" + i, prompt, chap: f.chapTitle, chips, ansText: f.ans };
    });
  } else if (qType === "tf") {
    items = shuffledFacts.map((f, i) => {
      const makeTrue = (i % 2 === 0) ? (rng() > 0.35) : (rng() > 0.65);
      let statement = "";
      let reason = "";
      if (makeTrue) {
        statement = (f.stmt && f.stmt.length > 12) ? f.stmt : (f.term + " का सही संबंध '" + f.ans + "' से है।");
        reason = "सत्य (" + f.chapTitle + ")।";
      } else {
        const fake = pickD(f.ans, 1)[0];
        if (f.stmt && f.stmt.includes(f.ans)) statement = f.stmt.replace(f.ans, fake);
        else statement = f.q.replace(/[?？]+$/, "") + " — इसका सही उत्तर '" + fake + "' है।";
        reason = "असत्य! सही उत्तर '" + f.ans + "' है (" + f.chapTitle + ")।";
      }
      return { id: "dtf_" + i, statement, chap: f.chapTitle, isTrue: makeTrue, reason };
    });
  } else if (qType === "match") {
    // Deduplicate terms and group into clean sets of 5 pairs each
    const seenL = new Set();
    const seenR = new Set();
    const cleanPairs = [];
    shuffledFacts.forEach(f => {
      const l = cleanVarshikMatchLeft(f.matchLeft || f.term || f.q);
      const r = String(f.matchRight || f.ans || "").trim();
      if (!l || !r || normHinEng(l) === normHinEng(r)) return;
      if (seenL.has(l) || seenR.has(r)) return;
      seenL.add(l);
      seenR.add(r);
      cleanPairs.push({ left: l, right: r, chap: f.chapTitle });
    });
    const setSize = 5;
    for (let s = 0; s < cleanPairs.length; s += setSize) {
      const slice = cleanPairs.slice(s, s + setSize);
      if (slice.length < 2) continue;
      const setIdx = matchSets.length;
      const pairs = slice.map((p, pi) => ({ id: "dmat_" + setIdx + "_" + pi, left: p.left, right: p.right, chap: p.chap }));
      matchSets.push({
        setNo: setIdx + 1,
        pairs,
        rightOpts: vpShuffle(pairs.map(p => p.right), rng)
      });
    }
    items = matchSets;
  } else if (qType === "oneword") {
    items = shuffledFacts.map((f, i) => ({
      id: "dow_" + i, q: f.q, chap: f.chapTitle, ansText: f.ans
    }));
  } else if (qType === "q2" || qType === "q3" || qType === "q4") {
    const targetM = qType === "q2" ? 2 : (qType === "q3" ? 3 : 4);
    const collected = [];
    catalog.forEach(ch => {
      (ch.qas || []).forEach(q => {
        const m = q.marks || 3;
        if ((targetM === 2 && m <= 2) || (targetM === 3 && m === 3) || (targetM === 4 && m >= 4)) {
          collected.push({ marks: targetM, q: q.q, a: q.a, chap: ch.shortTitle });
        }
      });
      if (targetM === 2) {
        (ch.definitions || []).forEach(d => {
          collected.push({ marks: 2, q: "'" + d.term + "' को परिभाषित कीजिए।", a: d.term + ": " + d.meaning, chap: ch.shortTitle });
        });
      }
    });
    items = vpShuffle(collected, rng).map((it, i) => Object.assign({ id: "dsq_" + targetM + "_" + i }, it));
  } else if (qType === "special") {
    if (subId === "geo") {
      const mapList = [];
      catalog.forEach(ch => {
        (ch.map || []).forEach(m => mapList.push({ place: m, chap: ch.shortTitle }));
      });
      const shM = vpShuffle(mapList, rng);
      for (let i = 0; i < shM.length; i += 5) {
        const grp = shM.slice(i, i + 5);
        items.push({
          id: "dsp_g_" + i,
          tag: "भूगोल मानचित्र अभ्यास सेट " + (Math.floor(i / 5) + 1),
          marks: grp.length,
          q: "भारत / विश्व के मानचित्र में इन स्थानों को दर्शाइए:\n" + grp.map((m, k) => (k + 1) + ". " + m.place).join("\n"),
          a: grp.map((m, k) => (k + 1) + ". " + m.place + " — (पाठ: " + m.chap + ")").join("\n")
        });
      }
    } else {
      const bank = VARSHIK_EXTRA_BANKS[subId];
      if (bank && bank.specialSection) {
        const sp = bank.specialSection;
        if (sp.type === "map") {
          items.push({
            id: "dsp_h_0",
            tag: sp.title,
            marks: sp.items.length,
            q: "भारत के मानचित्र पर निम्नलिखित सभी प्रमुख ऐतिहासिक स्थलों को दर्शाइए:\n" + sp.items.map((m, k) => (k + 1) + ". " + m.place).join("\n"),
            a: sp.items.map((m, k) => (k + 1) + ". " + m.place + " — " + m.hint).join("\n")
          });
        } else {
          sp.items.forEach((it, idx) => {
            items.push({ id: "dsp_o_" + idx, tag: it.tag || sp.title, marks: 4, q: it.q, a: it.a });
          });
        }
      }
      // Also include Hindi/English writing chapters QAs in special section
      if (subId === "hin" || subId === "eng") {
        catalog.slice(-2).forEach(ch => {
          (ch.qas || []).forEach((q, qi) => {
            items.push({ id: "dsp_w_" + ch.uid + "_" + qi, tag: ch.shortTitle, marks: 4, q: q.q, a: q.a });
          });
        });
      }
    }
  }

  vpActiveDrill = {
    subId,
    subName: subMeta.name,
    subShort: subMeta.short,
    subIcon: subMeta.icon,
    qType,
    typeLabel: typeMeta.label,
    mode: mode || "test", // "test" | "rev"
    items,
    page: 0,
    pageSize: qType === "match" ? 4 : 20,
    ans: { mcq: {}, blank: {}, tf: {}, match: {}, oneword: {}, subjSelf: {}, subjText: {} },
    submitted: false,
    scoreInfo: null
  };

  const cur = navStack[navStack.length - 1];
  if (cur && cur.view === "varshik_drill") {
    cur.label = subMeta.short + " • " + typeMeta.label;
    renderApp();
    window.scrollTo(0, 0);
  } else {
    pushView({ view: "varshik_drill", label: subMeta.short + " • " + typeMeta.label });
  }
}

function vpDrillSetMode(m) {
  if (!vpActiveDrill) return;
  vpActiveDrill.mode = m;
  renderApp();
}

function vpDrillSetPage(p) {
  if (!vpActiveDrill) return;
  vpActiveDrill.page = p;
  renderApp();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function vpDrillMcq(id, oi) {
  if (!vpActiveDrill || vpActiveDrill.submitted) return;
  vpActiveDrill.ans.mcq[id] = oi;
  renderApp();
}
function vpDrillBlankIdx(id, ci) {
  if (!vpActiveDrill || vpActiveDrill.submitted) return;
  const it = vpActiveDrill.items.find(x => x.id === id);
  if (!it || !it.chips || it.chips[ci] === undefined) return;
  vpActiveDrill.ans.blank[id] = it.chips[ci];
  renderApp();
}
function vpDrillTf(id, val) {
  if (!vpActiveDrill || vpActiveDrill.submitted) return;
  vpActiveDrill.ans.tf[id] = val;
  renderApp();
}
function vpDrillMatchIdx(setIdx, pairId, optIdx) {
  if (!vpActiveDrill || vpActiveDrill.submitted) return;
  const st = vpActiveDrill.items[setIdx];
  if (!st || !st.rightOpts || st.rightOpts[optIdx] === undefined) return;
  const val = st.rightOpts[optIdx];
  vpActiveDrill.ans.match[pairId] = (vpActiveDrill.ans.match[pairId] === val) ? "" : val;
  renderApp();
}
function vpDrillOneWord(id, val) {
  if (!vpActiveDrill || vpActiveDrill.submitted) return;
  vpActiveDrill.ans.oneword[id] = val;
}
function vpDrillSubjText(id, val) {
  if (!vpActiveDrill) return;
  vpActiveDrill.ans.subjText[id] = val;
}
function vpDrillSubjSelf(id, m) {
  if (!vpActiveDrill) return;
  vpActiveDrill.ans.subjSelf[id] = m;
  if (vpActiveDrill.submitted) computeVpDrillScore();
  renderApp();
}

function computeVpDrillScore() {
  const d = vpActiveDrill;
  if (!d) return;
  let got = 0, max = 0;
  if (d.qType === "mcq") {
    max = d.items.length;
    d.items.forEach(it => { if (d.ans.mcq[it.id] === it.ansIdx) got++; });
  } else if (d.qType === "blank") {
    max = d.items.length;
    d.items.forEach(it => { if (normHinEng(d.ans.blank[it.id]) === normHinEng(it.ansText)) got++; });
  } else if (d.qType === "tf") {
    max = d.items.length;
    d.items.forEach(it => { if (d.ans.tf[it.id] === it.isTrue) got++; });
  } else if (d.qType === "match") {
    d.items.forEach(st => {
      st.pairs.forEach(p => {
        max++;
        if (d.ans.match[p.id] === p.right) got++;
      });
    });
  } else if (d.qType === "oneword") {
    max = d.items.length;
    d.items.forEach(it => { if (isOneWordMatch(d.ans.oneword[it.id], it.ansText)) got++; });
  } else {
    d.items.forEach(it => {
      max += (it.marks || 2);
      const s = Number(d.ans.subjSelf[it.id]);
      if (!isNaN(s) && s > 0) got += Math.min(it.marks || 2, s);
    });
  }
  const pct = max ? Math.round((got / max) * 100) : 0;
  d.scoreInfo = { got, max, pct };
}

function submitVpDrill() {
  if (!vpActiveDrill) return;
  vpActiveDrill.submitted = true;
  computeVpDrillScore();
  const v = ensureVarshikState();
  const sc = vpActiveDrill.scoreInfo;
  const today = new Date().toLocaleDateString("hi-IN");
  v.fullPaperHistory.unshift({
    title: vpActiveDrill.subShort + " — " + vpActiveDrill.typeLabel,
    subId: vpActiveDrill.subId,
    subName: vpActiveDrill.subName,
    score: sc.got,
    max: sc.max,
    objGot: ["mcq","blank","tf","match","oneword"].includes(vpActiveDrill.qType) ? sc.got : 0,
    objMax: ["mcq","blank","tf","match","oneword"].includes(vpActiveDrill.qType) ? sc.max : 0,
    subjGot: ["q2","q3","q4","special"].includes(vpActiveDrill.qType) ? sc.got : 0,
    subjMax: ["q2","q3","q4","special"].includes(vpActiveDrill.qType) ? sc.max : 0,
    pct: sc.pct,
    date: today
  });
  if (v.fullPaperHistory.length > 50) v.fullPaperHistory.length = 50;
  if (typeof recordSubjectScoreForConsolidated === "function") {
    recordSubjectScoreForConsolidated(vpAutoVoice.subId, totalGot, totalMax);
  }
  saveState();
  renderApp();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function viewVarshikDrill() {
  if (!vpActiveDrill) return viewVarshikHub();
  const d = vpActiveDrill;
  const isRev = d.mode === "rev";
  const subDone = d.submitted;
  const totalItems = d.items.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / d.pageSize));
  if (d.page >= totalPages) d.page = 0;
  const startIdx = d.page * d.pageSize;
  const pageItems = d.items.slice(startIdx, startIdx + d.pageSize);

  const pagerHtml = totalPages > 1 ? `
    <div class="card mb-12" style="padding:10px 12px;">
      <div class="flex-between">
        <strong style="font-size:13px;color:#7dd3fc;">पृष्ठ ${d.page + 1} / ${totalPages} (कुल ${totalItems} ${d.qType==='match'?'सेट':'प्रश्न'} — पूरी किताब से)</strong>
        <div class="flex-row">
          ${Array.from({length: totalPages}, (_, pi) => `<button type="button" class="btn ${d.page===pi?'btn-amber':''}" style="padding:4px 10px;font-size:12px;" onclick="vpDrillSetPage(${pi})">${pi+1}</button>`).join("")}
        </div>
      </div>
    </div>
  ` : "";

  const scoreHtml = (!isRev && subDone && d.scoreInfo) ? renderProfessionalMarksheetHTML(
    buildVarshikMarksheetData("drill"),
    `<button type="button" class="btn btn-amber" onclick="openMasterDrill('${d.subId}','${d.qType}','test',true)">🔄 फिर से घुमाकर टेस्ट दें</button>
     <button type="button" class="btn btn-primary" onclick="goRoot('varshik_hub')">🏠 वार्षिक केंद्र</button>`,
    ["q2","q3","q4","special"].includes(d.qType) ? "💡 नीचे हर प्रश्न के आदर्श उत्तर से मिलाकर अपने अंक चुनें — ऊपर की मार्कशीट अपने आप अपडेट होगी!" : ""
  ) : "";

  let listHtml = "";
  if (!totalItems) {
    listHtml = `<div class="card"><p style="color:#94a3b8;">इस श्रेणी में अभी प्रश्न उपलब्ध नहीं हैं। कृपया दूसरा प्रश्न प्रकार चुनें।</p></div>`;
  } else if (d.qType === "mcq") {
    listHtml = pageItems.map((it, idx) => {
      const gNo = startIdx + idx + 1;
      const picked = d.ans.mcq[it.id];
      const ok = subDone && picked === it.ansIdx;
      return `
        <div class="vp-q-card ${!isRev && subDone ? (ok ? 'res-ok' : 'res-bad') : ''}">
          <div class="qa-q">(${gNo}) ${esc(it.q)} <span class="badge" style="margin-left:4px;">${esc(it.chap)}</span></div>
          ${isRev
            ? `<div class="qa-a">✅ सही उत्तर: <strong>${esc(it.ansText)}</strong></div>`
            : it.opts.map((op, oi) => {
                let cls = "quiz-opt";
                if (subDone) { if (oi === it.ansIdx) cls += " correct"; else if (picked === oi) cls += " wrong"; }
                else if (picked === oi) cls += " correct";
                return `<button type="button" class="${cls}" style="padding:9px 12px;font-size:13.5px;" onclick="vpDrillMcq('${it.id}', ${oi})">${String.fromCharCode(2309 + oi)}. ${esc(op)}</button>`;
              }).join("") + (subDone ? `<div style="font-size:12.5px;color:${ok?'#6ee7b7':'#fca5a5'};margin-top:4px;">${ok ? '✅ सही!' : '❌ सही उत्तर: ' + esc(it.ansText)}</div>` : '')}
        </div>
      `;
    }).join("");
  } else if (d.qType === "blank") {
    listHtml = pageItems.map((it, idx) => {
      const gNo = startIdx + idx + 1;
      const val = d.ans.blank[it.id] || "";
      const ok = subDone && normHinEng(val) === normHinEng(it.ansText);
      return `
        <div class="vp-q-card ${!isRev && subDone ? (ok ? 'res-ok' : 'res-bad') : ''}">
          <div class="qa-q">(${gNo}) ${esc(it.prompt).replace("____________", '<span class="blank-fill-pill">' + (isRev ? esc(it.ansText) : (val ? esc(val) : '______')) + '</span>')} <span class="badge" style="margin-left:4px;">${esc(it.chap)}</span></div>
          ${isRev
            ? `<div class="qa-a">✅ सही शब्द: <strong>${esc(it.ansText)}</strong></div>`
            : `<div class="mt-12">${it.chips.map((ch, ci) => `<button type="button" class="chip-choice ${val===ch?'selected':''}" onclick="vpDrillBlankIdx('${it.id}', ${ci})">${esc(ch)}</button>`).join("")}</div>` +
              (subDone ? `<div style="font-size:12.5px;color:${ok?'#6ee7b7':'#fca5a5'};margin-top:6px;">${ok ? '✅ सही भरा!' : '❌ सही शब्द: ' + esc(it.ansText)}</div>` : '')}
        </div>
      `;
    }).join("");
  } else if (d.qType === "tf") {
    listHtml = pageItems.map((it, idx) => {
      const gNo = startIdx + idx + 1;
      const val = d.ans.tf[it.id];
      const ok = subDone && val === it.isTrue;
      return `
        <div class="vp-q-card ${!isRev && subDone ? (ok ? 'res-ok' : 'res-bad') : ''}">
          <div class="qa-q">(${gNo}) ${esc(it.statement)} <span class="badge" style="margin-left:4px;">${esc(it.chap)}</span></div>
          ${isRev
            ? `<div class="qa-a"><strong>${it.isTrue ? '✅ सत्य' : '❌ असत्य'}</strong> — ${esc(it.reason)}</div>`
            : `<div class="tf-row">
                 <button type="button" class="btn ${val===true?'btn-green':''}" style="padding:6px 14px;" onclick="vpDrillTf('${it.id}', true)">✅ सत्य</button>
                 <button type="button" class="btn ${val===false?'btn-danger':''}" style="padding:6px 14px;" onclick="vpDrillTf('${it.id}', false)">❌ असत्य</button>
               </div>` + (subDone ? `<div style="font-size:12.5px;color:${ok?'#6ee7b7':'#fca5a5'};margin-top:6px;">${ok ? '✅ सही!' : '❌ गलत!'} ${esc(it.reason)}</div>` : '')}
        </div>
      `;
    }).join("");
  } else if (d.qType === "match") {
    listHtml = pageItems.map((st, localSi) => {
      const realSetIdx = startIdx + localSi;
      return `
      <div class="vp-q-card">
        <div style="font-weight:800;color:#fde047;margin-bottom:10px;">🔗 सही जोड़ी सेट ${st.setNo} (${st.pairs.length} अंक)</div>
        ${st.pairs.map((p, pi) => {
          const chosen = d.ans.match[p.id] || "";
          const ok = subDone && chosen === p.right;
          const usedInSet = new Set(st.pairs.filter(x => x.id !== p.id && d.ans.match[x.id]).map(x => d.ans.match[x.id]));
          return `
            <div class="match-row-card ${!isRev && subDone ? (ok ? 'res-ok' : 'res-bad') : ''}">
              <div class="match-left-head">
                <div>
                  <strong style="color:#fff;font-size:14px;">(${pi+1}) ${esc(p.left)}</strong>
                  <div style="font-size:11px;color:#94a3b8;">${esc(p.chap)}</div>
                </div>
                ${isRev
                  ? `<span class="badge badge-green">${esc(p.right)}</span>`
                  : `<span class="match-chosen-pill">${chosen ? '✓ ' + esc(chosen) : 'सही जोड़ी टैप करें'}</span>`}
              </div>
              ${isRev ? '' : `
                <div class="match-chip-wrap">
                  ${st.rightOpts.map((opt, oi) => `<button type="button" class="match-chip-btn ${chosen===opt?'selected':(usedInSet.has(opt)?'used-other':'')}" ${subDone?'disabled':''} onclick="vpDrillMatchIdx(${realSetIdx}, '${p.id}', ${oi})">${esc(opt)}</button>`).join("")}
                </div>
                ${subDone ? `<div style="font-size:12.5px;margin-top:6px;color:${ok?'#6ee7b7':'#fca5a5'};">${ok ? '✅ सही जोड़ी!' : '❌ सही जोड़ी: ' + esc(p.right)}</div>` : ''}
              `}
            </div>
          `;
        }).join("")}
      </div>
    `;
    }).join("");
  } else if (d.qType === "oneword") {
    listHtml = pageItems.map((it, idx) => {
      const gNo = startIdx + idx + 1;
      const val = d.ans.oneword[it.id] || "";
      const ok = subDone && isOneWordMatch(val, it.ansText);
      return `
        <div class="vp-q-card ${!isRev && subDone ? (ok ? 'res-ok' : 'res-bad') : ''}">
          <div class="qa-q">(${gNo}) ${esc(it.q)} <span class="badge" style="margin-left:4px;">${esc(it.chap)}</span></div>
          ${isRev
            ? `<div class="qa-a">✅ उत्तर: <strong>${esc(it.ansText)}</strong></div>`
            : `<input class="input-field mt-12" ${subDone?'readonly':''} value="${esc(val)}" placeholder="एक शब्द या एक वाक्य में उत्तर लिखें..." oninput="vpDrillOneWord('${it.id}', this.value)">` +
              (subDone ? `<div style="font-size:12.5px;color:${ok?'#6ee7b7':'#fde047'};margin-top:6px;">${ok ? '✅ सही उत्तर!' : '📌 सही उत्तर:'} <strong>${esc(it.ansText)}</strong></div>` : '')}
        </div>
      `;
    }).join("");
  } else {
    // q2, q3, q4, special
    listHtml = pageItems.map((it, idx) => {
      const gNo = startIdx + idx + 1;
      const m = it.marks || 2;
      const chosenM = d.ans.subjSelf[it.id];
      const txtVal = d.ans.subjText[it.id] || "";
      const gradeOpts = m <= 2 ? [2, 1, 0] : (m === 3 ? [3, 2, 1, 0] : [m, Math.max(1, m-1), Math.floor(m/2), 0].filter((v,i,a)=>a.indexOf(v)===i));
      return `
        <div class="vp-q-card">
          <div class="qa-q">
            <span class="badge badge-amber" style="margin-right:6px;">${m} अंक</span>
            ${it.tag ? `<span class="badge badge-purple" style="margin-right:6px;">${esc(it.tag)}</span>` : ''}
            (${gNo}) <span style="white-space:pre-line;">${esc(it.q)}</span>
            ${it.chap ? `<span class="badge" style="margin-left:4px;">${esc(it.chap)}</span>` : ''}
          </div>
          ${isRev
            ? `<div class="qa-a mt-12">${esc(it.a)}</div>`
            : `<textarea class="input-field mt-12" rows="3" placeholder="अपना उत्तर यहाँ लिखकर अभ्यास करें (या कॉपी में लिखें)..." oninput="vpDrillSubjText('${it.id}', this.value)">${esc(txtVal)}</textarea>` +
              (subDone ? `<div class="qa-a mt-12"><strong style="color:#6ee7b7;">✅ आदर्श बोर्ड उत्तर:</strong>
${esc(it.a)}</div>
              <div class="flex-row mt-12">
                <span style="font-size:12.5px;color:#fde047;font-weight:700;">स्व-अंक दें:</span>
                ${gradeOpts.map(gm => `<button type="button" class="grade-btn ${chosenM===gm?(gm===m?'sel-ok':(gm>0?'sel-mid':'sel-no')):''}" onclick="vpDrillSubjSelf('${it.id}', ${gm})">${gm}/${m} अंक</button>`).join("")}
              </div>` : '')}
        </div>
      `;
    }).join("");
  }

  return `
    <div class="vp-hero">
      <div class="flex-between">
        <div>
          <span class="badge badge-amber">${d.subIcon} संपूर्ण पुस्तक अभ्यास • ${esc(d.subName)}</span>
          <h2 style="font-size:18.5px;color:#fff;margin-top:6px;">${esc(d.typeLabel)}</h2>
          <div style="font-size:12.8px;color:#cbd5e1;margin-top:3px;">पूरी किताब के सभी पाठों को मिलाकर कुल <strong>${totalItems}</strong> ${d.qType==='match'?'जोड़ी सेट':'प्रश्न'} (100% किताब के अंदर से घुमा-फिरा कर)</div>
        </div>
        <div class="flex-row">
          <button type="button" class="vp-pill-tab ${d.mode==='test'?'active':''}" onclick="vpDrillSetMode('test')">📝 टेस्ट मोड</button>
          <button type="button" class="vp-pill-tab ${d.mode==='rev'?'active':''}" onclick="vpDrillSetMode('rev')">📖 रिवीज़न मोड</button>
          <button type="button" class="btn btn-green" style="padding:7px 11px;font-size:12.5px;" onclick="openMasterDrill('${d.subId}','${d.qType}','${d.mode}',true)">🔄 क्रम व प्रश्न घुमाएँ</button>
        </div>
      </div>
    </div>

    ${scoreHtml}
    ${pagerHtml}
    ${listHtml}
    ${pagerHtml}

    ${!isRev ? `
      <div class="card mt-12" style="text-align:center;border-color:rgba(16,185,129,0.6);">
        ${!subDone
          ? `<button type="button" class="btn btn-green" style="padding:12px 24px;font-size:15px;" onclick="submitVpDrill()">✅ सभी उत्तर जमा करें व परिणाम देखें</button>`
          : `<div class="flex-row" style="justify-content:center;">
               <button type="button" class="btn btn-amber" style="padding:10px 18px;" onclick="openMasterDrill('${d.subId}','${d.qType}','test',true)">🔄 नए घुमाए हुए सेट से फिर टेस्ट दें</button>
               <button type="button" class="btn btn-primary" style="padding:10px 18px;" onclick="goBack()">⬅️ दूसरे प्रश्न प्रकार पर जाएँ</button>
             </div>`}
      </div>
    ` : ''}
  `;
}


/* ================= LIVE AUTO-VOICE TAP TEST (EVERY SUBJECT, ALL TYPES IN 4 OPTIONS, AUTO-NEXT, NO REVERSE) ================= */
let vpAutoVoice = null;
let vpAutoNextTimer = null;
let vpTypeTimer = null;

function clearVpTypeTimer() {
  if (vpTypeTimer) { clearInterval(vpTypeTimer); vpTypeTimer = null; }
}

function clearVpAutoTimers() {
  if (vpAutoNextTimer) { clearTimeout(vpAutoNextTimer); vpAutoNextTimer = null; }
  clearVpTypeTimer();
}

function buildAutoVoiceQuestions(subId, scope, seed, customChapters) {
  // scope: "mix" | "obj" | "big" | "mcq" | "blank" | "tf" | "match" | "oneword" | "q2" | "q3" | "q4"
  const rng = vpRandFactory(seed);
  const fullCatalog = getVarshikCatalog();
  const catalog = (customChapters && customChapters.length)
    ? customChapters
    : fullCatalog.filter(c => c.subId === subId);

  const subIdsInScope = new Set(catalog.map(c => c.subId));
  const sameSubFull = fullCatalog.filter(c => subIdsInScope.has(c.subId));

  const allFacts = [];
  const allBigQas = [];
  function findTextbookReason(ch, keyAns, keyTerm, fallbackStmt) {
    const paras = (ch.paragraphs || []).map(p => String(p.text || "")).join(" ");
    const sentences = paras.split(/(?<=[।.?!])\s+/).map(x => x.trim()).filter(x => x.length > 25);
    const ansWord = String(keyAns || "").split(/[\s(—–,-]+/).find(w => w.length >= 3) || "";
    const termWord = String(keyTerm || "").split(/[\s(—–,-]+/).find(w => w.length >= 3) || "";
    let best = "";
    if (ansWord) best = sentences.find(s => s.includes(ansWord)) || "";
    if (!best && termWord) best = sentences.find(s => s.includes(termWord)) || "";
    if (!best && sentences.length) best = sentences[0];
    const base = fallbackStmt ? String(fallbackStmt).trim() : "";
    if (best && base && !best.includes(base.slice(0, 20))) {
      const shortBest = best.length > 220 ? (best.slice(0, 218).trim() + "…") : best;
      return base + " पाठ के अनुसार: " + shortBest;
    }
    if (best) return best.length > 240 ? (best.slice(0, 238).trim() + "…") : best;
    return base || ("यह तथ्य पाठ '" + ch.shortTitle + "' के मुख्य बिंदु पर आधारित है।");
  }

  catalog.forEach(ch => {
    (ch.facts || []).forEach(f => {
      const deepReason = findTextbookReason(ch, f.ans, f.term, f.stmt);
      allFacts.push(Object.assign({ chapTitle: ch.shortTitle, deepReason: deepReason }, f));
    });
    (ch.qas || []).forEach(q => {
      const deepReason = "यह " + (q.marks || 3) + " अंक का महत्वपूर्ण बोर्ड प्रश्न पाठ '" + ch.shortTitle + "' से लिया गया है। मुख्य बिंदु: " + String(q.a || "").replace(/\n+/g, " ");
      allBigQas.push({ marks: q.marks || 3, q: q.q, a: q.a, chap: ch.shortTitle, deepReason: deepReason });
    });
    (ch.definitions || []).forEach(d => {
      const deepReason = "पाठ '" + ch.shortTitle + "' की प्रमुख परिभाषा: " + d.term + " — " + d.meaning;
      allBigQas.push({ marks: 2, q: "'" + d.term + "' को परिभाषित कीजिए।", a: d.term + ": " + d.meaning, chap: ch.shortTitle, deepReason: deepReason });
    });
  });

  // Distractor pools from same subject(s) so even 1-chapter tests have 4 rich options
  const factAnsPool = Array.from(new Set(sameSubFull.flatMap(c => (c.facts || []).map(f => f.ans)).filter(a => a && a.length <= 70)));
  const matchRightPool = Array.from(new Set(sameSubFull.flatMap(c => (c.facts || []).map(f => String(f.matchRight || f.ans || "").trim())).filter(Boolean)));
  const bigAnsPool = sameSubFull.flatMap(c => [
    ...(c.qas || []).map(x => String(x.a || "").trim()),
    ...(c.definitions || []).map(d => d.term + ": " + d.meaning)
  ]).filter(a => a.length > 15);

  function pickFactDist(correct, pool, n) {
    const cNorm = normHinEng(correct);
    const list = vpShuffle(pool.filter(x => normHinEng(x) !== cNorm), rng);
    const out = list.slice(0, n);
    while (out.length < n) out.push("इनमें से कोई नहीं (" + (out.length + 1) + ")");
    return out;
  }

  function pickBigDist(correctAns, n) {
    const cNorm = normHinEng(correctAns);
    const uniqueOther = [];
    const seen = new Set([cNorm]);
    vpShuffle(bigAnsPool, rng).forEach(a => {
      const k = normHinEng(a);
      if (!seen.has(k)) { seen.add(k); uniqueOther.push(a); }
    });
    const out = uniqueOther.slice(0, n);
    while (out.length < n) out.push("यह उत्तर इस प्रश्न से संबंधित नहीं है। (" + (out.length + 1) + ")");
    return out;
  }

  const shFacts = vpShuffle(allFacts, rng);
  let fc = 0;
  const nextF = () => shFacts.length ? shFacts[(fc++) % shFacts.length] : null;
  const qs = [];

  function pushMcqs(count) {
    for (let i = 0; i < count; i++) {
      const f = nextF(); if (!f) break;
      const opts = vpShuffle([f.ans, ...pickFactDist(f.ans, factAnsPool, 3)], rng);
      qs.push({
        kind: "सही विकल्प",
        marks: 1,
        chap: f.chapTitle,
        q: f.q,
        speakQ: "सही विकल्प चुनिए। " + f.q,
        opts,
        ansIdx: opts.indexOf(f.ans),
        ansText: f.ans,
        deepExplain: f.deepReason || f.stmt || ""
      });
    }
  }

  function pushBlanks(count) {
    for (let i = 0; i < count; i++) {
      const f = nextF(); if (!f) break;
      let prompt = f.stmt || f.q;
      if (prompt.includes(f.ans)) prompt = prompt.replace(f.ans, "________");
      else prompt = cleanVarshikMatchLeft(f.q) + " : ________";
      const opts = vpShuffle([f.ans, ...pickFactDist(f.ans, factAnsPool, 3)], rng);
      qs.push({
        kind: "रिक्त स्थान",
        marks: 1,
        chap: f.chapTitle,
        q: prompt,
        speakQ: "रिक्त स्थान भरिए। " + prompt.replace(/________/g, "खाली स्थान"),
        opts,
        ansIdx: opts.indexOf(f.ans),
        ansText: f.ans,
        deepExplain: f.deepReason || f.stmt || ""
      });
    }
  }

  function pushTfs(count) {
    for (let i = 0; i < count; i++) {
      const f = nextF(); if (!f) break;
      const isT = (i % 2 === 0) ? (rng() > 0.35) : (rng() > 0.65);
      let stmt = "";
      if (isT) {
        stmt = (f.stmt && f.stmt.length > 10) ? f.stmt : (cleanVarshikMatchLeft(f.q) + " — " + f.ans + "।");
      } else {
        const fake = pickFactDist(f.ans, factAnsPool, 1)[0];
        stmt = (f.stmt && f.stmt.includes(f.ans))
          ? f.stmt.replace(f.ans, fake)
          : (cleanVarshikMatchLeft(f.q) + " का सही उत्तर '" + fake + "' है।");
      }
      const opts = ["सत्य (सही कथन)", "असत्य (गलत कथन)"];
      qs.push({
        kind: "सत्य / असत्य",
        marks: 1,
        chap: f.chapTitle,
        q: stmt,
        speakQ: "सत्य या असत्य बताइए। " + stmt,
        opts,
        ansIdx: isT ? 0 : 1,
        ansText: isT ? "सत्य (सही कथन)" : ("असत्य — सही तथ्य: " + f.ans),
        deepExplain: f.deepReason || f.stmt || ""
      });
    }
  }

  function pushMatches(count) {
    const usedMatchL = new Set();
    let added = 0;
    for (let i = 0; i < Math.max(shFacts.length, count * 3) && added < count; i++) {
      const f = nextF(); if (!f) break;
      const left = cleanVarshikMatchLeft(f.matchLeft || f.term || f.q);
      const right = String(f.matchRight || f.ans || "").trim();
      if (!left || !right || normHinEng(left) === normHinEng(right) || usedMatchL.has(left)) continue;
      usedMatchL.add(left);
      const dist = pickFactDist(right, matchRightPool.filter(x => normHinEng(x) !== normHinEng(left)), 3);
      const opts = vpShuffle([right, ...dist], rng);
      qs.push({
        kind: "सही जोड़ी",
        marks: 1,
        chap: f.chapTitle,
        q: "सही जोड़ी चुनिए:  " + left,
        speakQ: "सही जोड़ी मिलाइए। " + left + " की सही जोड़ी क्या है?",
        opts,
        ansIdx: opts.indexOf(right),
        ansText: left + " — " + right,
        deepExplain: f.deepReason || f.stmt || ""
      });
      added++;
    }
  }

  function pushOneWords(count) {
    for (let i = 0; i < count; i++) {
      const f = nextF(); if (!f) break;
      const opts = vpShuffle([f.ans, ...pickFactDist(f.ans, factAnsPool, 3)], rng);
      qs.push({
        kind: "एक शब्द / वाक्य उत्तर",
        marks: 1,
        chap: f.chapTitle,
        q: f.q,
        speakQ: "एक शब्द या एक वाक्य का सही उत्तर चुनिए। " + f.q,
        opts,
        ansIdx: opts.indexOf(f.ans),
        ansText: f.ans,
        deepExplain: f.deepReason || f.stmt || ""
      });
    }
  }

  function pushBigQas(filterMarks, limitCount) {
    let pool = allBigQas.slice();
    if (filterMarks === 2) pool = pool.filter(x => x.marks <= 2);
    else if (filterMarks === 3) pool = pool.filter(x => x.marks === 3);
    else if (filterMarks === 4) pool = pool.filter(x => x.marks >= 4);
    const shBig = vpShuffle(pool, rng).slice(0, limitCount).sort((a, b) => a.marks - b.marks);
    shBig.forEach(item => {
      const dist = pickBigDist(item.a, 3);
      const opts = vpShuffle([item.a, ...dist], rng);
      const lbl = item.marks <= 2 ? "अति लघु उत्तरीय (2 अंक)" : (item.marks === 3 ? "लघु उत्तरीय (3 अंक)" : "दीर्घ उत्तरीय (4 अंक)");
      qs.push({
        kind: lbl,
        marks: item.marks,
        isBig: true,
        chap: item.chap,
        q: item.q,
        speakQ: lbl + " प्रश्न। " + item.q + " नीचे दिए गए चार पूर्ण उत्तरों में से सही उत्तर चुनिए।",
        opts,
        ansIdx: opts.indexOf(item.a),
        ansText: item.a,
        deepExplain: item.deepReason || ""
      });
    });
  }

  if (scope === "mcq") pushMcqs(Math.min(25, shFacts.length));
  else if (scope === "blank") pushBlanks(Math.min(25, shFacts.length));
  else if (scope === "tf") pushTfs(Math.min(25, shFacts.length));
  else if (scope === "match") pushMatches(Math.min(20, shFacts.length));
  else if (scope === "oneword") pushOneWords(Math.min(25, shFacts.length));
  else if (scope === "q2") pushBigQas(2, 20);
  else if (scope === "q3") pushBigQas(3, 20);
  else if (scope === "q4") pushBigQas(4, 20);
  else if (scope === "big") pushBigQas(0, 20);
  else if (scope === "obj") {
    const k = Math.min(6, Math.max(3, Math.floor(shFacts.length / 5)));
    pushMcqs(k); pushBlanks(k); pushTfs(k); pushMatches(k); pushOneWords(k);
  } else {
    // Full Board Mix (all 5 objective types + 2, 3, 4 mark big full-answer questions)
    pushMcqs(4); pushBlanks(4); pushTfs(4); pushMatches(4); pushOneWords(4);
    pushBigQas(0, 8);
  }
  return qs;
}

const AV_SCOPE_LABELS = {
  mix: "संपूर्ण मिक्स टेस्ट (छोटे + बड़े सभी)",
  obj: "संपूर्ण वस्तुनिष्ठ (5 प्रकार)",
  big: "बड़े प्रश्न (2, 3 व 4 अंक — 4 पूर्ण उत्तर)",
  mcq: "केवल सही विकल्प (MCQs)",
  blank: "केवल रिक्त स्थान (खाली स्थान)",
  tf: "केवल सत्य / असत्य",
  match: "केवल सही जोड़ी बनाइए",
  oneword: "केवल एक शब्द / वाक्य उत्तर",
  q2: "केवल 2 अंक वाले प्रश्न (4 उत्तर विकल्प)",
  q3: "केवल 3 अंक वाले प्रश्न (4 उत्तर विकल्प)",
  q4: "केवल 4 अंक वाले प्रश्न (4 उत्तर विकल्प)"
};

function startAutoVoiceTest(subId, scope, retwist, customChapters, customTitle) {
  clearVpAutoTimers();
  stopUniversalSpeech();
  const v = ensureVarshikState();
  if (retwist) { v.twistSeed = (v.twistSeed || 1) + 19; saveState(); }
  const subMeta = VARSHIK_SUBJECTS.find(s => s.id === subId) || VARSHIK_SUBJECTS[0];
  const seed = (v.twistSeed || 1) * 53 + subId.charCodeAt(0) * 11 + scope.charCodeAt(0) * 7;
  const questions = buildAutoVoiceQuestions(subId, scope, seed, customChapters);
  if (!questions.length) {
    alert("इस श्रेणी में प्रश्न उपलब्ध नहीं हैं। कृपया 'संपूर्ण मिक्स टेस्ट' चुनें।");
    return;
  }
  const scopeLabel = customTitle || AV_SCOPE_LABELS[scope] || "संपूर्ण मिक्स बोर्ड टेस्ट";

  vpAutoVoice = {
    subId,
    subName: subMeta.name,
    subShort: subMeta.short,
    subIcon: subMeta.icon,
    scope,
    scopeLabel,
    customChapters: customChapters || null,
    questions,
    idx: 0,
    locked: false,
    pickedIdx: null,
    autoSpeak: true,
    answers: [],
    done: false
  };

  const cur = navStack[navStack.length - 1];
  if (cur && cur.view === "varshik_autovoice") {
    cur.label = "🎙️ " + subMeta.short + " ऑटो-वॉइस टेस्ट";
    renderApp();
    window.scrollTo(0, 0);
  } else {
    pushView({ view: "varshik_autovoice", label: "🎙️ " + subMeta.short + " ऑटो-वॉइस टेस्ट" });
  }
  setTimeout(() => speakCurrentAutoVoiceQ(), 260);
}

function startDayAutoVoiceTest(planDays, dayNum) {
  const sched = buildVarshikSchedule(planDays);
  const dObj = sched.find(x => x.day === dayNum);
  if (!dObj) return;
  const primarySub = dObj.subId || (dObj.subIds && dObj.subIds[0]) || "geo";
  startAutoVoiceTest(primarySub, "mix", true, dObj.chapters, "दिन " + dayNum + " — ऑटो-वॉइस टेस्ट");
}

function speakCurrentAutoVoiceQ() {
  if (!vpAutoVoice || vpAutoVoice.done || !vpAutoVoice.autoSpeak) return;
  const q = vpAutoVoice.questions[vpAutoVoice.idx];
  if (!q) return;
  speakTextUniversal(q.speakQ || q.q, "प्रश्न " + (vpAutoVoice.idx + 1), null);
}

function speakCurrentAutoVoiceAllOptions() {
  if (!vpAutoVoice || vpAutoVoice.done) return;
  const q = vpAutoVoice.questions[vpAutoVoice.idx];
  if (!q) return;
  const optLetters = ["विकल्प अ", "विकल्प ब", "विकल्प स", "विकल्प द"];
  const fullTxt = (q.speakQ || q.q) + "। " + q.opts.map((o, i) => (optLetters[i] || ("विकल्प " + (i+1))) + ": " + o).join("। ");
  speakTextUniversal(fullTxt, "प्रश्न व विकल्प", null);
}

function toggleVpAutoSpeak() {
  if (!vpAutoVoice) return;
  vpAutoVoice.autoSpeak = !vpAutoVoice.autoSpeak;
  if (!vpAutoVoice.autoSpeak) stopUniversalSpeech();
  else speakCurrentAutoVoiceQ();
  renderApp();
}

function buildPopupExplainPayload(q, isCorrect) {
  const ansStr = String(q.ansText || q.opts[q.ansIdx] || "").trim();
  const reasonStr = String(q.deepExplain || "").trim();
  const chapLine = q.chap ? (" (पाठ: " + q.chap + ")") : "";
  const statusSpeech = isCorrect ? "बिल्कुल सही जवाब! " : "यह उत्तर गलत था। ";
  let displayTxt = "✅ सही उत्तर: " + ansStr;
  let speakTxt = statusSpeech + "सही उत्तर है: " + ansStr + "। ";
  if (reasonStr && !q.isBig) {
    displayTxt += "\n\n📖 यह क्यों सही है" + chapLine + ":\n" + reasonStr;
    speakTxt += "यह इसलिए सही है क्योंकि: " + reasonStr;
  } else if (q.isBig) {
    displayTxt += "\n\n📖 पाठ संदर्भ: " + (q.chap || "मुख्य पाठ्यक्रम") + " — परीक्षा में इन सभी प्रमुख बिंदुओं को स्पष्ट लिखें।";
    speakTxt += "यह प्रश्न पाठ " + (q.chap || "") + " से है।";
  }
  let enHint = "";
  if (/[\u0900-\u097F]/.test(ansStr)) {
    enHint = (typeof getEnglishLineForHindi === "function") ? getEnglishLineForHindi(ansStr) : "";
    if (reasonStr && !q.isBig && typeof getEnglishLineForHindi === "function") {
      const rEn = getEnglishLineForHindi(reasonStr);
      if (rEn && rEn !== enHint) enHint = (enHint ? (enHint + " — ") : "") + rEn;
    }
  } else if (/[A-Za-z]{2,}/.test(ansStr)) {
    const aHi = (typeof getHindiLineForEnglish === "function") ? getHindiLineForEnglish(ansStr) : "";
    const rHi = (reasonStr && typeof getHindiLineForEnglish === "function") ? getHindiLineForEnglish(reasonStr) : "";
    enHint = [aHi, (rHi && rHi !== aHi ? rHi : "")].filter(Boolean).join(" • ");
  }
  return { displayTxt, speakTxt, enHint };
}

function startPopupAutoSpeakAndType(isManualReplay) {
  if (!vpAutoVoice || vpAutoVoice.done || !vpAutoVoice.locked) return;
  clearVpTypeTimer();
  stopUniversalSpeech();

  const q = vpAutoVoice.questions[vpAutoVoice.idx];
  if (!q) return;
  const isCorrect = (vpAutoVoice.pickedIdx === q.ansIdx);
  const payload = buildPopupExplainPayload(q, isCorrect);
  const box = document.getElementById("avtLiveTypeBox");
  if (!box) return;

  const enFooter = payload.enHint ? ('<span class="bi-en" style="margin-top:6px;border-top:1px dashed rgba(147,197,253,0.28);padding-top:4px;">' + esc(payload.enHint) + '</span>') : '';
  const shouldSpeak = isManualReplay || vpAutoVoice.autoSpeak;
  if (!shouldSpeak) {
    box.innerHTML = esc(payload.displayTxt) + enFooter;
    return;
  }

  speakTextUniversal(payload.speakTxt, "सही उत्तर व कारण", null);

  const speedSel = document.getElementById("speakSpeedSel");
  const rate = speedSel ? (parseFloat(speedSel.value) || 0.92) : 0.92;
  const tokens = payload.displayTxt.split(/(\s+)/);
  let pos = 0;
  let built = "";
  const msPerToken = Math.max(45, Math.round(112 / rate));

  box.innerHTML = '<span class="avt-caret"></span>';
  vpTypeTimer = setInterval(() => {
    const liveBox = document.getElementById("avtLiveTypeBox");
    if (!liveBox || !vpAutoVoice || !vpAutoVoice.locked) {
      clearVpTypeTimer();
      return;
    }
    if (pos >= tokens.length) {
      liveBox.innerHTML = esc(payload.displayTxt) + enFooter;
      liveBox.scrollTop = liveBox.scrollHeight;
      clearVpTypeTimer();
      return;
    }
    built += tokens[pos++];
    if (pos < tokens.length && /^\s+$/.test(tokens[pos])) {
      built += tokens[pos++];
    }
    liveBox.innerHTML = esc(built) + '<span class="avt-caret"></span>';
    liveBox.scrollTop = liveBox.scrollHeight;
  }, msPerToken);
}

function pickAutoVoiceOption(optIdx) {
  if (!vpAutoVoice || vpAutoVoice.done || vpAutoVoice.locked) return;
  const keepY = window.scrollY || window.pageYOffset || 0;
  unlockAudioForWebView();
  clearVpAutoTimers();
  stopUniversalSpeech();

  vpAutoVoice.locked = true;
  vpAutoVoice.pickedIdx = optIdx;

  const q = vpAutoVoice.questions[vpAutoVoice.idx];
  const isCorrect = (optIdx === q.ansIdx);
  if (vpAutoVoice.answers.length <= vpAutoVoice.idx) {
    vpAutoVoice.answers.push({ qObj: q, pickedIdx: optIdx, isCorrect });
  }
  renderApp();
  // Lock scroll position so the Question stays visible at the top and never jumps downward!
  window.scrollTo(0, keepY);
  setTimeout(() => {
    window.scrollTo(0, keepY);
    startPopupAutoSpeakAndType(false);
  }, 40);
  setTimeout(() => window.scrollTo(0, keepY), 160);
}

function speakAutoVoiceCorrectAnswer() {
  startPopupAutoSpeakAndType(true);
}

function nextAutoVoiceQuestion() {
  if (!vpAutoVoice || vpAutoVoice.done || !vpAutoVoice.locked) return;
  clearVpAutoTimers();
  stopUniversalSpeech();

  vpAutoVoice.idx++;
  vpAutoVoice.locked = false;
  vpAutoVoice.pickedIdx = null;

  if (vpAutoVoice.idx >= vpAutoVoice.questions.length) {
    finishAutoVoiceTest();
  } else {
    renderApp();
    window.scrollTo({ top: 0, behavior: "smooth" });
    setTimeout(() => speakCurrentAutoVoiceQ(), 220);
  }
}

function finishAutoVoiceTest() {
  if (!vpAutoVoice || vpAutoVoice.done) return;
  clearVpAutoTimers();
  stopUniversalSpeech();
  vpAutoVoice.done = true;
  if (!vpAutoVoice.certNo) vpAutoVoice.certNo = makeVarshikCertNo();

  let totalGot = 0, totalMax = 0, objGot = 0, objMax = 0, subjGot = 0, subjMax = 0;
  vpAutoVoice.answers.forEach(a => {
    const m = a.qObj.marks || 1;
    totalMax += m;
    if (a.qObj.isBig) subjMax += m; else objMax += m;
    if (a.isCorrect) {
      totalGot += m;
      if (a.qObj.isBig) subjGot += m; else objGot += m;
    }
  });
  const pct = totalMax ? Math.round((totalGot / totalMax) * 100) : 0;
  vpAutoVoice.summary = { totalGot, totalMax, objGot, objMax, subjGot, subjMax, pct };

  const v = ensureVarshikState();
  v.fullPaperHistory.unshift({
    title: "🎙️ ऑटो-वॉइस: " + vpAutoVoice.subShort + " (" + vpAutoVoice.scopeLabel + ")",
    subId: vpAutoVoice.subId,
    subName: vpAutoVoice.subName,
    score: totalGot,
    max: totalMax,
    objGot, objMax, subjGot, subjMax, pct,
    date: new Date().toLocaleDateString("hi-IN")
  });
  if (v.fullPaperHistory.length > 50) v.fullPaperHistory.length = 50;
  saveState();
  renderApp();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderAutoVoiceCardsGrid(catalog) {
  return `
    <div class="card mb-12" style="border:1.5px solid rgba(16,185,129,0.6);background:linear-gradient(135deg,#082138,#111827);">
      <div style="font-weight:800;font-size:16px;color:#6ee7b7;">🎙️ लाइव ऑटो-वॉइस स्मार्ट टेस्ट (हरा-लाल तुरंत जाँच • नीचे सही उत्तर पॉप-अप • प्रोफ़ेशनल मार्कशीट)</div>
      <p style="font-size:13px;color:#cbd5e1;margin-top:5px;">
        • ऐप <strong>खुद बोलकर प्रश्न पूछेगा</strong>—सही विकल्प, खाली स्थान, सत्य/असत्य, सही जोड़ी, एक शब्द और 2, 3, 4 अंक के बड़े प्रश्न।<br>
        • किसी भी विकल्प पर टैप करते ही <strong>सही उत्तर हरा</strong> और बाकी <strong>गलत विकल्प लाल</strong> हो जाएँगे तथा नीचे से सही उत्तर का पॉप-अप खुलेगा (उत्तर लॉक रहेगा, बदला नहीं जा सकेगा)।<br>
        • आपके खुद <strong>अगला प्रश्न →</strong> दबाने पर ही नया प्रश्न आएगा और अंत में <strong>प्रोफ़ेशनल बोर्ड मार्कशीट</strong> मिलेगी!
      </p>
    </div>

    <div class="grid-cards">
      ${VARSHIK_SUBJECTS.map(s => {
        const sChaps = catalog.filter(c => c.subId === s.id);
        const fCnt = sChaps.reduce((a, c) => a + (c.facts ? c.facts.length : 0), 0);
        const qCnt = sChaps.reduce((a, c) => a + (c.qas ? c.qas.length : 0) + (c.definitions ? c.definitions.length : 0), 0);
        return `
          <div class="card" style="border:1.5px solid rgba(56,189,248,0.48);">
            <div class="flex-between">
              <span style="font-size:26px;">${s.icon}</span>
              <span class="badge badge-green">वॉइस टेस्ट • मार्कशीट</span>
            </div>
            <div class="card-title mt-12">${s.name}</div>
            <div class="card-desc">पूरी किताब के सभी ${sChaps.length} पाठ (${fCnt} एक-अंकीय + ${qCnt} बड़े प्रश्न)</div>
            <div style="display:flex;flex-direction:column;gap:7px;margin-top:12px;">
              <button type="button" class="btn btn-amber" style="width:100%;justify-content:center;padding:9px;" onclick="startAutoVoiceTest('${s.id}','mix',true)">🎙️ संपूर्ण मिक्स टेस्ट (छोटे + बड़े सभी)</button>
              <div class="flex-row">
                <button type="button" class="btn btn-primary" style="flex:1;justify-content:center;padding:6px 6px;font-size:12px;" onclick="startAutoVoiceTest('${s.id}','obj',true)">☑️ सभी वस्तुनिष्ठ</button>
                <button type="button" class="btn btn-green" style="flex:1;justify-content:center;padding:6px 6px;font-size:12px;" onclick="startAutoVoiceTest('${s.id}','big',true)">📄 2/3/4 अंक (4 उत्तर)</button>
              </div>
              <div class="flex-row" style="gap:5px;">
                <button type="button" class="btn" style="flex:1;justify-content:center;padding:5px 4px;font-size:11.5px;" onclick="startAutoVoiceTest('${s.id}','mcq',true)">विकल्प</button>
                <button type="button" class="btn" style="flex:1;justify-content:center;padding:5px 4px;font-size:11.5px;" onclick="startAutoVoiceTest('${s.id}','blank',true)">खाली स्थान</button>
                <button type="button" class="btn" style="flex:1;justify-content:center;padding:5px 4px;font-size:11.5px;" onclick="startAutoVoiceTest('${s.id}','tf',true)">सत्य/असत्य</button>
                <button type="button" class="btn" style="flex:1;justify-content:center;padding:5px 4px;font-size:11.5px;" onclick="startAutoVoiceTest('${s.id}','match',true)">जोड़ी</button>
                <button type="button" class="btn" style="flex:1;justify-content:center;padding:5px 4px;font-size:11.5px;" onclick="startAutoVoiceTest('${s.id}','oneword',true)">एक शब्द</button>
              </div>
            </div>
          </div>
        `;
      }).join("")}
    </div>
  `;
}

function viewAutoVoiceHubPage() {
  const catalog = getVarshikCatalog();
  return `
    <div class="vp-hero">
      <span class="badge badge-green">🎙️ खुद प्रश्न पूछेगा • हरा-लाल तुरंत जाँच • प्रोफ़ेशनल मार्कशीट</span>
      <h1 style="font-size:20px;font-weight:900;color:#fff;margin-top:8px;">ऑटो-वॉइस स्मार्ट टेस्ट (सभी 5 विषय अलग-अलग)</h1>
      <p style="font-size:13.2px;color:#e2e8f0;margin-top:4px;">अपना विषय चुनें—ऐप बोलकर प्रश्न पूछेगा, विकल्प चुनते ही सही उत्तर हरा व गलत विकल्प लाल होंगे, और अंत में शानदार बोर्ड मार्कशीट मिलेगी।</p>
      <div class="mt-12">
        <button type="button" class="btn btn-primary" onclick="goRoot('varshik_hub')">📅 30/60-दिन रिवीज़न प्लान व पूर्ण पेपर देखें</button>
      </div>
    </div>
    ${renderAutoVoiceCardsGrid(catalog)}
  `;
}

function viewVarshikAutoVoice() {
  if (!vpAutoVoice) return viewAutoVoiceHubPage();
  const s = vpAutoVoice;

  if (s.done) {
    const ms = buildVarshikMarksheetData("autovoice");
    const wrongList = s.answers.filter(a => !a.isCorrect);
    const retryAction = (s.subId === "soc" || s.subId === "eco")
      ? `startQuick7SubPractice('${s.subId}')`
      : `startAutoVoiceTest('${s.subId}','${s.scope}',true)`;
    const extraBtns = `
      <button type="button" class="btn btn-amber" onclick="${retryAction}">🔄 घुमाकर नया टेस्ट दें</button>
      <button type="button" class="btn btn-primary" onclick="goRoot('autovoice_hub')">🎙️ दूसरा विषय चुनें</button>
      <button type="button" class="btn btn-green" onclick="goRoot('board_result_hub')">🎓 7-विषय संयुक्त मार्कशीट व रिजल्ट</button>
      <button type="button" class="btn" onclick="goRoot('varshik_hub')">🏠 वार्षिक केंद्र</button>
    `;

    return `
      ${renderProfessionalMarksheetHTML(ms, extraBtns, "")}
      ${renderConsolidated7SubjectMarksheetHTML()}

      ${wrongList.length ? `
        <div class="section-title">📌 गलत हुए प्रश्नों के सही पूर्ण उत्तर (${wrongList.length})</div>
        ${wrongList.map((w, i) => `
          <div class="vp-q-card res-bad">
            <div class="qa-q">
              <span class="badge badge-amber" style="margin-right:6px;">${esc(w.qObj.kind)} • ${w.qObj.marks} अंक</span>
              (${i+1}) ${esc(w.qObj.q)}
            </div>
            <div style="font-size:12.5px;color:#fca5a5;margin:6px 0;">❌ आपने चुना था: ${esc(w.qObj.opts[w.pickedIdx] || "")}</div>
            <div class="qa-a">✅ सही पूर्ण उत्तर:
${esc(w.qObj.ansText)}</div>
          </div>
        `).join("")}
      ` : `
        <div class="card" style="border-color:#10b981;text-align:center;">
          <div style="font-size:34px;">🌟</div>
          <h3 style="color:#6ee7b7;margin-top:6px;">शानदार! एक भी प्रश्न गलत नहीं हुआ!</h3>
          <p style="font-size:13px;color:#cbd5e1;margin-top:4px;">अपनी मार्कशीट सेव करें और अगले विषय का टेस्ट शुरू करें।</p>
        </div>
      `}
    `;
  }

  const q = s.questions[s.idx];
  if (!q) return viewAutoVoiceHubPage();
  const totalQ = s.questions.length;
  const pctBar = Math.round(((s.idx + (s.locked ? 1 : 0)) / totalQ) * 100);
  const optLabels = ["अ", "ब", "स", "द"];
  const isPickedCorrect = s.locked && s.pickedIdx === q.ansIdx;
  const isLastQ = (s.idx + 1 >= totalQ);

  return `
    <div class="avt-lock-banner">
      <span>🔒 <strong>स्मार्ट टेस्ट नियम:</strong> टैप करते ही उत्तर लॉक होकर रंग बदलेगा — सुधार अगले टेस्ट में होगा (पीछे जाना बंद)</span>
      <span class="badge badge-amber">${s.subIcon} ${esc(s.subShort)} • प्रश्न ${s.idx + 1} / ${totalQ}</span>
    </div>

    <div class="progress-bar-wrap mb-12"><div class="progress-bar-fill" style="width:${pctBar}%"></div></div>

    <div class="avt-stage">
      <div class="flex-between">
        <div class="flex-row">
          <span class="badge badge-amber">${esc(q.kind)}</span>
          <span class="badge badge-green">${q.marks} अंक</span>
          ${q.chap ? `<span class="badge">${esc(q.chap)}</span>` : ''}
        </div>
        <div class="flex-row">
          <button type="button" class="btn btn-green" style="padding:5px 10px;font-size:12px;" onclick="speakCurrentAutoVoiceQ()">🔊 प्रश्न सुनें</button>
          <button type="button" class="btn btn-primary" style="padding:5px 10px;font-size:12px;" onclick="speakCurrentAutoVoiceAllOptions()">🎙️ विकल्प सुनें</button>
          <button type="button" class="btn" style="padding:5px 10px;font-size:12px;" onclick="toggleVpAutoSpeak()">${s.autoSpeak ? '🔊 वॉइस ON' : '🔇 वॉइस OFF'}</button>
        </div>
      </div>

      <div class="avt-q-text">प्र.${s.idx + 1}: ${esc(q.q)}</div>

      ${q.isBig ? `<div style="font-size:12.2px;color:#7dd3fc;margin-bottom:10px;font-weight:700;">💡 लिखने का समय बचाएँ — नीचे दिए गए 4 पूरे लिखित उत्तरों में से सही उत्तर टैप करें:</div>` : ''}

      <div>
        ${q.opts.map((op, oi) => {
          let cls = "avt-opt-card";
          let badgeChar = optLabels[oi] || String(oi + 1);
          let tagHtml = "";
          if (s.locked) {
            if (oi === q.ansIdx) {
              cls += " opt-correct";
              badgeChar = "✓";
              tagHtml = s.pickedIdx === oi
                ? `<div><span class="avt-opt-tag ok">✅ आपने सही उत्तर चुना (+${q.marks} अंक)</span></div>`
                : `<div><span class="avt-opt-tag ok">✅ यही सही उत्तर है</span></div>`;
            } else {
              cls += " opt-wrong";
              badgeChar = "✕";
              if (s.pickedIdx === oi) {
                cls += " opt-picked-ring";
                tagHtml = `<div><span class="avt-opt-tag bad">❌ आपने यह चुना था</span></div>`;
              }
            }
          }
          return `
            <button type="button" class="${cls}" ${s.locked ? 'disabled' : ''} onclick="pickAutoVoiceOption(${oi})">
              <span class="avt-opt-badge">${badgeChar}</span>
              <span style="flex:1;">${esc(op)}${tagHtml}</span>
            </button>
          `;
        }).join("")}
      </div>
    </div>

    ${s.locked ? `
      <div class="avt-inline-result ${isPickedCorrect ? '' : 'pop-bad'}" id="avtBottomPopup">
        <div class="flex-between">
          <strong style="font-size:14.5px;color:${isPickedCorrect ? '#6ee7b7' : '#fca5a5'};">
            ${isPickedCorrect ? '🎉 बिल्कुल सही जवाब! (+' + q.marks + ' अंक)' : '❌ यह उत्तर गलत था — सही उत्तर नीचे देखें'}
          </strong>
          <span class="badge ${isPickedCorrect ? 'badge-green' : 'badge-amber'}">लॉक • ${s.idx + 1}/${totalQ}</span>
        </div>
        <div class="avt-popup-ans" id="avtLiveTypeBox">${esc(buildPopupExplainPayload(q, isPickedCorrect).displayTxt)}</div>
      </div>
      <div class="avt-sticky-next-bar">
        <button type="button" class="btn btn-primary" style="padding:7px 11px;font-size:12px;" onclick="startPopupAutoSpeakAndType(true)">🔊 दोबारा सुनें</button>
        <button type="button" class="btn btn-amber" style="padding:8px 16px;font-size:14px;flex:1;justify-content:center;max-width:260px;" onclick="nextAutoVoiceQuestion()">
          ${isLastQ ? '🏆 प्रोफ़ेशनल मार्कशीट देखें' : 'अगला प्रश्न →'}
        </button>
      </div>
    ` : ''}
  `;
}


/* ================= V14: PROFESSIONAL BOARD MARKSHEET CERTIFICATE ENGINE ================= */
let vpLastMarksheetCache = {};

function makeVarshikCertNo() {
  const yr = new Date().getFullYear();
  const rnd = Math.floor(1000 + Math.random() * 9000);
  return "AASH-" + yr + "-" + rnd;
}

function getVarshikGradeInfo(pct) {
  if (pct >= 90) return { grade: "A+", division: "प्रथम श्रेणी — विशेष योग्यता (Distinction)", status: "उत्तीर्ण (PASS)", pass: true, remark: "अद्भुत प्रदर्शन! आपकी तैयारी 95%+ बोर्ड टॉपर स्तर की है। इसी आत्मविश्वास के साथ अभ्यास जारी रखें।" };
  if (pct >= 75) return { grade: "A",  division: "प्रथम श्रेणी — विशेष योग्यता", status: "उत्तीर्ण (PASS)", pass: true, remark: "बहुत शानदार! थोड़ी और बारीकी से रिवीज़न करके आप 90%+ का लक्ष्य आसानी से पा सकती हैं।" };
  if (pct >= 60) return { grade: "B+", division: "प्रथम श्रेणी (First Division)", status: "उत्तीर्ण (PASS)", pass: true, remark: "अच्छा प्रयास! नीचे दिए गए गलत प्रश्नों के सही उत्तर ध्यान से पढ़ें और अगला घुमाया हुआ टेस्ट दें।" };
  if (pct >= 45) return { grade: "B",  division: "द्वितीय श्रेणी (Second Division)", status: "उत्तीर्ण (PASS)", pass: true, remark: "संतोषजनक शुरुआत! रोज़ाना रिवीज़न और ऑटो-वॉइस अभ्यास से आपके अंक तेज़ी से बढ़ेंगे।" };
  if (pct >= 33) return { grade: "C",  division: "तृतीय श्रेणी (उत्तीर्ण)", status: "उत्तीर्ण (PASS)", pass: true, remark: "आप उत्तीर्ण हैं, पर बेहतर बोर्ड परिणाम के लिए कमजोर पाठों को एक बार फिर से रिवीज़न मोड में पढ़ें।" };
  return { grade: "D", division: "पुनः अभ्यास आवश्यक", status: "सुधार आवश्यक", pass: false, remark: "घबराएँ नहीं! पहले रिवीज़न मोड से सभी उत्तर सुनें और समझें, फिर दोबारा यह टेस्ट देकर अपना स्कोर सुधारें।" };
}

function buildVarshikMarksheetData(sourceType) {
  const p = (state && state.profile) ? state.profile : {};
  const stuName = p.name || "विद्यार्थी";
  const stuClass = p.className || "कक्षा 12वीं (Arts — MP Board)";
  const hidePriv = typeof isPersonalHidden === "function" ? isPersonalHidden() : true;
  const schoolLine = hidePriv ? "मध्य प्रदेश बोर्ड अभ्यास पोर्टल (निजी विवरण सुरक्षित)" : (p.school || "मध्य प्रदेश माध्यमिक शिक्षा मण्डल");
  const now = new Date();
  const dateStr = now.toLocaleDateString("hi-IN") + " • " + now.toLocaleTimeString("hi-IN", { hour: "2-digit", minute: "2-digit" });

  let certNo = makeVarshikCertNo();
  let subjectName = "";
  let testType = "";
  let rows = [];
  let totalGot = 0, totalMax = 0;

  if (sourceType === "autovoice" && vpAutoVoice) {
    if (!vpAutoVoice.certNo) vpAutoVoice.certNo = certNo;
    certNo = vpAutoVoice.certNo;
    subjectName = vpAutoVoice.subName;
    testType = "ऑटो-वॉइस स्मार्ट टेस्ट — " + vpAutoVoice.scopeLabel;

    const bucketOrder = [
      { key: "सही विकल्प", label: "सही विकल्प चुनिए (1 अंक)" },
      { key: "रिक्त स्थान", label: "रिक्त स्थान की पूर्ति (1 अंक)" },
      { key: "सत्य / असत्य", label: "सत्य / असत्य (1 अंक)" },
      { key: "सही जोड़ी", label: "सही जोड़ी बनाइए (1 अंक)" },
      { key: "एक शब्द / वाक्य उत्तर", label: "एक शब्द / एक वाक्य उत्तर (1 अंक)" },
      { key: "अति लघु उत्तरीय (2 अंक)", label: "अति लघु उत्तरीय प्रश्न (2 अंक)" },
      { key: "लघु उत्तरीय (3 अंक)", label: "लघु उत्तरीय प्रश्न (3 अंक)" },
      { key: "दीर्घ उत्तरीय (4 अंक)", label: "दीर्घ उत्तरीय प्रश्न (4 अंक)" }
    ];
    const statsMap = {};
    (vpAutoVoice.answers || []).forEach(a => {
      const k = a.qObj.kind || "अन्य प्रश्न";
      const m = a.qObj.marks || 1;
      if (!statsMap[k]) statsMap[k] = { got: 0, max: 0 };
      statsMap[k].max += m;
      if (a.isCorrect) statsMap[k].got += m;
    });
    bucketOrder.forEach(b => {
      if (statsMap[b.key] && statsMap[b.key].max > 0) {
        rows.push({ label: b.label, got: statsMap[b.key].got, max: statsMap[b.key].max });
      }
    });
    Object.keys(statsMap).forEach(k => {
      if (!bucketOrder.some(b => b.key === k) && statsMap[k].max > 0) {
        rows.push({ label: k, got: statsMap[k].got, max: statsMap[k].max });
      }
    });
    const sm = vpAutoVoice.summary || { totalGot: 0, totalMax: 0 };
    totalGot = sm.totalGot;
    totalMax = sm.totalMax;
  } else if (sourceType === "test" && vpActiveTest && vpActiveTest.result) {
    const t = vpActiveTest;
    const r = t.result;
    if (!t.certNo) t.certNo = certNo;
    certNo = t.certNo;
    subjectName = t.subName;
    testType = t.title;
    if (t.mcqs.length) rows.push({ label: "सही विकल्प चुनिए (1 अंक)", got: r.mcqGot, max: t.mcqs.length });
    if (t.blanks.length) rows.push({ label: "रिक्त स्थान की पूर्ति (1 अंक)", got: r.blkGot, max: t.blanks.length });
    if (t.tfs.length) rows.push({ label: "सत्य / असत्य (1 अंक)", got: r.tfGot, max: t.tfs.length });
    if (t.matchPairs.length) rows.push({ label: "सही जोड़ी बनाइए (1 अंक)", got: r.mGot, max: t.matchPairs.length });
    if (t.onewords.length) rows.push({ label: "एक शब्द / वाक्य उत्तर (1 अंक)", got: r.owGot, max: t.onewords.length });

    const sumMarks = list => (list || []).reduce((acc, q) => acc + (q.marks || 0), 0);
    const sumSelf = list => (list || []).reduce((acc, q) => {
      const g = Number(t.ans.subjSelf[q.id]);
      return acc + (!isNaN(g) && g > 0 ? Math.min(q.marks, g) : 0);
    }, 0);
    if (t.subj2.length) rows.push({ label: "अति लघु उत्तरीय (2 अंक — स्व-मूल्यांकन)", got: sumSelf(t.subj2), max: sumMarks(t.subj2) });
    if (t.subj3.length) rows.push({ label: "लघु उत्तरीय (3 अंक — स्व-मूल्यांकन)", got: sumSelf(t.subj3), max: sumMarks(t.subj3) });
    if (t.subj4.length) rows.push({ label: "दीर्घ उत्तरीय (4 अंक — स्व-मूल्यांकन)", got: sumSelf(t.subj4), max: sumMarks(t.subj4) });
    if (t.specialItems && t.specialItems.length) rows.push({ label: "मानचित्र / विशेष बोर्ड खंड (स्व-मूल्यांकन)", got: sumSelf(t.specialItems), max: sumMarks(t.specialItems) });
    totalGot = r.totalGot;
    totalMax = t.grandTotal;
  } else if (sourceType === "drill" && vpActiveDrill && vpActiveDrill.scoreInfo) {
    const d = vpActiveDrill;
    if (!d.certNo) d.certNo = certNo;
    certNo = d.certNo;
    subjectName = d.subName;
    testType = "संपूर्ण पुस्तक अभ्यास — " + d.typeLabel;
    rows.push({ label: d.typeLabel, got: d.scoreInfo.got, max: d.scoreInfo.max });
    totalGot = d.scoreInfo.got;
    totalMax = d.scoreInfo.max;
  }

  const pct = totalMax ? Math.round((totalGot / totalMax) * 100) : 0;
  const gradeInfo = getVarshikGradeInfo(pct);
  const data = { sourceType, certNo, stuName, stuClass, schoolLine, subjectName, testType, dateStr, rows, totalGot, totalMax, pct, gradeInfo };
  vpLastMarksheetCache[sourceType] = data;
  return data;
}

function renderProfessionalMarksheetHTML(ms, extraButtonsHtml, subNoteHtml) {
  return `
    <div class="ms-sheet">
      <div class="ms-inner-frame">
        <div class="ms-header">
          <img src="${AASHENEE_LOGO_URI}" alt="AASHENEE Logo">
          <div style="font-size:11.5px;color:#fbbf24;font-weight:800;letter-spacing:1.2px;">मध्य प्रदेश बोर्ड • कक्षा 12वीं (कला संकाय)</div>
          <h2 style="font-size:20px;font-weight:900;color:#ffffff;margin-top:3px;">वार्षिक परीक्षा अभ्यास अंकसूची (मार्कशीट)</h2>
          <div style="font-size:12px;color:#7dd3fc;font-weight:700;margin-top:2px;">AASHENEE डिजिटल मूल्यांकन प्रमाण-पत्र</div>
        </div>

        <div class="ms-meta-grid">
          <div class="ms-meta-row"><span class="ms-meta-lbl">विद्यार्थी का नाम</span><span class="ms-meta-val">${esc(ms.stuName)}</span></div>
          <div class="ms-meta-row"><span class="ms-meta-lbl">अंकसूची क्रमांक</span><span class="ms-meta-val" style="color:#fde047;">${esc(ms.certNo)}</span></div>
          <div class="ms-meta-row"><span class="ms-meta-lbl">कक्षा व संकाय</span><span class="ms-meta-val">${esc(ms.stuClass)}</span></div>
          <div class="ms-meta-row"><span class="ms-meta-lbl">विषय</span><span class="ms-meta-val" style="color:#7dd3fc;">${esc(ms.subjectName)}</span></div>
          <div class="ms-meta-row"><span class="ms-meta-lbl">टेस्ट का प्रकार</span><span class="ms-meta-val">${esc(ms.testType)}</span></div>
          <div class="ms-meta-row"><span class="ms-meta-lbl">दिनांक व समय</span><span class="ms-meta-val">${esc(ms.dateStr)}</span></div>
        </div>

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

        <div class="ms-summary-strip">
          <div class="ms-kpi"><div class="ms-kpi-val">${ms.totalGot}/${ms.totalMax}</div><div class="ms-kpi-lbl">कुल प्राप्तांक</div></div>
          <div class="ms-kpi"><div class="ms-kpi-val">${ms.pct}%</div><div class="ms-kpi-lbl">प्रतिशत</div></div>
          <div class="ms-kpi"><div class="ms-kpi-val" style="color:#6ee7b7;">${esc(ms.gradeInfo.grade)}</div><div class="ms-kpi-lbl">बोर्ड ग्रेड</div></div>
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

        <div class="ms-remark-box">
          <strong>💬 मूल्यांकन टिप्पणी:</strong> ${esc(ms.gradeInfo.remark)}
        </div>

        ${subNoteHtml ? `<div style="font-size:12.2px;color:#6ee7b7;margin-top:8px;">${subNoteHtml}</div>` : ''}

        <div class="ms-sign-row">
          <div class="ms-sign-col"><div class="ms-sign-line">विद्यार्थी हस्ताक्षर</div></div>
          <div class="ms-sign-col"><div style="color:#fbbf24;font-weight:800;font-size:11.5px;">✓ डिजिटल सत्यापित</div><div class="ms-sign-line">AASHENEE • निर्माता: DHARMENDRA SINGH MARKO</div></div>
        </div>

        <div class="flex-row mt-12" style="justify-content:center;padding-top:10px;border-top:1px solid var(--border);">
          <button type="button" class="btn btn-green" onclick="downloadVarshikMarksheetPNG('${ms.sourceType}')">🖼️ मार्कशीट फ़ोटो सेव करें</button>
          ${extraButtonsHtml || ""}
        </div>
        <div id="vpMarksheetMsg" style="text-align:center;font-size:12.5px;color:#6ee7b7;font-weight:700;margin-top:8px;"></div>
      </div>
    </div>
  `;
}

function downloadVarshikMarksheetPNG(sourceType) {
  const ms = buildVarshikMarksheetData(sourceType) || vpLastMarksheetCache[sourceType];
  if (!ms) return;
  const st = document.getElementById("vpMarksheetMsg");
  if (st) st.textContent = "⏳ HD मार्कशीट फ़ोटो तैयार की जा रही है...";

  const W = 1080;
  const rowH = 54;
  const H = Math.max(1380, 960 + ms.rows.length * rowH);
  const cv = document.createElement("canvas");
  cv.width = W;
  cv.height = H;
  const ctx = cv.getContext("2d");

  function drawAll(logoImg) {
    // Deep navy & gold background
    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, "#061229");
    bg.addColorStop(0.55, "#0b1630");
    bg.addColorStop(1, "#1c1306");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Outer double golden border
    ctx.strokeStyle = "#fbbf24";
    ctx.lineWidth = 8;
    ctx.strokeRect(24, 24, W - 48, H - 48);
    ctx.strokeStyle = "rgba(56, 189, 248, 0.55)";
    ctx.lineWidth = 2.5;
    ctx.strokeRect(42, 42, W - 84, H - 84);

    // Logo centered at top
    if (logoImg) {
      try { ctx.drawImage(logoImg, W / 2 - 48, 66, 96, 96); } catch (e) {}
    } else {
      ctx.fillStyle = "#0e2248";
      ctx.beginPath(); ctx.arc(W / 2, 114, 46, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 4; ctx.stroke();
      ctx.fillStyle = "#fde047"; ctx.font = "bold 46px sans-serif"; ctx.textAlign = "center";
      ctx.fillText("A", W / 2, 130);
    }

    // Headers
    ctx.textAlign = "center";
    ctx.fillStyle = "#fbbf24";
    ctx.font = "bold 24px sans-serif";
    ctx.fillText("मध्य प्रदेश बोर्ड • कक्षा 12वीं (कला संकाय)", W / 2, 198);

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 38px sans-serif";
    ctx.fillText("वार्षिक परीक्षा अभ्यास अंकसूची (मार्कशीट)", W / 2, 248);

    ctx.fillStyle = "#7dd3fc";
    ctx.font = "bold 22px sans-serif";
    ctx.fillText("AASHENEE डिजिटल मूल्यांकन प्रमाण-पत्र", W / 2, 286);

    // Gold divider
    ctx.strokeStyle = "rgba(251, 191, 36, 0.55)";
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(80, 308); ctx.lineTo(W - 80, 308); ctx.stroke();

    // Student details box
    ctx.fillStyle = "rgba(15, 23, 42, 0.85)";
    ctx.fillRect(72, 330, W - 144, 196);
    ctx.strokeStyle = "#1e3a5f";
    ctx.lineWidth = 2;
    ctx.strokeRect(72, 330, W - 144, 196);

    const metaLeft = [
      ["विद्यार्थी का नाम:", ms.stuName],
      ["कक्षा व संकाय:", ms.stuClass],
      ["विषय:", ms.subjectName]
    ];
    const metaRight = [
      ["अंकसूची क्रमांक:", ms.certNo],
      ["दिनांक व समय:", ms.dateStr],
      ["टेस्ट प्रकार:", ms.testType.length > 30 ? ms.testType.slice(0, 29) + "…" : ms.testType]
    ];
    ctx.textAlign = "left";
    metaLeft.forEach((pair, i) => {
      const y = 376 + i * 56;
      ctx.fillStyle = "#94a3b8"; ctx.font = "bold 21px sans-serif"; ctx.fillText(pair[0], 98, y);
      ctx.fillStyle = "#ffffff"; ctx.font = "bold 22px sans-serif"; ctx.fillText(pair[1], 270, y);
    });
    metaRight.forEach((pair, i) => {
      const y = 376 + i * 56;
      ctx.fillStyle = "#94a3b8"; ctx.font = "bold 21px sans-serif"; ctx.fillText(pair[0], 565, y);
      ctx.fillStyle = i === 0 ? "#fde047" : "#e2e8f0"; ctx.font = "bold 21px sans-serif"; ctx.fillText(pair[1], 735, y);
    });

    // Marks table
    let ty = 556;
    const tx = 72, tw = W - 144;
    ctx.fillStyle = "#15284c";
    ctx.fillRect(tx, ty, tw, 54);
    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(tx, ty, tw, 54);

    ctx.fillStyle = "#7dd3fc"; ctx.font = "bold 22px sans-serif";
    ctx.textAlign = "center"; ctx.fillText("क्र.", tx + 42, ty + 35);
    ctx.textAlign = "left";   ctx.fillText("प्रश्न-प्रकार / खंड", tx + 100, ty + 35);
    ctx.textAlign = "center"; ctx.fillText("पूर्णांक", tx + tw - 210, ty + 35);
    ctx.textAlign = "center"; ctx.fillText("प्राप्तांक", tx + tw - 80, ty + 35);

    ty += 54;
    ms.rows.forEach((r, idx) => {
      ctx.fillStyle = idx % 2 === 0 ? "rgba(15, 23, 42, 0.72)" : "rgba(10, 18, 36, 0.72)";
      ctx.fillRect(tx, ty, tw, rowH);
      ctx.strokeStyle = "#1e2d4d";
      ctx.strokeRect(tx, ty, tw, rowH);

      ctx.fillStyle = "#cbd5e1"; ctx.font = "bold 21px sans-serif";
      ctx.textAlign = "center"; ctx.fillText(String(idx + 1), tx + 42, ty + 34);
      ctx.textAlign = "left";   ctx.fillStyle = "#ffffff";
      const lbl = r.label.length > 42 ? r.label.slice(0, 41) + "…" : r.label;
      ctx.fillText(lbl, tx + 100, ty + 34);
      ctx.textAlign = "center"; ctx.fillStyle = "#e2e8f0"; ctx.fillText(String(r.max), tx + tw - 210, ty + 34);
      ctx.fillStyle = (r.max && (r.got / r.max) >= 0.6) ? "#6ee7b7" : "#fde047";
      ctx.fillText(String(r.got), tx + tw - 80, ty + 34);
      ty += rowH;
    });

    // Grand total row
    ctx.fillStyle = "rgba(251, 191, 36, 0.2)";
    ctx.fillRect(tx, ty, tw, 58);
    ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 2;
    ctx.strokeRect(tx, ty, tw, 58);
    ctx.textAlign = "left"; ctx.fillStyle = "#fde047"; ctx.font = "bold 24px sans-serif";
    ctx.fillText("कुल महायोग (GRAND TOTAL)", tx + 100, ty + 38);
    ctx.textAlign = "center"; ctx.fillStyle = "#ffffff"; ctx.fillText(String(ms.totalMax), tx + tw - 210, ty + 38);
    ctx.fillStyle = "#fde047"; ctx.font = "bold 28px sans-serif"; ctx.fillText(String(ms.totalGot), tx + tw - 80, ty + 39);

    // 3 KPI Boxes
    ty += 86;
    const kpiW = (tw - 40) / 3;
    const kpis = [
      { v: ms.totalGot + " / " + ms.totalMax, l: "कुल प्राप्तांक", c: "#fde047" },
      { v: ms.pct + "%", l: "कुल प्रतिशत", c: "#38bdf8" },
      { v: ms.gradeInfo.grade, l: "बोर्ड ग्रेड", c: "#6ee7b7" }
    ];
    kpis.forEach((k, i) => {
      const kx = tx + i * (kpiW + 20);
      ctx.fillStyle = "rgba(8, 16, 34, 0.92)";
      ctx.fillRect(kx, ty, kpiW, 110);
      ctx.strokeStyle = "rgba(56, 189, 248, 0.45)";
      ctx.lineWidth = 2;
      ctx.strokeRect(kx, ty, kpiW, 110);
      ctx.textAlign = "center";
      ctx.fillStyle = k.c; ctx.font = "bold 40px sans-serif"; ctx.fillText(k.v, kx + kpiW / 2, ty + 56);
      ctx.fillStyle = "#94a3b8"; ctx.font = "bold 20px sans-serif"; ctx.fillText(k.l, kx + kpiW / 2, ty + 90);
    });

    // Division & Digital Stamp
    ty += 145;
    ctx.textAlign = "left";
    ctx.fillStyle = "#94a3b8"; ctx.font = "bold 20px sans-serif"; ctx.fillText("श्रेणी (Division):", tx, ty);
    ctx.fillStyle = "#ffffff"; ctx.font = "bold 26px sans-serif"; ctx.fillText(ms.gradeInfo.division, tx, ty + 36);

    // Stamp badge on right
    const stX = tx + tw - 260, stY = ty - 18;
    ctx.fillStyle = ms.gradeInfo.pass ? "rgba(16,185,129,0.22)" : "rgba(239,68,68,0.22)";
    ctx.fillRect(stX, stY, 260, 68);
    ctx.strokeStyle = ms.gradeInfo.pass ? "#10b981" : "#ef4444";
    ctx.lineWidth = 3;
    ctx.strokeRect(stX, stY, 260, 68);
    ctx.textAlign = "center";
    ctx.fillStyle = ms.gradeInfo.pass ? "#6ee7b7" : "#fca5a5";
    ctx.font = "bold 24px sans-serif";
    ctx.fillText(ms.gradeInfo.status, stX + 130, stY + 43);

    // Remark Box
    ty += 76;
    ctx.fillStyle = "rgba(56, 189, 248, 0.12)";
    ctx.fillRect(tx, ty, tw, 76);
    ctx.strokeStyle = "rgba(56, 189, 248, 0.4)";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(tx, ty, tw, 76);
    ctx.textAlign = "left";
    ctx.fillStyle = "#e0f2fe";
    ctx.font = "bold 20px sans-serif";
    const remTxt = "टिप्पणी: " + ms.gradeInfo.remark;
    ctx.fillText(remTxt.length > 74 ? remTxt.slice(0, 73) + "…" : remTxt, tx + 18, ty + 46);

    // Signature footer
    ty += 130;
    ctx.strokeStyle = "rgba(148,163,184,0.5)";
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(tx + 10, ty); ctx.lineTo(tx + 260, ty); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(tx + tw - 270, ty); ctx.lineTo(tx + tw - 10, ty); ctx.stroke();

    ctx.textAlign = "center";
    ctx.fillStyle = "#cbd5e1"; ctx.font = "bold 20px sans-serif";
    ctx.fillText("विद्यार्थी हस्ताक्षर", tx + 135, ty + 32);
    ctx.fillStyle = "#fbbf24"; ctx.font = "bold 18px sans-serif";
    ctx.fillText("✓ डिजिटल सत्यापित", tx + tw - 140, ty - 14);
    ctx.fillStyle = "#cbd5e1"; ctx.font = "bold 20px sans-serif";
    ctx.fillText("AASHENEE • निर्माता: DHARMENDRA SINGH MARKO", tx + tw - 140, ty + 32);

    // Trigger download
    try {
      const link = document.createElement("a");
      const safeName = (ms.stuName || "AASHENEE").replace(/[^A-Za-z0-9]/g, "_") || "AASHENEE";
      link.download = safeName + "_Marksheet_" + ms.certNo + ".png";
      link.href = cv.toDataURL("image/png");
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      if (st) st.textContent = "✅ HD मार्कशीट फ़ोटो आपके फ़ोन के Downloads / गैलरी में सेव हो गई!";
    } catch (err) {
      if (st) st.textContent = "⚠️ फ़ोटो सेव करने में समस्या आई—कृपया स्क्रीनशॉट लें या क्रोम में खोलें।";
    }
  }

  const img = new Image();
  img.onload = () => drawAll(img);
  img.onerror = () => drawAll(null);
  img.src = AASHENEE_LOGO_URI;
}

/* ================= PREVENT ACCIDENTAL WORD-COPY & CHROME TOUCH-TO-SEARCH POPUP ================= */
(function preventAccidentalSelectionPopup() {
  function isEditableTarget(el) {
    if (!el || !el.tagName) return false;
    const t = el.tagName.toUpperCase();
    return t === "INPUT" || t === "TEXTAREA" || t === "SELECT" || el.isContentEditable;
  }
  document.addEventListener("selectstart", function(e) {
    if (!isEditableTarget(e.target)) e.preventDefault();
  });
  document.addEventListener("contextmenu", function(e) {
    if (!isEditableTarget(e.target)) e.preventDefault();
  });
})();


/* ================= EXAM COUNTDOWN, TIMETABLE & PRE-BOARD 2027 SYSTEM ================= */
const PREBOARD_2027_SCHEDULE = [
  { date: "09 जनवरी 2027", day: "शनिवार", subId: "eng",  subject: "अंग्रेज़ी (English)",                timing: "11:00 AM – 02:00 PM" },
  { date: "13 जनवरी 2027", day: "बुधवार",  subId: "pol",  subject: "राजनीति विज्ञान (Political Science)", timing: "11:00 AM – 02:00 PM" },
  { date: "16 जनवरी 2027", day: "शनिवार", subId: "hist", subject: "इतिहास (History)",                   timing: "11:00 AM – 02:00 PM" },
  { date: "18 जनवरी 2027", day: "सोमवार",  subId: "geo",  subject: "भूगोल (Geography)",                  timing: "11:00 AM – 02:00 PM" },
  { date: "20 जनवरी 2027", day: "बुधवार",  subId: "hin",  subject: "हिंदी (Hindi)",                       timing: "11:00 AM – 02:00 PM" },
  { date: "23 जनवरी 2027", day: "शनिवार", subId: "soc",  subject: "समाजशास्त्र (अतिरिक्त विषय)",        timing: "11:00 AM – 02:00 PM" }
];

const VARSHIK_2027_SCHEDULE = [
  { date: "01 फ़रवरी – 19 मार्च 2027", day: "निर्धारित तिथि", subId: "geo",  subject: "प्रायोगिक परीक्षा (भूगोल 30 अंक / अन्य 20 अंक)", timing: "विद्यालय / केंद्र अनुसार" },
  { date: "23 फ़रवरी 2027", day: "मंगलवार",  subId: "hin",  subject: "हिंदी (80 अंक लिखित)",              timing: "09:00 AM – 12:00 PM" },
  { date: "26 फ़रवरी 2027", day: "शुक्रवार",  subId: "eng",  subject: "अंग्रेज़ी (80 अंक लिखित)",           timing: "09:00 AM – 12:00 PM" },
  { date: "03 मार्च 2027",  day: "बुधवार",   subId: "soc",  subject: "समाजशास्त्र (अतिरिक्त विषय)",        timing: "09:00 AM – 12:00 PM" },
  { date: "04 मार्च 2027",  day: "गुरुवार",  subId: "econ", subject: "अर्थशास्त्र (अतिरिक्त विषय)",         timing: "09:00 AM – 12:00 PM" },
  { date: "11 मार्च 2027",  day: "गुरुवार",  subId: "pol",  subject: "राजनीति विज्ञान (80 अंक लिखित)",    timing: "09:00 AM – 12:00 PM" },
  { date: "13 मार्च 2027",  day: "शनिवार",  subId: "hist", subject: "इतिहास (80 अंक लिखित)",              timing: "09:00 AM – 12:00 PM" },
  { date: "19 मार्च 2027",  day: "शुक्रवार",  subId: "geo",  subject: "भूगोल (70 अंक लिखित + 30 प्रैक्टिकल)", timing: "09:00 AM – 12:00 PM" }
];

// Target exam start timestamps (IST +05:30)
const PREBOARD_START_MS = new Date("2027-01-09T11:00:00+05:30").getTime();
const VARSHIK_START_MS  = new Date("2027-02-17T09:00:00+05:30").getTime();

let _examCountdownInterval = null;

function computeExamCountdownParts(targetMs) {
  const diff = Math.max(0, targetMs - Date.now());
  const totalSec = Math.floor(diff / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;
  const pad2 = n => String(n).padStart(2, "0");
  return { days, hours, mins, secs, hStr: pad2(hours), mStr: pad2(mins), sStr: pad2(secs), started: diff <= 0 };
}

function renderVarshikCountdownWidget() {
  const vParts = computeExamCountdownParts(VARSHIK_START_MS);
  const pParts = computeExamCountdownParts(PREBOARD_START_MS);
  const headline = vParts.started
    ? "📢 वार्षिक परीक्षा 2027 प्रारंभ हो चुकी है!"
    : ("⏳ वार्षिक परीक्षा में मात्र " + vParts.days + " दिन शेष!");
  const pbLine = pParts.started
    ? "प्री-बोर्ड परीक्षा (9–23 जन.) शुरू"
    : ("प्री-बोर्ड (9 जन. 2027): " + pParts.days + " दिन शेष");

  return `
    <div class="cd-box" id="varshikCountdownWidget" onclick="goRoot('exam_timetable')" style="cursor:pointer;" title="पूरी परीक्षा समय-सारणी देखने के लिए क्लिक करें">
      <div class="flex-between" style="gap:6px;">
        <span style="font-size:12px;font-weight:900;color:#fde047;">${headline}</span>
        <span class="badge badge-amber" style="font-size:10.5px;padding:2px 7px;">17 फ़र. 2027</span>
      </div>
      <div class="cd-grid">
        <div class="cd-cell"><div class="cd-num" id="cdVarDays">${vParts.days}</div><div class="cd-lbl">दिन</div></div>
        <div class="cd-cell"><div class="cd-num" id="cdVarHrs">${vParts.hStr}</div><div class="cd-lbl">घंटे</div></div>
        <div class="cd-cell"><div class="cd-num" id="cdVarMin">${vParts.mStr}</div><div class="cd-lbl">मिनट</div></div>
        <div class="cd-cell"><div class="cd-num" id="cdVarSec">${vParts.sStr}</div><div class="cd-lbl">सेकंड</div></div>
      </div>
      <div class="flex-between" style="font-size:11px;color:#fcd34d;margin-top:7px;font-weight:700;">
        <span id="cdPreboardNote">${pbLine}</span>
        <span style="color:#7dd3fc;text-decoration:underline;">टाइमटेबल देखें →</span>
      </div>
    </div>
  `;
}

function tickExamCountdownDOM() {
  const dEl = document.getElementById("cdVarDays");
  if (!dEl) return;
  const vParts = computeExamCountdownParts(VARSHIK_START_MS);
  const pParts = computeExamCountdownParts(PREBOARD_START_MS);
  dEl.textContent = String(vParts.days);
  const hEl = document.getElementById("cdVarHrs");
  const mEl = document.getElementById("cdVarMin");
  const sEl = document.getElementById("cdVarSec");
  const pEl = document.getElementById("cdPreboardNote");
  if (hEl) hEl.textContent = vParts.hStr;
  if (mEl) mEl.textContent = vParts.mStr;
  if (sEl) sEl.textContent = vParts.sStr;
  if (pEl) {
    pEl.textContent = pParts.started
      ? "प्री-बोर्ड परीक्षा (9–23 जन.) शुरू"
      : ("प्री-बोर्ड (9 जन. 2027): " + pParts.days + " दिन शेष");
  }
}

function startExamCountdownTicker() {
  if (_examCountdownInterval) clearInterval(_examCountdownInterval);
  tickExamCountdownDOM();
  _examCountdownInterval = setInterval(tickExamCountdownDOM, 1000);
}

// Launch Pre-Board Auto-Voice Test for a specific subject (5 main subjects supported in question bank)
function startPreboardVoiceTest(subId, scope) {
  const subMeta = VARSHIK_SUBJECTS.find(s => s.id === subId);
  if (!subMeta) {
    alert("यह विषय अतिरिक्त सूची में है—कृपया भूगोल, इतिहास, राजनीति विज्ञान, हिंदी या अंग्रेज़ी में से विषय चुनें।");
    return;
  }
  const tag = "प्री-बोर्ड 2027 (" + subMeta.short + ")";
  startAutoVoiceTest(subId, scope || "mix", true, null, tag);
}

const TRIMASIK_2026_PAST = [{"subId": "geo", "sub": "भूगोल (Geography)", "date": "08 सितंबर 2026", "day": "मंगलवार", "marks": "70 अंक (30 प्रैक्टिकल)"}, {"subId": "hin", "sub": "हिन्दी (Hindi)", "date": "09 सितंबर 2026", "day": "बुधवार", "marks": "80 अंक (20 प्रोजेक्ट)"}, {"subId": "eng", "sub": "अंग्रेज़ी (English)", "date": "11 सितंबर 2026", "day": "शुक्रवार", "marks": "80 अंक (20 प्रोजेक्ट)"}, {"subId": "pol", "sub": "राजनीति शास्त्र (Political Science)", "date": "12 सितंबर 2026", "day": "शनिवार", "marks": "80 अंक (20 प्रोजेक्ट)"}, {"subId": "hist", "sub": "इतिहास (History)", "date": "17 सितंबर 2026", "day": "गुरुवार", "marks": "80 अंक (20 प्रोजेक्ट)"}];
const ARDHVARSHIK_2026_PAST = [{"subId": "hin", "sub": "हिन्दी (Hindi)", "date": "20 नवंबर 2026", "day": "शुक्रवार", "marks": "80 अंक (20 प्रोजेक्ट)"}, {"subId": "geo", "sub": "भूगोल (Geography) — सेट B [1261-26H1211-B]", "date": "21 नवंबर 2026", "day": "शनिवार", "marks": "70 अंक (30 प्रैक्टिकल)"}, {"subId": "eng", "sub": "अंग्रेज़ी (English)", "date": "23 नवंबर 2026", "day": "सोमवार", "marks": "80 अंक (20 प्रोजेक्ट)"}, {"subId": "pol", "sub": "राजनीति शास्त्र (Political Science)", "date": "25 नवंबर 2026", "day": "बुधवार", "marks": "80 अंक (20 प्रोजेक्ट)"}, {"subId": "hist", "sub": "इतिहास (History)", "date": "30 नवंबर 2026", "day": "सोमवार", "marks": "80 अंक (20 प्रोजेक्ट)"}];

function viewExamTimetableHub() {
  const vParts = computeExamCountdownParts(VARSHIK_START_MS);
  const pParts = computeExamCountdownParts(PREBOARD_START_MS);

  return `
    <div class="pb-hero">
      <span class="badge badge-amber">📅 MP Board कक्षा 12वीं (Arts) • संपूर्ण सत्र 2026–27</span>
      <h1 style="font-size:20px;font-weight:900;color:#fff;margin-top:8px;">सत्र 2026–27 सभी परीक्षाओं की समय-सारणी व काउंटडाउन</h1>
      <p style="font-size:13.2px;color:#e2e8f0;margin-top:4px;">कक्षा 12वीं कला संकाय (भूगोल, इतिहास, राजनीति विज्ञान, हिंदी, अंग्रेज़ी व अतिरिक्त विषय) के लिए <strong>हो चुकी परीक्षाओं</strong> (त्रैमासिक व अर्धवार्षिक) और <strong>आगामी परीक्षाओं</strong> (प्री-बोर्ड, प्रैक्टिकल व वार्षिक) की पूरी जानकारी।</p>
      <div class="m95-stats-grid">
        <div class="m95-stat"><div class="m95-stat-val" style="color:#fda4af;">${pParts.days} दिन</div><div class="m95-stat-lbl">प्री-बोर्ड (09 जन. 2027)</div></div>
        <div class="m95-stat"><div class="m95-stat-val">${vParts.days} दिन</div><div class="m95-stat-lbl">वार्षिक परीक्षा (17 फ़र. 2027)</div></div>
        <div class="m95-stat"><div class="m95-stat-val" style="color:#6ee7b7;">01 फ़र.</div><div class="m95-stat-lbl">प्रायोगिक परीक्षा प्रारंभ</div></div>
      </div>
      <div class="card mt-12" style="background:rgba(5,8,17,0.72);border-color:rgba(56,189,248,0.35);padding:11px 13px;">
        <div style="font-size:12.5px;color:#bae6fd;line-height:1.55;">
          <strong>📌 समय-सारणी नियम:</strong> यह समय-सारणी <strong>मध्य प्रदेश बोर्ड (MP Board) कक्षा 12वीं Arts</strong> के लिए है (पूरे भारत या पोस्ट ऑफिस का एक नियम नहीं होता)। मुख्य वार्षिक परीक्षा प्रदेश में समान रहती है, जबकि प्री-बोर्ड, अर्धवार्षिक या प्रैक्टिकल की सटीक तिथि में ज़िले या स्कूल स्तर पर थोड़ा अंतर संभव है—कृपया अपने स्कूल की सूचना से भी मिलान करें।
        </div>
      </div>
      <div class="flex-row mt-12">
        <button type="button" class="btn btn-amber" onclick="goRoot('preboard_hub')">🚨 प्री-बोर्ड वॉइस टेस्ट सेक्शन खोलें</button>
        <button type="button" class="btn btn-primary" onclick="goRoot('autovoice_hub')">🎙️ वार्षिक ऑटो-वॉइस टेस्ट</button>
      </div>
    </div>

    <div class="tt-card highlight-pb">
      <div class="flex-between mb-12">
        <div>
          <span class="badge" style="background:rgba(244,63,94,0.2);color:#fda4af;border-color:#f43f5e;">🚨 आगामी • स्थिति: बाकी है</span>
          <h2 style="font-size:17px;color:#fff;margin-top:5px;">प्री-बोर्ड परीक्षा 2027 समय-सारणी (09–23 जनवरी 2027 • 11:00 AM – 02:00 PM)</h2>
        </div>
        <button type="button" class="btn btn-amber" style="padding:6px 12px;font-size:12.5px;" onclick="goRoot('preboard_hub')">प्री-बोर्ड टेस्ट पर जाएं →</button>
      </div>
      <table class="data-table">
        <thead>
          <tr><th>दिनांक व दिन</th><th>विषय</th><th>समय</th><th>तैयारी</th></tr>
        </thead>
        <tbody>
          ${PREBOARD_2027_SCHEDULE.map(row => {
            const hasBank = VARSHIK_SUBJECTS.some(s => s.id === row.subId);
            return `
              <tr>
                <td><strong>${esc(row.date)}</strong><div style="font-size:11.5px;color:#94a3b8;">${esc(row.day)}</div></td>
                <td><strong style="color:#fff;">${esc(row.subject)}</strong></td>
                <td>${esc(row.timing)}</td>
                <td>${hasBank ? `<button type="button" class="btn btn-green" style="padding:5px 9px;font-size:11.5px;" onclick="startPreboardVoiceTest('${row.subId}','mix')">🎙️ वॉइस टेस्ट</button>` : `<span class="badge">पाठ्यक्रम अनुसार</span>`}</td>
              </tr>
            `;
          }).join("")}
        </tbody>
      </table>
    </div>

    <div class="tt-card highlight-varshik">
      <div class="flex-between mb-12">
        <div>
          <span class="badge badge-amber">🏆 आगामी मुख्य बोर्ड • स्थिति: बाकी है</span>
          <h2 style="font-size:17px;color:#fff;margin-top:5px;">वार्षिक परीक्षा 2027 समय-सारणी (17 फ़रवरी – 19 मार्च 2027 • 09:00 AM – 12:00 PM)</h2>
        </div>
        <button type="button" class="btn btn-primary" style="padding:6px 12px;font-size:12.5px;" onclick="goRoot('varshik_hub')">30/60-दिन प्लान देखें →</button>
      </div>
      <table class="data-table">
        <thead>
          <tr><th>दिनांक व दिन</th><th>विषय / परीक्षा</th><th>समय</th><th>अभ्यास</th></tr>
        </thead>
        <tbody>
          ${VARSHIK_2027_SCHEDULE.map(row => {
            const hasBank = VARSHIK_SUBJECTS.some(s => s.id === row.subId);
            return `
              <tr>
                <td><strong>${esc(row.date)}</strong><div style="font-size:11.5px;color:#94a3b8;">${esc(row.day)}</div></td>
                <td><strong style="color:#fff;">${esc(row.subject)}</strong></td>
                <td>${esc(row.timing)}</td>
                <td>${hasBank ? `<button type="button" class="btn btn-amber" style="padding:5px 9px;font-size:11.5px;" onclick="startAutoVoiceTest('${row.subId}','mix',true)">🎙️ वार्षिक टेस्ट</button>` : `<span class="badge badge-amber">मुख्य पेपर</span>`}</td>
              </tr>
            `;
          }).join("")}
        </tbody>
      </table>
    </div>

    <div class="tt-card">
      <div class="flex-between mb-12">
        <div>
          <span class="badge badge-green">✔️ संपन्न परीक्षा • सत्र 2026–27</span>
          <h2 style="font-size:16.5px;color:#fff;margin-top:5px;">अर्धवार्षिक / छमाही परीक्षा 2026–27 (18 नवंबर – 01 दिसंबर 2026)</h2>
        </div>
        <button type="button" class="btn" style="padding:5px 10px;font-size:12px;" onclick="goRoot('exams2026')">पेपर देखें →</button>
      </div>
      <table class="data-table">
        <thead><tr><th>दिनांक व दिन</th><th>विषय</th><th>अंक / विवरण</th></tr></thead>
        <tbody>
          ${ARDHVARSHIK_2026_PAST.map(r => `
            <tr>
              <td><strong>${esc(r.date)}</strong> <span style="color:#94a3b8;font-size:12px;">(${esc(r.day)})</span></td>
              <td><strong style="color:#e2e8f0;">${esc(r.sub)}</strong></td>
              <td><span class="badge badge-green">${esc(r.marks || 'संपन्न')}</span></td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>

    <div class="tt-card">
      <div class="flex-between mb-12">
        <div>
          <span class="badge">✔️ संपन्न परीक्षा • सत्र 2026–27</span>
          <h2 style="font-size:16.5px;color:#fff;margin-top:5px;">त्रैमासिक परीक्षा 2026–27 (07 सितंबर – 17 सितंबर 2026)</h2>
        </div>
        <button type="button" class="btn" style="padding:5px 10px;font-size:12px;" onclick="goRoot('exams2026')">पेपर देखें →</button>
      </div>
      <table class="data-table">
        <thead><tr><th>दिनांक व दिन</th><th>विषय</th><th>अंक / विवरण</th></tr></thead>
        <tbody>
          ${TRIMASIK_2026_PAST.map(r => `
            <tr>
              <td><strong>${esc(r.date)}</strong> <span style="color:#94a3b8;font-size:12px;">(${esc(r.day)})</span></td>
              <td><strong style="color:#e2e8f0;">${esc(r.sub)}</strong></td>
              <td><span class="badge">${esc(r.marks || 'संपन्न')}</span></td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `;
}

function viewPreboardHub() {
  const pParts = computeExamCountdownParts(PREBOARD_START_MS);
  const vParts = computeExamCountdownParts(VARSHIK_START_MS);
  const catalog = getVarshikCatalog();

  return `
    <div class="pb-hero">
      <div class="flex-between">
        <div>
          <span class="badge" style="background:rgba(244,63,94,0.22);color:#fda4af;border-color:#f43f5e;">🚨 प्री-बोर्ड 2027 विशेष सेक्शन • 09–23 जनवरी 2027</span>
          <h1 style="font-size:20px;font-weight:900;color:#fff;margin-top:8px;">प्री-बोर्ड परीक्षा केंद्र (हर विषय अलग + ऑटो-वॉइस टेस्ट)</h1>
          <p style="font-size:13.2px;color:#e2e8f0;margin-top:4px;">प्री-बोर्ड में <strong>${pParts.days} दिन</strong> और वार्षिक परीक्षा में <strong>${vParts.days} दिन</strong> बाकी हैं। किसी भी विषय का <strong>ऑटो-वॉइस टेस्ट</strong> दें—ऐप खुद बोलकर प्रश्न पूछेगा, सही उत्तर हरा और गलत लाल दिखाएगा, और अंत में <strong>प्रोफ़ेशनल मार्कशीट</strong> देगा।</p>
        </div>
        <button type="button" class="btn btn-amber" onclick="goRoot('exam_timetable')">📅 पूरा टाइमटेबल देखें</button>
      </div>
    </div>

    <div class="grid-cards">
      ${VARSHIK_SUBJECTS.map(s => {
        const schedItem = PREBOARD_2027_SCHEDULE.find(x => x.subId === s.id);
        const sChaps = catalog.filter(c => c.subId === s.id);
        return `
          <div class="card" style="border:1.5px solid rgba(244,63,94,0.55);">
            <div class="flex-between">
              <span style="font-size:26px;">${s.icon}</span>
              <span class="badge badge-amber">${schedItem ? esc(schedItem.date) : 'प्री-बोर्ड'}</span>
            </div>
            <div class="card-title mt-12">${s.name}</div>
            <div class="card-desc">प्री-बोर्ड समय: ${schedItem ? esc(schedItem.timing) : '11:00 AM – 02:00 PM'} • ${sChaps.length} पाठ</div>
            <div style="display:flex;flex-direction:column;gap:7px;margin-top:12px;">
              <button type="button" class="btn btn-green" style="width:100%;justify-content:center;padding:9px;" onclick="startPreboardVoiceTest('${s.id}','mix')">🎙️ प्री-बोर्ड ऑटो-वॉइस टेस्ट शुरू करें</button>
              <div class="flex-row">
                <button type="button" class="btn btn-primary" style="flex:1;justify-content:center;padding:6px;font-size:12px;" onclick="startPreboardVoiceTest('${s.id}','obj')">☑️ वस्तुनिष्ठ वॉइस</button>
                <button type="button" class="btn btn-amber" style="flex:1;justify-content:center;padding:6px;font-size:12px;" onclick="startPreboardVoiceTest('${s.id}','big')">📄 बड़े प्रश्न (4 उत्तर)</button>
              </div>
            </div>
          </div>
        `;
      }).join("")}
    </div>
  `;
}


/* ================= V18: FULL-APP BIDIRECTIONAL BILINGUAL ENGINE ================= */

/* Bilingual dictionary & engine moved to data/bilingual_dict.js & features/bilingual_engine.js */
/* ================= V20: 7-SUBJECT BANK, BOARD RESULT PORTAL & CONSOLIDATED MARKSHEET ================= */
const SEVEN_SUBJECT_META = [
  { id: "geo", nameHi: "भूगोल (Geography)", nameEn: "Geography", maxMarks: 70 },
  { id: "hist", nameHi: "इतिहास (History)", nameEn: "History", maxMarks: 80 },
  { id: "pol", nameHi: "राजनीति विज्ञान (Political Science)", nameEn: "Political Science", maxMarks: 80 },
  { id: "hin", nameHi: "हिन्दी (Hindi)", nameEn: "Hindi", maxMarks: 80 },
  { id: "eng", nameHi: "अंग्रेज़ी (English)", nameEn: "English", maxMarks: 80 },
  { id: "soc", nameHi: "समाजशास्त्र (Sociology)", nameEn: "Sociology", maxMarks: 80 },
  { id: "eco", nameHi: "अर्थशास्त्र (Economics)", nameEn: "Economics", maxMarks: 80 }
];

const EXTRA_7SUB_QUESTIONS = {
  soc: [
    { q: "भारत में 'समाजशास्त्र' का औपचारिक अध्ययन सबसे पहले कहाँ शुरू हुआ?", a: "मुंबई विश्वविद्यालय (1919 ई.)" },
    { q: "भारतीय समाज की मूल सामाजिक संस्थाएँ कौन-सी हैं?", a: "परिवार, नातेदारी, विवाह और जाति" },
    { q: "संस्कृति के किसी तत्व का एक समाज से दूसरे समाज में फैलना क्या कहलाता है?", a: "सांस्कृतिक विसरण (Cultural Diffusion)" },
    { q: "'ग्रामीण भारत' की प्रमुख विशेषता क्या है?", a: "कृषि आधारित जीवन, कम जनसंख्या घनत्व और सामुदायिक भावना" },
    { q: "संविधान के किस अनुच्छेद द्वारा अस्पृश्यता (छुआछूत) समाप्त की गई?", a: "अनुच्छेद 17" },
    { q: "औद्योगीकरण और नगरीकरण से परिवार की संरचना में क्या बदलाव आया है?", a: "संयुक्त परिवारों से एकल परिवारों की प्रवृत्ति बढ़ी है" }
  ],
  eco: [
    { q: "अर्थशास्त्र की दो प्रमुख शाखाएँ कौन-सी हैं?", a: "व्यष्टि अर्थशास्त्र (Microeconomics) और समष्टि अर्थशास्त्र (Macroeconomics)" },
    { q: "'सीमांत उपयोगिता ह्रास नियम' किससे संबंधित है?", a: "उपभोक्ता व्यवहार और वस्तु की अतिरिक्त इकाई से मिलने वाली घटती उपयोगिता से" },
    { q: "किसी देश की अर्थव्यवस्था में प्राथमिक क्षेत्र में क्या शामिल है?", a: "कृषि, पशुपालन, वानिकी, मत्स्य पालन और खनन" },
    { q: "मुद्रा का प्राथमिक कार्य क्या है?", a: "विनिमय का माध्यम (Medium of Exchange) और मूल्य का मापक" },
    { q: "केंद्रीय बैंक (जैसे भारत में RBI) का प्रमुख कार्य क्या है?", a: "मुद्रा निर्गमन, साख नियंत्रण और बैंकों का नियमन" },
    { q: "बजट में 'राजकोषीय घाटा' क्या दर्शाता है?", a: "कुल व्यय तथा उधार को छोड़कर कुल प्राप्तियों के बीच का अंतर" }
  ]
};

function getSubjectBankForConsolidated(subId) {
  if (EXTRA_7SUB_QUESTIONS[subId]) {
    return EXTRA_7SUB_QUESTIONS[subId];
  }
  if (typeof buildSubjectObjectivePool === "function") {
    const pool = buildSubjectObjectivePool(subId);
    if (Array.isArray(pool) && pool.length) return pool;
  }
  return [];
}

function ensureBoardResultState() {
  if (!state.boardResult || typeof state.boardResult !== "object") {
    state.boardResult = {
      rollNo: "",
      appNo: "",
      examType: "कक्षा 12वीं मुख्य परीक्षा (MPBSE)",
      year: "2026–27",
      lastChecked: ""
    };
  }
  if (!state.consolidatedScores || typeof state.consolidatedScores !== "object") {
    state.consolidatedScores = {};
  }
  return state.boardResult;
}

function recordSubjectScoreForConsolidated(subId, score, total) {
  if (!subId || !total || total <= 0) return;
  ensureBoardResultState();
  const pct = Math.round((score / total) * 100);
  const meta = SEVEN_SUBJECT_META.find(s => s.id === subId);
  const maxBoard = meta ? meta.maxMarks : 80;
  const scaled = Math.min(maxBoard, Math.round((score / total) * maxBoard));
  const prev = state.consolidatedScores[subId];
  if (!prev || pct >= prev.pct) {
    state.consolidatedScores[subId] = {
      subId: subId,
      rawScore: score,
      rawTotal: total,
      pct: pct,
      scaledScore: scaled,
      maxBoard: maxBoard,
      updatedAt: new Date().toLocaleDateString("hi-IN")
    };
    saveState();
  }
}

function startQuick7SubPractice(subId) {
  const meta = SEVEN_SUBJECT_META.find(s => s.id === subId);
  if (!meta) return;
  // For the 5 main board subjects, launch the full native Auto-Voice engine directly
  if (["geo", "hist", "pol", "hin", "eng"].includes(subId) && typeof startAutoVoiceTest === "function") {
    startAutoVoiceTest(subId, "mix", true);
    return;
  }
  // For Sociology (soc) & Economics (eco), launch a 100% native vpAutoVoice session
  clearVpAutoTimers();
  stopUniversalSpeech();
  const bank = getSubjectBankForConsolidated(subId);
  if (!bank.length) return;
  const qs = bank.map((item, i) => {
    const distractors = bank.filter((_, idx) => idx !== i).map(x => x.a);
    while (distractors.length < 3) distractors.push("उपरोक्त में से कोई नहीं");
    const rawOpts = [item.a, distractors[0], distractors[1], distractors[2]];
    // Deterministic shuffle per question index + timestamp
    const rot = (i + Math.floor(Date.now() / 1000)) % 4;
    const opts = rawOpts.slice(rot).concat(rawOpts.slice(0, rot));
    const ansIdx = opts.indexOf(item.a);
    return {
      kind: "सही विकल्प",
      marks: 1,
      chap: meta.nameHi,
      q: item.q,
      speakQ: item.q,
      opts: opts,
      ansIdx: ansIdx,
      ansText: item.a,
      deepExplain: "यह MP Board कक्षा 12वीं कला संकाय के विषय " + meta.nameHi + " का महत्वपूर्ण अभ्यास प्रश्न है। सही उत्तर: " + item.a,
      isBig: false
    };
  });
  vpAutoVoice = {
    subId: subId,
    subName: meta.nameHi,
    subShort: meta.nameHi.split(" ")[0],
    subIcon: subId === "soc" ? "👥" : "💹",
    scope: "mix",
    scopeLabel: "7-विषय संयुक्त अभ्यास टेस्ट",
    customChapters: null,
    questions: qs,
    idx: 0,
    locked: false,
    pickedIdx: null,
    autoSpeak: true,
    answers: [],
    done: false
  };
  const cur = navStack[navStack.length - 1];
  if (cur && cur.view === "varshik_autovoice") {
    cur.label = "🎙️ " + vpAutoVoice.subShort + " ऑटो-वॉइस टेस्ट";
    renderApp();
    window.scrollTo(0, 0);
  } else {
    pushView({ view: "varshik_autovoice", label: "🎙️ " + vpAutoVoice.subShort + " ऑटो-वॉइस टेस्ट" });
  }
  setTimeout(() => speakCurrentAutoVoiceQ(), 260);
}

function saveBoardResultCredentials() {
  const br = ensureBoardResultState();
  const rollEl = document.getElementById("mpRollInput");
  const appEl = document.getElementById("mpAppInput");
  const typeEl = document.getElementById("mpExamTypeSel");
  const msgEl = document.getElementById("mpResSaveMsg");

  br.rollNo = (rollEl ? rollEl.value : "").trim();
  br.appNo = (appEl ? appEl.value : "").trim();
  if (typeEl) br.examType = typeEl.value;
  br.lastChecked = new Date().toLocaleString("hi-IN");
  saveState();
  if (msgEl) {
    msgEl.style.color = "#6ee7b7";
    msgEl.textContent = "रोल नंबर और आवेदन क्रमांक फ़ोन में सुरक्षित हो गए हैं। अब नीचे आधिकारिक पोर्टल बटन दबाकर सीधे रिजल्ट देखें।";
  }
}

function copyBoardCredential(val, label) {
  const clean = String(val || "").trim();
  const msgEl = document.getElementById("mpResSaveMsg");
  if (!clean) {
    if (msgEl) {
      msgEl.style.color = "#fca5a5";
      msgEl.textContent = "पहले " + label + " डालकर सेव करें।";
    }
    return;
  }
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(clean).catch(function(){});
    }
  } catch (e) {}
  if (msgEl) {
    msgEl.style.color = "#fcd34d";
    msgEl.textContent = label + " (" + clean + ") कॉपी हो गया है—आधिकारिक रिजल्ट पेज खुलने पर वहां पेस्ट करें।";
  }
}

function openOfficialBoardResultPortal(url) {
  saveBoardResultCredentials();
  const online = (typeof navigator === "undefined" || navigator.onLine !== false);
  const statusBox = document.getElementById("mpResStatusBox");
  if (!online) {
    if (statusBox) {
      statusBox.className = "status-box show status-err";
      statusBox.textContent = "अभी फ़ोन में इंटरनेट बंद है। आधिकारिक बोर्ड रिजल्ट देखने के लिए इंटरनेट चालू करें (अभ्यास मार्कशीट ऑफ़लाइन भी काम करती है)।";
    }
    return;
  }
  if (statusBox) {
    statusBox.className = "status-box show status-ok";
    statusBox.textContent = "आधिकारिक MP Board रिजल्ट पोर्टल खोला जा रहा है। अपना रोल नंबर और आवेदन क्रमांक डालकर परिणाम देखें।";
  }
  try {
    window.open(url, "_blank", "noopener,noreferrer");
  } catch (e) {
    window.location.href = url;
  }
}

function renderConsolidated7SubjectMarksheetHTML() {
  ensureBoardResultState();
  const br = state.boardResult;
  const scores = state.consolidatedScores || {};
  let sumObt = 0;
  let sumMax = 0;
  let completedCount = 0;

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
        <td>
          <strong>${esc(sub.nameHi)}</strong>
          <span class="bi-en">${esc(sub.nameEn)}</span>
        </td>
        <td>${sub.maxMarks}</td>
        <td style="font-weight:800;color:${hasDone ? "#6ee7b7" : "#94a3b8"};">${hasDone ? (rec.scaledScore + " / " + sub.maxMarks + " (" + rec.pct + "%)") : "टेस्ट बाकी"}</td>
        <td>${esc(gradeTxt)}</td>
        <td>
          <button type="button" class="btn btn-primary" style="padding:4px 9px;font-size:11.5px;" onclick="startQuick7SubPractice('${sub.id}')">${hasDone ? "दोबारा टेस्ट" : "टेस्ट दें"}</button>
        </td>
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
          <div style="font-size:12.5px;color:#cbd5e1;margin-top:4px;">पूरे हुए विषयों: <strong>${completedCount} / 7</strong> • कुल प्राप्तांक (पूरे विषयों के आधार पर): <strong>${sumObt} / ${sumMax || grandMax}</strong></div>
        </div>

        <div class="ms-meta-grid">
          <div class="ms-meta-row"><span class="ms-meta-lbl">विद्यार्थी का नाम:</span><span class="ms-meta-val">${esc(state.profile.name || "विद्यार्थी")}</span></div>
          <div class="ms-meta-row"><span class="ms-meta-lbl">रोल नंबर:</span><span class="ms-meta-val">${esc(br.rollNo || "दर्ज नहीं")}</span></div>
          <div class="ms-meta-row"><span class="ms-meta-lbl">विद्यालय:</span><span class="ms-meta-val">${esc(state.profile.school || "Sandipani Vidyalaya, Hathitara")}</span></div>
          <div class="ms-meta-row"><span class="ms-meta-lbl">पता:</span><span class="ms-meta-val">${esc(state.profile.address || "मध्य प्रदेश, भारत")}</span></div>
        </div>

        <div style="overflow-x:auto;">
          <table class="data-table">
            <thead>
              <tr>
                <th>क्र.</th>
                <th>विषय (7 विषय)</th>
                <th>पूर्णांक</th>
                <th>प्राप्तांक</th>
                <th>स्थिति / ग्रेड</th>
                <th>अभ्यास</th>
              </tr>
            </thead>
            <tbody>${rowsHTML}</tbody>
          </table>
        </div>

        <div class="ms-summary-strip">
          <div class="ms-kpi">
            <div class="ms-kpi-val">${completedCount} / 7</div>
            <div class="ms-kpi-lbl">विषय पूरे</div>
          </div>
          <div class="ms-kpi">
            <div class="ms-kpi-val">${sumObt} / ${sumMax || grandMax}</div>
            <div class="ms-kpi-lbl">कुल महायोग</div>
          </div>
          <div class="ms-kpi">
            <div class="ms-kpi-val">${pctAll}%</div>
            <div class="ms-kpi-lbl">औसत प्रतिशत</div>
          </div>
          <div class="ms-kpi">
            <div class="ms-kpi-val" style="font-size:14px;">${esc(divLabel)}</div>
            <div class="ms-kpi-lbl">श्रेणी</div>
          </div>
        </div>

        <div class="ms-stamp-row">
          <span class="ms-stamp ${stampPass ? "pass" : "retry"}">${stampPass ? "🏆 सभी 7 विषय पूर्ण — उत्कृष्ट अभ्यास" : "📘 7 विषयों की संयुक्त प्रगति तालिका"}</span>
          <span style="font-size:12px;color:#cbd5e1;">अंतिम अपडेट: ${esc(br.lastChecked || new Date().toLocaleDateString("hi-IN"))}</span>
        </div>
      </div>
    </div>
  `;
}

function renderBoardResultAndConsolidatedSection() {
  const br = ensureBoardResultState();
  return `
    <div class="res-hero">
      <div class="flex-between">
        <div>
          <span class="badge badge-amber">🎓 आधिकारिक बोर्ड रिजल्ट व 7-विषय संयुक्त मार्कशीट</span>
          <h1 style="font-size:20px;font-weight:900;color:#fff;margin-top:8px;">सीधे बोर्ड रिजल्ट देखें व 7 विषयों की एक साथ मार्कशीट पाएँ</h1>
          <span class="bi-en">Official MP Board Result Portal & Consolidated 7-Subject Practice Marksheet</span>
          <p style="font-size:13px;color:#cbd5e1;margin-top:5px;">यहाँ अपना रोल नंबर और आवेदन क्रमांक सुरक्षित रखें, आधिकारिक पोर्टल पर जाकर सीधे रिजल्ट देखें, और नीचे 7 विषयों की एक साथ संयुक्त मार्कशीट भी देखें।</p>
        </div>
      </div>

      <div class="res-id-box">
        <div style="font-weight:800;font-size:14px;color:#fcd34d;margin-bottom:8px;">🆔 अपना रोल नंबर व आवेदन क्रमांक सेव करें</div>
        <div class="form-grid">
          <div>
            <label class="field-label">रोल नंबर (Roll Number)</label>
            <input type="text" id="mpRollInput" class="input-field" value="${esc(br.rollNo)}" placeholder="प्रवेश पत्र वाला रोल नंबर डालें">
          </div>
          <div>
            <label class="field-label">आवेदन क्रमांक (Application No.)</label>
            <input type="text" id="mpAppInput" class="input-field" value="${esc(br.appNo)}" placeholder="प्रवेश पत्र वाला आवेदन क्रमांक डालें">
          </div>
        </div>
        <div class="flex-row mt-12">
          <select id="mpExamTypeSel" class="input-field" style="flex:1;min-width:180px;">
            <option value="कक्षा 12वीं मुख्य परीक्षा (MPBSE)" ${br.examType === "कक्षा 12वीं मुख्य परीक्षा (MPBSE)" ? "selected" : ""}>कक्षा 12वीं मुख्य परीक्षा (MPBSE)</option>
            <option value="कक्षा 12वीं पूरक / रुक जाना नहीं" ${br.examType === "कक्षा 12वीं पूरक / रुक जाना नहीं" ? "selected" : ""}>कक्षा 12वीं पूरक / रुक जाना नहीं</option>
          </select>
          <button type="button" class="btn btn-amber" onclick="saveBoardResultCredentials()">💾 विवरण सेव करें</button>
          <button type="button" class="btn" onclick="copyBoardCredential(document.getElementById('mpRollInput').value, 'रोल नंबर')">📋 रोल नं. कॉपी</button>
          <button type="button" class="btn" onclick="copyBoardCredential(document.getElementById('mpAppInput').value, 'आवेदन क्र.')">📋 आवेदन क्र. कॉपी</button>
        </div>
        <div class="flex-row mt-12">
          <button type="button" class="btn btn-green" onclick="openOfficialBoardResultPortal('https://mpbse.nic.in/results.html')">🌐 MPBSE आधिकारिक रिजल्ट (लिंक 1)</button>
          <button type="button" class="btn btn-primary" onclick="openOfficialBoardResultPortal('https://mpresults.nic.in/')">🌐 MP Results पोर्टल (लिंक 2)</button>
        </div>
        <div id="mpResSaveMsg" style="font-size:12.5px;margin-top:8px;font-weight:700;color:#6ee7b7;"></div>
        <div id="mpResStatusBox" class="status-box"></div>
      </div>
    </div>

    ${renderConsolidated7SubjectMarksheetHTML()}
  `;
}


/* BOOTSTRAP moved to features/pwa_updater.js */
