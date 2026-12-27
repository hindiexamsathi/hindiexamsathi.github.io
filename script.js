const API_URL = "https://script.google.com/macros/s/AKfycby-iOZZwM8FreMPfhk0-Y_gye6fKhYqC-YH6Tf9eTFGvEJJIPgtxOTt_-RGt3KI3KuU/exec";
const TELEGRAM_URL = "https://t.me/HindiExamSathi";
const SUPPORT_URL = "https://t.me/HindiExamSathi";
const WHATSAPP_URL = "https://wa.me/917081993306";
const YOUTUBE_URL = ""; // भविष्य में YouTube लिंक जोड़ने के लिए यहाँ "https://..." डालें
const NET_2024_URL = "ugc-net-2024.html";

// ===== लॉगिन नियम (कभी भी सिर्फ़ यहाँ बदलें) =====
const REQUIRE_LOGIN_TO_OPEN_EXAM = false; // false = बाहर से सेट सूची खुलेगी; true = कार्ड क्लिक करते ही लॉगिन माँगेगा
const GUEST_FREE_TESTS = 2;               // 2 = कोई भी 2 पूरे (सबमिट किया गया) टेस्ट बिना लॉगिन के; तीसरा लॉगिन से
const REQUIRE_LOGIN_FOR_FREE = true;      // बाकी सभी फ़्री टेस्ट व वीडियो/PDF के लिए लॉगिन अनिवार्य

const LS_KEY = "HES_PORTAL_STATE_V2";
const MENU_CACHE_KEY = "HES_MENU_CACHE_V4";
const PDF_CACHE_KEY = "HES_PDF_CACHE_V1";
const DRAFT_PREFIX = "HES_DRAFT_V1_";
const LAST_ACTIVE_META_KEY = "HES_LAST_ACTIVE_META_V1";
const LANG_KEY = "hes_lang";
const MENU_TTL_MS = 24 * 60 * 60 * 1000;
const PDF_TTL_MS = 10 * 60 * 1000;
const DRAFT_TTL_MS = 24 * 60 * 60 * 1000;

/* भविष्य की परीक्षाओं के टैग अंदर से तैयार (शीट में जोड़ते ही अपने-आप लागू होंगे) */
const EXAM_TAGS = {
  net_hindi: "UGC NET",
  net_p1: "UGC NET",
  upsssc_pet: "UPSSSC",
  ba_hindi: "स्नातक (NEP)",
  ma_hindi: "परास्नातक",
  tgt_pgt: "शिक्षक भर्ती",
  uptet: "शिक्षक भर्ती",
  supertet: "शिक्षक भर्ती",
  lekhpal: "UPSSSC",
  daily_practice: "प्रतिदिन",
  up_homeguard: "पुलिस भर्ती",
  up_police: "पुलिस भर्ती",
  up_si: "पुलिस भर्ती"
};

const I18N = {
  hi: {
    docTitle: "Hindi Exam Sathi — ऑनलाइन CBT मॉक टेस्ट एवं अभ्यास पोर्टल",
    utilHelp: "हेल्पलाइन: 7081993306",
    brandSub: "ऑनलाइन CBT मॉक टेस्ट एवं अभ्यास पोर्टल",
    navHome: "होम",
    navExams: "मॉक टेस्ट",
    navSyllabus: "सिलेबस",
    navPdfs: "PDF Hub",
    navSeries: "Exam Sathi Series",
    nav2024: "NET 2024",
    nav2024Full: "UGC NET 2024 (100 प्रश्न)",
    navSuggest: "सुझाव",
    navSuggestFull: "सुझाव बॉक्स",
    tickerLive: "LIVE UPDATE",
    tickerTop: "★ Hindi Exam Sathi पर उपलब्ध: असली NTA CBT मॉक टेस्ट\u00a0•\u00a0UPTET, UP SI, Police & Home Guard\u00a0•\u00a0पूरा सिलेबस\u00a0•\u00a0यूनिट-वार महत्वपूर्ण प्रश्न\u00a0•\u00a0विस्तृत व्याख्या\u00a0•\u00a0पुराने प्रश्नपत्र (PYQ)\u00a0•\u00a0PDF Hub (B.A., M.A., NET, PET)\u00a0•\u00a0UGC NET दिसंबर 2024 फुल मॉक टेस्ट\u00a0•\u00a0तुरंत लाइव रैंक ★",
    tickerFeat: "विशेषताएँ",
    tickerBottom: "✔ 3 बार NET/JRF मार्गदर्शन\u00a0•\u00a0✔ तुरंत लाइव रैंक व लीडरबोर्ड\u00a0•\u00a0✔ विस्तृत प्रामाणिक व्याख्या\u00a0•\u00a0✔ असली NTA CBT इंटरफ़ेस\u00a0•\u00a0✔ इन-पोर्टल PDF Hub\u00a0•\u00a0✔ निःशुल्क अभ्यास\u00a0•\u00a0✔",
    heroCred: "★ 3 बार UGC NET / JRF मार्गदर्शित शैक्षणिक मंच ★",
    heroSub: "B.A., M.A. (NEP), UGC NET/JRF, UPSSSC PET एवं प्रतियोगी परीक्षाओं के लिए असली NTA CBT अभ्यास, लाइव रैंक, सिलेबस और निःशुल्क अध्ययन सामग्री।",
    pill1: "असली NTA CBT अनुभव",
    pill2: "तुरंत लाइव रैंक व लीडरबोर्ड",
    pill3: "विस्तृत प्रामाणिक व्याख्या",
    pill4: "मोबाइल व लैपटॉप फ्रेंडली",
    finderTitle: "कोर्स या अध्ययन सामग्री खोजें",
    finderExamPh: "1. परीक्षा या कक्षा चुनें",
    finderSubPh: "2. मॉक टेस्ट / सिलेबस / PDF चुनें",
    finderGo: "खोजें →",
    qt1Title: "मॉक टेस्ट",
    qt1Sub: "असली NTA CBT अभ्यास",
    qt2Title: "PDF लाइब्रेरी",
    qt2Sub: "B.A., M.A., NET, PET नोट्स",
    qt3Title: "सिलेबस",
    qt3Sub: "यूनिट व सेमेस्टर कवरेज",
    qt4Title: "UGC NET 2024",
    qt4Sub: "100 प्रश्न • अलग लाइव रैंक",
    qt5Title: "Exam Sathi Series",
    qt5Sub: "प्रिंट गाइड व सैंपल PDF",
    qt6Title: "सुझाव बॉक्स",
    qt6Sub: "अपनी राय या समस्या भेजें",
    freePill: "चुनिंदा मॉक टेस्ट 1 वर्ष तक निःशुल्क",
    p24Title: "UGC NET हिंदी (दिसंबर 2024) — फुल CBT मॉक टेस्ट",
    p24Desc: "पहली बार कंप्यूटर आधारित परीक्षा (NTA CBT) देने वाले छात्रों के लिए निःशुल्क अभ्यास। 100 प्रश्न, 200 अंक, 2 घंटे का असली टाइमर, दोनों गद्यांश और सबमिट करते ही अलग लाइव रैंक व टॉप 10 लीडरबोर्ड।",
    p24Chip1: "100 प्रश्न",
    p24Chip2: "200 अंक",
    p24Chip3: "2 घंटे टाइमर",
    p24Chip4: "निगेटिव मार्किंग नहीं",
    p24Btn: "2024 मॉक टेस्ट शुरू करें →",
    progTitle: "हमारे प्रमुख कार्यक्रम",
    progSub: "अपनी परीक्षा या सेमेस्टर के अनुसार सीधा रास्ता चुनें",
    welTitle: "Hindi Exam Sathi में आपका स्वागत है",
    welBody: "Hindi Exam Sathi हिंदी साहित्य एवं प्रतियोगी परीक्षाओं के विद्यार्थियों के लिए समर्पित एक आधुनिक ऑनलाइन अभ्यास मंच है। यहाँ B.A., M.A. (NEP), UGC NET/JRF, UPSSSC PET तथा अन्य परीक्षाओं के लिए असली NTA कंप्यूटर आधारित (CBT) मॉक टेस्ट, यूनिट-वार सिलेबस, पुराने प्रश्नपत्र (PYQ) और प्रामाणिक व्याख्या एक ही स्थान पर व्यवस्थित रूप से उपलब्ध हैं—ताकि हर विद्यार्थी बिना किसी भटकाव के अपनी तैयारी मज़बूत कर सके।",
    hi1Title: "असली NTA CBT अनुभव",
    hi1Sub: "निर्देश स्क्रीन, 5-रंग का प्रश्न पैलेट, Save & Next, Review और सबमिट समरी तालिका।",
    hi2Title: "तुरंत लाइव रैंक",
    hi2Sub: "पेपर जमा करते ही कुल प्रतिभागियों में अपनी रैंक और टॉप 10 लीडरबोर्ड देखें।",
    hi3Title: "इन-पोर्टल PDF Hub",
    hi3Sub: "बिना बाहर भटके वेबसाइट के अंदर ही सेमेस्टर व यूनिट-वार PDF पढ़ें और डाउनलोड करें।",
    hi4Title: "प्रत्यक्ष छात्र सहायता",
    hi4Sub: "किसी भी समस्या, कोड या नोट्स जानकारी के लिए WhatsApp हेल्पलाइन व सुझाव बॉक्स।",
    btnFreePdf: "निःशुल्क PDF प्राप्त करें",
    ftCol1: "महत्वपूर्ण लिंक",
    ftCol2: "अध्ययन सेवाएँ",
    ftCol3: "हमारे बारे में",
    ftCol4: "संपर्क एवं पता",
    ftAbout: "संस्थापक: प्रो. डॉ. प्रवेश कुमार। हिंदी साहित्य एवं प्रतियोगी परीक्षाओं हेतु समर्पित ऑनलाइन CBT व नोट्स पोर्टल।",
    ftLoc: "कार्यक्षेत्र: बाराबंकी • लखनऊ • अयोध्या (उत्तर प्रदेश)",
    mLoginTab: "लॉगिन",
    mRegTab: "नया खाता बनाएँ",
    mLoginTitle: "छात्र लॉगिन (पूरी तरह मुफ़्त)",
    mLoginSub: "मोबाइल नंबर और पासवर्ड से प्रवेश करें।",
    mLblMobile: "मोबाइल नंबर (10 अंक)",
    mLblPass: "पासवर्ड",
    mForgot: "पासवर्ड भूल गए? सहायता लें →",
    btnClose: "बंद करें",
    mBtnLogin: "लॉगिन करें →",
    mRegTitle: "मुफ़्त खाता बनाएँ",
    mRegSub: "अन्य निःशुल्क टेस्ट के लिए पंजीकरण मुफ़्त है (पेड कोर्स पर निर्धारित शुल्क लागू)। मोबाइल नंबर केवल लॉगिन व स्कोर सुरक्षित रखने हेतु है।",
    mLblFullName: "पूरा नाम *",
    mLblMobileReq: "मोबाइल नंबर (10 अंक) *",
    mLblPassNew: "पासवर्ड (6+ अक्षर) *",
    mLblPassConfirm: "पासवर्ड की पुष्टि *",
    mBtnReg: "मुफ़्त खाता बनाएँ ✓",
    accTitle: "मेरा खाता",
    stLblName: "परीक्षार्थी का नाम *",
    stLblRoll: "अनुक्रमांक / पहचान (वैकल्पिक)",
    subModalTitle: "परीक्षा सारांश (पेपर जमा करने से पहले जाँच लें)",
    subModalSub: "असली NTA परीक्षा में भी पेपर सबमिट करने से पहले यही तालिका दिखाई देती है:",
    subModalCancel: "नहीं, वापस पेपर पर जाएँ",
    subModalOk: "हाँ, पेपर जमा करें ✓",
    loginBtn: "लॉगिन / रजिस्टर",
    examSecTitle: "परीक्षा चयन (CBT मॉक टेस्ट)",
    examSecSub: "निर्धारित समय-सीमा, त्वरित परिणाम, योग्यता-क्रम एवं प्रामाणिक व्याख्या",
    btnRefresh: "↻ रिफ़्रेश",
    btnHomeBack: "← होम पर वापस जाएँ",
    btnAllExams: "← सभी परीक्षाएँ (होम)",
    optMock: "मॉक टेस्ट (Unit / Semester)",
    optPyq: "पुराने प्रश्नपत्र (PYQ)",
    optSyl: "सिलेबस (Syllabus)",
    optPdf: "PDF नोट्स (PDF Hub)",
    openBtn: "अभ्यास खोलें →",
    openLoginBtn: "लॉगिन करके खोलें →",
    tabUnitSuffix: "अभ्यास",
    tabPyqLabel: "PYQ",
    tabSylLabel: "सिलेबस",
    guidePrefix: "💡 CBT गाइड:",
    guideHide: "गाइड छिपाएँ",
    guideShow: "गाइड दिखाएँ",
    guideInst: "पाँचों रंगों का मतलब समझें, नीचे बॉक्स पर टिक (✓) करें और हरा बटन <b>परीक्षा शुरू करें</b> दबाएँ।",
    guideStart: "विकल्प चुनकर उत्तर पक्का करने के लिए हरा बटन <b>सेव व आगे बढ़ें</b> ज़रूर दबाएँ।",
    guideSelected: "आपने विकल्प <b>({opt})</b> चुना है। उत्तर पक्का करने के लिए हरा बटन <b>सेव व आगे बढ़ें</b> दबाएँ।",
    guideSaved: "शाबाश! प्रश्न {n} का उत्तर सेव हो गया है और पैलेट में <b>हरा</b> हो गया है।",
    guideNoAns: "आपने प्रश्न {n} में कोई विकल्प नहीं चुना, इसलिए वह <b>लाल</b> हो गया है।",
    guideCleared: "प्रश्न {n} का चुना हुआ विकल्प हटा दिया गया है।",
    guideNeedOpt: "<b>सेव व समीक्षा</b> के लिए पहले कोई एक विकल्प चुनें।",
    guideSaveMark: "प्रश्न {n} सेव होकर <b>बैंगनी + हरे डॉट</b> से चिह्नित हो गया है। NTA में इसके अंक जुड़ेंगे।",
    guideMarkOnly: "प्रश्न {n} बाद में देखने के लिए <b>बैंगनी</b> हो गया है। इसमें कोई उत्तर सेव नहीं है।",
    guideUnsaved: "ध्यान दें! आपने पिछले प्रश्न में विकल्प चुना था, लेकिन <b>सेव व आगे बढ़ें</b> नहीं दबाया—इसलिए वह उत्तर सेव नहीं हुआ।",
    btnExit: "✕ बाहर जाएँ",
    timerLeft: "शेष समय:",
    btnSaveNext: "सेव व आगे बढ़ें",
    btnClear: "उत्तर हटाएँ",
    btnSaveRev: "सेव व समीक्षा",
    btnMark: "समीक्षा व आगे",
    btnPrev: "◀ पिछला",
    btnNext: "अगला ▶",
    sum0: "देखा नहीं",
    sum1: "अनुत्तरित",
    sum2: "उत्तर दिया",
    sum3: "समीक्षा",
    sum4: "उत्तर+समीक्षा (मूल्यांकन होगा)",
    palTitle: "प्रश्न पैलेट (सीधे किसी प्रश्न पर जाएँ)",
    btnSubmitTest: "पेपर जमा करें (Submit Test)",
    btnStartReady: "मैं शुरू करने के लिए तैयार हूँ (परीक्षा शुरू करें)",
    btnBack: "← वापस जाएँ",
    thTotal: "कुल",
    thAns: "उत्तर दिए",
    thNotAns: "नहीं दिए",
    thMark: "रिव्यू",
    thAnsMark: "उत्तर+रिव्यू",
    thNotVis: "नहीं देखे",
    subConfirmQ: "क्या आप वाकई परीक्षा समाप्त करके अपनी रैंक और रिज़ल्ट देखना चाहते हैं? (ध्यान दें: केवल 'सेव व आगे बढ़ें' दबाए गए उत्तर ही गिने जाते हैं।)",
    pdfTitle: "PDF Hub — अध्ययन सामग्री एवं नोट्स",
    pdfSub: "बिना Telegram पर गए सीधे अपनी कक्षा या परीक्षा की PDF देखें और डाउनलोड करें",
    pdfSoonTitle: "इस श्रेणी की PDF शीघ्र उपलब्ध होगी",
    pdfSoonSub: "जैसे ही Google Sheet की pdf_library में लिंक जोड़े जाएँगे, सभी PDF अपने-आप यहाँ दिखने लगेंगी।",
    pdfView: "PDF देखें",
    pdfDownload: "डाउनलोड / नई टैब",
    seriesTitle: "Exam Sathi Series — प्रिंट एवं सैंपल गाइड",
    seriesSub: "विश्वविद्यालय सेमेस्टर व प्रतियोगी परीक्षाओं हेतु परीक्षा-केंद्रित अध्ययन सीरीज़",
    seriesSoonTitle: "Exam Sathi Series की सैंपल PDF व विवरण शीघ्र उपलब्ध होंगे",
    seriesSoonSub: "नई प्रिंट गाइड की जानकारी या थोक/व्यक्तिगत ऑर्डर के लिए नीचे WhatsApp पर संपर्क करें।",
    sylTitle: "सिलेबस (परीक्षा-वार विवरण)",
    sylSub: "नीचे अपनी परीक्षा चुनें और इकाई/सेमेस्टर पर क्लिक करके देखें",
    sugTitle: "सुझाव बॉक्स (Suggestion Box)",
    sugSub: "पोर्टल में कोई समस्या, नया मॉक टेस्ट सुझाव या PDF माँग भेजने के लिए नीचे लिखें।",
    sugSendBtn: "सुझाव भेजें →",
    sugWaBtn: "WhatsApp पर सीधे भेजें"
  },
  en: {
    docTitle: "Hindi Exam Sathi — Online CBT Mock Test & Practice Portal",
    utilHelp: "Helpline: 7081993306",
    brandSub: "Online CBT Mock Test & Practice Portal",
    navHome: "Home",
    navExams: "Mock Tests",
    navSyllabus: "Syllabus",
    navPdfs: "PDF Hub",
    navSeries: "Exam Sathi Series",
    nav2024: "NET 2024",
    nav2024Full: "UGC NET 2024 (100 Qs)",
    navSuggest: "Feedback",
    navSuggestFull: "Suggestion Box",
    tickerLive: "LIVE UPDATE",
    tickerTop: "★ Available on Hindi Exam Sathi: Real NTA CBT Mock Tests\u00a0•\u00a0UPTET, UP SI, Police & Home Guard\u00a0•\u00a0Complete Syllabus\u00a0•\u00a0Unit-wise Important Questions\u00a0•\u00a0Detailed Explanations\u00a0•\u00a0Previous Year Papers (PYQ)\u00a0•\u00a0PDF Hub (B.A., M.A., NET, PET)\u00a0•\u00a0UGC NET Dec 2024 Full Mock Test\u00a0•\u00a0Instant Live Rank ★",
    tickerFeat: "FEATURES",
    tickerBottom: "✔ 3x NET/JRF Mentorship\u00a0•\u00a0✔ Instant Live Rank & Leaderboard\u00a0•\u00a0✔ Detailed Explanations\u00a0•\u00a0✔ Real NTA CBT Interface\u00a0•\u00a0✔ In-Portal PDF Hub\u00a0•\u00a0✔ Free Practice\u00a0•\u00a0✔",
    heroCred: "★ Guided by 3x UGC NET / JRF Qualified Mentor ★",
    heroSub: "Real NTA CBT practice, instant live rank, syllabus, and free study material for B.A., M.A. (NEP), UGC NET/JRF, UPSSSC PET, and competitive exams.",
    pill1: "Real NTA CBT Experience",
    pill2: "Instant Live Rank",
    pill3: "Detailed Explanations",
    pill4: "Mobile & Desktop Friendly",
    finderTitle: "Find Courses or Study Material",
    finderExamPh: "1. Select Exam or Class",
    finderSubPh: "2. Select Mock Test / Syllabus / PDF",
    finderGo: "Search →",
    qt1Title: "Mock Tests",
    qt1Sub: "Real NTA CBT Practice",
    qt2Title: "PDF Library",
    qt2Sub: "B.A., M.A., NET, PET Notes",
    qt3Title: "Syllabus",
    qt3Sub: "Unit & Semester Coverage",
    qt4Title: "UGC NET 2024",
    qt4Sub: "100 Qs • Live Rank",
    qt5Title: "Exam Sathi Series",
    qt5Sub: "Print Guides & Sample PDF",
    qt6Title: "Suggestion Box",
    qt6Sub: "Share Feedback or Issue",
    freePill: "Selected mock tests free for 1 year",
    p24Title: "UGC NET Hindi (December 2024) — Full CBT Mock Test",
    p24Desc: "Free practice for first-time CBT candidates. 100 questions, 200 marks, real 2-hour timer, both passages, separate live rank, and Top 10 leaderboard.",
    p24Chip1: "100 Questions",
    p24Chip2: "200 Marks",
    p24Chip3: "2-Hour Timer",
    p24Chip4: "No Negative Marking",
    p24Btn: "Start 2024 Mock Test →",
    progTitle: "Our Programs",
    progSub: "Jump straight to your exam or semester",
    welTitle: "Welcome to Hindi Exam Sathi",
    welBody: "Hindi Exam Sathi is a dedicated online practice platform for Hindi literature and competitive exam aspirants. Access real NTA Computer Based (CBT) mock tests, unit-wise syllabus, previous year papers (PYQ), and authentic explanations for B.A., M.A. (NEP), UGC NET/JRF, UPSSSC PET, and more in one clean portal.",
    hi1Title: "Real NTA CBT Interface",
    hi1Sub: "Instructions screen, 5-color palette, Save & Next, Review, and summary table.",
    hi2Title: "Instant Live Rank",
    hi2Sub: "See your rank among all participants and the Top 10 leaderboard immediately.",
    hi3Title: "In-Portal PDF Hub",
    hi3Sub: "Read and download semester and unit-wise PDFs right inside the portal.",
    hi4Title: "Direct Student Support",
    hi4Sub: "WhatsApp helpline and suggestion box for any query, code, or notes request.",
    btnFreePdf: "Open Free PDF Hub",
    ftCol1: "Important Links",
    ftCol2: "Study Services",
    ftCol3: "About Us",
    ftCol4: "Contact & Location",
    ftAbout: "Founder: Prof. Dr. Pravesh Kumar. Dedicated online CBT & notes portal for Hindi literature and competitive exams.",
    ftLoc: "Region: Barabanki • Lucknow • Ayodhya (Uttar Pradesh)",
    mLoginTab: "Login",
    mRegTab: "Create Account",
    mLoginTitle: "Student Login (Free)",
    mLoginSub: "Sign in with your mobile number and password.",
    mLblMobile: "Mobile Number (10 digits)",
    mLblPass: "Password",
    mForgot: "Forgot password? Get help →",
    btnClose: "Close",
    mBtnLogin: "Login →",
    mRegTitle: "Create Free Account",
    mRegSub: "Registration is free for free mock tests (paid courses have applicable fees). Your mobile number only saves login and scores.",
    mLblFullName: "Full Name *",
    mLblMobileReq: "Mobile Number (10 digits) *",
    mLblPassNew: "Password (6+ chars) *",
    mLblPassConfirm: "Confirm Password *",
    mBtnReg: "Create Free Account ✓",
    accTitle: "My Account",
    stLblName: "Candidate Name *",
    stLblRoll: "Roll No / ID (Optional)",
    subModalTitle: "Exam Summary (Check before submitting)",
    subModalSub: "This same summary table appears in the real NTA exam before final submission:",
    subModalCancel: "No, Go Back",
    subModalOk: "Yes, Submit Test ✓",
    loginBtn: "Login / Register",
    examSecTitle: "Select Exam (CBT Mock Tests)",
    examSecSub: "Timed tests, instant results, live rank, and detailed explanations",
    btnRefresh: "↻ Refresh",
    btnHomeBack: "← Back to Home",
    btnAllExams: "← All Exams (Home)",
    optMock: "Mock Tests (Unit / Semester)",
    optPyq: "Previous Year Papers (PYQ)",
    optSyl: "Syllabus",
    optPdf: "PDF Notes (PDF Hub)",
    openBtn: "Open Practice →",
    openLoginBtn: "Login to Open →",
    tabUnitSuffix: "Practice",
    tabPyqLabel: "PYQ",
    tabSylLabel: "Syllabus",
    guidePrefix: "💡 CBT Guide:",
    guideHide: "Hide Guide",
    guideShow: "Show Guide",
    guideInst: "Review all 5 colors below, tick the checkbox (✓), and click the green <b>I am ready to begin</b> button.",
    guideStart: "Select an option and click the green <b>Save &amp; Next</b> button to confirm your answer.",
    guideSelected: "You selected option <b>({opt})</b>. Click the green <b>Save &amp; Next</b> button to confirm your answer.",
    guideSaved: "Saved! Question {n} is confirmed and turned <b>green</b> in the palette.",
    guideNoAns: "No option was selected for question {n}, so it turned <b>red</b>.",
    guideCleared: "Response cleared for question {n}.",
    guideNeedOpt: "Please select an option first to use <b>Save &amp; Mark for Review</b>.",
    guideSaveMark: "Question {n} is saved and marked (<b>purple + green dot</b>). Evaluated in NTA.",
    guideMarkOnly: "Question {n} is marked <b>purple</b> for review. No answer saved.",
    guideUnsaved: "Notice! You picked an option on the previous question without clicking <b>Save &amp; Next</b>—so it was not saved.",
    btnExit: "✕ Exit",
    timerLeft: "Time Left:",
    btnSaveNext: "Save & Next",
    btnClear: "Clear Response",
    btnSaveRev: "Save & Mark for Review",
    btnMark: "Mark for Review & Next",
    btnPrev: "◀ Back",
    btnNext: "Next ▶",
    sum0: "Not Visited",
    sum1: "Not Answered",
    sum2: "Answered",
    sum3: "Marked",
    sum4: "Answered & Marked (Evaluated)",
    palTitle: "Question Palette (Jump directly)",
    btnSubmitTest: "Submit Test",
    btnStartReady: "I am ready to begin",
    btnBack: "← Go Back",
    thTotal: "Total",
    thAns: "Answered",
    thNotAns: "Not Ans",
    thMark: "Marked",
    thAnsMark: "Ans+Mark",
    thNotVis: "Not Vis",
    subConfirmQ: "Are you sure you want to submit the test and view your rank & result?",
    pdfTitle: "PDF Hub — Study Material & Notes",
    pdfSub: "View and download class or exam PDFs right inside the portal without visiting Telegram",
    pdfSoonTitle: "PDFs for this category will be available soon",
    pdfSoonSub: "Once links are added to pdf_library in Google Sheet, they will appear here automatically.",
    pdfView: "View PDF",
    pdfDownload: "Open / Download",
    seriesTitle: "Exam Sathi Series — Print & Sample Guides",
    seriesSub: "Exam-focused study series for university semesters and competitive exams",
    seriesSoonTitle: "Exam Sathi Series sample PDFs & details coming soon",
    seriesSoonSub: "Contact on WhatsApp below for print guide info or orders.",
    sylTitle: "Syllabus (Exam-wise Overview)",
    sylSub: "Choose an exam below and click any unit/semester to expand",
    sugTitle: "Suggestion Box",
    sugSub: "Report an issue, suggest a new mock test, or request a PDF below.",
    sugSendBtn: "Send Suggestion →",
    sugWaBtn: "Send via WhatsApp"
  }
};

const EYE_OPEN_SVG = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`;
const EYE_OFF_SVG = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>`;

const PROG_ICO_BOOK = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`;
const PROG_ICO_AWARD = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>`;
const PROG_ICO_PDF = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>`;

const memStore = {};
function storeGet(k){
  try{ const v = localStorage.getItem(k); if(v !== null) return v; }catch(e){}
  try{ const v = sessionStorage.getItem(k); if(v !== null) return v; }catch(e){}
  return memStore[k] !== undefined ? memStore[k] : null;
}
function storeSet(k, v){
  memStore[k] = v;
  try{ localStorage.setItem(k, v); }catch(e){}
  try{ sessionStorage.setItem(k, v); }catch(e){}
}
function storeDel(k){
  delete memStore[k];
  try{ localStorage.removeItem(k); }catch(e){}
  try{ sessionStorage.removeItem(k); }catch(e){}
}

let curLang = "hi";
try{ const sl = storeGet(LANG_KEY); if(sl === "en" || sl === "hi") curLang = sl; }catch(e){}

let state = loadState();
let menuData = null, curExamId = null, curMode = "UNIT", curSylExamId = "";
let pdfItems = [], pdfLoaded = false, pdfLoading = false, curPdfCat = "ALL", curPdfSec = "ALL";
let pendingTest = null, pendingResume = null, activeTest = null, timerId = null;
let lastResult = null, reviewFilter = "all", curView = "home";
let pendingExitAction = null, afterAuthAction = null, subSeq = 0;
let isSubmitting = false, isLoadingTest = false, isHandlingPop = false;
let homeScrollY = 0, examScrollY = 0;
let examStartMap = [], examUnlockMap = [], pdfActionMap = [];
const qCache = {};

function tr(key, vars){
  let s = (I18N[curLang] && I18N[curLang][key]) || I18N.hi[key] || key;
  if(vars){ Object.keys(vars).forEach(k => { s = s.replace("{" + k + "}", vars[k]); }); }
  return s;
}

function setLanguage(lang){
  curLang = lang === "en" ? "en" : "hi";
  storeSet(LANG_KEY, curLang);
  applyLanguage(true);
}

function applyLanguage(rerenderView){
  document.documentElement.lang = curLang;
  document.title = tr("docTitle");
  const hiBtn = document.getElementById("btnLangHi");
  const enBtn = document.getElementById("btnLangEn");
  if(hiBtn) hiBtn.classList.toggle("active", curLang === "hi");
  if(enBtn) enBtn.classList.toggle("active", curLang === "en");
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const k = el.getAttribute("data-i18n");
    if(k) el.textContent = tr(k);
  });
  updateAuthUI();
  updateOfferBar();
  populateFinder();
  renderProgramsSlider();
  if(rerenderView){
    if(curView === "home" && menuData) renderHome("keep");
    else if(curView === "exams" && menuData) renderExamsPage("keep");
    else if(curView === "exam" && curExamId && menuData) renderExam(curExamId, "keep");
    else if(curView === "syllabus") renderSyllabusPage("keep");
    else if(curView === "pdfs") renderPdfHub("keep");
    else if(curView === "series") renderSeriesPage("keep");
    else if(curView === "suggest") renderSuggestPage("keep");
    else if(curView === "instructions" && activeTest) renderInstructions();
    else if(curView === "cbt" && activeTest) renderCBT(false);
    else if(curView === "result" && lastResult) renderResult("keep");
  }
}

/* Mobile Slide Drawer */
function openDrawer(){
  document.getElementById("drawerOverlay").classList.add("show");
  document.getElementById("mobileDrawer").classList.add("show");
}
function closeDrawer(){
  document.getElementById("drawerOverlay").classList.remove("show");
  document.getElementById("mobileDrawer").classList.remove("show");
}
document.getElementById("btnMenuOpen").onclick = openDrawer;
document.getElementById("btnMenuClose").onclick = closeDrawer;
document.getElementById("drawerOverlay").onclick = closeDrawer;

function updateActiveNav(viewName){
  const match = viewName === "exam" ? "exams" : (viewName === "home" ? "home" : viewName);
  document.querySelectorAll("[data-nav]").forEach(el => {
    if(el.classList.contains("nav-link") || el.classList.contains("drawer-link")){
      el.classList.toggle("active", el.dataset.nav === match);
    }
  });
}

function openPortalView(target){
  closeDrawer();
  if(activeTest && (curView === "cbt" || curView === "instructions")){
    triggerCbtExit(); return;
  }
  if(target === "home"){ menuData ? goHomeSafe() : initMenu(false); return; }
  if(target === "exams"){
    if(!menuData){ initMenu(false); return; }
    renderExamsPage("top"); return;
  }
  if(target === "syllabus"){ renderSyllabusPage("top"); return; }
  if(target === "pdfs"){ renderPdfHub("top"); return; }
  if(target === "series"){ renderSeriesPage("top"); return; }
  if(target === "suggest"){ renderSuggestPage("top"); return; }
}

document.querySelectorAll("[data-nav]").forEach(el => {
  el.addEventListener("click", () => openPortalView(el.dataset.nav));
});

/* Smart Phone Back Button & Browser History */
function syncHistory(view, extra, replace){
  if(isHandlingPop) return;
  try{
    const st = Object.assign({ view }, extra || {});
    const hash = "#" + view + (st.examId ? "-" + encodeURIComponent(st.examId) : "");
    const cur = history.state;
    const same = cur && cur.view === view && (cur.examId || "") === (st.examId || "");
    if(replace || same) history.replaceState(st, "", hash);
    else history.pushState(st, "", hash);
  }catch(e){}
}

function goHomeSafe(){
  if(curView !== "home" && history.state && history.state.view === curView && curView === "exam"){
    try{ history.back(); return; }catch(e){}
  }
  renderHome("restore");
  syncHistory("home", null, true);
}

function goExamSafe(examId){
  if(curView === "result" && history.state && history.state.view === "result"){
    try{ history.back(); return; }catch(e){}
  }
  renderExam(examId, "restore");
}

function exitInstructions(){
  const targetExam = activeTest && activeTest.meta ? activeTest.meta.examId : curExamId;
  stopTimer(); activeTest = null;
  if(targetExam){ renderExam(targetExam, "restore"); syncHistory("exam", { examId: targetExam }, true); }
  else{ renderHome("restore"); syncHistory("home", null, true); }
}

function triggerCbtExit(){
  const at = activeTest;
  if(!at) return;
  if(curView === "instructions"){ exitInstructions(); return; }
  askExitTest(() => {
    const targetExam = at.meta.examId;
    Object.keys(at.answers || {}).length > 0 ? saveDraft() : (clearDraft(at.meta), clearLastActiveMeta());
    stopTimer(); activeTest = null;
    if(targetExam){ renderExam(targetExam, "restore"); syncHistory("exam", { examId: targetExam }, true); }
    else{ renderHome("restore"); syncHistory("home", null, true); }
  });
}

window.addEventListener("popstate", (e) => {
  const open = getOpenOverlays();
  if(open.length){
    closeModal(open[open.length - 1].id);
    syncHistory(curView, curExamId ? { examId: curExamId } : null, false);
    return;
  }
  if(activeTest){
    if(curView === "instructions"){
      isHandlingPop = true;
      try{ exitInstructions(); }finally{ isHandlingPop = false; }
      return;
    }
    syncHistory("cbt", curExamId ? { examId: curExamId } : null, false);
    triggerCbtExit();
    return;
  }
  const target = e.state && e.state.view;
  isHandlingPop = true;
  try{
    if(target === "exam" && (e.state.examId || curExamId)) renderExam(e.state.examId || curExamId, "restore");
    else if(target === "exams" && menuData) renderExamsPage("restore");
    else if(target === "syllabus") renderSyllabusPage("restore");
    else if(target === "pdfs") renderPdfHub("restore");
    else if(target === "series") renderSeriesPage("restore");
    else if(target === "suggest") renderSuggestPage("restore");
    else if(curView === "result" && curExamId && target !== "home") renderExam(curExamId, "restore");
    else if(curView !== "home" && menuData) renderHome("restore");
  }finally{ isHandlingPop = false; }
});

/* External Links */
const safeTg = safeHref(TELEGRAM_URL) || "#";
document.getElementById("tgBtn").href = safeTg;
document.getElementById("drawerTgBtn").href = safeTg;
document.getElementById("forgotLink").href = safeHref(SUPPORT_URL) || safeTg;
document.getElementById("cmSupportBtn").href = safeHref(SUPPORT_URL) || safeTg;
if(safeHref(YOUTUBE_URL)){
  const yt = document.getElementById("ytBtn");
  const ytu = document.getElementById("ytUtilBtn");
  yt.href = safeHref(YOUTUBE_URL); yt.style.display = "block";
  if(ytu){ ytu.href = safeHref(YOUTUBE_URL); ytu.style.display = "inline-flex"; }
  document.getElementById("footerCopy").textContent = "© 2026 Hindi Exam Sathi — आपका अपना साथी | YouTube • Telegram • WhatsApp";
}

function setBodyViewMode(mode, hideOffer){
  document.body.classList.toggle("view-home", mode === "home");
  document.body.classList.toggle("cbt-active", mode === "cbt");
  document.body.classList.toggle("hide-offer", !!hideOffer);
  updateActiveNav(curView);
}

function scrollToExams(){
  if(menuData){ renderExamsPage("top"); return; }
  initMenu(false);
}

function openExamById(exId, modeOverride){
  if(exId === "__net2024__"){ window.location.href = NET_2024_URL; return; }
  const go = () => {
    const ex = (menuData && menuData.exams) ? menuData.exams.find(x => x.examId === exId) : null;
    if(!ex){ renderExamsPage("top"); toast("कृपया नीचे से अपनी परीक्षा चुनें।"); return; }
    homeScrollY = window.scrollY || 0;
    curExamId = exId;
    if(modeOverride === "SYLLABUS" || modeOverride === "PYQ" || modeOverride === "UNIT") curMode = modeOverride;
    else curMode = (ex.modes.UNIT && ex.modes.UNIT.length) ? "UNIT" : "PYQ";
    examScrollY = 0;
    renderExam(exId, "top");
  };
  if(REQUIRE_LOGIN_TO_OPEN_EXAM && !state.user){
    afterAuthAction = go;
    openAuthModal("login", "अभ्यास खोलने के लिए मुफ़्त लॉगिन करें या नया खाता बनाएँ।");
    return;
  }
  if(!menuData){ toast("परीक्षा सूची लोड हो रही है..."); initMenu(false); return; }
  go();
}

/* Course Finder (2 Dropdowns — Synced dynamically with Google Sheet) */
function populateFinder(){
  const exSel = document.getElementById("finderExam");
  const subSel = document.getElementById("finderSub");
  if(!exSel || !subSel) return;
  const prevEx = exSel.value;
  const exams = (menuData && menuData.exams) || [];
  let opts = `<option value="">${esc(tr("finderExamPh"))}</option>`;
  exams.forEach(ex => { opts += `<option value="${esc(ex.examId)}">${esc(ex.examName)}</option>`; });
  opts += `<option value="__net2024__">${esc(tr("nav2024Full"))}</option>`;
  opts += `<option value="__pdfs__">${esc(tr("qt2Title"))}</option>`;
  opts += `<option value="__series__">${esc(tr("qt5Title"))}</option>`;
  exSel.innerHTML = opts;
  if(prevEx && Array.from(exSel.options).some(o => o.value === prevEx)) exSel.value = prevEx;
  updateFinderSub();
}

function updateFinderSub(){
  const exSel = document.getElementById("finderExam");
  const subSel = document.getElementById("finderSub");
  if(!exSel || !subSel) return;
  const val = exSel.value;
  let opts = `<option value="">${esc(tr("finderSubPh"))}</option>`;
  if(val === "__net2024__"){
    opts += `<option value="open2024">100 प्रश्न CBT मॉक टेस्ट</option>`;
  }else if(val === "__pdfs__"){
    opts += `<option value="ALL">सभी PDFs</option><option value="BA">B.A.</option><option value="MA">M.A.</option><option value="NET">UGC NET</option><option value="PET">UPSSSC PET</option>`;
  }else if(val === "__series__"){
    opts += `<option value="series">गाइड व सैंपल PDF</option>`;
  }else if(val){
    const ex = menuData && menuData.exams ? menuData.exams.find(x => x.examId === val) : null;
    opts += `<option value="UNIT">${esc(tr("optMock"))}</option>`;
    if(ex && ex.modes && ex.modes.PYQ && ex.modes.PYQ.length) opts += `<option value="PYQ">${esc(tr("optPyq"))}</option>`;
    opts += `<option value="SYLLABUS">${esc(tr("optSyl"))}</option>`;
    opts += `<option value="PDF">${esc(tr("optPdf"))}</option>`;
  }
  subSel.innerHTML = opts;
}

document.getElementById("finderExam").addEventListener("change", updateFinderSub);
document.getElementById("btnFinderGo").addEventListener("click", () => {
  const exVal = document.getElementById("finderExam").value;
  const subVal = document.getElementById("finderSub").value;
  if(!exVal){ toast(tr("finderExamPh")); document.getElementById("finderExam").focus(); return; }
  if(exVal === "__net2024__"){ window.location.href = NET_2024_URL; return; }
  if(exVal === "__series__"){ openPortalView("series"); return; }
  if(exVal === "__pdfs__"){
    curPdfCat = subVal || "ALL"; curPdfSec = "ALL";
    openPortalView("pdfs"); return;
  }
  if(subVal === "PDF"){
    curPdfCat = guessPdfCategory(exVal); curPdfSec = "ALL";
    openPortalView("pdfs"); return;
  }
  if(subVal === "SYLLABUS"){
    curSylExamId = exVal;
    openPortalView("syllabus"); return;
  }
  openExamById(exVal, subVal === "PYQ" ? "PYQ" : "UNIT");
});

/* Horizontal Programs Slider */
function renderProgramsSlider(){
  const track = document.getElementById("progTrack");
  if(!track) return;
  const exams = (menuData && menuData.exams) || [];
  const items = exams.map(ex => {
    const tag = EXAM_TAGS[ex.examId] || (curLang === "en" ? "Exam" : "परीक्षा");
    const uCnt = (ex.modes.UNIT || []).filter(g => !isFullMockGroup(g)).length;
    const pCnt = (ex.modes.PYQ || []).length;
    const sub = uCnt ? `${uCnt} ${getUnitLabel(ex)}${pCnt ? " • " + pCnt + " PYQ" : ""}` : (pCnt ? `${pCnt} PYQ` : "CBT Mock");
    return `<div class="prog-card" data-prog-exam="${esc(ex.examId)}"><div class="prog-ico">${PROG_ICO_BOOK}</div><strong>${esc(ex.examName)}</strong><span>${esc(tag)} • ${esc(sub)}</span></div>`;
  });
  items.push(`<a class="prog-card" href="${NET_2024_URL}"><div class="prog-ico">${PROG_ICO_AWARD}</div><strong>${esc(tr("qt4Title"))}</strong><span>${esc(tr("qt4Sub"))}</span></a>`);
  items.push(`<div class="prog-card" data-prog-view="pdfs"><div class="prog-ico">${PROG_ICO_PDF}</div><strong>${esc(tr("qt2Title"))}</strong><span>${esc(tr("qt2Sub"))}</span></div>`);
  items.push(`<div class="prog-card" data-prog-view="series"><div class="prog-ico">${PROG_ICO_BOOK}</div><strong>${esc(tr("qt5Title"))}</strong><span>${esc(tr("qt5Sub"))}</span></div>`);
  track.innerHTML = items.join("");
  track.querySelectorAll("[data-prog-exam]").forEach(el => el.onclick = () => openExamById(el.dataset.progExam));
  track.querySelectorAll("[data-prog-view]").forEach(el => el.onclick = () => openPortalView(el.dataset.progView));
}
document.getElementById("progPrev").onclick = () => document.getElementById("progTrack").scrollBy({ left:-260, behavior:"smooth" });
document.getElementById("progNext").onclick = () => document.getElementById("progTrack").scrollBy({ left:260, behavior:"smooth" });

/* Password Toggles & Validation */
function resetPasswordToggles(){
  document.querySelectorAll(".pw-toggle").forEach(btn => {
    const inp = document.getElementById(btn.dataset.pwTarget);
    if(inp) inp.type = "password";
    btn.innerHTML = EYE_OPEN_SVG;
  });
}
document.querySelectorAll(".pw-toggle").forEach(btn => {
  btn.innerHTML = EYE_OPEN_SVG;
  btn.addEventListener("click", () => {
    const inp = document.getElementById(btn.dataset.pwTarget);
    if(!inp) return;
    const show = inp.type === "password";
    inp.type = show ? "text" : "password";
    btn.innerHTML = show ? EYE_OFF_SVG : EYE_OPEN_SVG;
  });
});

function cleanIndianMobile(raw){
  let d = String(raw || "").replace(/\D/g, "");
  if(d.length > 10 && d.startsWith("91")) d = d.slice(2);
  if(d.length > 10 && d.startsWith("0")) d = d.slice(1);
  if(d.length > 10) d = d.slice(-10);
  return d;
}
["lgMobile","rgMobile"].forEach(id => {
  const el = document.getElementById(id);
  if(el) el.addEventListener("input", () => { const c = cleanIndianMobile(el.value); if(el.value !== c) el.value = c; });
});

function checkRegPwMatch(){
  const p1 = document.getElementById("rgPass").value;
  const p2 = document.getElementById("rgPass2").value;
  const hint = document.getElementById("pwMatchHint");
  if(!hint) return;
  if(!p2){ hint.textContent = ""; return; }
  hint.style.color = p1 === p2 ? "#059669" : "#dc2626";
  hint.textContent = p1 === p2 ? "✓ दोनों पासवर्ड एक जैसे हैं" : "✗ दोनों पासवर्ड अलग-अलग हैं";
}
document.getElementById("rgPass").addEventListener("input", checkRegPwMatch);
document.getElementById("rgPass2").addEventListener("input", checkRegPwMatch);

/* Modals */
function getOpenOverlays(){ return Array.from(document.querySelectorAll(".overlay.show")); }
function openModal(id){ const el = document.getElementById(id); if(!el) return; el.classList.add("show"); el.scrollTop = 0; }
function closeModal(id){
  const el = document.getElementById(id); if(!el) return;
  el.classList.remove("show");
  if(id === "authModal"){ afterAuthAction = null; resetPasswordToggles(); }
  else if(id === "startModal"){ pendingTest = null; const sb = document.getElementById("btnConfirmStart"); if(sb){ sb.disabled = false; sb.textContent = "आगे बढ़ें →"; } }
  else if(id === "resumeModal"){ pendingResume = null; }
  else if(id === "exitModal"){ pendingExitAction = null; }
  else if(id === "pdfModal"){ const fr = document.getElementById("pdfFrame"); if(fr) fr.src = "about:blank"; }
}
function closeAllModals(){ getOpenOverlays().forEach(ov => closeModal(ov.id)); }
document.querySelectorAll(".overlay").forEach(ov => ov.addEventListener("click", e => { if(e.target === ov) closeModal(ov.id); }));
document.addEventListener("keydown", e => { if(e.key === "Escape"){ closeDrawer(); const o = getOpenOverlays(); if(o.length) closeModal(o[o.length - 1].id); } });

/* PDF Preview */
function toDrivePreviewUrl(rawUrl){
  const u = safeHref(rawUrl);
  if(!u) return "";
  const m1 = u.match(/drive\.google\.com\/file\/d\/([^\/\?#]+)/i);
  if(m1 && m1[1]) return "https://drive.google.com/file/d/" + m1[1] + "/preview";
  const m2 = u.match(/drive\.google\.com\/open\?.*?id=([^&#]+)/i);
  if(m2 && m2[1]) return "https://drive.google.com/file/d/" + m2[1] + "/preview";
  const m3 = u.match(/drive\.google\.com\/uc\?.*?id=([^&#]+)/i);
  if(m3 && m3[1]) return "https://drive.google.com/file/d/" + m3[1] + "/preview";
  return u;
}
function openPdfPreview(title, rawUrl){
  const safe = safeHref(rawUrl);
  if(!safe){ toast("यह PDF लिंक अभी उपलब्ध नहीं है।"); return; }
  document.getElementById("pdfModalTitle").textContent = title || "PDF प्रीव्यू";
  document.getElementById("pdfOpenExtBtn").href = safe;
  document.getElementById("pdfFrame").src = toDrivePreviewUrl(safe);
  openModal("pdfModal");
}
function closePdfModal(){ closeModal("pdfModal"); }

window.addEventListener("beforeunload", e => { if(activeTest && curView === "cbt" && Object.keys(activeTest.answers || {}).length > 0){ saveDraft(); e.preventDefault(); e.returnValue = ""; } });
window.addEventListener("pagehide", () => { if(activeTest && curView === "cbt" && Object.keys(activeTest.answers || {}).length > 0) saveDraft(); });
document.addEventListener("visibilitychange", () => { if(document.hidden && activeTest && curView === "cbt" && Object.keys(activeTest.answers || {}).length > 0) saveDraft(); });

const fabTop = document.getElementById("fabTop");
window.addEventListener("scroll", () => { fabTop.classList.toggle("show", window.scrollY > 340); }, { passive:true });
fabTop.onclick = () => scrollTopSafe(true);
function scrollTopSafe(smooth){ try{ window.scrollTo({ top:0, behavior:smooth ? "smooth" : "auto" }); }catch(e){ window.scrollTo(0, 0); } }

function getUnitLabel(ex){
  const id = String((ex && ex.examId) || "").toLowerCase();
  const nm = String((ex && ex.examName) || "");
  if(curLang === "en") return (id.startsWith("ba_") || id.startsWith("ma_") || nm.indexOf("सेमेस्टर") >= 0) ? "Semester" : "Unit";
  return (id.startsWith("ba_") || id.startsWith("ma_") || nm.indexOf("सेमेस्टर") >= 0) ? "सेमेस्टर" : "यूनिट";
}
function isFullMockGroup(g){
  return String((g && g.groupNo !== undefined && g.groupNo !== null) ? g.groupNo : "").trim() === "0";
}

function loadState(){
  const d = { name:"", roll:"", codes:[], unlockedPkgs:[], user:null, guestDemoDone:[] };
  try{
    const o = JSON.parse(storeGet(LS_KEY) || "null");
    if(!o) return d;
    const u = (o.user && typeof o.user.mobile === "string" && typeof o.user.token === "string") ? {
      mobile:o.user.mobile, name:String(o.user.name || ""), token:o.user.token,
      unlockedPkgs:Array.isArray(o.user.unlockedPkgs) ? o.user.unlockedPkgs : []
    } : null;
    return {
      name:typeof o.name === "string" ? o.name : "",
      roll:typeof o.roll === "string" ? o.roll : "",
      codes:Array.isArray(o.codes) ? o.codes : [],
      unlockedPkgs:Array.isArray(o.unlockedPkgs) ? o.unlockedPkgs : [],
      user:u,
      guestDemoDone:Array.isArray(o.guestDemoDone) ? o.guestDemoDone : []
    };
  }catch(e){ return d; }
}
function saveState(){
  storeSet(LS_KEY, JSON.stringify({ name:state.name, roll:state.roll, codes:state.codes, unlockedPkgs:state.unlockedPkgs, user:state.user, guestDemoDone:state.guestDemoDone }));
  updateAuthUI(); updateOfferBar();
}

function guestTestKey(m){ return [m.examId, m.mode, m.groupNo, m.subCode].join("|"); }
function isGuestLimitReached(){
  if(state.user || !REQUIRE_LOGIN_FOR_FREE) return false;
  if(GUEST_FREE_TESTS <= 0) return true;
  return state.guestDemoDone.length >= GUEST_FREE_TESTS;
}
function canGuestTakeTest(){ return !isGuestLimitReached(); }
function markGuestDemoDone(m){
  if(state.user || !m) return;
  const k = guestTestKey(m);
  if(state.guestDemoDone.indexOf(k) < 0){ state.guestDemoDone.push(k); saveState(); }
}

function clearQuestionCache(){ Object.keys(qCache).forEach(k => delete qCache[k]); }
function readMenuCache(){
  try{
    const raw = JSON.parse(storeGet(MENU_CACHE_KEY) || "null");
    if(raw && raw.data && raw.ts && (Date.now() - raw.ts < MENU_TTL_MS)) return raw.data;
  }catch(e){}
  return null;
}
function writeMenuCache(data){ storeSet(MENU_CACHE_KEY, JSON.stringify({ ts:Date.now(), data })); }

function draftKey(m){ return DRAFT_PREFIX + [m.examId, m.mode, m.groupNo, m.subCode].join("_"); }
function saveLastActiveMeta(m){ if(m) storeSet(LAST_ACTIVE_META_KEY, JSON.stringify({ meta:m, ts:Date.now() })); }
function readLastActiveMeta(){
  try{
    const o = JSON.parse(storeGet(LAST_ACTIVE_META_KEY) || "null");
    if(o && o.meta && o.ts && (Date.now() - o.ts < DRAFT_TTL_MS)) return o.meta;
  }catch(e){}
  return null;
}
function clearLastActiveMeta(){ storeDel(LAST_ACTIVE_META_KEY); }
function saveDraft(){
  if(!activeTest || !activeTest.meta || curView !== "cbt") return;
  try{
    if(Object.keys(activeTest.answers || {}).length === 0 && activeTest.idx === 0) return;
    const rem = Math.max(0, Math.round((activeTest.endAt - Date.now()) / 1000));
    storeSet(draftKey(activeTest.meta), JSON.stringify({
      answers:activeTest.answers, visited:activeTest.visited, marked:activeTest.marked,
      idx:activeTest.idx, remSec:rem, ts:Date.now()
    }));
    saveLastActiveMeta(activeTest.meta);
  }catch(e){}
}
function readDraft(m){
  try{
    const d = JSON.parse(storeGet(draftKey(m)) || "null");
    if(!d || !d.ts || (Date.now() - d.ts > DRAFT_TTL_MS)) return null;
    return d;
  }catch(e){ return null; }
}
function hasUsableDraft(m){
  const d = readDraft(m);
  return !!(d && d.remSec > 5 && (Object.keys(d.answers || {}).length > 0 || d.idx > 0));
}
function clearDraft(m){ if(m) storeDel(draftKey(m)); }

function updateAuthUI(){
  const btn = document.getElementById("btnAuth");
  if(!btn) return;
  if(state.user){
    const first = (state.user.name.split(/\s+/)[0] || "खाता").slice(0, 14);
    btn.textContent = "👤 " + first;
    btn.className = "util-pill util-user";
  }else{
    btn.textContent = tr("loginBtn");
    btn.className = "util-pill";
  }
}

function updateOfferBar(){
  const cEl = document.getElementById("activeCodeInfo");
  const fp = document.getElementById("freeUntilPill");
  if(cEl){
    if(state.user){
      const cnt = (state.user.unlockedPkgs || []).length;
      cEl.textContent = cnt > 0 ? ("लॉगिन: " + state.user.mobile + " • " + cnt + " अनलॉक पैक") : ("लॉगिन: " + state.user.mobile);
    }else if(state.codes.length){
      cEl.textContent = "सक्रिय कोड: " + state.codes.join(", ");
    }else cEl.textContent = "";
  }
  const oEl = document.getElementById("offerTxt");
  if(!oEl) return;
  let loginHint = "";
  if(!state.user && REQUIRE_LOGIN_FOR_FREE){
    if(REQUIRE_LOGIN_TO_OPEN_EXAM || GUEST_FREE_TESTS <= 0){
      loginHint = "सभी निःशुल्क टेस्ट के लिए मुफ़्त लॉगिन करें एवं पेड कोर्स पर निर्धारित शुल्क लागू होगा।";
    }else if(isGuestLimitReached()){
      loginHint = `आपके ${GUEST_FREE_TESTS} निःशुल्क टेस्ट पूरे हुए—अन्य सभी निःशुल्क टेस्ट देने के लिए मुफ़्त लॉगिन करें एवं पेड कोर्स पर निर्धारित शुल्क लागू होगा।`;
    }else{
      loginHint = `सभी निःशुल्क सेटों में से कोई भी ${GUEST_FREE_TESTS} पूरे टेस्ट बिना लॉगिन के दें; अगला टेस्ट मुफ़्त लॉगिन से खुलेगा (पेड कोर्स पर निर्धारित शुल्क लागू)।`;
    }
  }
  oEl.innerHTML = `<strong>सूचना:</strong> ${esc(loginHint || "अंदर निःशुल्क एवं सशुल्क (पेड) अभ्यास सेट उपलब्ध हैं।")}`;
  if(fp){
    const hasFreePkg = menuData && menuData.packages ? Object.values(menuData.packages).some(p => !p.isLocked) : true;
    fp.style.display = hasFreePkg ? "inline-block" : "none";
  }
}

function esc(s){
  return String(s === undefined || s === null ? "" : s)
    .replace(/[&<>"']/g, m => ({ "&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;" }[m]));
}

function formatQuestionHtml(raw){
  let s = esc(String(raw || "").replace(/\r\n/g, "\n").trim());
  if(!s) return "";
  s = s.replace(/(सूची[\s\-–—]*(?:I|II|1|2|एक|दो)[^:\n]*:)(?=\S)/gi, "$1 ");
  s = s.replace(/\s+(?=(?:सूची[\s\-–—]*(?:II|2|दो))\s*[:\-–—])/gi, "\n");
  s = s.replace(/\s+(?=(?:अभिकथन|कथन|तर्क|कारण)\s*(?:\([AR12I]+\)|[AR12I]+)?\s*[:\-–—])/gi, "\n");
  const lines = s.split(/\n+/).map(l => l.trim()).filter(Boolean);
  const hasListKeyword = /सूची|सुमेलित|मिलान|जोड़ी|जोडी/i.test(s);
  const out = [];
  let inMatch = false;
  const closeMatch = () => { if(inMatch){ out.push(`</div>`); inMatch = false; } };
  const splitInlineItems = (line) => {
    const markerRe = /(?:^|\s)(\((?:[a-eA-E]|i{1,3}|iv|vi|v|[1-5]|क|ख|ग|घ|ङ)\))(?=\s)/g;
    const matches = []; let m;
    while((m = markerRe.exec(line)) !== null){
      matches.push({ idx:m.index + (/^\s/.test(m[0]) ? 1 : 0), len:m[1].length, label:m[1] });
    }
    if(matches.length < 2) return null;
    const labels = matches.map(x => x.label.toLowerCase());
    const hasSeq = (labels.includes("(a)") && labels.includes("(b)")) || (labels.includes("(i)") && labels.includes("(ii)")) || (labels.includes("(1)") && labels.includes("(2)")) || (labels.includes("(क)") && labels.includes("(ख)"));
    if(!hasListKeyword && !hasSeq) return null;
    const prefix = line.slice(0, matches[0].idx).trim();
    const items = matches.map((mt, i) => ({
      label:mt.label,
      text:line.slice(mt.idx + mt.len, i + 1 < matches.length ? matches[i + 1].idx : line.length).trim()
    }));
    return { prefix, items };
  };
  for(const line of lines){
    const split = splitInlineItems(line);
    if(split){
      if(split.prefix){ closeMatch(); out.push(`<div class="q-match-head">${split.prefix}</div>`); }
      if(!inMatch){ out.push(`<div class="q-match-box">`); inMatch = true; }
      split.items.forEach(it => out.push(`<div class="q-match-item"><span class="q-mk">${it.label}</span><span>${it.text}</span></div>`));
      continue;
    }
    if(/^(सूची[\s\-–—]*(?:I|II|1|2|एक|दो)(?:\s*\([^)]*\))?\s*[:\-–—]?)$/i.test(line)){
      closeMatch(); out.push(`<div class="q-match-head">${line}</div>`); continue;
    }
    const singleMatch = line.match(/^(\((?:[a-eA-E]|i{1,3}|iv|vi|v|[1-5]|क|ख|ग|घ|ङ)\))\s+(.+)$/);
    if(singleMatch && (hasListKeyword || inMatch)){
      if(!inMatch){ out.push(`<div class="q-match-box">`); inMatch = true; }
      out.push(`<div class="q-match-item"><span class="q-mk">${singleMatch[1]}</span><span>${singleMatch[2]}</span></div>`);
      continue;
    }
    closeMatch();
    const arMatch = line.match(/^((?:अभिकथन|कथन|तर्क|कारण)(?:\s*(?:\([AR12I]+\)|[AR12I]+))?\s*[:\-–—])\s*(.+)$/i);
    if(arMatch){ out.push(`<div class="q-ar-line"><strong>${arMatch[1]}</strong> ${arMatch[2]}</div>`); continue; }
    const stmtMatch = line.match(/^((?:IV|III|II|I|V|[1-5])\.)\s+(.+)$/);
    if(stmtMatch && lines.length >= 3){ out.push(`<div class="q-stmt-line"><span class="q-mk">${stmtMatch[1]}</span><span>${stmtMatch[2]}</span></div>`); continue; }
    out.push(`<div class="q-main-line">${line}</div>`);
  }
  closeMatch();
  return out.join("");
}

function safeHref(u){ const s = String(u || "").trim(); return /^https?:\/\//i.test(s) ? s : ""; }
function toast(msg, ms = 2800){
  const tmEl = document.getElementById("toast");
  tmEl.textContent = msg; tmEl.classList.add("show");
  clearTimeout(tmEl._tm); tmEl._tm = setTimeout(() => tmEl.classList.remove("show"), ms);
}

function getAllUnlockedPkgs(){
  const list = state.unlockedPkgs.slice();
  if(state.user && Array.isArray(state.user.unlockedPkgs)){
    state.user.unlockedPkgs.forEach(p => { if(!list.includes(p)) list.push(p); });
  }
  return list;
}
function isPkgUnlockedLocally(pkgId){
  if(!menuData || !menuData.packages) return true;
  const pkg = menuData.packages[pkgId];
  if(!pkg || !pkg.isLocked) return true;
  const all = getAllUnlockedPkgs();
  return all.includes("ALL") || all.includes(pkgId) || (pkg.includedInCombo && all.includes(pkg.includedInCombo));
}
function pkgBadgeHtml(pkgId){
  const pkg = (menuData && menuData.packages) ? menuData.packages[pkgId] : null;
  if(!pkg || !pkg.isLocked) return `<span class="badge b-ok">${curLang === "en" ? "Free" : "निःशुल्क"}</span>`;
  return isPkgUnlockedLocally(pkgId) ? `<span class="badge b-ok">${curLang === "en" ? "Unlocked" : "अनलॉक"}</span>` : `<span class="badge b-gold">${curLang === "en" ? "Access Required" : "एक्सेस आवश्यक"}</span>`;
}

function setViewHtml(html, animate = true){
  const v = document.getElementById("view");
  v.innerHTML = animate ? `<div class="view-fade">${html}</div>` : html;
}
function applyScrollMode(mode, savedY){
  if(mode === "keep") return;
  if(mode === "restore"){ setTimeout(() => window.scrollTo(0, Math.max(0, Number(savedY) || 0)), 0); return; }
  scrollTopSafe(false);
}
function showLoading(txt){
  if(!activeTest) setBodyViewMode(curView === "home" ? "home" : "exam", false);
  setViewHtml(`<div class="card center-box"><div class="spin"></div><strong>${esc(txt || "लोड हो रहा है...")}</strong></div>`);
}
function showSkeletonHome(){
  curView = "home"; setBodyViewMode("home", false);
  const skelCards = [1,2,3].map(() => `
    <div class="exam-card" style="pointer-events:none">
      <div class="skel" style="width:70px;height:20px"></div>
      <div class="skel" style="width:82%;height:19px;margin-top:8px"></div>
      <div class="skel" style="width:65%;height:14px"></div>
      <div class="skel" style="width:100%;height:34px;margin-top:10px"></div>
    </div>`).join("");
  setViewHtml(`<div class="card"><div class="sec-head"><div><h2>${esc(tr("examSecTitle"))}</h2><p>परीक्षा सूची लोड हो रही है...</p></div></div><div class="exam-grid">${skelCards}</div></div>`);
}
function showError(msg, retryFn){
  if(!activeTest) setBodyViewMode("home", false);
  const backBtn = menuData ? `<button class="btn btn-soft" id="errHome" type="button">${esc(tr("btnHomeBack"))}</button>` : "";
  setViewHtml(`
    <div class="card center-box">
      <h3 style="margin-bottom:8px;color:#991b1b">डेटा लोड करने में समस्या</h3>
      <p style="color:#475569;max-width:520px;margin:0 auto 16px">${esc(msg)}</p>
      <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap">
        ${backBtn}
        <button class="btn btn-pri" id="errRetry" type="button">पुनः प्रयास करें</button>
      </div>
    </div>`);
  document.getElementById("errRetry").onclick = retryFn || (() => initMenu(true));
  const eh = document.getElementById("errHome");
  if(eh) eh.onclick = () => goHomeSafe();
}

async function fetchWithTimeout(url, opts, timeoutMs = 25000){
  const ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
  const tm = ctrl ? setTimeout(() => ctrl.abort(), timeoutMs) : null;
  try{
    const res = await fetch(url, ctrl ? Object.assign({}, opts, { signal:ctrl.signal }) : opts);
    if(!res.ok) throw new Error("HTTP " + res.status);
    return await res.json();
  }catch(e){
    if(e && e.name === "AbortError") throw new Error("नेटवर्क बहुत धीमा है (समय समाप्त)।");
    throw e;
  }finally{ if(tm) clearTimeout(tm); }
}
async function apiGet(params){
  const q = new URLSearchParams(params).toString();
  const url = API_URL + (API_URL.includes("?") ? "&" : "?") + q;
  try{ return await fetchWithTimeout(url, { method:"GET" }, 25000); }
  catch(e){ return await fetchWithTimeout(url, { method:"GET" }, 25000); }
}
async function apiPost(payload){
  return await fetchWithTimeout(API_URL, {
    method:"POST", headers:{ "Content-Type":"text/plain;charset=utf-8" }, body:JSON.stringify(payload)
  }, 25000);
}
function stopTimer(){ if(timerId){ clearInterval(timerId); timerId = null; } }

function handleSessionExpired(msg){
  state.user = null; clearQuestionCache(); saveState();
  toast(msg || "आपका सत्र समाप्त हो गया है। कृपया पुनः लॉगिन करें।", 4000);
  if(REQUIRE_LOGIN_TO_OPEN_EXAM && menuData) goHomeSafe();
  else if(curView === "exam" && curExamId) renderExam(curExamId, "keep");
  else if(curView === "home" && menuData) renderHome("keep");
  openAuthModal("login", msg || "कृपया पुनः लॉगिन करें।");
}

/* Auth & Account UI */
function switchAuthTab(mode){
  const isReg = mode === "register";
  document.getElementById("tabLogin").classList.toggle("active", !isReg);
  document.getElementById("tabRegister").classList.toggle("active", isReg);
  document.getElementById("loginPane").style.display = isReg ? "none" : "block";
  document.getElementById("regPane").style.display = isReg ? "block" : "none";
  document.getElementById("lgMsg").textContent = "";
  document.getElementById("rgMsg").textContent = "";
  document.getElementById("pwMatchHint").textContent = "";
  resetPasswordToggles();
}
function openAuthModal(mode = "login", noteText = ""){
  switchAuthTab(mode);
  const note = document.getElementById("authNote");
  if(note){ note.textContent = noteText || ""; note.style.display = noteText ? "block" : "none"; }
  document.getElementById("lgPass").value = "";
  document.getElementById("rgPass").value = "";
  document.getElementById("rgPass2").value = "";
  openModal("authModal");
}
function openAccountModal(){
  if(!state.user){ afterAuthAction = null; openAuthModal("login"); return; }
  const pkgs = state.user.unlockedPkgs || [];
  document.getElementById("accDetails").innerHTML = `
    <div><strong>नाम:</strong> ${esc(state.user.name)}</div>
    <div><strong>मोबाइल:</strong> ${esc(state.user.mobile)}</div>
    <div><strong>अनलॉक कोर्स:</strong> ${esc(pkgs.length ? pkgs.join(", ") : "कोई पेड पैक नहीं (केवल निःशुल्क)")}</div>`;
  openModal("accountModal");
}

document.getElementById("tabLogin").onclick = () => switchAuthTab("login");
document.getElementById("tabRegister").onclick = () => switchAuthTab("register");
document.getElementById("btnAuth").onclick = () => state.user ? openAccountModal() : (afterAuthAction = null, openAuthModal("login"));
document.getElementById("btnAccCode").onclick = () => { closeModal("accountModal"); openCodeModal([]); };
document.getElementById("smLoginHint").onclick = () => {
  const target = pendingTest; closeModal("startModal");
  afterAuthAction = target ? () => beginTestFlow(target) : null;
  openAuthModal("login", "मुफ़्त लॉगिन करने के बाद बार-बार नाम नहीं लिखना पड़ेगा।");
};

document.getElementById("loginForm").addEventListener("submit", async e => {
  e.preventDefault();
  const mobile = cleanIndianMobile(document.getElementById("lgMobile").value);
  const password = document.getElementById("lgPass").value.trim();
  const msg = document.getElementById("lgMsg"), btn = document.getElementById("btnDoLogin");
  if(!/^[6-9]\d{9}$/.test(mobile)){ msg.style.color="#dc2626"; msg.textContent="कृपया सही 10 अंकों का मोबाइल नंबर लिखें।"; return; }
  if(!password){ msg.style.color="#dc2626"; msg.textContent="कृपया पासवर्ड लिखें।"; return; }
  btn.disabled = true; btn.textContent = "जाँच हो रही है..."; msg.textContent = "";
  try{
    const res = await apiPost({ action:"login", mobile, password });
    if(res.status !== "ok"){ msg.style.color="#dc2626"; msg.textContent = res.message || "लॉगिन विफल रहा।"; return; }
    state.user = { mobile:res.user.mobile, name:res.user.name, token:res.user.token, unlockedPkgs:res.user.unlockedPackages || [] };
    state.name = res.user.name; clearQuestionCache(); saveState();
    const fn = afterAuthAction; afterAuthAction = null; closeModal("authModal");
    toast("नमस्ते " + res.user.name + "! लॉगिन सफल रहा।");
    if(fn) fn(); else if(curView === "exam" && curExamId) renderExam(curExamId, "keep"); else if(curView === "pdfs") renderPdfHub("keep"); else if(curView === "home" && menuData) renderHome("keep");
  }catch(err){ msg.style.color="#dc2626"; msg.textContent = "कनेक्शन त्रुटि: " + err.message; }
  finally{ btn.disabled = false; btn.textContent = tr("mBtnLogin"); }
});

document.getElementById("regForm").addEventListener("submit", async e => {
  e.preventDefault();
  const name = document.getElementById("rgName").value.trim();
  const mobile = cleanIndianMobile(document.getElementById("rgMobile").value);
  const password = document.getElementById("rgPass").value.trim();
  const pass2 = document.getElementById("rgPass2").value.trim();
  const msg = document.getElementById("rgMsg"), btn = document.getElementById("btnDoRegister");
  if(name.length < 2){ msg.style.color="#dc2626"; msg.textContent="कृपया अपना पूरा नाम लिखें।"; return; }
  if(!/^[6-9]\d{9}$/.test(mobile)){ msg.style.color="#dc2626"; msg.textContent="कृपया सही 10 अंकों का मोबाइल नंबर लिखें।"; return; }
  if(password.length < 6){ msg.style.color="#dc2626"; msg.textContent="पासवर्ड कम से कम 6 अक्षरों का होना चाहिए।"; return; }
  if(password !== pass2){ msg.style.color="#dc2626"; msg.textContent="दोनों पासवर्ड एक जैसे नहीं हैं।"; return; }
  btn.disabled = true; btn.textContent = "खाता बन रहा है..."; msg.textContent = "";
  try{
    const res = await apiPost({ action:"register", name, mobile, password });
    if(res.status !== "ok"){ msg.style.color="#dc2626"; msg.textContent = res.message || "खाता नहीं बन सका।"; return; }
    state.user = { mobile:res.user.mobile, name:res.user.name, token:res.user.token, unlockedPkgs:res.user.unlockedPackages || [] };
    state.name = res.user.name; clearQuestionCache(); saveState();
    const fn = afterAuthAction; afterAuthAction = null; closeModal("authModal");
    toast("बधाई हो " + res.user.name + "! आपका मुफ़्त खाता बन गया है।");
    if(fn) fn(); else if(curView === "exam" && curExamId) renderExam(curExamId, "keep"); else if(curView === "pdfs") renderPdfHub("keep"); else if(curView === "home" && menuData) renderHome("keep");
  }catch(err){ msg.style.color="#dc2626"; msg.textContent = "कनेक्शन त्रुटि: " + err.message; }
  finally{ btn.disabled = false; btn.textContent = tr("mBtnReg"); }
});

async function refreshUserProfile(silent){
  if(!state.user) return;
  try{
    const res = await apiPost({ action:"refreshProfile", mobile:state.user.mobile, token:state.user.token });
    if(res.status === "session_expired"){ if(!silent) closeModal("accountModal"); handleSessionExpired(res.message); return; }
    if(res.status === "ok" && res.user){
      state.user.name = res.user.name; state.user.unlockedPkgs = res.user.unlockedPackages || [];
      clearQuestionCache(); saveState();
      if(!silent){ openAccountModal(); toast("कोर्स स्टेटस अपडेट हो गया।", 2000); }
      if(curView === "exam" && curExamId) renderExam(curExamId, "keep");
    }
  }catch(e){ if(!silent) toast("रिफ़्रेश नहीं हो सका: " + e.message); }
}
document.getElementById("btnRefreshProfile").onclick = async () => {
  const b = document.getElementById("btnRefreshProfile");
  b.disabled = true; b.textContent = "जाँच हो रही है...";
  await refreshUserProfile(false);
  b.disabled = false; b.textContent = "↻ कोर्स स्टेटस रिफ़्रेश करें";
};
document.getElementById("btnDoLogout").onclick = () => {
  const u = state.user; state.user = null; clearQuestionCache(); saveState();
  closeModal("accountModal"); toast("आप सफलतापूर्वक लॉगआउट हो गए हैं।");
  if(u) apiPost({ action:"logout", mobile:u.mobile, token:u.token }).catch(() => {});
  if(REQUIRE_LOGIN_TO_OPEN_EXAM && menuData) goHomeSafe();
  else if(curView === "exam" && curExamId) renderExam(curExamId, "keep");
  else if(curView === "home" && menuData) renderHome("keep");
};

function askExitTest(onConfirm){
  const desc = document.getElementById("exitDesc");
  if(desc && activeTest){
    const ansCnt = Object.keys(activeTest.answers || {}).length;
    desc.textContent = ansCnt > 0
      ? `आपके ${ansCnt} सेव किए हुए उत्तर और बचा हुआ समय सुरक्षित रहेंगे। जब तक आप टेस्ट सबमिट नहीं करते, आप कोई भी अन्य निःशुल्क सेट खोल सकते हैं।`
      : "अभी आपने कोई उत्तर सेव नहीं किया है और टेस्ट सबमिट भी नहीं किया है। आप दोबारा इस या किसी भी अन्य निःशुल्क सेट को खोल सकते हैं।";
  }
  pendingExitAction = onConfirm; openModal("exitModal");
}
document.getElementById("btnConfirmExit").onclick = () => { const fn = pendingExitAction; closeModal("exitModal"); if(fn) fn(); };

function qKey(m){ return [state.user ? state.user.mobile : "guest", m.examId, m.mode, m.groupNo, m.subCode, state.codes.join(",")].join("|"); }
function prefetchTest(meta){
  const k = qKey(meta);
  if(qCache[k]) return Promise.resolve(qCache[k]);
  const params = { action:"questions", examId:meta.examId, mode:meta.mode, groupNo:meta.groupNo, subCode:meta.subCode, codes:state.codes.join(",") };
  if(state.user){ params.mobile = state.user.mobile; params.token = state.user.token; }
  const p = apiGet(params).then(res => { if(res && res.status === "ok") qCache[k] = res; else delete qCache[k]; return res; })
    .catch(err => { delete qCache[k]; throw err; });
  qCache[k] = p; return p;
}

async function initMenu(force){
  stopTimer(); activeTest = null; curExamId = null; isSubmitting = false; isLoadingTest = false;
  curView = "home"; setBodyViewMode("home", false);
  populateFinder(); renderProgramsSlider();
  syncHistory("home", null, true);
  if(force){ clearQuestionCache(); pdfLoaded = false; storeDel(PDF_CACHE_KEY); if(state.user) refreshUserProfile(true); }
  const cached = !force ? readMenuCache() : null;
  if(cached){
    menuData = cached; updateOfferBar(); populateFinder(); renderProgramsSlider(); renderHome("keep");
    apiGet({ action:"menu" }).then(data => {
      if(data && data.status === "ok"){
        const changed = JSON.stringify(data) !== JSON.stringify(menuData);
        menuData = data; writeMenuCache(data); updateOfferBar(); populateFinder(); renderProgramsSlider();
        if(changed && curView === "home") renderHome("keep");
        if(changed && curView === "exams") renderExamsPage("keep");
      }
    }).catch(() => {});
    return;
  }
  showSkeletonHome();
  try{
    const data = await apiGet({ action:"menu" });
    if(data.status !== "ok") throw new Error(data.message || "डेटा प्राप्त नहीं हुआ।");
    menuData = data; writeMenuCache(data); updateOfferBar(); populateFinder(); renderProgramsSlider(); renderHome("keep");
    if(force) toast("परीक्षा सूची अद्यतन हो गई।", 1800);
  }catch(err){
    showError("सर्वर से संपर्क नहीं हो सका। कृपया इंटरनेट कनेक्शन की जाँच करें। (" + err.message + ")", () => initMenu(true));
  }
}

function getExamCardPriceBadgeHtml(ex){
  if(!menuData || !menuData.packages) return "";
  const pkgIds = [];
  ["UNIT", "PYQ"].forEach(md => {
    (ex.modes && ex.modes[md] ? ex.modes[md] : []).forEach(g => {
      (g.subs || []).forEach(s => {
        if(s.packageId && !pkgIds.includes(s.packageId)) pkgIds.push(s.packageId);
      });
    });
  });
  if(ex.examId === "uptet" && menuData.packages["UPTET_P1_PAID"] && !pkgIds.includes("UPTET_P1_PAID")){
    pkgIds.push("UPTET_P1_PAID");
  }

  const paidPkgs = pkgIds
    .map(id => ({ id, pkg: menuData.packages[id] }))
    .filter(x => x.pkg && x.pkg.isLocked && Number(x.pkg.price) > 0);

  if(!paidPkgs.length){
    return `<span class="badge b-ok">${curLang === "en" ? "Free" : "निःशुल्क"}</span>`;
  }

  const lockedPaid = paidPkgs.filter(x => !isPkgUnlockedLocally(x.id));
  if(!lockedPaid.length){
    return `<span class="badge b-ok">${curLang === "en" ? "Unlocked ✓" : "अनलॉक ✓"}</span>`;
  }

  const pick = lockedPaid.find(x => x.id === "UPTET_P1_PAID") || lockedPaid[0];
  const price = Number(pick.pkg.price);
  const mrp = Number(pick.pkg.mrp || pick.pkg.oldPrice || (pick.id === "UPTET_P1_PAID" && price === 49 ? 199 : 0));

  if(mrp > price){
    return `<span class="badge b-gold">${curLang === "en" ? "Offer" : "ऑफ़र"}: ₹${esc(price)} <s style="opacity:.75;font-weight:500">₹${esc(mrp)}</s>${Math.round(((mrp - price) / mrp) * 100) >= 10 ? " • " + Math.round(((mrp - price) / mrp) * 100) + "% OFF" : ""}</span>`;
  }
  return `<span class="badge b-gold">${curLang === "en" ? "Fee" : "शुल्क"}: ₹${esc(price)}</span>`;
}

function buildExamCardsHtml(exams){
  return exams.map(ex => {
    const allUnits = ex.modes.UNIT || [];
    const fullMockGroups = allUnits.filter(g => isFullMockGroup(g));
    const regularUnits = allUnits.filter(g => !isFullMockGroup(g));
    const fSubs = fullMockGroups.reduce((a, g) => a + (g.subs ? g.subs.length : 0), 0);
    const fCnt = fullMockGroups.reduce((a, g) => a + (g.totalQ || 0), 0);
    const uCnt = regularUnits.reduce((a, g) => a + (g.totalQ || 0), 0);
    const pCnt = (ex.modes.PYQ || []).reduce((a, g) => a + (g.totalQ || 0), 0);
    const uG = regularUnits.length, pG = (ex.modes.PYQ || []).length;
    const neg = ex.negativeMark > 0 ? `-${ex.negativeMark} नकारात्मक अंकन` : (curLang === "en" ? "No Negative Marking" : "नकारात्मक अंकन नहीं");
    const uLabel = getUnitLabel(ex);
    const tagTxt = EXAM_TAGS[ex.examId] || (curLang === "en" ? "Exam" : "परीक्षा");
    const priceBadge = getExamCardPriceBadgeHtml(ex);
    return `
      <div class="exam-card" data-exam="${esc(ex.examId)}">
        <div>
          <span class="exam-tag">${esc(tagTxt)}</span>
          <h3>${esc(ex.examName)}</h3>
          <div class="meta">
            <span class="badge b-blue">+${esc(ex.marksPerQ)} ${curLang === "en" ? "marks / Q" : "अंक / प्रश्न"}</span>
            <span class="badge ${ex.negativeMark > 0 ? 'b-gold' : 'b-ok'}">${esc(neg)}</span>
            ${priceBadge}
          </div>
          <div class="meta">
            ${fSubs ? `<span class="badge b-blue">${fSubs} ${curLang === "en" ? "Full Mock" : "फुल मॉक"} • ${fCnt} ${curLang === "en" ? "Qs" : "प्रश्न"}</span>` : ""}
            ${uG ? `<span class="badge b-ok">${uG} ${esc(uLabel)} • ${uCnt} ${curLang === "en" ? "Qs" : "प्रश्न"}</span>` : ""}
            ${pG ? `<span class="badge b-gold">${pG} PYQ • ${pCnt} ${curLang === "en" ? "Qs" : "प्रश्न"}</span>` : ""}
          </div>
        </div>
        <button class="btn btn-pri btn-sm" style="width:100%" type="button">${REQUIRE_LOGIN_TO_OPEN_EXAM && !state.user ? esc(tr("openLoginBtn")) : esc(tr("openBtn"))}</button>
      </div>`;
  }).join("");
}

function buildRecoveryBannerHtml(){
  const lastMeta = canGuestTakeTest() ? readLastActiveMeta() : null;
  if(!lastMeta) return { lastMeta:null, html:"" };
  const d = readDraft(lastMeta);
  if(d && d.remSec > 5 && (Object.keys(d.answers || {}).length > 0 || d.idx > 0)){
    return {
      lastMeta,
      html: `<div class="demo-banner resume-bar"><span><strong>अधूरा टेस्ट मिला:</strong> ${esc(lastMeta.title)} (${Object.keys(d.answers || {}).length} उत्तर सेव • शेष समय ${fmtTime(d.remSec)})</span><div style="display:flex;gap:6px;flex-wrap:wrap"><button class="btn btn-pri btn-sm" id="btnResumeBannerGo" type="button">वहीं से जारी रखें →</button><button class="btn btn-soft btn-sm" id="btnResumeBannerDismiss" type="button">हटाएँ</button></div></div>`
    };
  }
  clearLastActiveMeta();
  return { lastMeta:null, html:"" };
}

function wireRecoveryBanner(lastMeta){
  const goBtn = document.getElementById("btnResumeBannerGo");
  const disBtn = document.getElementById("btnResumeBannerDismiss");
  if(goBtn && lastMeta){
    goBtn.onclick = () => {
      const d = readDraft(lastMeta);
      if(d && d.remSec > 5){ curExamId = lastMeta.examId; curMode = lastMeta.mode || "UNIT"; examScrollY = 0; loadAndStartTest(lastMeta, d); }
      else{ clearDraft(lastMeta); clearLastActiveMeta(); renderHome("keep"); }
    };
  }
  if(disBtn && lastMeta){ disBtn.onclick = () => { clearDraft(lastMeta); clearLastActiveMeta(); curView === "home" ? renderHome("keep") : renderExamsPage("keep"); }; }
}

/* 1. HOME VIEW */
function renderHome(scrollMode){
  stopTimer(); activeTest = null; curExamId = null; curView = "home"; isSubmitting = false; isLoadingTest = false;
  setBodyViewMode("home", false); updateOfferBar();
  if(!history.state) syncHistory("home", null, true);
  const mode = scrollMode || "top";
  const exams = (menuData && menuData.exams) || [];
  const rec = buildRecoveryBannerHtml();

  if(!exams.length){
    setViewHtml(`${rec.html}<div class="card center-box"><h3>वर्तमान में कोई परीक्षा उपलब्ध नहीं है</h3><p style="color:#475569;margin-top:6px">शीघ्र ही नए अभ्यास सेट जोड़े जाएँगे।</p></div>`);
    wireRecoveryBanner(rec.lastMeta); applyScrollMode(mode, homeScrollY); return;
  }

  setViewHtml(`
    ${rec.html}
    <div class="card">
      <div class="sec-head">
        <div>
          <h2>${esc(tr("examSecTitle"))}</h2>
          <p>${esc(tr("examSecSub"))}</p>
        </div>
        <button class="btn btn-soft btn-sm" type="button" onclick="initMenu(true)">${esc(tr("btnRefresh"))}</button>
      </div>
      <div class="exam-grid">${buildExamCardsHtml(exams)}</div>
    </div>`);
  wireRecoveryBanner(rec.lastMeta); applyScrollMode(mode, homeScrollY);
  document.querySelectorAll(".exam-card").forEach(el => el.onclick = () => openExamById(el.dataset.exam));
}

/* 1B. DEDICATED EXAMS LIST PAGE */
function renderExamsPage(scrollMode){
  stopTimer(); activeTest = null; curExamId = null; curView = "exams"; isSubmitting = false; isLoadingTest = false;
  setBodyViewMode("exam", false); syncHistory("exams");
  const exams = (menuData && menuData.exams) || [];
  const rec = buildRecoveryBannerHtml();
  setViewHtml(`
    ${rec.html}
    <div class="card">
      <div class="crumb"><button type="button" onclick="goHomeSafe()">${esc(tr("btnHomeBack"))}</button><span>/</span><strong>${esc(tr("navExams"))}</strong></div>
      <div class="sec-head">
        <div><h2>${esc(tr("examSecTitle"))}</h2><p>${esc(tr("examSecSub"))}</p></div>
        <button class="btn btn-soft btn-sm" type="button" onclick="initMenu(true)">${esc(tr("btnRefresh"))}</button>
      </div>
      <div class="exam-grid">${exams.length ? buildExamCardsHtml(exams) : `<div class="empty-state"><strong>शीघ्र उपलब्ध</strong>परीक्षा सेट जल्द जोड़े जाएँगे।</div>`}</div>
    </div>`);
  wireRecoveryBanner(rec.lastMeta); applyScrollMode(scrollMode || "top", 0);
  document.querySelectorAll(".exam-card").forEach(el => el.onclick = () => openExamById(el.dataset.exam));
}

/* Syllabus Builder (Uses Google Sheet syllabus if present, else dynamic unit overview) */
function buildSyllabusHtmlForExam(ex){
  if(!ex) return `<div class="empty-state"><strong>शीघ्र उपलब्ध</strong>इस परीक्षा का सिलेबस जल्द जोड़ा जाएगा।</div>`;
  const custom = (ex.syllabus && Array.isArray(ex.syllabus)) ? ex.syllabus
    : (menuData && menuData.syllabus && Array.isArray(menuData.syllabus[ex.examId]) ? menuData.syllabus[ex.examId] : null);
  if(custom && custom.length){
    return `<div class="syl-list">` + custom.map((it, i) => `
      <div class="syl-item ${i === 0 ? 'open' : ''}">
        <button type="button" class="syl-head" onclick="var o=this.parentElement.classList.toggle('open');this.querySelector('.syl-toggle').textContent=o?'−':'+';">
          <span>${esc(it.title || it.unit || ("Unit " + (i + 1)))}</span>
          <span class="syl-toggle">${i === 0 ? "−" : "+"}</span>
        </button>
        <div class="syl-body">${esc(it.topics || it.details || "")}</div>
      </div>`).join("") + `</div>`;
  }
  const units = (ex.modes && ex.modes.UNIT ? ex.modes.UNIT : []).filter(g => !isFullMockGroup(g));
  if(!units.length){
    return `<div class="empty-state"><strong>विस्तृत सिलेबस शीघ्र उपलब्ध</strong>अभी इस परीक्षा के अभ्यास सेट ऊपर मॉक टेस्ट टैब में उपलब्ध हैं।</div>`;
  }
  return `<div class="pyq-hint">💡 नीचे उपलब्ध ${esc(getUnitLabel(ex))} की संरचना दिखाई गई है। विस्तृत टॉपिक सूची Google Sheet में जुड़ते ही यहाँ अपने-आप अपडेट होगी।</div>
    <div class="syl-list">` + units.map((g, i) => {
      const subNames = (g.subs || []).map(s => `• ${esc(s.subName)} (${esc(s.count)} प्रश्न)`).join("<br>");
      return `<div class="syl-item ${i === 0 ? 'open' : ''}">
        <button type="button" class="syl-head" onclick="var o=this.parentElement.classList.toggle('open');this.querySelector('.syl-toggle').textContent=o?'−':'+';">
          <span>${esc(g.groupName)} <small style="color:var(--muted);font-weight:600">(${esc(g.totalQ)} प्रश्न)</small></span>
          <span class="syl-toggle">${i === 0 ? "−" : "+"}</span>
        </button>
        <div class="syl-body">${subNames || "शीघ्र उपलब्ध"}</div>
      </div>`;
    }).join("") + `</div>`;
}

/* 2. EXAM / UNIT LIST + SYLLABUS TAB VIEW */
function renderExam(examId, scrollMode){
  stopTimer(); activeTest = null; isSubmitting = false; isLoadingTest = false;
  if(REQUIRE_LOGIN_TO_OPEN_EXAM && !state.user){
    goHomeSafe();
    afterAuthAction = () => openExamById(examId);
    openAuthModal("login", "अभ्यास खोलने के लिए कृपया मुफ़्त लॉगिन करें।");
    return;
  }
  const ex = menuData && menuData.exams.find(x => x.examId === examId);
  if(!ex){ goHomeSafe(); return; }
  curExamId = examId; curView = "exam";
  syncHistory("exam", { examId });
  if(curMode !== "UNIT" && curMode !== "PYQ" && curMode !== "SYLLABUS") curMode = "UNIT";
  if(curMode === "PYQ" && !(ex.modes.PYQ && ex.modes.PYQ.length) && ex.modes.UNIT.length) curMode = "UNIT";
  const uLabel = getUnitLabel(ex);
  const allUnitGroups = ex.modes.UNIT || [];
  const fullMockGroups = allUnitGroups.filter(g => isFullMockGroup(g));
  const regularUnitGroups = allUnitGroups.filter(g => !isFullMockGroup(g));
  const regularUnitCount = regularUnitGroups.length;
  const groups = curMode === "UNIT" ? fullMockGroups.concat(regularUnitGroups) : (ex.modes[curMode] || []);
  const hasFullMockInView = curMode === "UNIT" && fullMockGroups.length > 0;
  const hasRegularInView = curMode === "UNIT" && regularUnitGroups.length > 0;
  let regularDividerInserted = false;
  const mode = scrollMode || "top";
  const guestOk = canGuestTakeTest();

  examStartMap = []; examUnlockMap = [];
  const regStart = mObj => (examStartMap.push(mObj), examStartMap.length - 1);
  const regUnlock = list => (examUnlockMap.push(list), examUnlockMap.length - 1);

  let demoBannerHtml = "";
  if(!state.user && REQUIRE_LOGIN_FOR_FREE && GUEST_FREE_TESTS > 0){
    demoBannerHtml = isGuestLimitReached()
      ? `<div class="demo-banner used"><span>आपके ${GUEST_FREE_TESTS} निःशुल्क टेस्ट पूरे हो चुके हैं। अगला टेस्ट देने के लिए <strong>मुफ़्त लॉगिन</strong> करें।</span><button class="btn btn-pri btn-sm" type="button" onclick="openAuthModal('login','अगला टेस्ट देने के लिए मुफ़्त लॉगिन करें।')">लॉगिन / रजिस्टर</button></div>`
      : `<div class="demo-banner"><span>सभी निःशुल्क सेटों में से कोई भी <strong>${GUEST_FREE_TESTS} पूरे टेस्ट बिना लॉगिन के</strong> दे सकते हैं।</span><button class="btn btn-ok btn-sm" type="button" onclick="openAuthModal('register','सभी निःशुल्क टेस्ट देने के लिए मुफ़्त खाता बनाएँ।')">मुफ़्त खाता बनाएँ</button></div>`;
  }
  setBodyViewMode("exam", !!demoBannerHtml);

  let bodyHtml = "";
  if(curMode === "SYLLABUS"){
    bodyHtml = buildSyllabusHtmlForExam(ex);
  }else{
    const pyqHintHtml = (curMode === "UNIT" && ex.modes.PYQ.length > 0)
      ? `<div class="pyq-hint">💡 <strong>संकेत:</strong> पिछले वर्षों के पुराने प्रश्नपत्र (PYQ) देखने के लिए ऊपर <strong>${esc(tr("tabPyqLabel"))}</strong> टैब पर क्लिक करें।</div>`
      : "";
    const groupsHtml = groups.length ? groups.map(g => {
      const isFullMock = curMode === "UNIT" && isFullMockGroup(g);
      let prefixHtml = "";
      if(!isFullMock && hasFullMockInView && hasRegularInView && !regularDividerInserted){
        regularDividerInserted = true;
        prefixHtml = `<div class="unit-sec-label"><span>${esc(uLabel)}-वार अभ्यास (${regularUnitCount})</span></div>`;
      }
      const pkgSet = [];
      g.subs.forEach(s => { if(s.packageId && !pkgSet.includes(s.packageId)) pkgSet.push(s.packageId); });
      const lockedPkgs = pkgSet.filter(p => !isPkgUnlockedLocally(p));
      const megaLocked = lockedPkgs.length > 0;
      const megaBadge = megaLocked ? `<span class="badge b-gold">एक्सेस आवश्यक</span>` : pkgBadgeHtml(pkgSet[0] || "");
      const subsHtml = g.subs.map(s => {
        const lk = !isPkgUnlockedLocally(s.packageId);
        const vHref = safeHref(s.videoUrl), pHref = safeHref(s.pdfUrl);
        const mObj = { examId, mode:curMode, groupNo:g.groupNo, subCode:s.subCode, title:s.subName, count:s.count };
        const sIdx = regStart(mObj), uIdx = regUnlock([s.packageId]);
        const hasDraft = !lk && guestOk && hasUsableDraft(mObj);
        const startBtnTxt = hasDraft ? "अभ्यास जारी रखें" : (!guestOk ? "मुफ़्त लॉगिन करके दें →" : "अभ्यास प्रारंभ करें →");
        const vBtn = s.hasVideo ? (lk ? `<button class="btn btn-vid btn-sm" type="button" data-unlock-idx="${uIdx}">▶ वीडियो</button>` : (REQUIRE_LOGIN_FOR_FREE && !state.user ? `<button class="btn btn-vid btn-sm" type="button" data-login-only="1">▶ वीडियो</button>` : (vHref ? `<a class="btn btn-vid btn-sm" href="${esc(vHref)}" target="_blank" rel="noopener noreferrer">▶ वीडियो</a>` : ""))) : "";
        const pBtn = s.hasPdf ? (lk ? `<button class="btn btn-pdf btn-sm" type="button" data-unlock-idx="${uIdx}">📄 PDF</button>` : (REQUIRE_LOGIN_FOR_FREE && !state.user ? `<button class="btn btn-pdf btn-sm" type="button" data-login-only="1">📄 PDF</button>` : (pHref ? `<button class="btn btn-pdf btn-sm" type="button" data-open-pdf="${esc(pHref)}" data-pdf-title="${esc(s.subName)}">📄 PDF</button>` : ""))) : "";
        return `
          <div class="sub-card">
            <div>
              <h4>${esc(s.subName)}</h4>
              <div class="sub-info"><span>${esc(s.count)} प्रश्न</span> • ${pkgBadgeHtml(s.packageId)} ${hasDraft ? `<span class="badge b-blue">अधूरा सेव</span>` : ""}</div>
            </div>
            <div class="sub-btns">
              ${lk ? `<button class="btn btn-gold btn-sm" type="button" data-unlock-idx="${uIdx}">प्रवेश प्राप्त करें</button>` : `<button class="btn btn-pri btn-sm" type="button" data-start-idx="${sIdx}">${esc(startBtnTxt)}</button>`}
              ${pBtn}${vBtn}
            </div>
          </div>`;
      }).join("");
      const megaObj = { examId, mode:curMode, groupNo:g.groupNo, subCode:"ALL_GROUP", title:g.groupName + " — संयुक्त परीक्षण", count:g.totalQ };
      const mIdx = regStart(megaObj), muIdx = regUnlock(lockedPkgs);
      const megaBtnTxt = (!megaLocked && guestOk && hasUsableDraft(megaObj)) ? "अभ्यास जारी रखें" : (guestOk ? "संयुक्त परीक्षण दें →" : "मुफ़्त लॉगिन करके दें →");
      const megaHtml = (!isFullMock && g.subs.length > 1) ? `
        <div class="mega-card">
          <div><strong>संयुक्त ${esc(uLabel)} परीक्षण: ${esc(g.groupName)}</strong><div style="font-size:12px;color:#334155;margin-top:3px">कुल ${esc(g.totalQ)} प्रश्न (सभी सेट एक साथ) • ${megaBadge}</div></div>
          ${megaLocked ? `<button class="btn btn-gold btn-sm" type="button" data-unlock-idx="${muIdx}">प्रवेश प्राप्त करें</button>` : `<button class="btn btn-ok btn-sm" type="button" data-start-idx="${mIdx}">${esc(megaBtnTxt)}</button>`}
        </div>` : "";
      const headTitle = isFullMock
        ? `<div><h3>★ ${esc(g.groupName)}</h3><div style="font-size:11.5px;color:#e0e7ff;margin-top:2px;font-weight:500">सभी इकाइयों पर आधारित पूर्ण मॉक टेस्ट</div></div>`
        : `<h3>${esc(g.groupName)}</h3>`;
      const headBadge = isFullMock ? `${esc(g.subs.length)} मॉक टेस्ट • ${esc(g.totalQ)} प्रश्न` : `${esc(g.subs.length)} सेट • ${esc(g.totalQ)} प्रश्न`;
      return `${prefixHtml}
        <div class="group-box${isFullMock ? ' full-mock-box' : ''}">
          <div class="group-head">${headTitle}<span class="badge b-blue">${headBadge}</span></div>
          <div class="group-body">${megaHtml}<div class="sub-grid">${subsHtml}</div></div>
        </div>`;
    }).join("") : `<div class="center-box"><strong>इस खंड में वर्तमान में कोई प्रश्नपत्र उपलब्ध नहीं है।</strong></div>`;
    bodyHtml = pyqHintHtml + `<div style="background-color:#fff8e1;border-left:4px solid #f59e0b;padding:12px 14px;border-radius:8px;margin:12px 0 18px 0;font-size:14px;color:#1f2937;line-height:1.5;"><strong style="color:#b45309;">📌 विशेष नोट:</strong> मात्र <strong>₹49 (एक बार)</strong> के शुल्क में इस परीक्षा की <strong>सभी यूनिट्स, सभी प्रैक्टिस सेट और संयुक्त परीक्षण</strong> एक साथ अनलॉक हो जाते हैं। हर टेस्ट के लिए अलग से शुल्क नहीं देना है।</div>` + groupsHtml;
  }

  setViewHtml(`
    <div class="card">
      <div class="crumb"><button type="button" onclick="goHomeSafe()">${esc(tr("btnAllExams"))}</button><span>/</span><strong>${esc(ex.examName)}</strong></div>
      <div class="sec-head">
        <div>
          <h2>${esc(ex.examName)}</h2>
          <p>+${esc(ex.marksPerQ)} अंक प्रति सही उत्तर • ${ex.negativeMark > 0 ? ("-" + esc(ex.negativeMark) + " नकारात्मक अंकन") : "कोई नकारात्मक अंकन नहीं"}</p>
        </div>
      </div>
      ${demoBannerHtml}
      <div class="tabs">
        <button class="tab ${curMode === 'UNIT' ? 'active' : ''}" type="button" id="tabUnit">${regularUnitCount > 0 ? `${esc(uLabel)} ${esc(tr("tabUnitSuffix"))} (${regularUnitCount})` : `${curLang === "en" ? "Full Mock Tests" : "फुल मॉक टेस्ट"} (${fullMockGroups.reduce((a, g) => a + (g.subs ? g.subs.length : 0), 0)})`}</button>
        <button class="tab ${curMode === 'PYQ' ? 'active' : ''}" type="button" id="tabPyq">${esc(tr("tabPyqLabel"))} (${ex.modes.PYQ.length})</button>
        <button class="tab ${curMode === 'SYLLABUS' ? 'active' : ''}" type="button" id="tabSyl">${esc(tr("tabSylLabel"))}</button>
      </div>
      ${bodyHtml}
    </div>
    <div class="page-back-bar">
      <button class="btn btn-soft btn-lg btn-back-main" type="button" onclick="goHomeSafe()">${esc(tr("btnAllExams"))}</button>
    </div>`);
  applyScrollMode(mode, examScrollY);

  document.getElementById("tabUnit").onclick = () => { curMode = "UNIT"; renderExam(examId, "keep"); };
  document.getElementById("tabPyq").onclick = () => { curMode = "PYQ"; renderExam(examId, "keep"); };
  document.getElementById("tabSyl").onclick = () => { curMode = "SYLLABUS"; renderExam(examId, "keep"); };
  document.querySelectorAll("[data-start-idx]").forEach(b => b.onclick = () => { const m = examStartMap[Number(b.dataset.startIdx)]; if(m) beginTestFlow(m); });
  document.querySelectorAll("[data-unlock-idx]").forEach(b => b.onclick = () => { const l = examUnlockMap[Number(b.dataset.unlockIdx)]; if(l) handleUnlockClick(l); });
  document.querySelectorAll("[data-login-only]").forEach(b => b.onclick = () => { afterAuthAction = () => curExamId && renderExam(curExamId, "keep"); openAuthModal("login", "वीडियो या PDF देखने के लिए कृपया मुफ़्त लॉगिन करें।"); });
  document.querySelectorAll("[data-open-pdf]").forEach(b => b.onclick = () => openPdfPreview(b.dataset.pdfTitle, b.dataset.openPdf));
}

/* 2B. SYLLABUS DIRECTORY PAGE */
function renderSyllabusPage(scrollMode){
  stopTimer(); activeTest = null; curView = "syllabus"; isSubmitting = false; isLoadingTest = false;
  setBodyViewMode("exam", true); syncHistory("syllabus");
  const exams = (menuData && menuData.exams) || [];
  if(!curSylExamId && exams.length) curSylExamId = exams[0].examId;
  const activeEx = exams.find(x => x.examId === curSylExamId) || exams[0] || null;
  const tabsHtml = exams.map(ex => `<button class="tab ${activeEx && activeEx.examId === ex.examId ? 'active' : ''}" type="button" data-syl-ex="${esc(ex.examId)}">${esc(ex.examName)}</button>`).join("");
  setViewHtml(`
    <div class="card">
      <div class="crumb"><button type="button" onclick="goHomeSafe()">${esc(tr("btnHomeBack"))}</button><span>/</span><strong>${esc(tr("navSyllabus"))}</strong></div>
      <div class="sec-head">
        <div><h2>${esc(tr("sylTitle"))}</h2><p>${esc(tr("sylSub"))}</p></div>
        ${activeEx ? `<button class="btn btn-pri btn-sm" type="button" onclick="openExamById('${esc(activeEx.examId)}','UNIT')">${esc(tr("openBtn"))}</button>` : ""}
      </div>
      ${exams.length ? `<div class="tabs">${tabsHtml}</div>${buildSyllabusHtmlForExam(activeEx)}` : `<div class="empty-state"><strong>शीघ्र उपलब्ध</strong>परीक्षा सूची लोड होने पर सिलेबस यहाँ दिखेगा।</div>`}
    </div>`);
  applyScrollMode(scrollMode || "top", 0);
  document.querySelectorAll("[data-syl-ex]").forEach(b => b.onclick = () => { curSylExamId = b.dataset.sylEx; renderSyllabusPage("keep"); });
}

/* PDF Hub Data Loader (Sheet pdf_library + existing menuData PDF links fallback) */
function guessPdfCategory(examId){
  const id = String(examId || "").toLowerCase();
  if(id.startsWith("ba_")) return "BA";
  if(id.startsWith("ma_")) return "MA";
  if(id.includes("net")) return "NET";
  if(id.includes("pet")) return "PET";
  return "OTHER";
}
function normalizePdfRow(r){
  return {
    category: String(r.category || r.cat || "OTHER").trim().toUpperCase(),
    section: String(r.section || r.sem || r.unit || "General").trim(),
    title: String(r.title || r.name || "PDF नोट्स").trim(),
    url: safeHref(r.drive_url || r.pdfUrl || r.url || ""),
    desc: String(r.description || r.desc || r.price || "").trim(),
    requireLogin: !!r.requireLogin,
    packageId: String(r.packageId || "").trim()
  };
}
function collectExistingMenuPdfs(){
  const out = [];
  if(!menuData || !menuData.exams) return out;
  menuData.exams.forEach(ex => {
    const cat = guessPdfCategory(ex.examId);
    ["UNIT","PYQ"].forEach(md => {
      (ex.modes && ex.modes[md] ? ex.modes[md] : []).forEach(g => {
        (g.subs || []).forEach(s => {
          const href = safeHref(s.pdfUrl);
          if(s.hasPdf && href){
            out.push({
              category: cat,
              section: g.groupName || ex.examName,
              title: s.subName + " — " + ex.examName,
              url: href,
              desc: `${s.count} प्रश्न • ${md}`,
              requireLogin: REQUIRE_LOGIN_FOR_FREE,
              packageId: s.packageId || ""
            });
          }
        });
      });
    });
  });
  return out;
}
async function ensurePdfData(force){
  if(pdfLoading) return;
  if(!force && pdfLoaded) return;
  if(!force){
    try{
      const c = JSON.parse(storeGet(PDF_CACHE_KEY) || "null");
      if(c && Array.isArray(c.items) && c.ts && (Date.now() - c.ts < PDF_TTL_MS)){
        pdfItems = c.items; pdfLoaded = true; return;
      }
    }catch(e){}
  }
  if(menuData && Array.isArray(menuData.pdfLibrary) && menuData.pdfLibrary.length){
    pdfItems = menuData.pdfLibrary.map(normalizePdfRow).filter(x => x.url);
    pdfLoaded = true; return;
  }
  pdfLoading = true;
  try{
    const res = await apiGet({ action:"pdfs" });
    const rows = (res && res.status === "ok" && Array.isArray(res.pdfs || res.items || res.data)) ? (res.pdfs || res.items || res.data) : [];
    const mapped = rows.map(normalizePdfRow).filter(x => x.url);
    pdfItems = mapped.length ? mapped : collectExistingMenuPdfs();
    pdfLoaded = true;
    storeSet(PDF_CACHE_KEY, JSON.stringify({ ts:Date.now(), items:pdfItems }));
  }catch(e){
    pdfItems = collectExistingMenuPdfs();
    pdfLoaded = true;
  }finally{ pdfLoading = false; }
}

function buildPdfGridHtml(list){
  pdfActionMap = [];
  return `<div class="pdf-grid">` + list.map(it => {
    const lk = it.packageId ? !isPkgUnlockedLocally(it.packageId) : false;
    const needLogin = it.requireLogin && !state.user;
    const idx = pdfActionMap.push(it) - 1;
    return `
      <div class="pdf-card">
        <div>
          <h4>${esc(it.title)}</h4>
          <div class="pdf-meta">
            <span class="badge b-blue">${esc(it.category)}</span>
            <span class="badge b-lock">${esc(it.section)}</span>
            ${it.desc ? `<span>${esc(it.desc)}</span>` : ""}
          </div>
        </div>
        <div class="pdf-actions">
          ${lk
            ? `<button class="btn btn-gold btn-sm" type="button" onclick="handleUnlockClick(['${esc(it.packageId)}'])">प्रवेश प्राप्त करें</button>`
            : (needLogin
              ? `<button class="btn btn-pri btn-sm" type="button" data-pdf-login="${idx}">लॉगिन करके PDF देखें</button>`
              : `<button class="btn btn-pri btn-sm" type="button" data-pdf-view="${idx}">👁 ${esc(tr("pdfView"))}</button>
                 <a class="btn btn-pdf btn-sm" href="${esc(it.url)}" target="_blank" rel="noopener noreferrer">↗ ${esc(tr("pdfDownload"))}</a>`)}
        </div>
      </div>`;
  }).join("") + `</div>`;
}
function wirePdfCardButtons(){
  document.querySelectorAll("[data-pdf-view]").forEach(b => b.onclick = () => {
    const it = pdfActionMap[Number(b.dataset.pdfView)];
    if(it) openPdfPreview(it.title, it.url);
  });
  document.querySelectorAll("[data-pdf-login]").forEach(b => b.onclick = () => {
    const it = pdfActionMap[Number(b.dataset.pdfLogin)];
    afterAuthAction = () => { if(curView === "pdfs") renderPdfHub("keep"); if(it) openPdfPreview(it.title, it.url); };
    openAuthModal("login", "PDF देखने के लिए कृपया मुफ़्त लॉगिन करें।");
  });
}

/* 2C. PDF HUB PAGE */
async function renderPdfHub(scrollMode){
  stopTimer(); activeTest = null; curView = "pdfs"; isSubmitting = false; isLoadingTest = false;
  setBodyViewMode("exam", true); syncHistory("pdfs");
  if(!pdfLoaded){
    setViewHtml(`<div class="card center-box"><div class="spin"></div><strong>PDF लाइब्रेरी लोड हो रही है...</strong></div>`);
    await ensurePdfData(false);
    if(curView !== "pdfs") return;
  }
  const cats = [
    ["ALL", curLang === "en" ? "All" : "सभी"],
    ["BA", "B.A."],
    ["MA", "M.A."],
    ["NET", "UGC NET"],
    ["PET", "UPSSSC PET"],
    ["SERIES", "Exam Sathi Series"]
  ];
  const filteredByCat = curPdfCat === "ALL" ? pdfItems : pdfItems.filter(x => x.category === curPdfCat);
  const secs = Array.from(new Set(filteredByCat.map(x => x.section).filter(Boolean)));
  if(curPdfSec !== "ALL" && !secs.includes(curPdfSec)) curPdfSec = "ALL";
  const finalList = curPdfSec === "ALL" ? filteredByCat : filteredByCat.filter(x => x.section === curPdfSec);

  setViewHtml(`
    <div class="card">
      <div class="crumb"><button type="button" onclick="goHomeSafe()">${esc(tr("btnHomeBack"))}</button><span>/</span><strong>${esc(tr("navPdfs"))}</strong></div>
      <div class="sec-head">
        <div><h2>${esc(tr("pdfTitle"))}</h2><p>${esc(tr("pdfSub"))}</p></div>
        <button class="btn btn-soft btn-sm" type="button" id="btnRefreshPdfs">${esc(tr("btnRefresh"))}</button>
      </div>
      <div class="tabs">${cats.map(([id, lbl]) => `<button class="tab ${curPdfCat === id ? 'active' : ''}" type="button" data-pdf-cat="${id}">${esc(lbl)}</button>`).join("")}</div>
      ${secs.length > 1 ? `<div style="margin:2px 0 8px"><select class="finder-select" id="pdfSecSel" style="max-width:300px;height:38px"><option value="ALL">${curLang === "en" ? "All Semesters / Units" : "सभी सेमेस्टर / यूनिट"}</option>${secs.map(s => `<option value="${esc(s)}" ${curPdfSec === s ? "selected" : ""}>${esc(s)}</option>`).join("")}</select></div>` : ""}
      ${finalList.length
        ? buildPdfGridHtml(finalList)
        : `<div class="empty-state"><strong>${esc(tr("pdfSoonTitle"))}</strong>${esc(tr("pdfSoonSub"))}<div style="margin-top:12px;display:flex;justify-content:center;gap:8px;flex-wrap:wrap"><a class="btn btn-pri btn-sm" href="${esc(safeTg)}" target="_blank" rel="noopener noreferrer">Telegram चैनल</a><a class="btn btn-ok btn-sm" href="https://wa.me/917081993306" target="_blank" rel="noopener noreferrer">WhatsApp: 7081993306</a></div></div>`}
    </div>`);
  applyScrollMode(scrollMode || "top", 0);
  document.getElementById("btnRefreshPdfs").onclick = async () => { pdfLoaded = false; storeDel(PDF_CACHE_KEY); await renderPdfHub("keep"); toast("PDF सूची रिफ़्रेश हो गई।", 1800); };
  document.querySelectorAll("[data-pdf-cat]").forEach(b => b.onclick = () => { curPdfCat = b.dataset.pdfCat; curPdfSec = "ALL"; renderPdfHub("keep"); });
  const secSel = document.getElementById("pdfSecSel");
  if(secSel) secSel.onchange = () => { curPdfSec = secSel.value; renderPdfHub("keep"); };
  wirePdfCardButtons();
}

/* 2D. EXAM SATHI SERIES PAGE */
async function renderSeriesPage(scrollMode){
  stopTimer(); activeTest = null; curView = "series"; isSubmitting = false; isLoadingTest = false;
  setBodyViewMode("exam", true); syncHistory("series");
  if(!pdfLoaded){
    setViewHtml(`<div class="card center-box"><div class="spin"></div><strong>Exam Sathi Series लोड हो रही है...</strong></div>`);
    await ensurePdfData(false);
    if(curView !== "series") return;
  }
  const sList = pdfItems.filter(x => x.category === "SERIES" || x.category === "EXAM_SATHI_SERIES");
  setViewHtml(`
    <div class="card">
      <div class="crumb"><button type="button" onclick="goHomeSafe()">${esc(tr("btnHomeBack"))}</button><span>/</span><strong>Exam Sathi Series</strong></div>
      <div class="series-hero">
        <h3>${esc(tr("seriesTitle"))}</h3>
        <p>${esc(tr("seriesSub"))}</p>
      </div>
      ${sList.length
        ? buildPdfGridHtml(sList)
        : `<div class="empty-state"><strong>${esc(tr("seriesSoonTitle"))}</strong>${esc(tr("seriesSoonSub"))}<div style="margin-top:12px;display:flex;justify-content:center;gap:8px;flex-wrap:wrap"><a class="btn btn-ok btn-sm" href="https://wa.me/917081993306?text=${encodeURIComponent('नमस्ते सर, मुझे Exam Sathi Series की जानकारी चाहिए।')}" target="_blank" rel="noopener noreferrer">WhatsApp पर जानकारी लें</a><button class="btn btn-pri btn-sm" type="button" onclick="openPortalView('pdfs')">PDF Hub देखें →</button></div></div>`}
    </div>`);
  applyScrollMode(scrollMode || "top", 0);
  wirePdfCardButtons();
}

/* 2E. SUGGESTION BOX PAGE */
function renderSuggestPage(scrollMode){
  stopTimer(); activeTest = null; curView = "suggest"; isSubmitting = false; isLoadingTest = false;
  setBodyViewMode("exam", true); syncHistory("suggest");
  setViewHtml(`
    <div class="card">
      <div class="crumb"><button type="button" onclick="goHomeSafe()">${esc(tr("btnHomeBack"))}</button><span>/</span><strong>${esc(tr("navSuggestFull"))}</strong></div>
      <div class="sec-head"><div><h2>${esc(tr("sugTitle"))}</h2><p>${esc(tr("sugSub"))}</p></div></div>
      <form class="sug-form" id="sugForm">
        <div class="fld"><label for="sugName">आपका नाम *</label><input type="text" id="sugName" maxlength="50" value="${esc(state.user ? state.user.name : (state.name || ""))}" placeholder="अपना पूरा नाम लिखें"></div>
        <div class="fld"><label for="sugMobile">मोबाइल नंबर (वैकल्पिक)</label><input type="tel" id="sugMobile" inputmode="numeric" maxlength="10" value="${esc(state.user ? state.user.mobile : "")}" placeholder="9876543210"></div>
        <div class="fld"><label for="sugCat">विषय चुनें</label>
          <select class="sug-select" id="sugCat">
            <option value="नया मॉक टेस्ट सुझाव">नया मॉक टेस्ट सुझाव</option>
            <option value="PDF / नोट्स की माँग">PDF / नोट्स की माँग</option>
            <option value="प्रश्न या उत्तर में त्रुटि">प्रश्न या उत्तर में त्रुटि</option>
            <option value="Exam Sathi Series जानकारी">Exam Sathi Series जानकारी</option>
            <option value="अन्य सुझाव">अन्य सुझाव</option>
          </select>
        </div>
        <div class="fld"><label for="sugMsg">अपना संदेश या सुझाव लिखें *</label><textarea class="sug-textarea" id="sugMsg" maxlength="600" placeholder="कृपया अपनी बात विस्तार से लिखें..."></textarea></div>
        <div class="form-msg" id="sugStatus"></div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button class="btn btn-pri" type="submit" id="btnSugSend">${esc(tr("sugSendBtn"))}</button>
          <button class="btn btn-ok" type="button" id="btnSugWa">${esc(tr("sugWaBtn"))}</button>
        </div>
      </form>
    </div>`);
  applyScrollMode(scrollMode || "top", 0);

  const openWa = () => {
    const nm = document.getElementById("sugName").value.trim() || "विद्यार्थी";
    const cat = document.getElementById("sugCat").value;
    const ms = document.getElementById("sugMsg").value.trim() || "सुझाव / सहायता";
    window.open("https://wa.me/917081993306?text=" + encodeURIComponent(`Hindi Exam Sathi (${cat})\nनाम: ${nm}\nसंदेश: ${ms}`), "_blank", "noopener");
  };
  document.getElementById("btnSugWa").onclick = openWa;
  document.getElementById("sugForm").addEventListener("submit", async e => {
    e.preventDefault();
    const nm = document.getElementById("sugName").value.trim();
    const mb = cleanIndianMobile(document.getElementById("sugMobile").value);
    const cat = document.getElementById("sugCat").value;
    const ms = document.getElementById("sugMsg").value.trim();
    const st = document.getElementById("sugStatus");
    const btn = document.getElementById("btnSugSend");
    if(!nm || ms.length < 4){ st.style.color="#dc2626"; st.textContent="कृपया अपना नाम और कम से कम छोटा संदेश लिखें।"; return; }
    btn.disabled = true; btn.textContent = "भेजा जा रहा है..."; st.textContent = "";
    try{
      const res = await apiPost({ action:"suggestion", name:nm, mobile:mb, category:cat, message:ms });
      if(res && res.status === "ok"){
        st.style.color="#059669"; st.textContent="✓ धन्यवाद! आपका सुझाव सफलतापूर्वक दर्ज कर लिया गया है।";
        document.getElementById("sugMsg").value = ""; toast("सुझाव प्राप्त हुआ!");
      }else{
        st.style.color="#b45309"; st.textContent="सीधा सर्वर सुझाव बॉक्स अभी सक्रिय नहीं है—कृपया हरे बटन से WhatsApp पर भेज दें।";
      }
    }catch(err){
      st.style.color="#b45309"; st.textContent="कनेक्शन समस्या—कृपया हरे बटन से WhatsApp पर सीधे भेज दें।";
    }finally{ btn.disabled = false; btn.textContent = tr("sugSendBtn"); }
  });
}

/* Unlock / Start / Draft Flows */
function handleUnlockClick(pkgIds){
  if(REQUIRE_LOGIN_FOR_FREE && !state.user){
    afterAuthAction = () => {
      if(curExamId && curView === "exam") renderExam(curExamId, "keep");
      const left = (pkgIds || []).filter(pid => !isPkgUnlockedLocally(pid));
      if(left.length > 0) openCodeModal(left); else toast("बधाई हो! आपका पैक पहले से अनलॉक है।");
    };
    openAuthModal("login", "पेड कोर्स खरीदने या अनलॉक करने के लिए पहले मुफ़्त लॉगिन करें।");
    return;
  }
  openCodeModal(pkgIds);
}

function beginTestFlow(meta){
  if(isLoadingTest) return;
  if(curView === "exam") examScrollY = window.scrollY || 0;
  if(!canGuestTakeTest()){
    afterAuthAction = () => beginTestFlow(meta);
    openAuthModal("login", `आपके ${GUEST_FREE_TESTS} निःशुल्क टेस्ट पूरे हो चुके हैं। अगला टेस्ट देने के लिए मुफ़्त लॉगिन करें।`);
    return;
  }
  try{ Promise.resolve(prefetchTest(meta)).catch(() => {}); }catch(e){}
  if(hasUsableDraft(meta)){
    const draft = readDraft(meta); pendingResume = { meta, draft };
    document.getElementById("resDesc").innerHTML = `<strong>${esc(meta.title)}</strong> में आपके <strong>${Object.keys(draft.answers || {}).length} उत्तर</strong> सुरक्षित हैं (शेष समय: <strong>${fmtTime(draft.remSec)}</strong>)।`;
    openModal("resumeModal"); return;
  }
  if(state.user) loadAndStartTest(meta, null);
  else{
    pendingTest = meta;
    document.getElementById("smTitle").textContent = meta.title;
    document.getElementById("smDesc").textContent = `कुल ${meta.count} प्रश्न • योग्यता-क्रम एवं स्कोरकार्ड हेतु अपना नाम दर्ज करें।`;
    document.getElementById("stName").value = state.name || "";
    document.getElementById("stRoll").value = state.roll || "";
    openModal("startModal");
  }
}

document.getElementById("btnResumeDraft").onclick = () => {
  const p = pendingResume; closeModal("resumeModal"); if(!p) return;
  if(state.user || state.name) loadAndStartTest(p.meta, p.draft);
  else{ pendingTest = p.meta; document.getElementById("smTitle").textContent = p.meta.title; document.getElementById("smDesc").textContent = "जारी रखने के लिए अपना नाम दर्ज करें।"; openModal("startModal"); }
};
document.getElementById("btnFreshStart").onclick = () => {
  const p = pendingResume; closeModal("resumeModal"); if(!p) return;
  clearDraft(p.meta); clearLastActiveMeta(); beginTestFlow(p.meta);
};

function openCodeModal(reqPkgIds){
  const box = document.getElementById("cmPackages"), msg = document.getElementById("cmMsg"), authTip = document.getElementById("cmAuthTip");
  msg.textContent = ""; document.getElementById("codeInput").value = "";
  box.innerHTML = (reqPkgIds && reqPkgIds.length && menuData && menuData.packages) ? reqPkgIds.map(pid => {
    const p = menuData.packages[pid]; if(!p) return "";
    const buy = safeHref(p.buyUrl);
    return `<div class="pkg-row"><div><strong style="font-size:13px">${esc(p.title)}</strong><div style="font-size:11.5px;color:#475569">निर्धारित शुल्क: ${(() => { const pr = Number(p.price || 0), mr = Number(p.mrp || p.oldPrice || (pid === "UPTET_P1_PAID" && pr === 49 ? 199 : 0)), off = (mr > pr && pr > 0) ? Math.round(((mr - pr) / mr) * 100) : 0; return (mr > pr ? '<s style="opacity:.7;margin-right:4px">₹' + esc(mr) + '</s><strong style="color:#065f46">₹' + esc(pr) + '</strong>' + (off >= 10 ? ' <span class="badge b-gold" style="font-size:10px;padding:1px 5px">' + off + '% OFF</span>' : '') : '<strong>₹' + esc(pr) + '</strong>'); })()}</div>${String(p.note || p.Note || "").trim() ? '<div style="font-size:11px;color:#059669;font-weight:600;margin-top:2px">' + esc(String(p.note || p.Note || "").trim()) + '</div>' : ''}</div>${buy ? `<a class="btn btn-ok btn-sm" href="${esc(buy)}" target="_blank" rel="noopener noreferrer">प्राप्त करें →</a>` : `<span class="badge b-gold">₹${esc(p.price || 0)}</span>`}</div>`;
  }).join("") : "";
  authTip.innerHTML = !state.user
    ? `<button class="btn btn-pri btn-sm" style="width:100%" id="cmLoginBtn" type="button">पहले मुफ़्त लॉगिन / नया खाता बनाएँ</button>`
    : `<div style="font-size:12px;color:#065f46;font-weight:700;text-align:center">पंजीकृत नंबर: ${esc(state.user.mobile)} (पेमेंट के बाद यही नंबर भेजें)</div>`;
  const lb = document.getElementById("cmLoginBtn");
  if(lb) lb.onclick = () => { closeModal("codeModal"); openAuthModal("login", "आगे बढ़ने के लिए मुफ़्त लॉगिन करें।"); };
  openModal("codeModal");
}

document.getElementById("btnHomeLogo").onclick = () => {
  if(activeTest){ triggerCbtExit(); return; }
  menuData ? goHomeSafe() : initMenu(false);
};
document.getElementById("codeInput").addEventListener("keydown", e => { if(e.key === "Enter"){ e.preventDefault(); document.getElementById("btnVerifyCode").click(); } });
document.getElementById("stName").addEventListener("keydown", e => { if(e.key === "Enter"){ e.preventDefault(); document.getElementById("btnConfirmStart").click(); } });
document.getElementById("stRoll").addEventListener("keydown", e => { if(e.key === "Enter"){ e.preventDefault(); document.getElementById("btnConfirmStart").click(); } });

document.getElementById("btnVerifyCode").onclick = async () => {
  const code = document.getElementById("codeInput").value.trim().toUpperCase();
  const msg = document.getElementById("cmMsg"), btn = document.getElementById("btnVerifyCode");
  if(!code){ msg.style.color="#dc2626"; msg.textContent="कृपया एक्सेस कोड दर्ज करें।"; return; }
  btn.disabled = true; btn.textContent = "सत्यापन जारी है...";
  try{
    const payload = { action:"verifyCode", code };
    if(state.user){ payload.mobile = state.user.mobile; payload.token = state.user.token; }
    const res = await apiPost(payload);
    if(res.status !== "ok"){ msg.style.color="#dc2626"; msg.textContent = res.message || "दर्ज किया गया कोड मान्य नहीं है।"; }
    else{
      if(!state.codes.includes(res.code)) state.codes.push(res.code);
      (res.unlockedPackages || []).forEach(pid => { if(!state.unlockedPkgs.includes(pid)) state.unlockedPkgs.push(pid); });
      if(state.user && Array.isArray(res.userUnlockedPackages)) state.user.unlockedPkgs = res.userUnlockedPackages;
      clearQuestionCache(); saveState();
      msg.style.color="#059669"; msg.textContent = "✓ पैक सफलतापूर्वक अनलॉक हो गया।";
      toast("पैक सफलतापूर्वक अनलॉक हो गया।");
      setTimeout(() => { closeModal("codeModal"); if(curExamId && curView === "exam") renderExam(curExamId, "keep"); }, 700);
    }
  }catch(e){ msg.style.color="#dc2626"; msg.textContent = "कनेक्शन त्रुटि: " + e.message; }
  finally{ btn.disabled = false; btn.textContent = "सत्यापित करें"; }
};

document.getElementById("btnConfirmStart").onclick = async () => {
  const sb = document.getElementById("btnConfirmStart");
  if(sb.disabled || isLoadingTest) return;
  const nm = document.getElementById("stName").value.trim();
  const rl = document.getElementById("stRoll").value.trim();
  if(!nm){ toast("कृपया अपना नाम दर्ज करें।"); document.getElementById("stName").focus(); return; }
  const meta = pendingTest; state.name = nm; state.roll = rl; saveState(); closeModal("startModal");
  if(meta) await loadAndStartTest(meta, hasUsableDraft(meta) ? readDraft(meta) : null);
};

async function loadAndStartTest(meta, draft){
  if(isLoadingTest) return;
  isLoadingTest = true;
  const k = qKey(meta);
  if(!(qCache[k] && qCache[k].status === "ok")) showLoading("प्रश्नपत्र तैयार हो रहा है...");
  try{
    const res = await Promise.resolve(prefetchTest(meta));
    if(res.status === "login_required"){ renderExam(meta.examId, "keep"); afterAuthAction = () => beginTestFlow(meta); openAuthModal("login", res.message || "कृपया मुफ़्त लॉगिन करें।"); return; }
    if(res.status === "session_expired"){ handleSessionExpired(res.message); return; }
    if(res.status === "locked"){ renderExam(meta.examId, "keep"); handleUnlockClick((res.requiredPackages || []).map(p => p.packageId)); toast(res.message || "इस पेड पैक के लिए एक्सेस आवश्यक है।"); return; }
    if(res.status !== "ok") throw new Error(res.message || "प्रश्नपत्र लोड नहीं हो सका।");
    const qs = res.questions || [];
    if(!qs.length) throw new Error("इस सेट में अभी प्रश्न उपलब्ध नहीं हैं।");
    const durMin = Number(res.durationMin) || 10;
    const totalSec = durMin * 60;
    const useDraft = draft && draft.remSec > 5 && (Object.keys(draft.answers || {}).length > 0 || draft.idx > 0);
    const startSec = useDraft ? Math.min(totalSec, draft.remSec) : totalSec;
    const startIdx = useDraft && draft.idx >= 0 && draft.idx < qs.length ? draft.idx : 0;
    curExamId = meta.examId; curMode = meta.mode || curMode;
    const answers = useDraft && draft.answers ? draft.answers : {};
    activeTest = {
      meta, examName:res.examName, durationMin:durMin,
      studentName:state.user ? state.user.name : (state.name || "विद्यार्थी"),
      studentRoll:state.roll || (state.user ? state.user.mobile : "C001"),
      marksPerQ:Number(res.marksPerQ) || 1, negativeMark:Number(res.negativeMark) || 0,
      remSec:startSec, endAt:Date.now() + (startSec * 1000),
      videoUrl:safeHref(res.videoUrl), pdfUrl:safeHref(res.pdfUrl),
      questions:qs, idx:startIdx, answers,
      tempChoice:answers[qs[startIdx].qId] || null,
      visited:useDraft && draft.visited ? draft.visited : { 0:true },
      marked:useDraft && draft.marked ? draft.marked : {},
      guideHidden:false,
      guideKey:"guideStart", guideVars:{}
    };
    activeTest.visited[startIdx] = true; isSubmitting = false;
    setBodyViewMode("cbt", true);
    if(useDraft){
      curView = "cbt"; syncHistory("cbt", { examId: meta.examId });
      startTimer(); renderCBT(true); scrollTopSafe(false);
    }else{
      curView = "instructions"; syncHistory("instructions", { examId: meta.examId });
      renderInstructions(); scrollTopSafe(false);
    }
  }catch(e){ showError("प्रश्नपत्र नहीं खुल सका: " + e.message, () => renderExam(meta.examId, "restore")); }
  finally{ isLoadingTest = false; }
}

function ntaHeaderHtml(at){
  const init = (at.studentName || "व").charAt(0).toUpperCase();
  const totalM = Math.round(at.questions.length * at.marksPerQ * 100) / 100;
  return `
    <div class="nta-header">
      <div class="nta-brand">
        <h2>Hindi Exam Sathi — ${esc(at.meta.title)}</h2>
        <small>${curLang === "en" ? "Real NTA CBT" : "असली NTA CBT अनुभव"} | ${at.questions.length} ${curLang === "en" ? "Qs" : "प्रश्न"} | ${totalM} ${curLang === "en" ? "Marks" : "अंक"} | ${at.durationMin} ${curLang === "en" ? "min" : "मिनट"}</small>
      </div>
      <div class="nta-h-right">
        <div class="lang-switch" role="group" aria-label="Language">
          <button type="button" class="lang-btn ${curLang === 'hi' ? 'active' : ''}" onclick="setLanguage('hi')">हिंदी</button>
          <button type="button" class="lang-btn ${curLang === 'en' ? 'active' : ''}" onclick="setLanguage('en')">English</button>
        </div>
        <div class="cand-meta">
          <div class="avatar-box">${esc(init)}</div>
          <div>
            <div><strong>${curLang === "en" ? "Name" : "नाम"}:</strong> ${esc(at.studentName)}</div>
            <div><strong>ID:</strong> ${esc(at.studentRoll)}</div>
          </div>
        </div>
        <button class="btn-exit-x" type="button" id="btnTopExit">${esc(tr("btnExit"))}</button>
      </div>
    </div>`;
}

/* 3A. NTA CBT INSTRUCTIONS SCREEN */
function renderInstructions(){
  const at = activeTest; if(!at) return;
  curView = "instructions"; setBodyViewMode("cbt", true);
  const totalM = Math.round(at.questions.length * at.marksPerQ * 100) / 100;
  const negTxt = at.negativeMark > 0
    ? (curLang === "en" ? `<strong>-${at.negativeMark} marks</strong> will be deducted for each wrong answer.` : `प्रत्येक गलत उत्तर पर <strong>-${at.negativeMark} अंक</strong> कटेंगे।`)
    : (curLang === "en" ? `There is <strong>no negative marking</strong> in this test.` : `इस परीक्षा में <strong>कोई निगेटिव मार्किंग नहीं</strong> है।`);
  setViewHtml(`
    ${ntaHeaderHtml(at)}
    <div class="guide-bar"><div><strong>${tr("guidePrefix")}</strong> ${tr("guideInst")}</div></div>
    <div class="inst-wrap">
      <h3>${curLang === "en" ? "General Instructions (Please read carefully)" : "सामान्य निर्देश (कृपया ध्यान से पढ़ें)"}</h3>
      <ol class="inst-list">
        <li>${curLang === "en" ? `Total questions: <strong>${at.questions.length}</strong> | Duration: <strong>${at.durationMin} minutes</strong>.` : `इस मॉक टेस्ट में कुल <strong>${at.questions.length} प्रश्न</strong> हैं और कुल समय <strong>${at.durationMin} मिनट</strong> है।`}</li>
        <li>${curLang === "en" ? `Each correct answer: <strong>+${at.marksPerQ} marks</strong> (Total: <strong>${totalM}</strong>). ` : `प्रत्येक सही उत्तर के लिए <strong>+${at.marksPerQ} अंक</strong> मिलेंगे (कुल अंक: <strong>${totalM}</strong>)। `}${negTxt}</li>
        <li>${curLang === "en" ? "After submission, view your live rank, correct/wrong counts, Top 10 leaderboard, and explanations." : "पेपर सबमिट करते ही आपको कुल प्रतिभागियों में <strong>आपकी रैंक</strong>, सही/गलत उत्तर, <strong>टॉप 10 लीडरबोर्ड</strong> और विस्तृत व्याख्या दिखाई देगी।"}</li>
        <li>${curLang === "en" ? "Palette color legend:" : "स्क्रीन पर <strong>प्रश्न पैलेट</strong> में हर प्रश्न का रंग उसकी वर्तमान स्थिति बताएगा:"}</li>
      </ol>
      <table class="legend-table">
        <tr><td style="width:52px;text-align:center"><span class="q-badge st-nv">1</span></td><td><strong>${esc(tr("sum0"))}:</strong> ${curLang === "en" ? "Not visited yet." : "आप अभी इस प्रश्न पर नहीं गए हैं।"}</td></tr>
        <tr><td style="text-align:center"><span class="q-badge st-na">2</span></td><td><strong>${esc(tr("sum1"))}:</strong> ${curLang === "en" ? "Viewed, not saved." : "आपने प्रश्न देखा है, लेकिन उत्तर सेव नहीं किया है।"}</td></tr>
        <tr><td style="text-align:center"><span class="q-badge st-ans">3</span></td><td><strong>${esc(tr("sum2"))}:</strong> ${curLang === "en" ? "Saved & counted." : "आपने उत्तर चुनकर <b>सेव व आगे बढ़ें</b> दबा दिया है। (अंक जुड़ेंगे)"}</td></tr>
        <tr><td style="text-align:center"><span class="q-badge st-rev">4</span></td><td><strong>${esc(tr("sum3"))}:</strong> ${curLang === "en" ? "Marked without answer." : "उत्तर नहीं दिया है, बाद में देखने हेतु चिह्नित। (अंक नहीं जुड़ेंगे)"}</td></tr>
        <tr><td style="text-align:center"><span class="q-badge st-arev">5</span></td><td><strong>${esc(tr("sum4"))}:</strong> ${curLang === "en" ? "Answered & marked. Evaluated in NTA." : "उत्तर दिया है और रिव्यू हेतु चिह्नित। <b>NTA में इसका मूल्यांकन होता है।</b>"}</td></tr>
      </table>
      <div class="declare-box">
        <input type="checkbox" id="chkDeclare">
        <label for="chkDeclare">${curLang === "en" ? "I have read and understood all instructions. Clicking <strong>Save & Next</strong> is required to confirm an answer." : "मैंने सभी निर्देशों को ध्यानपूर्वक पढ़ और समझ लिया है। उत्तर पक्का करने के लिए <strong>सेव व आगे बढ़ें</strong> दबाना आवश्यक है।"}</label>
      </div>
      <div style="display:flex;gap:10px;flex-wrap:wrap">
        <button id="btnStartExamNow" class="btn btn-ok btn-lg" type="button" disabled>${esc(tr("btnStartReady"))}</button>
        <button class="btn btn-soft" type="button" id="btnInstBack">${esc(tr("btnBack"))}</button>
      </div>
    </div>`, true);
  document.getElementById("btnTopExit").onclick = exitInstructions;
  document.getElementById("btnInstBack").onclick = exitInstructions;
  document.getElementById("chkDeclare").onchange = e => { document.getElementById("btnStartExamNow").disabled = !e.target.checked; };
  document.getElementById("btnStartExamNow").onclick = () => {
    at.endAt = Date.now() + (at.remSec * 1000);
    curView = "cbt"; syncHistory("cbt", { examId: at.meta.examId }, true);
    startTimer(); renderCBT(true); scrollTopSafe(false);
  };
}

function startTimer(){
  stopTimer();
  timerId = setInterval(() => {
    if(!activeTest || curView !== "cbt"){ stopTimer(); return; }
    activeTest.remSec = Math.max(0, Math.round((activeTest.endAt - Date.now()) / 1000));
    const tEl = document.getElementById("cbtTimer");
    if(tEl){
      tEl.textContent = tr("timerLeft") + " " + fmtTime(activeTest.remSec);
      tEl.className = "timer" + (activeTest.remSec <= 60 ? " crit" : (activeTest.remSec <= 300 ? " warn" : ""));
    }
    if(activeTest.remSec % 5 === 0 && Object.keys(activeTest.answers || {}).length > 0) saveDraft();
    if(activeTest.remSec <= 0){ stopTimer(); toast("निर्धारित समय समाप्त। परीक्षण स्वतः सबमिट हो रहा है।"); submitActiveTest(); }
  }, 1000);
}
function fmtTime(sec){
  const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
  const p = n => String(n).padStart(2, "0");
  return `${p(h)}:${p(m)}:${p(s)}`;
}
function qStatus(i){
  const q = activeTest.questions[i], ha = !!activeTest.answers[q.qId], mk = !!activeTest.marked[i];
  return ha && mk ? "arev" : mk ? "rev" : ha ? "ans" : activeTest.visited[i] ? "na" : "nv";
}
function getCounts(){
  let cNv = 0, cNa = 0, cAns = 0, cRev = 0, cArev = 0;
  activeTest.questions.forEach((_, i) => {
    const st = qStatus(i);
    if(st === "nv") cNv++; else if(st === "na") cNa++; else if(st === "ans") cAns++;
    else if(st === "rev") cRev++; else if(st === "arev") cArev++;
  });
  return { cNv, cNa, cAns, cRev, cArev };
}
function setGuideKey(key, vars){
  if(!activeTest) return;
  activeTest.guideKey = key; activeTest.guideVars = vars || {};
  const el = document.getElementById("guideText");
  if(el) el.innerHTML = `<strong>${tr("guidePrefix")}</strong> ${tr(key, vars)}`;
}
function goToQuestion(ni, skipUnsavedCheck){
  const at = activeTest; if(!at) return;
  const curQ = at.questions[at.idx];
  const saved = at.answers[curQ.qId] || null;
  if(!skipUnsavedCheck && at.tempChoice !== null && at.tempChoice !== saved){
    at.guideKey = "guideUnsaved"; at.guideVars = {};
  }
  at.idx = ni; at.visited[ni] = true;
  at.tempChoice = at.answers[at.questions[ni].qId] || null;
  saveDraft(); renderCBT(false); scrollTopSafe(false);
}

/* 3B. ACTIVE NTA CBT VIEW */
function renderCBT(isFirstLoad){
  if(!activeTest) return;
  curView = "cbt"; setBodyViewMode("cbt", true);
  const at = activeTest, qs = at.questions, q = qs[at.idx], chosen = at.tempChoice || "";
  const { cNv, cNa, cAns, cRev, cArev } = getCounts();
  const totalSaved = cAns + cArev;
  const palBtns = qs.map((_, i) => `<button type="button" class="q-badge pbtn st-${qStatus(i)} ${i === at.idx ? 'cur' : ''}" id="pbtn_${i}" data-go="${i}">${i + 1}</button>`).join("");
  const opts = [["A",q.optA],["B",q.optB],["C",q.optC],["D",q.optD]].map(([k, v]) => `
    <button type="button" class="opt notranslate ${chosen === k ? 'sel' : ''}" translate="no" data-opt="${k}">
      <span class="opt-k">${k}</span><span>${esc(String(v || "").trim())}</span>
    </button>`).join("");

  setViewHtml(`
    ${ntaHeaderHtml(at)}
    <div class="guide-bar">
      <div id="guideText" style="display:${at.guideHidden ? 'none' : 'block'}"><strong>${tr("guidePrefix")}</strong> ${tr(at.guideKey, at.guideVars)}</div>
      <button class="guide-toggle" type="button" id="btnToggleGuide">${esc(at.guideHidden ? tr("guideShow") : tr("guideHide"))}</button>
    </div>
    <div class="cbt-subbar">
      <span class="paper-tag">${esc(at.examName || at.meta.title)}</span>
      <div class="timer ${at.remSec <= 60 ? 'crit' : (at.remSec <= 300 ? 'warn' : '')}" id="cbtTimer">${esc(tr("timerLeft"))} ${fmtTime(Math.max(0, at.remSec))}</div>
    </div>
    <div class="cbt-layout">
      <div class="q-card">
        <div class="q-head">
          <span class="q-num">${curLang === "en" ? "Question" : "प्रश्न संख्या"} ${at.idx + 1} / ${qs.length}</span>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
            <span class="marks-info">${curLang === "en" ? "Correct" : "सही"}: <span>+${esc(at.marksPerQ)}</span> | ${curLang === "en" ? "Wrong" : "गलत"}: <strong>${at.negativeMark > 0 ? ("-" + esc(at.negativeMark)) : "0"}</strong></span>
            <button type="button" class="jump-pal-btn" id="btnJumpPal">${curLang === "en" ? "Palette" : "पैलेट"} (${totalSaved}/${qs.length})</button>
          </div>
        </div>
        ${q.passage ? `<div class="passage notranslate" translate="no">${esc(q.passage)}</div>` : ""}
        <div class="q-text notranslate" translate="no">${formatQuestionHtml(q.question)}</div>
        <div class="opts notranslate" translate="no">${opts}</div>
        <div class="nta-actions">
          <button class="cbt-btn cb-save" type="button" id="btnSaveNext">${esc(tr("btnSaveNext"))}</button>
          <button class="cbt-btn cb-clear" type="button" id="btnClear">${esc(tr("btnClear"))}</button>
          <button class="cbt-btn cb-saverev" type="button" id="btnSaveRev">${esc(tr("btnSaveRev"))}</button>
          <button class="cbt-btn cb-mark" type="button" id="btnMark">${esc(tr("btnMark"))}</button>
          <div style="margin-left:auto;display:flex;gap:6px">
            <button class="cbt-btn cb-nav" type="button" id="btnPrev" ${at.idx === 0 ? "disabled" : ""}>${esc(tr("btnPrev"))}</button>
            <button class="cbt-btn cb-nav" type="button" id="btnNextOnly" ${at.idx === qs.length - 1 ? "disabled" : ""}>${esc(tr("btnNext"))}</button>
          </div>
        </div>
      </div>
      <aside class="pal-card" id="palCard">
        <div class="status-summary">
          <div class="sum-item"><span class="q-badge st-nv">${cNv}</span> ${esc(tr("sum0"))}</div>
          <div class="sum-item"><span class="q-badge st-na">${cNa}</span> ${esc(tr("sum1"))}</div>
          <div class="sum-item"><span class="q-badge st-ans">${cAns}</span> ${esc(tr("sum2"))}</div>
          <div class="sum-item"><span class="q-badge st-rev">${cRev}</span> ${esc(tr("sum3"))}</div>
          <div class="sum-item full"><span class="q-badge st-arev">${cArev}</span> ${esc(tr("sum4"))}</div>
        </div>
        <div class="palette-title">${esc(tr("palTitle"))}</div>
        <div class="pal-grid" id="palGrid">${palBtns}</div>
        <button class="btn btn-pri" style="width:100%" type="button" id="btnSideSubmit">${esc(tr("btnSubmitTest"))}</button>
      </aside>
    </div>`, !!isFirstLoad);

  const palGrid = document.getElementById("palGrid"), curPb = document.getElementById("pbtn_" + at.idx);
  if(palGrid && curPb) palGrid.scrollTop = Math.max(0, curPb.offsetTop - (palGrid.clientHeight / 2) + (curPb.clientHeight / 2));

  document.getElementById("btnTopExit").onclick = triggerCbtExit;
  document.getElementById("btnToggleGuide").onclick = () => {
    at.guideHidden = !at.guideHidden;
    document.getElementById("guideText").style.display = at.guideHidden ? "none" : "block";
    document.getElementById("btnToggleGuide").textContent = at.guideHidden ? tr("guideShow") : tr("guideHide");
  };
  document.querySelectorAll("[data-opt]").forEach(b => b.onclick = () => {
    at.tempChoice = b.dataset.opt;
    document.querySelectorAll("[data-opt]").forEach(x => x.classList.toggle("sel", x === b));
    setGuideKey("guideSelected", { opt: b.dataset.opt });
  });
  document.querySelectorAll("[data-go]").forEach(b => b.onclick = () => goToQuestion(Number(b.dataset.go), false));
  const jp = document.getElementById("btnJumpPal");
  if(jp) jp.onclick = () => document.getElementById("palCard")?.scrollIntoView({ behavior:"smooth", block:"start" });

  document.getElementById("btnSaveNext").onclick = () => {
    if(at.tempChoice){ at.answers[q.qId] = at.tempChoice; at.marked[at.idx] = false; at.guideKey = "guideSaved"; at.guideVars = { n: at.idx + 1 }; }
    else{ delete at.answers[q.qId]; at.marked[at.idx] = false; at.guideKey = "guideNoAns"; at.guideVars = { n: at.idx + 1 }; }
    if(at.idx < qs.length - 1) goToQuestion(at.idx + 1, true);
    else{ saveDraft(); renderCBT(false); askSub(); }
  };
  document.getElementById("btnClear").onclick = () => {
    at.tempChoice = null; delete at.answers[q.qId]; at.marked[at.idx] = false;
    at.guideKey = "guideCleared"; at.guideVars = { n: at.idx + 1 };
    (Object.keys(at.answers || {}).length > 0 || at.idx > 0) ? saveDraft() : (clearDraft(at.meta), clearLastActiveMeta());
    renderCBT(false);
  };
  document.getElementById("btnSaveRev").onclick = () => {
    if(!at.tempChoice){ setGuideKey("guideNeedOpt"); return; }
    at.answers[q.qId] = at.tempChoice; at.marked[at.idx] = true;
    at.guideKey = "guideSaveMark"; at.guideVars = { n: at.idx + 1 };
    if(at.idx < qs.length - 1) goToQuestion(at.idx + 1, true);
    else{ saveDraft(); renderCBT(false); }
  };
  document.getElementById("btnMark").onclick = () => {
    at.tempChoice = null; delete at.answers[q.qId]; at.marked[at.idx] = true;
    at.guideKey = "guideMarkOnly"; at.guideVars = { n: at.idx + 1 };
    if(at.idx < qs.length - 1) goToQuestion(at.idx + 1, true);
    else{ saveDraft(); renderCBT(false); }
  };
  document.getElementById("btnPrev").onclick = () => { if(at.idx > 0) goToQuestion(at.idx - 1, false); };
  document.getElementById("btnNextOnly").onclick = () => { if(at.idx < qs.length - 1) goToQuestion(at.idx + 1, false); };

  const askSub = () => {
    const c = getCounts();
    const totalAns = c.cAns + c.cArev;
    const warn = (totalAns === 0 && !state.user && REQUIRE_LOGIN_FOR_FREE && GUEST_FREE_TESTS > 0)
      ? `<div class="sub-warn">ध्यान दें: आपने एक भी उत्तर सेव नहीं किया है। बिना उत्तर सबमिट करने पर आपका 1 निःशुल्क मौका समाप्त हो जाएगा।</div>` : "";
    document.getElementById("subSummary").innerHTML = `
      <table class="sum-table">
        <tr><th>${esc(tr("thTotal"))}</th><th>${esc(tr("thAns"))}</th><th>${esc(tr("thNotAns"))}</th><th>${esc(tr("thMark"))}</th><th>${esc(tr("thAnsMark"))}</th><th>${esc(tr("thNotVis"))}</th></tr>
        <tr>
          <td><strong>${qs.length}</strong></td>
          <td style="color:#16a34a;font-weight:800">${c.cAns}</td>
          <td style="color:#dc2626;font-weight:800">${c.cNa}</td>
          <td style="color:#7c3aed;font-weight:800">${c.cRev}</td>
          <td style="color:#7c3aed;font-weight:800">${c.cArev}</td>
          <td>${c.cNv}</td>
        </tr>
      </table>
      <p style="margin-bottom:0;font-weight:700;color:#0f172a">${esc(tr("subConfirmQ"))}</p>${warn}`;
    const fBtn = document.getElementById("btnFinalSubmit"); fBtn.disabled = false; fBtn.textContent = tr("subModalOk");
    openModal("submitModal");
  };
  document.getElementById("btnSideSubmit").onclick = askSub;
}

document.getElementById("btnFinalSubmit").onclick = () => {
  const fBtn = document.getElementById("btnFinalSubmit"); fBtn.disabled = true; fBtn.textContent = "सबमिट हो रहा है...";
  closeModal("submitModal"); submitActiveTest();
};

function computeLocalResult(snap){
  let correct = 0, wrong = 0, skipped = 0;
  const review = snap.questions.map((q, idx) => {
    const chosen = String(snap.answers[q.qId] || "").trim().toUpperCase();
    const ans = String(q.answer || "").trim().toUpperCase();
    let status = "skipped";
    if(!chosen) skipped++; else if(chosen === ans){ correct++; status = "correct"; } else{ wrong++; status = "wrong"; }
    return { num:idx + 1, passage:q.passage, question:q.question, optA:q.optA, optB:q.optB, optC:q.optC, optD:q.optD, chosen, correctAns:ans, status, explanation:q.explanation || "" };
  });
  const score = Math.round(((correct * snap.marksPerQ) - (wrong * snap.negativeMark)) * 100) / 100;
  const totalMarks = Math.round((snap.questions.length * snap.marksPerQ) * 100) / 100;
  return { score, totalMarks, correct, wrong, skipped, rank:null, totalParticipants:null, leaderboard:[], review, rankStatus:"loading", rankError:"" };
}

async function syncRankInBackground(snap, mySubId){
  try{
    const payload = { action:"submitTest", examId:snap.meta.examId, mode:snap.meta.mode, groupNo:snap.meta.groupNo, subCode:snap.meta.subCode, codes:state.codes, name:snap.studentName, roll:state.roll || "अभ्यास", answers:snap.answers, lite:true };
    if(state.user){ payload.mobile = state.user.mobile; payload.token = state.user.token; }
    const res = await apiPost(payload);
    if(res.status === "session_expired" || res.status === "login_required"){
      if(lastResult && lastResult.subId === mySubId){ lastResult.data.rankStatus = "error"; lastResult.data.rankError = "लॉगिन आवश्यक है"; if(curView === "result") updateRankSlotsInPlace(); }
      handleSessionExpired(res.message); return;
    }
    if(res.status !== "ok") throw new Error(res.message || "रैंक सुरक्षित नहीं हुई।");
    if(lastResult && lastResult.subId === mySubId){
      Object.assign(lastResult.data, { score:res.score, totalMarks:res.totalMarks, rank:res.rank, totalParticipants:res.totalParticipants, leaderboard:res.leaderboard || [], rankStatus:"done", rankError:"" });
      if(curView === "result") updateRankSlotsInPlace();
    }
  }catch(e){
    if(lastResult && lastResult.subId === mySubId){ lastResult.data.rankStatus = "error"; lastResult.data.rankError = e.message || "नेटवर्क समस्या"; if(curView === "result") updateRankSlotsInPlace(); }
  }
}
function retryRankSave(){
  if(!lastResult || !lastResult.snap) return;
  lastResult.data.rankStatus = "loading"; lastResult.data.rankError = ""; updateRankSlotsInPlace();
  syncRankInBackground(lastResult.snap, lastResult.subId);
}

async function submitActiveTest(){
  if(!activeTest || isSubmitting) return;
  isSubmitting = true; stopTimer();
  const snap = activeTest; activeTest = null; clearDraft(snap.meta); clearLastActiveMeta();
  const mySubId = ++subSeq;
  const hasLocalKey = snap.questions.length > 0 && Object.prototype.hasOwnProperty.call(snap.questions[0], "answer") && snap.questions[0].answer !== "";
  if(hasLocalKey){
    closeAllModals(); if(!state.user) markGuestDemoDone(snap.meta);
    lastResult = { subId:mySubId, snap, data:computeLocalResult(snap), meta:snap.meta, videoUrl:snap.videoUrl, pdfUrl:snap.pdfUrl };
    reviewFilter = "all"; isSubmitting = false; renderResult("top"); syncRankInBackground(snap, mySubId);
  }else{
    showLoading("परिणाम एवं योग्यता-क्रम तैयार हो रहा है...");
    try{
      const payload = { action:"submitTest", examId:snap.meta.examId, mode:snap.meta.mode, groupNo:snap.meta.groupNo, subCode:snap.meta.subCode, codes:state.codes, name:snap.studentName, roll:state.roll || "अभ्यास", answers:snap.answers, lite:false };
      if(state.user){ payload.mobile = state.user.mobile; payload.token = state.user.token; }
      const res = await apiPost(payload);
      if(res.status === "session_expired" || res.status === "login_required"){ activeTest = snap; curView = "cbt"; saveDraft(); isSubmitting = false; handleSessionExpired(res.message); return; }
      if(res.status !== "ok") throw new Error(res.message || "सबमिट करने में त्रुटि आई।");
      closeAllModals(); if(!state.user) markGuestDemoDone(snap.meta);
      lastResult = { subId:mySubId, snap, data:Object.assign({}, res, { rankStatus:"done", rankError:"" }), meta:snap.meta, videoUrl:snap.videoUrl, pdfUrl:snap.pdfUrl };
      reviewFilter = "all"; isSubmitting = false; renderResult("top");
    }catch(e){ activeTest = snap; curView = "cbt"; saveDraft(); isSubmitting = false; showError("परिणाम सबमिट नहीं हो सका: " + e.message, submitActiveTest); }
  }
}

function buildRankHeroHtml(r){
  if(r.rankStatus === "loading") return `<strong style="font-size:17px">...</strong><span>${curLang === "en" ? "Updating rank" : "रैंक अद्यतन हो रही है"}</span>`;
  if(r.rankStatus === "error") return `<strong style="font-size:17px">—</strong><span>${curLang === "en" ? "Not saved" : "सुरक्षित नहीं हुई"}</span>`;
  return `<strong>#${esc(r.rank)}</strong><span>${curLang === "en" ? `Rank (of ${esc(r.totalParticipants)})` : `योग्यता-क्रम (${esc(r.totalParticipants)} में)`}</span>`;
}
function buildLeaderboardHtml(r){
  if(r.rankStatus === "loading") return `<div class="rank-wait"><div class="spin-sm"></div><span>परिणाम सुरक्षित हो रहा है एवं योग्यता-क्रम तैयार किया जा रहा है...</span></div>`;
  if(r.rankStatus === "error") return `<div class="rank-wait" style="background:#fef2f2;border-color:#fca5a5;color:#991b1b;justify-content:space-between;flex-wrap:wrap"><span>रैंक सुरक्षित नहीं हो सकी (${esc(r.rankError)})</span><button class="btn btn-pri btn-sm" type="button" onclick="retryRankSave()">↻ पुनः प्रयास करें</button></div>`;
  const myName = (lastResult && lastResult.snap) ? lastResult.snap.studentName : state.name;
  const lbRows = (r.leaderboard || []).map(x => `<tr class="${(x.rank === r.rank && x.name === myName) ? 'me' : ''}"><td>#${esc(x.rank)}</td><td>${esc(x.name)}</td><td><strong>${esc(x.score)}</strong> / ${esc(x.totalMarks)}</td></tr>`).join("");
  return `<div class="tbl-wrap"><table><thead><tr><th>${curLang === "en" ? "Rank" : "रैंक"}</th><th>${curLang === "en" ? "Candidate Name" : "परीक्षार्थी का नाम"}</th><th>${curLang === "en" ? "Score" : "प्राप्तांक"}</th></tr></thead><tbody>${lbRows || `<tr><td colspan="3">अभी डेटा उपलब्ध नहीं है।</td></tr>`}</tbody></table></div>`;
}
function updateRankSlotsInPlace(){
  if(!lastResult) return;
  const rh = document.getElementById("rankHeroSlot"), lb = document.getElementById("lbSectionSlot");
  if(rh) rh.innerHTML = buildRankHeroHtml(lastResult.data);
  if(lb) lb.innerHTML = buildLeaderboardHtml(lastResult.data);
}

/* 4. RESULT & REVIEW VIEW */
function renderResult(scrollMode){
  if(!lastResult){ goHomeSafe(); return; }
  curView = "result"; setBodyViewMode("result", true);
  const r = lastResult.data, m = lastResult.meta; curExamId = m.examId;
  syncHistory("result", { examId: m.examId }, true);
  const myName = (lastResult.snap && lastResult.snap.studentName) || state.name;
  const totalQ = r.correct + r.wrong + r.skipped, att = r.correct + r.wrong;
  const acc = att > 0 ? Math.round((r.correct / att) * 100) : 0;
  const signupCallout = isGuestLimitReached() ? `<div class="demo-banner used" style="margin-top:10px;margin-bottom:0"><span>आपके ${GUEST_FREE_TESTS} निःशुल्क टेस्ट पूरे हो गए। अन्य सभी निःशुल्क टेस्ट देने के लिए <strong>मुफ़्त खाता</strong> बनाएँ।</span><button class="btn btn-ok btn-sm" type="button" onclick="openAuthModal('register','मुफ़्त खाता बनाएँ।')">मुफ़्त खाता बनाएँ ✓</button></div>` : "";
  const revHtml = (r.review || []).filter(it => reviewFilter === "all" ? true : it.status === reviewFilter).map(it => {
    const stTxt = it.status === "correct" ? `<span class="badge b-ok">✓ ${curLang === "en" ? "Correct" : "सही"}</span>` : (it.status === "wrong" ? `<span class="badge b-bad">✗ ${curLang === "en" ? "Wrong" : "गलत"}</span>` : `<span class="badge b-lock">— ${curLang === "en" ? "Skipped" : "अनुत्तरित"}</span>`);
    const optsHtml = [["A",it.optA],["B",it.optB],["C",it.optC],["D",it.optD]].map(([k, v]) => {
      const cls = k === it.correctAns ? "is-ans" : (k === it.chosen && it.status === "wrong" ? "is-bad" : "");
      return `<div class="rev-opt notranslate ${cls}" translate="no"><strong>${k}.</strong> ${esc(v)}${k === it.correctAns ? " (सही उत्तर)" : (k === it.chosen && it.status === "wrong" ? " (आपका उत्तर)" : "")}</div>`;
    }).join("");
    return `<div class="rev-item ${it.status}"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:7px"><strong>${curLang === "en" ? "Question" : "प्रश्न"} ${esc(it.num)}</strong>${stTxt}</div>${it.passage ? `<div class="passage notranslate" translate="no">${esc(it.passage)}</div>` : ""}<div class="notranslate" translate="no" style="font-weight:700;font-size:14.5px;margin-bottom:7px">${formatQuestionHtml(it.question)}</div>${optsHtml}${it.explanation ? `<div class="exp-box notranslate" translate="no"><strong>व्याख्या:</strong> ${esc(it.explanation)}</div>` : ""}</div>`;
  }).join("") || `<p style="color:#475569;padding:12px 0">इस श्रेणी में कोई प्रश्न नहीं है।</p>`;

  setViewHtml(`
    <div class="res-top-back">
      <button class="btn btn-soft btn-sm" type="button" onclick="goExamSafe('${esc(m.examId)}')">← अभ्यास सूची पर वापस</button>
      <button class="btn btn-soft btn-sm" type="button" onclick="goHomeSafe()">${esc(tr("navHome"))}</button>
    </div>
    <div class="res-hero">
      <div class="stat hi" id="rankHeroSlot">${buildRankHeroHtml(r)}</div>
      <div class="stat"><strong>${esc(r.score)} / ${esc(r.totalMarks)}</strong><span>${curLang === "en" ? "Score" : "प्राप्तांक"}</span></div>
      <div class="stat"><strong>${esc(r.correct)}</strong><span>${curLang === "en" ? "Correct" : "सही उत्तर"}</span></div>
      <div class="stat"><strong>${esc(r.wrong)}</strong><span>${curLang === "en" ? "Wrong" : "गलत उत्तर"}</span></div>
      <div class="stat"><strong>${esc(r.skipped)}</strong><span>${curLang === "en" ? `Skipped (${totalQ})` : `अनुत्तरित (${totalQ})`}</span></div>
      <div class="stat"><strong>${acc}%</strong><span>${curLang === "en" ? "Accuracy" : "सटीकता"}</span></div>
    </div>
    ${signupCallout}
    <div class="card" style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between">
      <div><strong>${esc(m.title)}</strong><div style="font-size:12px;color:#475569">${curLang === "en" ? "Candidate" : "परीक्षार्थी"}: ${esc(myName)}</div></div>
      <div style="display:flex;flex-wrap:wrap;gap:7px">
        ${lastResult.videoUrl ? `<a class="btn btn-vid btn-sm" href="${esc(lastResult.videoUrl)}" target="_blank" rel="noopener noreferrer">▶ वीडियो व्याख्या</a>` : ""}
        ${lastResult.pdfUrl ? `<button class="btn btn-pdf btn-sm" type="button" onclick="openPdfPreview('${esc(m.title)}','${esc(lastResult.pdfUrl)}')">📄 PDF नोट्स</button>` : ""}
        <button class="btn btn-soft btn-sm" type="button" onclick="beginTestFlow(lastResult.meta)">↻ पुनः अभ्यास करें</button>
        <button class="btn btn-pri btn-sm" type="button" onclick="goExamSafe('${esc(m.examId)}')">← अभ्यास सूची</button>
      </div>
    </div>
    <div class="card"><h3 style="margin-bottom:10px">${curLang === "en" ? "Top 10 Leaderboard" : "शीर्ष 10 योग्यता-क्रम (लीडरबोर्ड)"}</h3><div id="lbSectionSlot">${buildLeaderboardHtml(r)}</div></div>
    <div class="card">
      <div class="sec-head" style="margin-bottom:8px">
        <h3>${curLang === "en" ? "Detailed Answer Key & Explanation" : "विस्तृत उत्तर-कुंजी एवं व्याख्या"}</h3>
        <div class="tabs" style="margin:0">
          <button class="tab ${reviewFilter === 'all' ? 'active' : ''}" type="button" onclick="setRevFilter('all')">${curLang === "en" ? "All" : "सभी"} (${r.review.length})</button>
          <button class="tab ${reviewFilter === 'correct' ? 'active' : ''}" type="button" onclick="setRevFilter('correct')">${curLang === "en" ? "Correct" : "सही"} (${r.correct})</button>
          <button class="tab ${reviewFilter === 'wrong' ? 'active' : ''}" type="button" onclick="setRevFilter('wrong')">${curLang === "en" ? "Wrong" : "गलत"} (${r.wrong})</button>
          <button class="tab ${reviewFilter === 'skipped' ? 'active' : ''}" type="button" onclick="setRevFilter('skipped')">${curLang === "en" ? "Skipped" : "अनुत्तरित"} (${r.skipped})</button>
        </div>
      </div>
      ${revHtml}
    </div>
    <div class="page-back-bar">
      <button class="btn btn-pri btn-lg btn-back-main" type="button" onclick="goExamSafe('${esc(m.examId)}')">← अभ्यास सूची पर वापस जाएँ</button>
      <button class="btn btn-soft btn-lg" type="button" onclick="scrollTopSafe(true)">↑ ऊपर जाएँ</button>
    </div>`, scrollMode !== "keep");
  applyScrollMode(scrollMode || "top", 0);
}
function setRevFilter(f){ reviewFilter = f; renderResult("keep"); }

applyLanguage(false);
initMenu(false);
