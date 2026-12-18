(function(){
'use strict';

/* =====================================================================
   MAKER DETAILS — edit these defaults to show your own details to every
   visitor. (The in-page editor saves to the visitor's own browser only.)
   ===================================================================== */
/* =====================================================================
   DATABASE — Supabase (Postgres + Auth). Paste your project URL and the
   public "anon" key (Project Settings > API). Never put the service_role
   key here. Leave both empty to run local-only (accounts in this browser).
   ===================================================================== */
/* Optional: URL of your own text-to-speech function (see README, "Tamil / Telugu voices").
   Leave empty to use the free online voice fallback. */
const CLOUD = { url:"", anonKey:"", ttsUrl:"" };

const MAKER_DEFAULTS = {
  name:  "Your name",
  role:  "Creator of Pāṭhaka",
  bio:   "Add a few lines about yourself and why you made this site.",
  email: "",
  web:   "",
  photo: ""
};


/* =====================================================================
   TEAM — shown in the About tab. Edit names / roles here.
   Each text is [English, Hindi, Tamil, Telugu].
   ===================================================================== */
const TEAM = [
  { name:"MVS Sai Sree Hamsika", lead:true,
    role:["Team Lead & Project Manager","टीम लीड और प्रोजेक्ट मैनेजर","குழுத் தலைவர் & திட்ட மேலாளர்","టీమ్ లీడ్ & ప్రాజెక్ట్ మేనేజర్"],
    desc:["Handles project planning, coordination, task distribution, and overall development.","परियोजना की योजना, समन्वय, कार्य-वितरण और समग्र विकास का दायित्व संभालती हैं।","திட்டமிடல், ஒருங்கிணைப்பு, பணிப் பகிர்வு மற்றும் ஒட்டுமொத்த மேம்பாட்டைக் கவனிக்கிறார்.","ప్రాజెక్ట్ ప్రణాళిక, సమన్వయం, పనుల పంపిణీ మరియు మొత్తం అభివృద్ధిని చూసుకుంటారు."] },
  { name:"K. Nikhil Sai",
    role:["Frontend Developer","फ्रंटएंड डेवलपर","முன்தள உருவாக்குநர்","ఫ్రంటెండ్ డెవలపర్"],
    desc:["Designs the user interface and develops the website’s frontend, focusing on usability and responsiveness.","यूज़र इंटरफ़ेस डिज़ाइन करते हैं और वेबसाइट का फ्रंटएंड बनाते हैं, उपयोग में आसानी और हर स्क्रीन पर सही दिखने पर ध्यान देते हुए।","பயனர் இடைமுகத்தை வடிவமைத்து, பயன்பாட்டு எளிமை மற்றும் அனைத்துத் திரைகளிலும் பொருந்தும் தன்மையில் கவனம் செலுத்தி வலைத்தளத்தின் முன்தளத்தை உருவாக்குகிறார்.","యూజర్ ఇంటర్‌ఫేస్‌ను రూపొందించి, వాడుకలో సౌలభ్యం మరియు అన్ని స్క్రీన్లకు సరిపోయేలా వెబ్‌సైట్ ఫ్రంటెండ్‌ను అభివృద్ధి చేస్తారు."] },
  { name:"Dinakaran S.",
    role:["Backend Developer","बैकएंड डेवलपर","பின்தள உருவாக்குநர்","బ్యాకెండ్ డెవలపర్"],
    desc:["Works on server-side functionality, APIs, database integration, and core application logic.","सर्वर-साइड कार्यक्षमता, एपीआई, डेटाबेस एकीकरण और एप्लिकेशन के मूल तर्क पर काम करते हैं।","சர்வர் பக்கச் செயல்பாடுகள், API-கள், தரவுத்தள இணைப்பு மற்றும் பயன்பாட்டின் மைய தர்க்கத்தில் பணியாற்றுகிறார்.","సర్వర్-సైడ్ ఫంక్షనాలిటీ, API‌లు, డేటాబేస్ అనుసంధానం మరియు అప్లికేషన్ ప్రధాన లాజిక్‌పై పని చేస్తారు."] },
  { name:"K. Jaagruthi",
    role:["UI/UX & Testing","यूआई/यूएक्स और परीक्षण","UI/UX & சோதனை","UI/UX & టెస్టింగ్"],
    desc:["Focuses on visual design, user experience, testing, debugging, and improving the overall quality of the website.","विज़ुअल डिज़ाइन, उपयोगकर्ता अनुभव, परीक्षण, डीबगिंग और वेबसाइट की समग्र गुणवत्ता सुधारने पर ध्यान देती हैं।","காட்சி வடிவமைப்பு, பயனர் அனுபவம், சோதனை, பிழைநீக்கம் மற்றும் வலைத்தளத்தின் ஒட்டுமொத்தத் தரத்தை மேம்படுத்துவதில் கவனம் செலுத்துகிறார்.","విజువల్ డిజైన్, యూజర్ ఎక్స్‌పీరియన్స్, టెస్టింగ్, డీబగ్గింగ్ మరియు వెబ్‌సైట్ మొత్తం నాణ్యతను మెరుగుపరచడంపై దృష్టి పెడతారు."] }
];

/* ---------------------------------------------------------------------
   helpers
   --------------------------------------------------------------------- */
const $  = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const mem = {};
const store = {
  get(k,d){ try{ const v=localStorage.getItem(k); return v==null?d:JSON.parse(v); }catch(e){ return (k in mem)?mem[k]:d; } },
  set(k,v){ try{ localStorage.setItem(k,JSON.stringify(v)); }catch(e){ mem[k]=v; } }
};
const reduceMotion = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

const LANGS = [
  { id:'en', native:'English', speech:'en-IN' },
  { id:'hi', native:'हिन्दी',   speech:'hi-IN' },
  { id:'ta', native:'தமிழ்',    speech:'ta-IN' },
  { id:'te', native:'తెలుగు',   speech:'te-IN' }
];
const IDX = { en:0, hi:1, ta:2, te:3 };
const L4 = s => s.split('|');          // "a|b|c|d" -> [en,hi,ta,te]

/* ---------------------------------------------------------------------
   interface strings  [en, hi, ta, te]
   --------------------------------------------------------------------- */
const UI = {
  tag:      ["Read, hear and explore the Mahābhārata","महाभारत पढ़ें, सुनें और जानें","மகாபாரதத்தைப் படியுங்கள், கேளுங்கள், அறியுங்கள்","మహాభారతాన్ని చదవండి, వినండి, తెలుసుకోండి"],
  skip:     ["Skip to content","सामग्री पर जाएँ","உள்ளடக்கத்துக்குச் செல்","కంటెంట్‌కు వెళ్ళండి"],
  nav_book: ["Book","ग्रन्थ","நூல்","గ్రంథం"],
  nav_read: ["Manuscript","पांडुलिपि","கையெழுத்துப்படி","వ్రాతప్రతి"],
  nav_chars:["Characters","पात्र","கதாபாத்திரங்கள்","పాత్రలు"],
  nav_time: ["Timeline","कालक्रम","காலவரிசை","కాలక్రమం"],
  nav_quiz: ["Quiz","प्रश्नोत्तरी","வினாடி வினா","క్విజ్"],
  nav_scan: ["Folio reader","पन्ना-पाठक","ஏடு வாசிப்பு","పత్ర పఠనం"],
  scanNote: ["Upload a photograph or scan of a manuscript folio and an AI model reads it. First add your own API key under “Scribe’s desk” inside the reader. Machine readings need checking against the folio.","पांडुलिपि के पन्ने की फ़ोटो या स्कैन अपलोड करें, एक AI मॉडल उसे पढ़ेगा। पहले पाठक के भीतर “Scribe’s desk” में अपनी API कुंजी जोड़ें। मशीनी पाठ को पन्ने से मिलाकर जाँचें।","கையெழுத்துப்படி ஏட்டின் புகைப்படம் அல்லது ஸ்கேனைப் பதிவேற்றுங்கள்; AI மாதிரி அதைப் படிக்கும். முதலில் வாசிப்பானுக்குள் “Scribe’s desk” இல் உங்கள் API சாவியைச் சேர்க்கவும். இயந்திர வாசிப்பை ஏட்டுடன் ஒப்பிட்டுச் சரிபாருங்கள்.","వ్రాతప్రతి పత్రం ఫోటో లేదా స్కాన్‌ను అప్‌లోడ్ చేయండి; AI మోడల్ దానిని చదువుతుంది. ముందుగా పాఠకుని లోపల “Scribe’s desk” లో మీ API కీని జోడించండి. యంత్ర పఠనాన్ని పత్రంతో సరిచూసుకోండి."],
  nav_me:   ["Progress","प्रगति","முன்னேற்றம்","పురోగతి"],
  meTitle:  ["Your progress","आपकी प्रगति","உங்கள் முன்னேற்றம்","మీ పురోగతి"],
  meGate:   ["Log in to see your progress and the leaderboard.","अपनी प्रगति और लीडरबोर्ड देखने के लिए लॉग इन करें।","உங்கள் முன்னேற்றத்தையும் முன்னணிப் பட்டியலையும் காண உள்நுழையவும்.","మీ పురోగతి, లీడర్‌బోర్డ్ చూడటానికి లాగిన్ అవ్వండి."],
  statPlayed:["Quizzes taken","दिए गए क्विज़","எடுத்த வினாடி வினாக்கள்","తీసుకున్న క్విజ్‌లు"],
  statAvg:  ["Average score","औसत अंक","சராசரி மதிப்பெண்","సగటు స్కోరు"],
  statBest: ["Best score","सर्वश्रेष्ठ अंक","சிறந்த மதிப்பெண்","ఉత్తమ స్కోరు"],
  statStreak:["Recent trend","हाल की प्रवृत्ति","சமீபத்திய போக்கு","ఇటీవలి ధోరణి"],
  board:    ["Leaderboard","लीडरबोर्ड","முன்னணிப் பட்டியல்","లీడర్‌బోర్డ్"],
  boardNote:["Ranked by average percentage among accounts in this browser.","इस ब्राउज़र के खातों में औसत प्रतिशत के अनुसार क्रम।","இந்த உலாவியிலுள்ள கணக்குகளில் சராசரி சதவீதத்தின்படி வரிசை.","ఈ బ్రౌజర్‌లోని ఖాతాలలో సగటు శాతం ప్రకారం క్రమం."],
  boardOwn: ["Online scores are private to each account, so only your own row is shown.","ऑनलाइन अंक हर खाते के निजी होते हैं, इसलिए केवल आपकी पंक्ति दिखती है।","ஆன்லைன் மதிப்பெண்கள் ஒவ்வொரு கணக்கிற்கும் தனிப்பட்டவை; உங்கள் வரிசை மட்டும் காட்டப்படுகிறது.","ఆన్‌లైన్ స్కోర్లు ప్రతి ఖాతాకు ప్రైవేట్; మీ వరుస మాత్రమే చూపబడుతుంది."],
  nav_about:["About","परिचय","பற்றி","గురించి"],
  language: ["Language","भाषा","மொழி","భాష"],
  login:    ["Log in","लॉग इन","உள்நுழை","లాగిన్"],
  logout:   ["Log out","लॉग आउट","வெளியேறு","లాగౌట్"],
  signup:   ["Create account","खाता बनाएँ","கணக்கை உருவாக்கு","ఖాతా సృష్టించు"],
  hello:    ["Hello, {n}","नमस्ते, {n}","வணக்கம், {n}","నమస్కారం, {n}"],
  folio:    ["Folio {n} of {m}","पन्ना {n} / {m}","ஏடு {n} / {m}","పత్రం {n} / {m}"],
  folios:   ["Folios","पन्ने","ஏடுகள்","పత్రాలు"],
  narrator: ["Narrator","वाचक","கதைசொல்லி","కథకుడు"],
  listen:   ["Listen","सुनें","கேள்","వినండి"],
  pause:    ["Pause","रोकें","இடைநிறுத்து","ఆపండి"],
  stop:     ["Stop","बंद करें","நிறுத்து","ఆపివేయి"],
  speed:    ["Speed","गति","வேகம்","వేగం"],
  voice:    ["Voice","आवाज़","குரல்","స్వరం"],
  voiceAuto:["Automatic","स्वचालित","தானியங்கி","ఆటోమేటిక్"],
  readVerse:["Also chant the Sanskrit verse","संस्कृत श्लोक भी पढ़ें","சமஸ்கிருத ஸ்லோகத்தையும் ஓது","సంస్కృత శ్లోకాన్ని కూడా చదవండి"],
  autoNext: ["Continue to the next folio","अगले पन्ने पर आगे बढ़ें","அடுத்த ஏட்டுக்குத் தொடர்","తదుపరి పత్రానికి కొనసాగండి"],
  noVoice:  ["This device has no {l} voice installed, so an online voice is used (internet needed).","इस डिवाइस में {l} आवाज़ स्थापित नहीं है, इसलिए ऑनलाइन आवाज़ का उपयोग होगा (इंटरनेट चाहिए)।","இந்தச் சாதனத்தில் {l} குரல் இல்லை; எனவே ஆன்லைன் குரல் பயன்படுத்தப்படும் (இணையம் தேவை).","ఈ పరికరంలో {l} స్వరం లేదు, కాబట్టి ఆన్‌లైన్ స్వరం ఉపయోగిస్తాం (ఇంటర్నెట్ అవసరం)."],
  errTts:   ["Could not load the online voice. Check your internet connection and try again.","ऑनलाइन आवाज़ लोड नहीं हो सकी। इंटरनेट कनेक्शन जाँचकर फिर प्रयास करें।","ஆன்லைன் குரலை ஏற்ற முடியவில்லை. இணைய இணைப்பைச் சரிபார்த்து மீண்டும் முயலுங்கள்.","ఆన్‌లైన్ స్వరాన్ని లోడ్ చేయలేకపోయాం. ఇంటర్నెట్ కనెక్షన్ చూసి మళ్ళీ ప్రయత్నించండి."],
  onlineVoice:["Always use the online voice (clearer Tamil, Telugu, Hindi)","हमेशा ऑनलाइन आवाज़ का उपयोग करें","எப்போதும் ஆன்லைன் குரலைப் பயன்படுத்து","ఎల్లప్పుడూ ఆన్‌లైన్ స్వరాన్ని ఉపయోగించు"],
  langName: ["English","Hindi","Tamil","Telugu"],
  noSpeech: ["This browser cannot read aloud. Try Chrome, Edge or Safari.","यह ब्राउज़र पढ़कर नहीं सुना सकता। Chrome, Edge या Safari आज़माएँ।","இந்த உலாவி உரக்கப் படிக்க இயலாது. Chrome, Edge அல்லது Safari முயலுங்கள்.","ఈ బ్రౌజర్ బిగ్గరగా చదవలేదు. Chrome, Edge లేదా Safari ప్రయత్నించండి."],
  prev:     ["Previous folio","पिछला पन्ना","முந்தைய ஏடு","మునుపటి పత్రం"],
  next:     ["Next folio","अगला पन्ना","அடுத்த ஏடு","తదుపరి పత్రం"],
  verse:    ["Verse","श्लोक","ஸ்லோகம்","శ్లోకం"],
  meaning:  ["Meaning","अर्थ","பொருள்","అర్థం"],
  all:      ["All","सभी","அனைத்தும்","అన్నీ"],
  g_pandava:["Pandava side","पाण्डव पक्ष","பாண்டவர் அணி","పాండవ పక్షం"],
  g_kaurava:["Kaurava side","कौरव पक्ष","கௌரவர் அணி","కౌరవ పక్షం"],
  g_elders: ["Sages and elders","ऋषि और वरिष्ठजन","முனிவரும் பெரியோரும்","ఋషులు, పెద్దలు"],
  charsTitle:["Characters of the epic","महाकाव्य के पात्र","காவியத்தின் கதாபாத்திரங்கள்","ఇతిహాసంలోని పాత్రలు"],
  charsIntro:["Twelve figures from the story. Open a folio to read about them and hear their account.","कथा के बारह पात्र। उनके बारे में पढ़ने और सुनने के लिए पन्ना खोलें।","கதையின் பன்னிரண்டு கதாபாத்திரங்கள். அவர்களைப் பற்றிப் படிக்கவும் கேட்கவும் ஏட்டைத் திறக்கவும்.","కథలోని పన్నెండు పాత్రలు. వారి గురించి చదవడానికి, వినడానికి పత్రాన్ని తెరవండి."],
  close:    ["Close","बंद करें","மூடு","మూసివేయి"],
  cancel:   ["Cancel","रद्द करें","ரத்து செய்","రద్దు చేయి"],
  timeTitle:["Timeline of the Mahābhārata","महाभारत का कालक्रम","மகாபாரதக் காலவரிசை","మహాభారత కాలక్రమం"],
  timeIntro:["The story in order, from the vow of Bhishma to the last journey.","कथा क्रम से: भीष्म की प्रतिज्ञा से अन्तिम यात्रा तक।","கதை வரிசைப்படி: பீஷ்மரின் சபதம் முதல் இறுதிப் பயணம் வரை.","కథ వరుసగా: భీష్మ ప్రతిజ్ఞ నుండి చివరి ప్రయాణం వరకు."],
  listenAll:["Listen to the whole timeline","पूरा कालक्रम सुनें","முழு காலவரிசையையும் கேள்","మొత్తం కాలక్రమాన్ని వినండి"],
  quizTitle:["Test your memory of the epic","महाकाव्य के बारे में अपनी स्मृति परखें","காவியம் பற்றிய உங்கள் நினைவைச் சோதியுங்கள்","ఇతిహాసంపై మీ జ్ఞాపకశక్తిని పరీక్షించుకోండి"],
  quizIntro:["Ten questions drawn from the folios, characters and timeline. Your scores are saved to your account.","पन्नों, पात्रों और कालक्रम से दस प्रश्न। आपके अंक आपके खाते में सुरक्षित रहते हैं।","ஏடுகள், கதாபாத்திரங்கள், காலவரிசையிலிருந்து பத்துக் கேள்விகள். உங்கள் மதிப்பெண்கள் உங்கள் கணக்கில் சேமிக்கப்படும்.","పత్రాలు, పాత్రలు, కాలక్రమం నుండి పది ప్రశ్నలు. మీ మార్కులు మీ ఖాతాలో నిల్వ అవుతాయి."],
  gateText: ["Log in to take the quiz and keep your scores.","प्रश्नोत्तरी देने और अपने अंक सहेजने के लिए लॉग इन करें।","வினாடி வினா எழுதவும் மதிப்பெண்களைச் சேமிக்கவும் உள்நுழையுங்கள்.","క్విజ్ రాయడానికి, మార్కులు భద్రపరచుకోవడానికి లాగిన్ అవ్వండి."],
  start:    ["Start the quiz","प्रश्नोत्तरी शुरू करें","வினாடி வினாவைத் தொடங்கு","క్విజ్ ప్రారంభించండి"],
  qOf:      ["Question {n} of {m}","प्रश्न {n} / {m}","கேள்வி {n} / {m}","ప్రశ్న {n} / {m}"],
  nextQ:    ["Next question","अगला प्रश्न","அடுத்த கேள்வி","తదుపరి ప్రశ్న"],
  seeResult:["See result","परिणाम देखें","முடிவைப் பார்","ఫలితం చూడండి"],
  correct:  ["Correct.","सही।","சரி.","సరైనది."],
  wrong:    ["Not quite.","ठीक नहीं।","சரியில்லை.","సరికాదు."],
  score:    ["You scored {s} out of {m}.","आपने {m} में से {s} अंक पाए।","நீங்கள் {m} இல் {s} மதிப்பெண் பெற்றீர்கள்.","మీరు {m} లో {s} మార్కులు సాధించారు."],
  great:    ["Splendid. You know the epic well.","बहुत बढ़िया। आप महाकाव्य को अच्छी तरह जानते हैं।","அருமை. நீங்கள் காவியத்தை நன்கு அறிந்திருக்கிறீர்கள்.","అద్భుతం. మీకు ఇతిహాసం బాగా తెలుసు."],
  good:     ["A good reading. Review the timeline and try again.","अच्छा प्रयास। कालक्रम दोहराकर फिर प्रयास करें।","நல்ல முயற்சி. காலவரிசையை மீண்டும் பார்த்து மறுபடி முயலுங்கள்.","మంచి ప్రయత్నం. కాలక్రమాన్ని మళ్ళీ చూసి మరోసారి ప్రయత్నించండి."],
  low:      ["Spend time with the folios and characters, then try again.","पन्नों और पात्रों को पढ़कर फिर प्रयास करें।","ஏடுகளையும் கதாபாத்திரங்களையும் படித்து மீண்டும் முயலுங்கள்.","పత్రాలు, పాత్రలు చదివి మళ్ళీ ప్రయత్నించండి."],
  again:    ["Try again","फिर से प्रयास करें","மீண்டும் முயல்","మళ్ళీ ప్రయత్నించు"],
  yourScores:["Your recent scores","आपके हाल के अंक","உங்கள் சமீபத்திய மதிப்பெண்கள்","మీ ఇటీవలి మార్కులు"],
  noScores: ["No scores yet.","अभी कोई अंक नहीं।","மதிப்பெண்கள் இன்னும் இல்லை.","ఇంకా మార్కులు లేవు."],
  best:     ["Best: {s} / {m}","सर्वश्रेष्ठ: {s} / {m}","சிறந்தது: {s} / {m}","ఉత్తమం: {s} / {m}"],
  fName:    ["Name","नाम","பெயர்","పేరు"],
  fEmail:   ["Email","ईमेल","மின்னஞ்சல்","ఇమెయిల్"],
  fPass:    ["Password","पासवर्ड","கடவுச்சொல்","పాస్‌వర్డ్"],
  noAcct:   ["New here?","नए हैं?","புதியவரா?","కొత్తవారా?"],
  haveAcct: ["Already have an account?","पहले से खाता है?","ஏற்கனவே கணக்கு உள்ளதா?","ఇప్పటికే ఖాతా ఉందా?"],
  errFill:  ["Fill in every field.","सभी खाने भरें।","அனைத்துப் புலங்களையும் நிரப்புங்கள்.","అన్ని ఖాళీలను నింపండి."],
  errEmail: ["Enter a valid email address.","मान्य ईमेल पता दर्ज करें।","சரியான மின்னஞ்சல் முகவரியை உள்ளிடுங்கள்.","సరైన ఇమెయిల్ చిరునామా ఇవ్వండి."],
  errPass:  ["Use at least 6 characters in the password.","पासवर्ड में कम से कम 6 अक्षर रखें।","கடவுச்சொல்லில் குறைந்தது 6 எழுத்துகள் வேண்டும்.","పాస్‌వర్డ్‌లో కనీసం 6 అక్షరాలు ఉండాలి."],
  errTaken: ["An account with this email already exists.","इस ईमेल से खाता पहले से मौजूद है।","இந்த மின்னஞ்சலில் ஏற்கனவே கணக்கு உள்ளது.","ఈ ఇమెయిల్‌తో ఇప్పటికే ఖాతా ఉంది."],
  errCreds: ["Email or password is incorrect.","ईमेल या पासवर्ड ग़लत है।","மின்னஞ்சல் அல்லது கடவுச்சொல் தவறு.","ఇమెయిల్ లేదా పాస్‌వర్డ్ తప్పు."],
  welcome:  ["Welcome, {n}. You are logged in.","स्वागत है, {n}। आप लॉग इन हैं।","வரவேற்கிறோம், {n}. நீங்கள் உள்நுழைந்துள்ளீர்கள்.","స్వాగతం, {n}. మీరు లాగిన్ అయ్యారు."],
  bye:      ["You have been logged out.","आप लॉग आउट हो गए हैं।","நீங்கள் வெளியேறிவிட்டீர்கள்.","మీరు లాగౌట్ అయ్యారు."],
  authNote: ["Accounts are stored only in this browser.","खाते केवल इसी ब्राउज़र में सहेजे जाते हैं।","கணக்குகள் இந்த உலாவியில் மட்டுமே சேமிக்கப்படும்.","ఖాతాలు ఈ బ్రౌజర్‌లో మాత్రమే నిల్వ అవుతాయి."],
  authNoteCloud:["Your account and quiz scores are saved securely online.","आपका खाता और अंक सुरक्षित रूप से ऑनलाइन सहेजे जाते हैं।","உங்கள் கணக்கும் மதிப்பெண்களும் பாதுகாப்பாக இணையத்தில் சேமிக்கப்படும்.","మీ ఖాతా, మార్కులు ఆన్‌లైన్‌లో సురక్షితంగా నిల్వ అవుతాయి."],
  confirmMail:["Account created. Check your email to confirm it, then log in.","खाता बन गया। उसे पुष्ट करने के लिए अपना ईमेल देखें, फिर लॉग इन करें।","கணக்கு உருவாக்கப்பட்டது. உறுதிப்படுத்த உங்கள் மின்னஞ்சலைப் பாருங்கள், பிறகு உள்நுழையுங்கள்.","ఖాతా సృష్టించబడింది. నిర్ధారించడానికి మీ ఇమెయిల్ చూడండి, తరువాత లాగిన్ అవ్వండి."],
  errNet:["Could not reach the server. Try again.","सर्वर से संपर्क नहीं हो सका। फिर प्रयास करें।","சேவையகத்தைத் தொடர்புகொள்ள முடியவில்லை. மீண்டும் முயலுங்கள்.","సర్వర్‌ను చేరుకోలేకపోయాం. మళ్ళీ ప్రయత్నించండి."],
  aboutMaker:["Our team","हमारी टीम","எங்கள் குழு","మా బృందం"],
  teamLead:["Team lead","टीम लीड","குழுத் தலைவர்","టీమ్ లీడ్"],
  aboutSite:["About this site","इस साइट के बारे में","இந்தத் தளம் பற்றி","ఈ సైట్ గురించి"],
  editMaker:["Edit maker details","निर्माता का विवरण बदलें","உருவாக்கியவர் விவரங்களைத் திருத்து","రూపకర్త వివరాలను మార్చండి"],
  loginToEdit:["Log in to edit the maker details.","निर्माता का विवरण बदलने के लिए लॉग इन करें।","உருவாக்கியவர் விவரங்களைத் திருத்த உள்நுழையுங்கள்.","రూపకర్త వివరాలు మార్చడానికి లాగిన్ అవ్వండి."],
  save:     ["Save","सहेजें","சேமி","సేవ్ చేయి"],
  saved:    ["Saved.","सहेज लिया।","சேமிக்கப்பட்டது.","సేవ్ అయింది."],
  fRole:    ["Role","भूमिका","பணி","పాత్ర"],
  fBio:     ["Short bio","संक्षिप्त परिचय","சுருக்கமான அறிமுகம்","సంక్షిప్త పరిచయం"],
  fWeb:     ["Website","वेबसाइट","இணையதளம்","వెబ్‌సైట్"],
  fPhoto:   ["Photo","फ़ोटो","புகைப்படம்","ఫోటో"],
  siteText: ["Pāṭhaka means “reader”. Here you can read retold folios of the Mahābhārata, hear a narrator read them aloud, meet the characters, follow the story on a timeline and test yourself with a quiz. Everything is available in English, Hindi, Tamil and Telugu.","‘पाठक’ का अर्थ है पढ़ने वाला। यहाँ आप महाभारत के पुनःकथित पन्ने पढ़ सकते हैं, वाचक से उन्हें सुन सकते हैं, पात्रों से मिल सकते हैं, कालक्रम पर कथा देख सकते हैं और प्रश्नोत्तरी से स्वयं को परख सकते हैं। सब कुछ अंग्रेज़ी, हिन्दी, तमिल और तेलुगु में उपलब्ध है।","‘பாடகர்’ என்பதன் பொருள் வாசிப்பவர். இங்கே மகாபாரதத்தின் மறுபடியுரைத்த ஏடுகளைப் படிக்கலாம், கதைசொல்லி படிப்பதைக் கேட்கலாம், கதாபாத்திரங்களைச் சந்திக்கலாம், காலவரிசையில் கதையைப் பின்தொடரலாம், வினாடி வினாவில் உங்களைச் சோதிக்கலாம். அனைத்தும் ஆங்கிலம், இந்தி, தமிழ், தெலுங்கில் கிடைக்கும்.","‘పాఠకుడు’ అంటే చదివేవాడు. ఇక్కడ మీరు మహాభారతంలోని పునఃకథిత పత్రాలను చదవవచ్చు, కథకుడు చదువుతుంటే వినవచ్చు, పాత్రలను కలవవచ్చు, కాలక్రమంలో కథను అనుసరించవచ్చు, క్విజ్‌తో మిమ్మల్ని పరీక్షించుకోవచ్చు. అన్నీ ఇంగ్లీష్, హిందీ, తమిళం, తెలుగులో లభిస్తాయి."],
  siteNote: ["The folios are short retellings with a few Sanskrit verses. They are not a scholarly edition, so check a critical edition before you quote.","ये पन्ने कुछ संस्कृत श्लोकों के साथ संक्षिप्त पुनःकथन हैं। ये विद्वत्संस्करण नहीं हैं, इसलिए उद्धरण से पहले समालोचनात्मक संस्करण देखें।","இந்த ஏடுகள் சில சமஸ்கிருத ஸ்லோகங்களுடன் கூடிய சுருக்கமான மறுபடியுரைகள். இவை ஆய்வுப் பதிப்பு அல்ல; மேற்கோள் காட்டுமுன் ஆய்வுப் பதிப்பைச் சரிபாருங்கள்.","ఈ పత్రాలు కొన్ని సంస్కృత శ్లోకాలతో కూడిన సంక్షిప్త పునఃకథనాలు. ఇవి పండిత పరిష్కృత సంచిక కావు; ఉటంకించే ముందు పరిష్కృత ప్రతిని సరిచూడండి."],
  footer:   ["Retellings for reading and listening. Check a critical edition before you cite.","पढ़ने और सुनने के लिए पुनःकथन। उद्धरण से पहले समालोचनात्मक संस्करण देखें।","படிக்கவும் கேட்கவும் மறுபடியுரைகள். மேற்கோளுக்கு முன் ஆய்வுப் பதிப்பைப் பாருங்கள்.","చదవడానికి, వినడానికి పునఃకథనాలు. ఉటంకించే ముందు పరిష్కృత ప్రతిని చూడండి."]
};

/* ---------------------------------------------------------------------
   parva names
   --------------------------------------------------------------------- */
const PARVA = {
  adi:     L4("Ādi Parva|आदि पर्व|ஆதி பர்வம்|ఆది పర్వం"),
  sabha:   L4("Sabhā Parva|सभा पर्व|சபா பர்வம்|సభా పర్వం"),
  vana:    L4("Vana Parva|वन पर्व|வன பர்வம்|వన పర్వం"),
  virata:  L4("Virāṭa Parva|विराट पर्व|விராட பர்வம்|విరాట పర్వం"),
  udyoga:  L4("Udyoga Parva|उद्योग पर्व|உத்யோக பர்வம்|ఉద్యోగ పర్వం"),
  bhishma: L4("Bhīṣma Parva|भीष्म पर्व|பீஷ்ம பர்வம்|భీష్మ పర్వం"),
  sauptika:L4("Sauptika Parva|सौप्तिक पर्व|சௌப்திக பர்வம்|సౌప్తిక పర్వం"),
  shanti:  L4("Śānti Parva|शान्ति पर्व|சாந்தி பர்வம்|శాంతి పర్వం"),
  mahaprasthanika:L4("Mahāprasthānika Parva|महाप्रस्थानिक पर्व|மகாப்பிரஸ்தானிக பர்வம்|మహాప్రస్థానిక పర్వం")
};

/* ---------------------------------------------------------------------
   characters  (names en|hi|ta|te)
   --------------------------------------------------------------------- */
const CHARS = [
 { id:'vyasa', g:'elders', name:L4("Vyasa|व्यास|வியாசர்|వ్యాసుడు"),
   role:["Sage and author of the epic","ऋषि और महाकाव्य के रचयिता","முனிவர், காவியத்தின் ஆசிரியர்","ఋషి, ఇతిహాస రచయిత"],
   bio:["Krishna Dvaipayana Vyasa composed the Mahabharata and also stands within it as grandfather of both the Pandavas and the Kauravas. He arranged the Vedas and, in the tale, fathered Dhritarashtra, Pandu and Vidura at the request of his mother Satyavati.",
        "कृष्ण द्वैपायन व्यास ने महाभारत की रचना की और वे स्वयं इसके पात्र भी हैं—पाण्डवों और कौरवों दोनों के पितामह। उन्होंने वेदों का विभाजन किया और कथा के अनुसार माता सत्यवती के अनुरोध पर धृतराष्ट्र, पाण्डु और विदुर के पिता बने।",
        "கிருஷ்ண துவைபாயன வியாசர் மகாபாரதத்தை இயற்றினார்; அதிலேயே பாண்டவர், கௌரவர் இருவருக்கும் பாட்டனாராகவும் வருகிறார். வேதங்களைப் பகுத்தவர்; கதைப்படி தாய் சத்தியவதியின் வேண்டுகோளால் திருதராஷ்டிரன், பாண்டு, விதுரன் ஆகியோருக்குத் தந்தையானார்.",
        "కృష్ణ ద్వైపాయన వ్యాసుడు మహాభారతాన్ని రచించాడు; అందులోనే పాండవులకు, కౌరవులకు పితామహుడిగా కూడా కనిపిస్తాడు. వేదాలను విభజించాడు; కథ ప్రకారం తల్లి సత్యవతి కోరికపై ధృతరాష్ట్రుడు, పాండు, విదురులకు తండ్రి అయ్యాడు."] },
 { id:'bhishma', g:'elders', name:L4("Bhishma|भीष्म|பீஷ்மர்|భీష్ముడు"),
   role:["Grand-sire of the Kuru house","कुरुवंश के पितामह","குருவம்சத்தின் பிதாமகர்","కురువంశ పితామహుడు"],
   bio:["Born Devavrata, son of King Shantanu and the river Ganga, he vowed lifelong celibacy and renounced the throne so his father could marry Satyavati. He chose the hour of his own death and lay on a bed of arrows until the sun turned north.",
        "राजा शान्तनु और गंगा के पुत्र देवव्रत ने आजीवन ब्रह्मचर्य और राज्यत्याग की प्रतिज्ञा की ताकि उनके पिता सत्यवती से विवाह कर सकें। उन्हें इच्छा-मृत्यु का वरदान था; वे सूर्य के उत्तरायण होने तक शरशय्या पर लेटे रहे।",
        "மன்னன் சந்தனுவுக்கும் கங்கைக்கும் பிறந்த தேவவிரதன், தந்தை சத்தியவதியை மணக்கும்பொருட்டு வாழ்நாள் பிரம்மசர்யமும் அரசைத் துறப்பதும் என சபதம் செய்தான். தன் மரண நேரத்தைத் தானே தேர்ந்தெடுக்கும் வரம் பெற்ற அவன், சூரியன் வடக்கு நோக்கித் திரும்பும் வரை அம்புப் படுக்கையில் கிடந்தான்.",
        "శంతను మహారాజుకు, గంగకు పుట్టిన దేవవ్రతుడు, తండ్రి సత్యవతిని వివాహమాడటానికి వీలుగా జీవితాంతం బ్రహ్మచర్యం, రాజ్యత్యాగం అని ప్రతిజ్ఞ చేశాడు. ఇచ్ఛామరణ వరం ఉన్న అతడు సూర్యుడు ఉత్తరాయణంలోకి వచ్చే వరకు శరపంజరంపై పడుకున్నాడు."] },
 { id:'krishna', g:'pandava', name:L4("Krishna|कृष्ण|கிருஷ்ணன்|కృష్ణుడు"),
   role:["Charioteer, counsellor and friend of the Pandavas","पाण्डवों के सारथी, सलाहकार और मित्र","பாண்டவர்களின் தேரோட்டி, ஆலோசகர், நண்பர்","పాండవుల సారథి, సలహాదారు, మిత్రుడు"],
   bio:["Prince of the Yadavas, he refused to fight and drove Arjuna’s chariot at Kurukshetra. On the eve of battle he spoke the Bhagavad Gita, and before it he carried a final offer of peace to Hastinapura.",
        "यादवों के राजकुमार कृष्ण ने युद्ध न करने का निश्चय किया और कुरुक्षेत्र में अर्जुन के सारथी बने। युद्ध के आरम्भ में उन्होंने भगवद्गीता का उपदेश दिया; उससे पहले वे शान्ति का अन्तिम प्रस्ताव लेकर हस्तिनापुर गए थे।",
        "யாதவ இளவரசரான கிருஷ்ணன் போர் புரிய மறுத்து, குருக்ஷேத்திரத்தில் அர்ஜுனனின் தேரைச் செலுத்தினான். போர் தொடக்கத்தில் பகவத் கீதையை உபதேசித்தான்; அதற்கு முன் அமைதிக்கான இறுதி வேண்டுகோளுடன் ஹஸ்தினாபுரத்துக்குத் தூது சென்றான்.",
        "యాదవ రాకుమారుడైన కృష్ణుడు యుద్ధం చేయనని చెప్పి, కురుక్షేత్రంలో అర్జునుని రథాన్ని నడిపాడు. యుద్ధారంభంలో భగవద్గీతను బోధించాడు; అంతకుముందు శాంతి కోసం చివరి ప్రతిపాదనతో హస్తినాపురానికి రాయబారిగా వెళ్ళాడు."] },
 { id:'arjuna', g:'pandava', name:L4("Arjuna|अर्जुन|அர்ஜுனன்|అర్జునుడు"),
   role:["The peerless archer, third Pandava","अद्वितीय धनुर्धर, तीसरे पाण्डव","ஒப்பற்ற வில்லாளி, மூன்றாம் பாண்டவன்","అద్వితీయ విలుకాడు, మూడవ పాండవుడు"],
   bio:["Son of Kunti and Indra, trained by Drona, he won Draupadi at her swayamvara and gained divine weapons from the gods. Faltering before the battle, he received the Gita from Krishna and took up his bow.",
        "कुन्ती और इन्द्र के पुत्र अर्जुन ने द्रोण से शिक्षा पाई, स्वयंवर में द्रौपदी को जीता और देवताओं से दिव्य अस्त्र प्राप्त किए। युद्ध से पहले डगमगाने पर उन्हें कृष्ण से गीता मिली और उन्होंने फिर गाण्डीव उठाया।",
        "குந்திக்கும் இந்திரனுக்கும் பிறந்த அர்ஜுனன் துரோணரிடம் பயின்று, சுயம்வரத்தில் திரௌபதியை வென்றான்; தேவர்களிடமிருந்து தெய்வீக அஸ்திரங்களைப் பெற்றான். போருக்கு முன் தளர்ந்தபோது கிருஷ்ணனிடம் கீதையைக் கேட்டு மீண்டும் வில்லை ஏந்தினான்.",
        "కుంతికి, ఇంద్రునికి పుట్టిన అర్జునుడు ద్రోణుని వద్ద నేర్చుకొని, స్వయంవరంలో ద్రౌపదిని గెలిచాడు; దేవతల నుండి దివ్యాస్త్రాలు పొందాడు. యుద్ధానికి ముందు తడబడినప్పుడు కృష్ణుని నుండి గీతను విని మళ్ళీ విల్లు చేపట్టాడు."] },
 { id:'yudhishthira', g:'pandava', name:L4("Yudhishthira|युधिष्ठिर|யுதிஷ்டிரன்|యుధిష్ఠిరుడు"),
   role:["Eldest Pandava, king of dharma","ज्येष्ठ पाण्डव, धर्मराज","மூத்த பாண்டவன், தர்மராஜன்","పెద్ద పాండవుడు, ధర్మరాజు"],
   bio:["Son of Kunti and Dharma, he was famed for truthfulness. He lost his kingdom, brothers and wife at dice, yet answered the yaksha’s questions with wisdom and finally refused heaven without the dog who had followed him.",
        "कुन्ती और धर्म के पुत्र युधिष्ठिर अपनी सत्यनिष्ठा के लिए प्रसिद्ध थे। उन्होंने जुए में राज्य, भाई और पत्नी को हार दिया, फिर भी यक्ष के प्रश्नों का ज्ञानपूर्वक उत्तर दिया और अन्त में अपने साथ चले कुत्ते के बिना स्वर्ग जाने से मना कर दिया।",
        "குந்திக்கும் தர்மதேவனுக்கும் பிறந்த யுதிஷ்டிரன் உண்மைக்குப் பெயர் பெற்றவன். சூதில் நாடு, சகோதரர், மனைவி அனைத்தையும் இழந்தாலும், யட்சனின் கேள்விகளுக்கு ஞானத்துடன் பதிலளித்தான்; இறுதியில் தன்னைத் தொடர்ந்து வந்த நாயை விட்டுவிட்டு சொர்க்கம் புக மறுத்தான்.",
        "కుంతికి, ధర్ముని కి పుట్టిన యుధిష్ఠిరుడు సత్యవచనానికి పేరుగాంచాడు. జూదంలో రాజ్యం, సోదరులు, భార్యను కోల్పోయినా, యక్షుని ప్రశ్నలకు జ్ఞానంతో సమాధానమిచ్చాడు; చివరికి తనను అనుసరించిన కుక్కను విడిచి స్వర్గానికి వెళ్ళనన్నాడు."] },
 { id:'bhima', g:'pandava', name:L4("Bhima|भीम|பீமன்|భీముడు"),
   role:["Second Pandava, the mighty wrestler","दूसरे पाण्डव, महाबली","இரண்டாம் பாண்டவன், மாபெரும் வீரன்","రెండవ పాండవుడు, మహాబలుడు"],
   bio:["Son of Kunti and the wind god Vayu, he had the strength of ten thousand elephants. He killed Hidimba, Baka and Kichaka, and fulfilled his oath by slaying Duryodhana with a mace.",
        "कुन्ती और वायुदेव के पुत्र भीम में दस हज़ार हाथियों का बल था। उन्होंने हिडिम्ब, बकासुर और कीचक का वध किया और गदा-युद्ध में दुर्योधन को मारकर अपनी प्रतिज्ञा पूरी की।",
        "குந்திக்கும் வாயுதேவனுக்கும் பிறந்த பீமனுக்குப் பத்தாயிரம் யானை பலம் இருந்தது. இடும்பன், பகாசுரன், கீசகன் ஆகியோரைக் கொன்றான்; கதைப்போரில் துரியோதனனை வீழ்த்தித் தன் சபதத்தை நிறைவேற்றினான்.",
        "కుంతికి, వాయుదేవునికి పుట్టిన భీమునికి పదివేల ఏనుగుల బలం ఉండేది. హిడింబుడు, బకుడు, కీచకుడిని సంహరించాడు; గదాయుద్ధంలో దుర్యోధనుని చంపి తన ప్రతిజ్ఞ నెరవేర్చాడు."] },
 { id:'draupadi', g:'pandava', name:L4("Draupadi|द्रौपदी|திரௌபதி|ద్రౌపది"),
   role:["Princess of Panchala, queen of the Pandavas","पांचाल की राजकुमारी, पाण्डवों की रानी","பாஞ்சால இளவரசி, பாண்டவர்களின் அரசி","పాంచాల రాకుమారి, పాండవుల రాణి"],
   bio:["Born from the sacrificial fire of King Drupada, she married the five Pandavas. Dragged into the assembly after the dice game, she questioned the elders on dharma, and her vow shaped the war.",
        "राजा द्रुपद के यज्ञ-कुण्ड से उत्पन्न द्रौपदी का विवाह पाँचों पाण्डवों से हुआ। जुए के बाद सभा में घसीटे जाने पर उन्होंने बड़ों से धर्म पर प्रश्न किया; उनकी प्रतिज्ञा ने युद्ध की दिशा तय की।",
        "துருபத மன்னனின் யாகத் தீயில் பிறந்த திரௌபதி ஐந்து பாண்டவர்களை மணந்தாள். சூதுக்குப் பின் சபைக்கு இழுத்து வரப்பட்டபோது பெரியோரிடம் தர்மம் குறித்துக் கேள்வி எழுப்பினாள்; அவளது சபதம் போரின் போக்கை வடிவமைத்தது.",
        "ద్రుపద మహారాజు యజ్ఞాగ్ని నుండి జన్మించిన ద్రౌపది ఐదుగురు పాండవులను వివాహమాడింది. జూదం తరువాత సభలోకి ఈడ్చుకు రాబడినప్పుడు పెద్దలను ధర్మం గురించి ప్రశ్నించింది; ఆమె ప్రతిజ్ఞ యుద్ధ గమనాన్ని మలిచింది."] },
 { id:'kunti', g:'pandava', name:L4("Kunti|कुन्ती|குந்தி|కుంతి"),
   role:["Mother of the three elder Pandavas","तीन ज्येष्ठ पाण्डवों की माता","மூன்று மூத்த பாண்டவர்களின் தாய்","ముగ్గురు పెద్ద పాండవుల తల్లి"],
   bio:["She received a mantra from the sage Durvasa that could summon any god to give her a son. She bore Karna secretly, then Yudhishthira, Bhima and Arjuna, and raised all five Pandavas through exile.",
        "ऋषि दुर्वासा से उन्हें ऐसा मन्त्र मिला जिससे किसी भी देवता को बुलाकर पुत्र पाया जा सकता था। उन्होंने गुप्त रूप से कर्ण को जन्म दिया, फिर युधिष्ठिर, भीम और अर्जुन को, और वनवास में पाँचों पाण्डवों को पाला।",
        "துர்வாச முனிவரிடமிருந்து எந்தத் தெய்வத்தையும் அழைத்து மகனைப் பெறும் மந்திரத்தைப் பெற்றாள். கர்ணனை ரகசியமாகப் பெற்றாள்; பின் யுதிஷ்டிரன், பீமன், அர்ஜுனன்; வனவாசத்தில் ஐவரையும் வளர்த்தாள்.",
        "దుర్వాస మహర్షి నుండి ఏ దేవుడినైనా పిలిచి కుమారుని పొందగల మంత్రాన్ని పొందింది. కర్ణుని రహస్యంగా కన్నది; తరువాత యుధిష్ఠిరుడు, భీముడు, అర్జునులను; వనవాసంలో ఐదుగురినీ పెంచింది."] },
 { id:'karna', g:'kaurava', name:L4("Karna|कर्ण|கர்ணன்|కర్ణుడు"),
   role:["Generous warrior, king of Anga","दानवीर योद्धा, अंगराज","கொடை வீரன், அங்க தேசத்து அரசன்","దానశూరుడైన యోధుడు, అంగరాజు"],
   bio:["Born to Kunti before her marriage and raised by a charioteer, he was crowned king of Anga by Duryodhana, whose friendship he never abandoned. He gave away his armour to Indra and fell to Arjuna on the seventeenth day.",
        "कुन्ती के विवाह से पहले जन्मे और सूत के घर पले कर्ण को दुर्योधन ने अंग का राजा बनाया; उन्होंने उसकी मित्रता कभी नहीं छोड़ी। उन्होंने इन्द्र को अपना कवच दान कर दिया और सत्रहवें दिन अर्जुन के हाथों वीरगति पाई।",
        "குந்திக்குத் திருமணத்துக்கு முன் பிறந்து, தேரோட்டியின் வீட்டில் வளர்ந்த கர்ணனை துரியோதனன் அங்க நாட்டு அரசனாக்கினான்; அந்த நட்பை அவன் ஒருபோதும் கைவிடவில்லை. இந்திரனுக்குத் தன் கவசத்தைக் கொடுத்தான்; பதினேழாம் நாள் அர்ஜுனனால் வீழ்ந்தான்.",
        "కుంతికి వివాహానికి ముందు పుట్టి, సారథి ఇంట పెరిగిన కర్ణుని దుర్యోధనుడు అంగరాజును చేశాడు; ఆ స్నేహాన్ని అతడు ఎన్నడూ విడువలేదు. ఇంద్రునికి తన కవచాన్ని దానం చేశాడు; పదిహేడవ రోజున అర్జునుని చేతిలో పడిపోయాడు."] },
 { id:'duryodhana', g:'kaurava', name:L4("Duryodhana|दुर्योधन|துரியோதனன்|దుర్యోధనుడు"),
   role:["Eldest Kaurava, prince of Hastinapura","ज्येष्ठ कौरव, हस्तिनापुर के राजकुमार","மூத்த கௌரவன், ஹஸ்தினாபுர இளவரசன்","పెద్ద కౌరవుడు, హస్తినాపుర రాకుమారుడు"],
   bio:["Eldest son of Dhritarashtra and Gandhari, he could not bear the Pandavas’ rise and refused to give them even five villages. He fell at the end of the eighteenth day, struck down by Bhima.",
        "धृतराष्ट्र और गान्धारी के ज्येष्ठ पुत्र दुर्योधन पाण्डवों का उत्थान सह न सके और उन्हें पाँच गाँव देने से भी इनकार कर दिया। अठारहवें दिन के अन्त में भीम के प्रहार से उनका पतन हुआ।",
        "திருதராஷ்டிரன், காந்தாரி ஆகியோரின் மூத்த மகன் துரியோதனன், பாண்டவர்களின் உயர்வைப் பொறுக்க முடியாமல் ஐந்து கிராமங்களைக் கூடக் கொடுக்க மறுத்தான். பதினெட்டாம் நாள் முடிவில் பீமனால் வீழ்த்தப்பட்டான்.",
        "ధృతరాష్ట్రుడు, గాంధారి పెద్ద కుమారుడు దుర్యోధనుడు పాండవుల ఎదుగుదలను సహించలేక ఐదు గ్రామాలైనా ఇవ్వనన్నాడు. పద్దెనిమిదవ రోజు చివర భీముని చేతిలో నేలకూలాడు."] },
 { id:'gandhari', g:'kaurava', name:L4("Gandhari|गान्धारी|காந்தாரி|గాంధారి"),
   role:["Queen of Hastinapura, mother of the hundred Kauravas","हस्तिनापुर की रानी, सौ कौरवों की माता","ஹஸ்தினாபுர அரசி, நூறு கௌரவர்களின் தாய்","హస్తినాపుర రాణి, నూరుగురు కౌరవుల తల్లి"],
   bio:["Princess of Gandhara, she bound a cloth over her eyes for life when she learned her husband Dhritarashtra was blind. She grieved for her sons, and at war’s end she spoke a curse upon Krishna.",
        "गान्धार की राजकुमारी गान्धारी ने जब जाना कि पति धृतराष्ट्र अन्धे हैं, तो जीवन भर के लिए अपनी आँखों पर पट्टी बाँध ली। पुत्रों के शोक में उन्होंने युद्ध के अन्त में कृष्ण को शाप दिया।",
        "காந்தார நாட்டு இளவரசி காந்தாரி, கணவன் திருதராஷ்டிரன் பார்வையற்றவன் என அறிந்ததும் வாழ்நாள் முழுவதும் தன் கண்களைத் துணியால் கட்டிக்கொண்டாள். மகன்களை இழந்த துயரில் போர் முடிவில் கிருஷ்ணனுக்குச் சாபமிட்டாள்.",
        "గాంధార రాకుమారి గాంధారి, భర్త ధృతరాష్ట్రుడు అంధుడని తెలిసి జీవితాంతం తన కళ్ళకు గంతలు కట్టుకుంది. కుమారులను కోల్పోయిన దుఃఖంతో యుద్ధం ముగిశాక కృష్ణునికి శాపమిచ్చింది."] },
 { id:'drona', g:'kaurava', name:L4("Drona|द्रोण|துரோணர்|ద్రోణుడు"),
   role:["Teacher of the Kuru princes","कुरु राजकुमारों के गुरु","குரு இளவரசர்களின் ஆசான்","కురు రాకుమారుల గురువు"],
   bio:["A brahmin master of archery, he taught both Pandavas and Kauravas, and favoured Arjuna as his finest pupil. He led the Kaurava army after Bhishma and fell on the fifteenth day.",
        "धनुर्विद्या के आचार्य ब्राह्मण द्रोण ने पाण्डवों और कौरवों दोनों को सिखाया और अर्जुन को अपना सर्वश्रेष्ठ शिष्य माना। भीष्म के बाद उन्होंने कौरव सेना का नेतृत्व किया और पन्द्रहवें दिन गिरे।",
        "வில்வித்தையில் தேர்ந்த அந்தண ஆசானான துரோணர் பாண்டவர், கௌரவர் இருவருக்கும் கற்பித்தார்; அர்ஜுனனைச் சிறந்த சீடனாகக் கருதினார். பீஷ்மருக்குப் பின் கௌரவ சேனையை நடத்தி பதினைந்தாம் நாள் வீழ்ந்தார்.",
        "విలువిద్యలో నిష్ణాతుడైన బ్రాహ్మణ గురువు ద్రోణుడు పాండవులకు, కౌరవులకు ఇద్దరికీ నేర్పాడు; అర్జునుని ఉత్తమ శిష్యునిగా భావించాడు. భీష్ముని తరువాత కౌరవ సేనను నడిపి పదిహేనవ రోజున పడిపోయాడు."] }
];
// small fix of spacing typo in one Telugu string
CHARS.find(c=>c.id==='yudhishthira').bio[3] = CHARS.find(c=>c.id==='yudhishthira').bio[3].replace('ధర్ముని కి','ధర్ముని');


/* =====================================================================
   ARTWORK — drawn in code, no downloads. To use your own paintings or
   photos instead, add entries here (character id), e.g.  arjuna:'img/arjuna.jpg'
   ===================================================================== */
const IMAGES = {};
const EM = {
 bow:'<path d="M7 3Q21 12 7 21Z" fill="none"/><path d="M3 12H20M17 9l3 3-3 3" fill="none"/>',
 mace:'<circle cx="12" cy="7" r="4.5"/><path d="M10.8 11h2.4v10h-2.4z"/>',
 flute:'<path d="M3 19L20 5" stroke-width="3" fill="none"/><circle cx="10" cy="13.5" r=".9"/><circle cx="13" cy="11" r=".9"/><circle cx="16" cy="8.5" r=".9"/>',
 wheel:'<circle cx="12" cy="12" r="8.5" fill="none"/><circle cx="12" cy="12" r="2"/><path d="M12 3.5v17M3.5 12h17M6 6l12 12M18 6L6 18" fill="none"/>',
 fire:'<path d="M12 2C14 7 19 9 19 15a7 7 0 0 1-14 0c0-4 3-6 4-9 1 1 1.500 2 2.500 3C12.500 7 12 4 12 2z"/>',
 sun:'<circle cx="12" cy="12" r="4.5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2" fill="none"/>',
 scroll:'<path d="M6 4h12v15a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2z"/><path d="M9 9h6M9 13h6M9 17h4" fill="none"/>',
 arrows:'<path d="M3 21L21 3M3 14L14 3M10 21L21 10" fill="none"/><path d="M21 3l-5 1 4 4zM14 3l-4 0 3 3zM21 10l0 4-3-3z"/>',
 pot:'<path d="M8 4h8M9 4C4 9 5 18 12 21c7-3 8-12 3-17z"/>',
 lotus:'<path d="M12 4C15 8 15 13 12 18 9 13 9 8 12 4zM4 9c4 0 7 3 8 9-5-1-8-4-8-9zM20 9c-4 0-7 3-8 9 5-1 8-4 8-9z"/>',
 shield:'<path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z"/><circle cx="12" cy="11" r="3" fill="#2b1b0f"/>',
 dice:'<rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="9" cy="9" r="1.300" fill="#2b1b0f"/><circle cx="15" cy="15" r="1.300" fill="#2b1b0f"/><circle cx="12" cy="12" r="1.300" fill="#2b1b0f"/>',
 crown:'<path d="M4 18l-1-10 5 4 4-7 4 7 5-4-1 10z"/>',
 palace:'<path d="M3 21V12h4v9M17 21v-9h4v9M7 21V10c0-4 2-6 5-8 3 2 5 4 5 8v11z"/><path d="M10 21v-5a2 2 0 0 1 4 0v5" fill="none"/>',
 tree:'<path d="M11 21v-8h2v8z"/><circle cx="12" cy="9" r="6"/>',
 chariot:'<path d="M3 8h13v7H3zM16 8l5-3" fill="none"/><circle cx="9" cy="17" r="4"/><path d="M9 13v8M5 17h8" fill="none"/>',
 waves:'<path d="M2 10q3-3 5 0t5 0 5 0 5 0M2 15q3-3 5 0t5 0 5 0 5 0" fill="none"/>',
 mountain:'<path d="M2 21l7-13 4 6 3-4 6 11z"/>',
 swords:'<path d="M5 3l14 14M19 3L5 17M3 19l3 2M21 19l-3 2" fill="none" stroke-width="2"/>'
};
const emblem = (k,x,y,s) => `<g transform="translate(${x} ${y}) scale(${s})" fill="#e8c973" stroke="#2b1b0f" stroke-width="1.300" stroke-linejoin="round" stroke-linecap="round">${EM[k]}</g>`;
const GRP = { pandava:['#5d78b8','#1f2d57'], kaurava:['#c2583f','#5a160d'], elders:['#e2b45a','#7a4f10'] };
// sk skin, cl cloth, h hair style, hc hair colour, b beard, em emblem, x extras
const ART = {
 vyasa:{sk:'#c98f58',cl:'#e9a23b',h:'jata',hc:'#3a2a1c',b:1,em:'scroll'},
 bhishma:{sk:'#d6a06a',cl:'#f1ece0',h:'cap',hc:'#ece8de',b:1,em:'arrows'},
 krishna:{sk:'#6f8fd0',cl:'#f2c230',h:'crown',hc:'#1c1a2a',x:'feather',em:'flute'},
 arjuna:{sk:'#c98f58',cl:'#2c3e6d',h:'crown',hc:'#2b1b0f',em:'bow'},
 yudhishthira:{sk:'#d6a06a',cl:'#f4efe2',h:'crown',hc:'#2b1b0f',x:'tilak',em:'wheel'},
 bhima:{sk:'#b57a48',cl:'#8c2a1b',h:'crown',hc:'#2b1b0f',em:'mace'},
 draupadi:{sk:'#c98f58',cl:'#a3203a',h:'long',hc:'#1c1208',x:'tilak',em:'fire'},
 kunti:{sk:'#d6a06a',cl:'#e07a2b',h:'veil',hc:'#f4efe2',em:'sun'},
 karna:{sk:'#c98f58',cl:'#d9a02c',h:'crown',hc:'#2b1b0f',em:'shield'},
 duryodhana:{sk:'#b57a48',cl:'#6a1d12',h:'crown',hc:'#2b1b0f',em:'dice'},
 gandhari:{sk:'#d6a06a',cl:'#6b3a7a',h:'veil',hc:'#2b1b0f',x:'blind',em:'lotus'},
 drona:{sk:'#d6a06a',cl:'#f1ece0',h:'knot',hc:'#ece8de',b:1,em:'pot'}
};

/* =====================================================================
   NEW CHARACTERS — more Mahabharata figures and the Ramayana cast.
   epic:'mb'|'ra'. Texts that are a single string fall back to English
   when a Hindi / Tamil / Telugu version is not provided (see tx()).
   ===================================================================== */
Object.assign(GRP, {
  others:['#7d9a9a','#2b4546'],
  ayodhya:['#e0a23a','#7a3a10'],
  lanka:['#8a3a52','#2a0f1c'],
  allies:['#6fa070','#27452e']
});
Object.assign(ART, {
  vidura:{sk:'#c98f58',cl:'#f1ece0',h:'knot',hc:'#3a2a1c',b:1,em:'scroll'},
  ghatotkacha:{sk:'#8a6a4a',cl:'#4a2a1c',h:'crown',hc:'#1c1208',em:'mace'},
  ekalavya:{sk:'#a8703f',cl:'#4b5a2a',h:'knot',hc:'#1c1208',em:'bow'},
  ulupi:{sk:'#c98f58',cl:'#2e9a8a',h:'long',hc:'#1c1208',x:'tilak',em:'waves'},
  barbarika:{sk:'#c98f58',cl:'#8c2a1b',h:'crown',hc:'#2b1b0f',em:'arrows'},
  shikhandi:{sk:'#c98f58',cl:'#b04a7a',h:'crown',hc:'#2b1b0f',em:'swords'},
  rama:{sk:'#6f9fd0',cl:'#f2c230',h:'crown',hc:'#1c1a2a',x:'tilak',em:'bow'},
  sita:{sk:'#d6a06a',cl:'#2e8a5a',h:'long',hc:'#1c1208',x:'tilak',em:'lotus'},
  lakshmana:{sk:'#d6a06a',cl:'#3f8f6a',h:'crown',hc:'#2b1b0f',em:'arrows'},
  hanuman:{sk:'#d98a3a',cl:'#e07a2b',h:'crown',hc:'#8c4a1b',em:'mountain'},
  ravana:{sk:'#5a4a6a',cl:'#6a1d12',h:'crown',hc:'#1c1208',b:1,x:'heads',em:'swords'},
  bharata:{sk:'#c98f58',cl:'#e0b04a',h:'jata',hc:'#3a2a1c',em:'palace'},
  mandodari:{sk:'#d6a06a',cl:'#6b3a7a',h:'veil',hc:'#2b1b0f',em:'lotus'},
  trijata:{sk:'#c98f58',cl:'#8a5e16',h:'veil',hc:'#ece8de',em:'sun'},
  jatayu:{sk:'#8a5a3a',cl:'#c9a46a',h:'none',hc:'#5a3b22',x:'beak',em:'shield'},
  shabari:{sk:'#a8703f',cl:'#e9a23b',h:'knot',hc:'#ece8de',em:'pot'},
  ahalya:{sk:'#d6a06a',cl:'#e9e0c8',h:'long',hc:'#1c1208',em:'fire'},
  vibhishana:{sk:'#6a5a7a',cl:'#2c3e6d',h:'crown',hc:'#1c1208',em:'scroll'}
});
CHARS.forEach(c => { if(!c.epic) c.epic = 'mb'; });
CHARS.push(
 { id:'vidura', epic:'mb', g:'elders', name:L4("Vidura|विदुर|விதுரன்|విదురుడు"),
   role:["Wise minister and half-brother of the kings"],
   bio:["Vidura was the royal adviser of Hastinapura and the half-brother of Dhritarashtra and Pandu. He was born to a palace maid, so he could never become king, but he was famous for his honesty and wisdom. He spoke the truth even when powerful people did not want to hear it."],
   imp:["He secretly warned the Pandavas about the plot to burn them in the house of lac, and begged Dhritarashtra to stop the dice game and avoid war. His wise advice is collected as ‘Vidura Niti’, a guide to good living and good rule."] },
 { id:'ghatotkacha', epic:'mb', g:'pandava', name:L4("Ghatotkacha|घटोत्कच|கடோத்கசன்|ఘటోత్కచుడు"),
   role:["Giant warrior, son of Bhima"],
   bio:["Ghatotkacha was the son of Bhima and Hidimbi, a rakshasi (a forest-dwelling being) who lived in the woods. He was huge, very strong and could use magic. When his father’s family called him, he came to fight for the Pandavas at Kurukshetra."],
   imp:["On the fourteenth night of the war he fought so fiercely that Karna had to use the divine spear he had been saving to kill Arjuna. By giving his life, Ghatotkacha saved Arjuna."] },
 { id:'ekalavya', epic:'mb', g:'others', name:L4("Ekalavya|एकलव्य|ஏகலைவன்|ఏకలవ్యుడు"),
   role:["Self-taught archer, prince of the Nishadas"],
   bio:["Ekalavya was a young prince of a forest tribe who longed to learn archery from the great teacher Drona. Drona refused, because he taught only the princes of the Kuru family. Ekalavya made a clay statue of Drona and practised before it every day until he became a superb archer."],
   imp:["When Drona saw his skill, he asked for Ekalavya’s right thumb as a teacher’s fee, so that Arjuna would remain the best archer in the world. Ekalavya gave it without protest. His story is remembered for his devotion and still makes people ask whether the choice was fair."] },
 { id:'ulupi', epic:'mb', g:'pandava', name:L4("Ulupi|उलूपी|உலூபி|ఉలూపి"),
   role:["Naga princess and wife of Arjuna"],
   bio:["Ulupi was a princess of the Nagas, the serpent-people who lived beneath the waters of the Ganga. While Arjuna was in exile, she saw him bathing in the river and fell in love with him. They married and had a son named Iravan."],
   imp:["She gave Arjuna a boon that kept him safe in water. Years later, when Arjuna fell in a fight with his own son Babruvahana, Ulupi brought him back to life with a magical jewel. She shows the epic’s reach beyond the human world."] },
 { id:'barbarika', epic:'mb', g:'others', name:L4("Barbarika|बर्बरीक|பர்பரீகன்|బర్బరీకుడు"),
   role:["Young warrior with three magic arrows, grandson of Bhima"],
   bio:["In regional folk retellings, Barbarika was the son of Ghatotkacha and so Bhima’s grandson. He owned three magic arrows that could finish any war alone. He had promised his mother that he would always fight for whichever side was losing."],
   imp:["Krishna saw that this promise would make the war swing back and forth for ever. To prevent it, he asked Barbarika for his head as a gift, and Barbarika gave it. Today he is worshipped as Khatu Shyam in Rajasthan."] },
 { id:'shikhandi', epic:'mb', g:'pandava', name:L4("Shikhandi|शिखण्डी|சிகண்டி|శిఖండి"),
   role:["Warrior of Panchala, child of King Drupada"],
   bio:["Shikhandi was born as a daughter of King Drupada of Panchala but was raised as a prince and grew up to live as a man and a warrior. In a past life, Shikhandi had been the princess Amba, who had a deep quarrel with Bhishma."],
   imp:["Bhishma had vowed never to fight anyone who had been born a woman. On the tenth day of the war Arjuna shot from behind Shikhandi, Bhishma put down his weapons, and he fell on his bed of arrows. This turned the course of the war."] },

 { id:'rama', epic:'ra', g:'ayodhya', name:L4("Lord Rama|भगवान राम|ராமர்|శ్రీరాముడు"),
   role:["Prince of Ayodhya and hero of the Ramayana"],
   bio:["Rama was the eldest son of King Dasharatha of Ayodhya and is regarded as an avatar of the god Vishnu. People remember him as the ideal son, husband, brother and king, who always kept his word."],
   imp:["He accepted fourteen years in the forest to keep his father’s promise, then defeated the demon-king Ravana to rescue Sita. His rule, called Rama Rajya, stands for fair and kind government."] },
 { id:'sita', epic:'ra', g:'ayodhya', name:L4("Goddess Sita|देवी सीता|சீதை|సీతాదేవి"),
   role:["Princess of Mithila and wife of Rama"],
   bio:["Sita was the daughter of King Janaka of Mithila, who found her in a furrow of the earth while ploughing a field. She married Rama and chose to follow him into the forest rather than stay in the comfort of the palace."],
   imp:["Her courage, patience and loyalty while held captive in Lanka made her a symbol of strength and dignity. Ravana could not make her give in, despite threats and promises."] },
 { id:'lakshmana', epic:'ra', g:'ayodhya', name:L4("Lakshmana|लक्ष्मण|லட்சுமணன்|లక్ష్మణుడు"),
   role:["Rama’s devoted younger brother"],
   bio:["Lakshmana was the son of Dasharatha and Queen Sumitra, and he was always at Rama’s side. When Rama was exiled, Lakshmana gave up his own comfortable life to serve his brother in the forest."],
   imp:["He guarded Rama and Sita through the whole exile and fought in the war in Lanka, where he killed Ravana’s powerful son Indrajit. He is the model of loyal brotherhood."] },
 { id:'hanuman', epic:'ra', g:'allies', name:L4("Hanuman|हनुमान|அனுமன்|హనుమంతుడు"),
   role:["Mighty Vanara devotee of Rama"],
   bio:["Hanuman was a powerful monkey-warrior (a Vanara) and the son of the wind god Vayu. He was clever, very strong and able to change his size. When he met Rama, he became his greatest devotee."],
   imp:["He leapt across the ocean, found Sita in Lanka and carried Rama’s message to her. In the war he brought a whole mountain of healing herbs to save the wounded Lakshmana. He stands for devotion, courage and humility."] },
 { id:'ravana', epic:'ra', g:'lanka', name:L4("Ravana|रावण|ராவணன்|రావణుడు"),
   role:["Ten-headed king of Lanka"],
   bio:["Ravana was the mighty king of Lanka. He was a learned scholar and a devotee of Lord Shiva, but pride and desire led him to do wrong. Tradition shows him with ten heads."],
   imp:["His kidnapping of Sita is the event that drives the whole story. His fall teaches that great power and learning cannot protect someone who goes against dharma."] },
 { id:'bharata', epic:'ra', g:'ayodhya', name:L4("Bharata|भरत|பரதன்|భరతుడు"),
   role:["Rama’s younger brother who ruled in his name"],
   bio:["Bharata was the son of Dasharatha and Queen Kaikeyi. His mother wanted him to be king, but Bharata refused the throne because he believed it belonged to Rama."],
   imp:["He placed Rama’s sandals on the throne and ruled as Rama’s servant for fourteen years, living simply outside the city. He is remembered for loyalty and selflessness."] },
 { id:'mandodari', epic:'ra', g:'lanka', name:L4("Mandodari|मन्दोदरी|மண்டோதரி|మండోదరి"),
   role:["Queen of Lanka and wife of Ravana"],
   bio:["Mandodari was Ravana’s chief queen, known for her wisdom and goodness. Tradition calls her the daughter of Maya, the heavenly architect."],
   imp:["She repeatedly advised Ravana to return Sita and make peace with Rama, warning him of the coming disaster. He did not listen. She is remembered among the five virtuous women (Panchakanya)."] },
 { id:'trijata', epic:'ra', g:'lanka', name:L4("Trijata|त्रिजटा|த்ரிஜடை|త్రిజట"),
   role:["Kind rakshasi who guarded Sita"],
   bio:["Trijata was a rakshasi (a demoness) who was one of the guards watching over Sita in the Ashoka garden of Lanka. Unlike the others, she treated Sita with kindness."],
   imp:["She told the other guards about a dream in which Ravana was destroyed and Rama won. Her words calmed the guards and gave Sita hope. She shows that goodness can be found even on the enemy’s side."] },
 { id:'jatayu', epic:'ra', g:'allies', name:L4("Jatayu|जटायु|ஜடாயு|జటాయువు"),
   role:["Noble vulture king"],
   bio:["Jatayu was a giant vulture and an old friend of King Dasharatha. He lived in the forest where Rama, Sita and Lakshmana were staying, and he promised to look after Sita."],
   imp:["When Ravana carried Sita away through the sky, old Jatayu bravely attacked him. He was badly wounded but lived long enough to tell Rama where Ravana had gone. Rama performed his funeral rites like a son."] },
 { id:'shabari', epic:'ra', g:'allies', name:L4("Shabari|शबरी|சபரி|శబరి"),
   role:["Elderly forest devotee of Rama"],
   bio:["Shabari was an elderly woman of the forest who lived in a sage’s hermitage. She spent many years waiting for the day Rama would visit her."],
   imp:["When Rama finally came, she offered him wild berries, tasting each one first to make sure it was sweet. Rama accepted them lovingly. Her story shows that sincere devotion matters more than rank or wealth."] },
 { id:'ahalya', epic:'ra', g:'allies', name:L4("Ahalya|अहल्या|அகல்யை|అహల్య"),
   role:["Wife of Sage Gautama, freed from a curse"],
   bio:["Ahalya was the wife of the sage Gautama. In the traditional story, she was cursed to live unseen in the forest, doing penance, for a very long time. Some tellings say she was turned to stone."],
   imp:["When Rama reached the hermitage on his way to Mithila, his presence freed her from the curse and she was reunited with her husband. She is honoured among the five women (Panchakanya) remembered for their virtue."] },
 { id:'vibhishana', epic:'ra', g:'lanka', name:L4("Vibhishana|विभीषण|விபீஷணன்|విభీషణుడు"),
   role:["Ravana’s righteous younger brother"],
   bio:["Vibhishana was Ravana’s younger brother, but unlike Ravana he was gentle and devoted to dharma. He pleaded with Ravana to return Sita."],
   imp:["When Ravana would not listen, Vibhishana left Lanka and joined Rama. His knowledge of Lanka helped Rama win the war, and Rama later crowned him king of Lanka."] }
);
function portraitSVG(c){
  const a=ART[c.id], g=GRP[c.g], id='pg'+c.id; let s='';
  s+=`<svg viewBox="0 0 100 100" aria-hidden="true"><defs><radialGradient id="${id}" cx=".5" cy=".35" r=".8"><stop offset="0" stop-color="${g[0]}"/><stop offset="1" stop-color="${g[1]}"/></radialGradient></defs><rect width="100" height="100" fill="url(#${id})"/>`;
  s+=`<circle cx="50" cy="40" r="30" fill="#ffffff" opacity=".12"/>`;
  if(a.h==='long') s+=`<path d="M32 44C28 70 30 88 38 100H62C70 88 72 70 68 44Z" fill="${a.hc}"/>`;
  s+=`<path d="M14 100C14 74 34 66 50 66S86 74 86 100Z" fill="${a.cl}" stroke="#2b1b0f" stroke-width="1.200"/>`;
  s+=`<path d="M40 64h20l-3 8H43z" fill="#e8c973" opacity=".85"/><rect x="44" y="55" width="12" height="12" fill="${a.sk}"/>`;
  if(a.x==='heads') s+=`<ellipse cx="33" cy="44" rx="9" ry="12" fill="${a.sk}" stroke="#2b1b0f" stroke-width="1"/><ellipse cx="67" cy="44" rx="9" ry="12" fill="${a.sk}" stroke="#2b1b0f" stroke-width="1"/><path d="M26 36l2-8 4 5 3-6 3 6 2-5 2 8z" fill="#e8c973"/><path d="M58 36l2-8 4 5 3-6 3 6 2-5 2 8z" fill="#e8c973"/>`;
  s+=`<ellipse cx="50" cy="45" rx="14" ry="16" fill="${a.sk}" stroke="#2b1b0f" stroke-width="1.200"/>`;
  if(a.b) s+=`<path d="M36 48C38 68 62 68 64 48C58 58 42 58 36 48Z" fill="${a.hc}"/>`;
  if(a.h==='jata'||a.h==='cap'||a.h==='knot') s+=`<path d="M35 44C33 24 67 24 65 44C60 35 40 35 35 44Z" fill="${a.hc}"/>`;
  if(a.h==='jata'||a.h==='knot') s+=`<circle cx="50" cy="24" r="7" fill="${a.hc}"/>`;
  if(a.h==='long') s+=`<path d="M35 46C33 24 67 24 65 46C60 36 40 36 35 46Z" fill="${a.hc}"/><path d="M42 31l8-6 8 6z" fill="#e8c973"/>`;
  if(a.h==='veil') s+=`<path d="M33 48C30 22 70 22 67 48L72 76H28Z" fill="${a.cl}" stroke="#2b1b0f" stroke-width="1.200"/><ellipse cx="50" cy="46" rx="14" ry="15" fill="${a.sk}"/>`;
  if(a.h==='crown'){ s+=`<path d="M35 40C34 28 66 28 65 40C60 34 40 34 35 40Z" fill="${a.hc}"/><path d="M36 36l1-12 6 7 7-11 7 11 6-7 1 12z" fill="#e8c973" stroke="#2b1b0f" stroke-width="1.200"/>`; }
  if(a.x==='feather') s+=`<path d="M50 24C46 14 52 8 58 6C56 14 56 20 53 26Z" fill="#2e9a8a" stroke="#2b1b0f" stroke-width=".8"/><circle cx="56" cy="11" r="2" fill="#2c3e6d"/>`;
  if(a.x==='tilak') s+=`<circle cx="50" cy="39" r="1.800" fill="#c02a1b"/>`;
  if(a.x==='beak') s+=`<path d="M38 38C40 22 60 22 62 38C56 31 44 31 38 38Z" fill="${a.hc}"/><path d="M45 49L50 63L55 49Z" fill="#e8a02a" stroke="#2b1b0f" stroke-width="1"/>`;
  if(a.x==='blind') s+=`<rect x="35" y="41" width="30" height="8" fill="${a.cl}" stroke="#2b1b0f" stroke-width="1"/>`;
  else s+=`<circle cx="44.500" cy="46" r="1.500" fill="#2b1b0f"/><circle cx="55.500" cy="46" r="1.500" fill="#2b1b0f"/>`;
  s+=`<path d="M46 54q4 2.500 8 0" stroke="#5a1d12" stroke-width="1.200" fill="none"/>`;
  s+=`<circle cx="76" cy="80" r="15" fill="#2b1b0f" opacity=".55"/>`+emblem(a.em,62,66,1.200);
  return s+'</svg>';
}
const artImg = (key,alt) => `<img src="${esc(IMAGES[key])}" alt="${esc(alt||'')}" loading="lazy">`;
const portrait = c => IMAGES[c.id] ? artImg(c.id,'') : portraitSVG(c);

const NM = {};                      // name map used by the quiz
CHARS.forEach(c => NM[c.id] = c.name);
Object.assign(NM, {
  valmiki:L4("Valmiki|वाल्मीकि|வால்மீகி|వాల్మీకి"),
  kalidasa:L4("Kalidasa|कालिदास|காளிதாசர்|కాళిదాసు"),
  tulsidas:L4("Tulsidas|तुलसीदास|துளசிதாசர்|తులసీదాసు"),
  ganesha:L4("Ganesha|गणेश|விநாயகர்|వినాయకుడు"),
  hanuman:L4("Hanuman|हनुमान|அனுமன்|హనుమంతుడు"),
  brahma:L4("Brahma|ब्रह्मा|பிரம்மா|బ్రహ్మ"),
  narada:L4("Narada|नारद|நாரதர்|నారదుడు"),
  madri:L4("Madri|माद्री|மாத்ரி|మాద్రి"),
  devavrata:L4("Devavrata|देवव्रत|தேவவிரதன்|దేవవ్రతుడు"),
  vrikodara:L4("Vrikodara|वृकोदर|வ்ருகோதரன்|వృకోదరుడు"),
  dhananjaya:L4("Dhananjaya|धनञ्जय|தனஞ்செயன்|ధనంజయుడు"),
  ashvatthama:L4("Ashvatthama|अश्वत्थामा|அஸ்வத்தாமன்|అశ్వత్థామ"),
  nakula:L4("Nakula|नकुल|நகுலன்|నకులుడు"),
  sahadeva:L4("Sahadeva|सहदेव|சகாதேவன்|సహదేవుడు"),
  shalya:L4("Shalya|शल्य|சல்லியன்|శల్యుడు"),
  kurukshetra:L4("Kurukshetra|कुरुक्षेत्र|குருக்ஷேத்திரம்|కురుక్షేత్రం"),
  ayodhya:L4("Ayodhya|अयोध्या|அயோத்தி|అయోధ్య"),
  lanka:L4("Lanka|लंका|இலங்கை|లంక"),
  hastinapura:L4("Hastinapura|हस्तिनापुर|ஹஸ்தினாபுரம்|హస్తినాపురం")
});

Object.assign(NM, {
  kaikeyi:L4("Kaikeyi|कैकेयी|கைகேயி|కైక"),
  kausalya:L4("Kausalya|कौसल्या|கௌசல்யை|కౌసల్య"),
  sumitra:L4("Sumitra|सुमित्रा|சுமித்திரை|సుమిత్ర"),
  dasharatha:L4("Dasharatha|दशरथ|தசரதன்|దశరథుడు"),
  janaka:L4("Janaka|जनक|ஜனகர்|జనకుడు"),
  sugriva:L4("Sugriva|सुग्रीव|சுக்ரீவன்|సుగ్రీవుడు"),
  kumbhakarna:L4("Kumbhakarna|कुम्भकर्ण|கும்பகர்ணன்|కుంభకర్ణుడు"),
  shatrughna:L4("Shatrughna|शत्रुघ्न|சத்ருக்னன்|శత్రుఘ్నుడు"),
  sampati:L4("Sampati|सम्पाति|சம்பாதி|సంపాతి"),
  garuda:L4("Garuda|गरुड़|கருடன்|గరుడుడు"),
  angada:L4("Angada|अङ्गद|அங்கதன்|అంగదుడు"),
  jambavan:L4("Jambavan|जाम्बवान|ஜாம்பவான்|జాంబవంతుడు")
});

/* ---------------------------------------------------------------------
   manuscript folios
   --------------------------------------------------------------------- */
const PASSAGES = [
 { id:'p1', parva:'adi', title:L4("The invocation|मंगलाचरण|மங்கல வணக்கம்|మంగళాచరణ"),
   verse:{ dev:"नारायणं नमस्कृत्य नरं चैव नरोत्तमम् ।\nदेवीं सरस्वतीं चैव ततो जयमुदीरयेत् ॥",
           iast:"nārāyaṇaṃ namaskṛtya naraṃ caiva narottamam |\ndevīṃ sarasvatīṃ caiva tato jayam udīrayet ||",
           meaning:["Having bowed to Narayana, to Nara the best of men, and to the goddess Sarasvati, one should then speak the word Jaya, victory.",
                    "नारायण, नरों में श्रेष्ठ नर और देवी सरस्वती को प्रणाम करके तब ‘जय’ का उच्चारण करना चाहिए।",
                    "நாராயணனையும், மனிதருள் சிறந்த நரனையும், சரஸ்வதி தேவியையும் வணங்கிய பின் ‘ஜயம்’ என்ற காவியத்தைக் கூற வேண்டும்.",
                    "నారాయణునికి, నరోత్తముడైన నరునికి, సరస్వతీ దేవికి నమస్కరించి, ఆ తరువాత ‘జయ’ అనే కావ్యాన్ని పఠించాలి."] },
   text:["The Mahabharata begins with a bow to the divine and a promise of victory. Tradition says the poet Vyasa composed it in his mind and called it Jaya. Ganesha agreed to write it down, on one condition: that the sage never pause in his dictation. Vyasa answered with a condition of his own, that Ganesha must understand every verse before writing it. Later the tale grew to Bharata, and then to the Mahabharata, the great story of the descendants of Bharata.",
         "महाभारत का आरम्भ ईश्वर को प्रणाम और विजय के संकल्प से होता है। परम्परा कहती है कि कवि व्यास ने इसे मन में रचा और इसका नाम ‘जय’ रखा। गणेश ने इसे लिखना स्वीकार किया, पर एक शर्त पर कि मुनि बीच में कभी रुकें नहीं। व्यास ने अपनी शर्त रखी कि गणेश हर श्लोक को समझकर ही लिखें। आगे चलकर यह कथा ‘भारत’ बनी और फिर ‘महाभारत’, भरत के वंशजों की महान गाथा।",
         "மகாபாரதம் இறைவனுக்கு வணக்கம் செலுத்தி, வெற்றியின் உறுதிமொழியுடன் தொடங்குகிறது. கவிஞர் வியாசர் இதை மனதிலேயே இயற்றி ‘ஜயம்’ என்று பெயரிட்டார் என்கிறது மரபு. இதை எழுத விநாயகர் ஒப்புக்கொண்டார்; ஆனால் முனிவர் சொல்வதை இடையில் நிறுத்தக்கூடாது என்பது அவரது நிபந்தனை. வியாசர், ஒவ்வொரு ஸ்லோகத்தையும் புரிந்துகொண்டே எழுத வேண்டும் என்று தம் நிபந்தனையை வைத்தார். பின்னர் இந்தக் கதை ‘பாரதம்’ ஆகி, பரதனின் வழித்தோன்றல்களின் பெருங்கதையாக ‘மகாபாரதம்’ ஆனது.",
         "మహాభారతం దైవానికి నమస్కారంతో, విజయ సంకల్పంతో మొదలవుతుంది. కవి వ్యాసుడు దీనిని మనసులోనే రచించి ‘జయ’ అని పేరు పెట్టాడని సంప్రదాయం చెబుతుంది. వినాయకుడు దీనిని వ్రాయడానికి ఒప్పుకున్నాడు, కానీ ఋషి చెప్పడం మధ్యలో ఆపకూడదని షరతు పెట్టాడు. వ్యాసుడు ప్రతి శ్లోకాన్ని అర్థం చేసుకున్నాకే వ్రాయాలని తన షరతు పెట్టాడు. తరువాత ఈ కథ ‘భారతం’గా, ఆపై భరతుని వారసుల మహాగాథ అయిన ‘మహాభారతం’గా విస్తరించింది."] },

 { id:'p2', parva:'adi', title:L4("The vow of Bhishma|भीष्म की प्रतिज्ञा|பீஷ்மரின் சபதம்|భీష్మ ప్రతిజ్ఞ"),
   text:["King Shantanu fell in love with Satyavati, the daughter of a fisher chief. Her father would give her in marriage only if her sons would inherit the throne. Prince Devavrata, Shantanu’s heir, went to the chief and gave up his claim. To remove every doubt he also vowed never to marry, so that no son of his could ever rival Satyavati’s children. The gods rained flowers and called him Bhishma, the one of the terrible oath.",
         "राजा शान्तनु निषादराज की पुत्री सत्यवती पर मोहित हो गए। उसके पिता इस शर्त पर ही विवाह करने को तैयार थे कि सत्यवती के पुत्र ही राजा बनें। शान्तनु के उत्तराधिकारी राजकुमार देवव्रत ने निषादराज के पास जाकर अपना अधिकार छोड़ दिया। हर शंका मिटाने के लिए उन्होंने कभी विवाह न करने की भी प्रतिज्ञा की, ताकि उनकी सन्तान कभी सत्यवती के पुत्रों की प्रतिद्वन्द्वी न बने। देवताओं ने पुष्प बरसाए और उन्हें ‘भीष्म’ कहा, यानी भीषण प्रतिज्ञा करने वाला।",
         "மன்னன் சந்தனு மீனவர் தலைவனின் மகள் சத்தியவதியின் மீது காதல் கொண்டான். தன் மகளின் பிள்ளைகளே அரசாள வேண்டும் என்றால்தான் திருமணம் என்றான் அவள் தந்தை. சந்தனுவின் வாரிசான இளவரசன் தேவவிரதன் அவரிடம் சென்று தன் உரிமையைத் துறந்தான். எல்லாச் சந்தேகத்தையும் நீக்க, தன் வழித்தோன்றல் சத்தியவதியின் பிள்ளைகளுக்குப் போட்டியாகாதபடி, திருமணமே செய்வதில்லை என்றும் சபதம் செய்தான். தேவர்கள் மலர் பொழிந்து, கடுமையான சபதம் செய்தவன் என்ற பொருளில் அவனைப் ‘பீஷ்மன்’ என்றனர்.",
         "శంతను మహారాజు జాలరుల నాయకుని కుమార్తె సత్యవతిని ప్రేమించాడు. ఆమె కుమారులే రాజ్యానికి వారసులైతేనే పెళ్ళికి ఒప్పుకుంటానన్నాడు ఆమె తండ్రి. శంతనుని వారసుడైన దేవవ్రతుడు ఆ నాయకుని వద్దకు వెళ్లి తన హక్కును విడిచిపెట్టాడు. సందేహాలన్నీ తొలగించడానికి తన సంతానం సత్యవతి పుత్రులకు ఎప్పటికీ పోటీ కాకుండా ఉండేందుకు పెళ్ళే చేసుకోనని కూడా ప్రతిజ్ఞ చేశాడు. దేవతలు పూలవాన కురిపించి, భయంకర ప్రతిజ్ఞ చేసినవాడని అర్థంలో అతనిని ‘భీష్ముడు’ అన్నారు."] },

 { id:'p3', parva:'sabha', title:L4("The game of dice|द्यूत-सभा|சூதாட்டச் சபை|ద్యూత సభ"),
   text:["Duryodhana, burning with envy, invited Yudhishthira to a game of dice at Hastinapura. Shakuni played for him, and the dice always fell his way. Yudhishthira staked his wealth, his kingdom, his brothers, himself, and at last Draupadi. She was dragged into the hall and asked a question no elder could answer: whether a man who had already lost himself could stake her. Dhritarashtra finally restored their freedom, but a second game sent the Pandavas into thirteen years of exile.",
         "ईर्ष्या से जलते दुर्योधन ने युधिष्ठिर को हस्तिनापुर में द्यूत के लिए बुलाया। उनकी ओर से शकुनि खेला और पासे हमेशा उसी के पक्ष में पड़े। युधिष्ठिर ने धन, राज्य, भाइयों, स्वयं को और अन्त में द्रौपदी को दाँव पर लगा दिया। द्रौपदी को सभा में घसीटा गया और उन्होंने ऐसा प्रश्न पूछा जिसका उत्तर कोई बड़ा न दे सका: क्या स्वयं को हार चुका व्यक्ति उन्हें दाँव पर लगा सकता है? धृतराष्ट्र ने अन्त में उनकी स्वतन्त्रता लौटा दी, पर दूसरे खेल ने पाण्डवों को तेरह वर्ष के वनवास में भेज दिया।",
         "பொறாமையில் கொதித்த துரியோதனன் யுதிஷ்டிரனை ஹஸ்தினாபுரத்தில் சூதாட அழைத்தான். அவனுக்காகச் சகுனி ஆடினான்; பகடை எப்போதும் அவன் பக்கமே விழுந்தது. யுதிஷ்டிரன் தன் செல்வம், நாடு, சகோதரர்கள், தன்னையே, கடைசியில் திரௌபதியையும் பணயம் வைத்தான். சபைக்கு இழுத்து வரப்பட்ட திரௌபதி, தன்னையே இழந்த ஒருவன் தன்னைப் பணயம் வைக்கலாமா என்ற கேள்வியை எழுப்பினாள்; பெரியோர் எவராலும் அதற்குப் பதில் சொல்ல முடியவில்லை. இறுதியில் திருதராஷ்டிரன் அவர்களுக்கு விடுதலை அளித்தான்; ஆனால் இரண்டாம் ஆட்டம் பாண்டவர்களைப் பதின்மூன்று ஆண்டு வனவாசத்துக்கு அனுப்பியது.",
         "అసూయతో మండిపడుతున్న దుర్యోధనుడు యుధిష్ఠిరుని హస్తినాపురంలో జూదానికి పిలిచాడు. అతని తరఫున శకుని ఆడాడు; పాచికలు ఎప్పుడూ అతని వైపే పడ్డాయి. యుధిష్ఠిరుడు సంపద, రాజ్యం, సోదరులు, తనను తాను, చివరకు ద్రౌపదిని పణంగా పెట్టాడు. సభలోకి ఈడ్చుకు వచ్చిన ద్రౌపది, తనను తాను ఓడిపోయినవాడు తనను పణం పెట్టగలడా అని అడిగింది; పెద్దలలో ఎవరూ సమాధానం చెప్పలేకపోయారు. చివరికి ధృతరాష్ట్రుడు వారికి స్వేచ్ఛ ఇచ్చాడు; కానీ రెండవ ఆట పాండవులను పదమూడేళ్ల వనవాసానికి పంపింది."] },

 { id:'p4', parva:'bhishma', title:L4("Arjuna’s doubt|अर्जुन का विषाद|அர்ஜுனனின் தயக்கம்|అర్జునుని విషాదం"),
   verse:{ dev:"कर्मण्येवाधिकारस्ते मा फलेषु कदाचन ।\nमा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि ॥",
           iast:"karmaṇy evādhikāras te mā phaleṣu kadācana |\nmā karmaphalahetur bhūr mā te saṅgo ’stv akarmaṇi ||",
           meaning:["You have a right to action alone, never to its fruits. Do not let the fruit be your motive, and do not cling to inaction.",
                    "तुम्हारा अधिकार केवल कर्म पर है, फल पर कभी नहीं। कर्मफल को अपना हेतु मत बनाओ और अकर्म में भी आसक्ति मत रखो।",
                    "உனக்குச் செயலில் மட்டுமே உரிமை உண்டு; அதன் பலனில் ஒருபோதும் இல்லை. பலனைச் செயலுக்கான காரணமாகக் கொள்ளாதே; செயலின்மையிலும் பற்று வைக்காதே.",
                    "నీకు కర్మపైనే అధికారం, ఫలాలపై ఎన్నడూ లేదు. కర్మఫలాన్ని కారణంగా చేసుకోకు; అకర్మపై కూడా ఆసక్తి వద్దు."] },
   text:["The two armies stood facing each other on the field of Kurukshetra. Arjuna saw teachers, cousins and friends in the opposing ranks, and his bow slipped from his hand. He told Krishna that he would rather not fight at all. Krishna, who held his reins, reminded him that duty must be done without clinging to its reward. Sanjaya, gifted with far sight, described all of it to the blind king Dhritarashtra.",
         "कुरुक्षेत्र के मैदान में दोनों सेनाएँ आमने-सामने खड़ी थीं। विरोधी पंक्तियों में गुरुजनों, भाइयों और मित्रों को देखकर अर्जुन के हाथ से धनुष छूट गया। उन्होंने कृष्ण से कहा कि वे युद्ध करना ही नहीं चाहते। रथ की बागडोर थामे कृष्ण ने उन्हें याद दिलाया कि कर्तव्य फल की आसक्ति के बिना करना चाहिए। दूरदृष्टि पाए सञ्जय ने यह सब अन्धे राजा धृतराष्ट्र को सुनाया।",
         "குருக்ஷேத்திரக் களத்தில் இரு சேனைகளும் எதிரெதிரே நின்றன. எதிரணியில் ஆசான்களையும் உறவினர்களையும் நண்பர்களையும் கண்ட அர்ஜுனனின் கையிலிருந்து வில் நழுவியது. தான் போரிடவே விரும்பவில்லை என்று கிருஷ்ணனிடம் சொன்னான். கடிவாளம் பிடித்திருந்த கிருஷ்ணன், கடமையைப் பலனில் பற்றின்றிச் செய்ய வேண்டும் என்று நினைவூட்டினான். தொலைநோக்குப் பெற்ற சஞ்சயன் இவை அனைத்தையும் பார்வையற்ற மன்னன் திருதராஷ்டிரனுக்கு விவரித்தான்.",
         "కురుక్షేత్ర రణభూమిలో రెండు సేనలు ఎదురెదురుగా నిలిచాయి. ఎదుటి పంక్తులలో గురువులను, బంధువులను, మిత్రులను చూసి అర్జునుని చేతిలోంచి విల్లు జారిపోయింది. తాను యుద్ధమే చేయనని కృష్ణునితో అన్నాడు. పగ్గాలు పట్టుకున్న కృష్ణుడు, కర్తవ్యాన్ని ఫలాసక్తి లేకుండా చేయాలని గుర్తు చేశాడు. దివ్యదృష్టి పొందిన సంజయుడు ఇదంతా అంధరాజు ధృతరాష్ట్రునికి వివరించాడు."] },

 { id:'p5', parva:'bhishma', title:L4("Krishna’s promise|कृष्ण का वचन|கிருஷ்ணனின் வாக்கு|కృష్ణుని వాగ్దానం"),
   verse:{ dev:"यदा यदा हि धर्मस्य ग्लानिर्भवति भारत ।\nअभ्युत्थानमधर्मस्य तदात्मानं सृजाम्यहम् ॥",
           iast:"yadā yadā hi dharmasya glānir bhavati bhārata |\nabhyutthānam adharmasya tadātmānaṃ sṛjāmy aham ||",
           meaning:["Whenever righteousness declines, O Bharata, and unrighteousness rises, then I bring myself forth.",
                    "हे भारत, जब-जब धर्म की हानि होती है और अधर्म बढ़ता है, तब-तब मैं स्वयं को प्रकट करता हूँ।",
                    "பாரதா, தர்மம் குன்றி அதர்மம் ஓங்கும்போதெல்லாம், நான் என்னைத் தோற்றுவித்துக்கொள்கிறேன்.",
                    "ఓ భారతా, ధర్మానికి హాని కలిగి అధర్మం పెరిగినప్పుడల్లా నేను నన్ను సృష్టించుకుంటాను."] },
   text:["Krishna went on to teach Arjuna about the self that is never born and never dies. He spoke of the paths of action, devotion and knowledge, and promised to return whenever dharma fades. Then he showed Arjuna his vast universal form, and Arjuna bowed in awe. Steadied, Arjuna lifted his bow, and the war began. It lasted eighteen days and left the field of Kurukshetra nearly empty of kings.",
         "कृष्ण ने आगे अर्जुन को उस आत्मा के बारे में बताया जो न कभी जन्म लेती है और न मरती है। उन्होंने कर्म, भक्ति और ज्ञान के मार्ग बताए और वचन दिया कि जब-जब धर्म क्षीण होगा, वे लौटेंगे। फिर उन्होंने अर्जुन को अपना विराट रूप दिखाया और अर्जुन श्रद्धा से झुक गए। स्थिर होकर अर्जुन ने धनुष उठाया और युद्ध आरम्भ हुआ। वह अठारह दिन चला और कुरुक्षेत्र लगभग राजाओं से खाली हो गया।",
         "பிறப்பும் இறப்புமற்ற ஆன்மாவைப் பற்றிக் கிருஷ்ணன் மேலும் உபதேசித்தான். செயல், பக்தி, ஞானம் ஆகிய வழிகளைப் பேசினான்; தர்மம் குன்றும்போதெல்லாம் தான் வருவதாக வாக்களித்தான். பின் தன் பேருருவை அர்ஜுனனுக்குக் காட்டினான்; அர்ஜுனன் வியப்புடன் வணங்கினான். தெளிந்த அர்ஜுனன் வில்லை எடுத்தான்; போர் தொடங்கியது. அது பதினெட்டு நாட்கள் நீடித்து, குருக்ஷேத்திரத்தை ஏறக்குறைய அரசர்களற்றதாக ஆக்கியது.",
         "పుట్టుక, చావు లేని ఆత్మ గురించి కృష్ణుడు మరింత బోధించాడు. కర్మ, భక్తి, జ్ఞాన మార్గాలను చెప్పాడు; ధర్మం క్షీణించినప్పుడల్లా తాను వస్తానని వాగ్దానం చేశాడు. తరువాత తన విశ్వరూపాన్ని అర్జునునికి చూపాడు; అర్జునుడు భక్తితో నమస్కరించాడు. స్థిరపడిన అర్జునుడు విల్లు ఎత్తాడు; యుద్ధం మొదలైంది. అది పద్దెనిమిది రోజులు సాగి, కురుక్షేత్రాన్ని దాదాపు రాజులు లేనిదిగా చేసింది."] },

 { id:'p6', parva:'mahaprasthanika', title:L4("The last journey|अन्तिम यात्रा|இறுதிப் பயணம்|చివరి ప్రయాణం"),
   text:["After thirty-six years of rule, the Pandavas gave the throne to Parikshit and set out for the Himalaya with Draupadi and a stray dog. One by one Draupadi and four brothers fell on the way, and Yudhishthira walked on without looking back. When Indra came with a chariot, he refused to enter heaven unless the dog could come too. The dog was Dharma himself, who had come to test him. Yudhishthira’s steadiness, say the tellers, is the final lesson of the epic.",
         "छत्तीस वर्ष शासन करने के बाद पाण्डवों ने सिंहासन परीक्षित को सौंपा और द्रौपदी तथा एक आवारा कुत्ते के साथ हिमालय की ओर चल पड़े। राह में एक-एक कर द्रौपदी और चार भाई गिर गए, और युधिष्ठिर बिना पीछे देखे आगे बढ़ते रहे। जब इन्द्र रथ लेकर आए, तो उन्होंने कुत्ते के बिना स्वर्ग में प्रवेश करने से मना कर दिया। वह कुत्ता स्वयं धर्म था, जो उनकी परीक्षा लेने आया था। कथावाचक कहते हैं कि युधिष्ठिर की यह दृढ़ता ही महाकाव्य की अन्तिम शिक्षा है।",
         "முப்பத்தாறு ஆண்டுகள் ஆட்சி செய்தபின் பாண்டவர்கள் அரியணையைப் பரீட்சித்துக்கு அளித்து, திரௌபதியுடனும் ஒரு தெருநாயுடனும் இமயமலை நோக்கிப் புறப்பட்டனர். வழியில் திரௌபதியும் நான்கு சகோதரர்களும் ஒவ்வொருவராக விழுந்தனர்; யுதிஷ்டிரன் திரும்பிப் பார்க்காமல் நடந்தான். இந்திரன் தேருடன் வந்தபோது, நாயும் உடன் வராவிட்டால் சொர்க்கத்தில் நுழைய மாட்டேன் என்றான். அந்த நாய் தர்மதேவனே; அவனைச் சோதிக்க வந்திருந்தான். யுதிஷ்டிரனின் இந்த உறுதியே காவியத்தின் இறுதிப் பாடம் என்கிறார்கள் கதை சொல்வோர்.",
         "ముప్పై ఆరు సంవత్సరాలు పాలించిన తరువాత పాండవులు సింహాసనాన్ని పరీక్షిత్తుకు అప్పగించి, ద్రౌపదితో, ఒక వీధి కుక్కతో హిమాలయాల వైపు బయలుదేరారు. దారిలో ద్రౌపది, నలుగురు సోదరులు ఒక్కొక్కరుగా పడిపోయారు; యుధిష్ఠిరుడు వెనక్కి చూడకుండా నడిచాడు. ఇంద్రుడు రథంతో వచ్చినప్పుడు, కుక్క కూడా రాకపోతే స్వర్గంలోకి అడుగుపెట్టనన్నాడు. ఆ కుక్క ధర్మదేవుడే; అతనిని పరీక్షించడానికి వచ్చాడు. యుధిష్ఠిరుని ఈ స్థిరత్వమే ఇతిహాసపు చివరి పాఠమని కథకులు చెబుతారు."] }
];

/* ---------------------------------------------------------------------
   timeline
   --------------------------------------------------------------------- */
const EVENTS = [
 { p:'adi', t:L4("Bhishma’s vow|भीष्म की प्रतिज्ञा|பீஷ்மரின் சபதம்|భీష్మ ప్రతిజ్ఞ"),
   d:["Devavrata renounces the throne and marriage so that King Shantanu may wed Satyavati, and is thereafter called Bhishma.","देवव्रत राजा शान्तनु के सत्यवती से विवाह के लिए राज्य और विवाह का त्याग करते हैं और तब से भीष्म कहलाते हैं।","மன்னன் சந்தனு சத்தியவதியை மணக்கும்பொருட்டு தேவவிரதன் அரசையும் திருமணத்தையும் துறக்கிறான்; அன்று முதல் பீஷ்மர் என அழைக்கப்படுகிறான்.","శంతను మహారాజు సత్యవతిని వివాహమాడటానికి దేవవ్రతుడు రాజ్యాన్ని, వివాహాన్ని త్యజిస్తాడు; అప్పటినుండి భీష్ముడని పిలువబడతాడు."] },
 { p:'adi', t:L4("Three heirs of the Kuru house|कुरुवंश के तीन उत्तराधिकारी|குருவம்சத்தின் மூன்று வாரிசுகள்|కురువంశపు ముగ్గురు వారసులు"),
   d:["After King Vichitravirya dies childless, Vyasa fathers Dhritarashtra, Pandu and Vidura.","राजा विचित्रवीर्य के निःसन्तान मरने पर व्यास धृतराष्ट्र, पाण्डु और विदुर के पिता बनते हैं।","மன்னன் விசித்திரவீரியன் மகவின்றி இறந்தபின் வியாசர் திருதராஷ்டிரன், பாண்டு, விதுரன் ஆகியோருக்குத் தந்தையாகிறார்.","విచిత్రవీర్యుడు సంతానం లేకుండా మరణించాక వ్యాసుడు ధృతరాష్ట్రుడు, పాండు, విదురులకు తండ్రి అవుతాడు."] },
 { p:'adi', t:L4("The cousins are born|चचेरे भाइयों का जन्म|உறவினர்களின் பிறப்பு|బంధువుల జననం"),
   d:["Pandu’s wives Kunti and Madri bear the five Pandavas, while Gandhari bears a hundred sons and a daughter. Duryodhana is the eldest.","पाण्डु की पत्नियाँ कुन्ती और माद्री पाँच पाण्डवों को जन्म देती हैं, और गान्धारी सौ पुत्रों और एक पुत्री को। दुर्योधन सबसे बड़ा है।","பாண்டுவின் மனைவிகளான குந்தியும் மாத்ரியும் ஐந்து பாண்டவர்களைப் பெறுகிறார்கள்; காந்தாரி நூறு மகன்களையும் ஒரு மகளையும் பெறுகிறாள். துரியோதனன் மூத்தவன்.","పాండు భార్యలు కుంతి, మాద్రి ఐదుగురు పాండవులను కంటారు; గాంధారి నూరుగురు కుమారులను, ఒక కుమార్తెను కంటుంది. దుర్యోధనుడు పెద్దవాడు."] },
 { p:'adi', t:L4("The tournament at Hastinapura|हस्तिनापुर की रंगभूमि|ஹஸ்தினாபுர அரங்கேற்றம்|హస్తినాపుర రంగప్రవేశం"),
   d:["Drona trains the princes; at the public display Arjuna shines, and Karna appears and challenges him.","द्रोण राजकुमारों को सिखाते हैं; सार्वजनिक प्रदर्शन में अर्जुन चमकते हैं और कर्ण आकर उन्हें चुनौती देता है।","துரோணர் இளவரசர்களுக்குப் பயிற்சி அளிக்கிறார்; பொது அரங்கில் அர்ஜுனன் ஒளிர்கிறான், கர்ணன் தோன்றி அவனுக்குச் சவால் விடுகிறான்.","ద్రోణుడు రాకుమారులకు శిక్షణ ఇస్తాడు; బహిరంగ ప్రదర్శనలో అర్జునుడు మెరుస్తాడు, కర్ణుడు వచ్చి అతనిని సవాలు చేస్తాడు."] },
 { p:'adi', t:L4("The house of lac|लाक्षागृह|அரக்கு மாளிகை|లక్క ఇల్లు"),
   d:["Duryodhana plots to burn the Pandavas in a palace of lac; warned by Vidura, they escape through a tunnel.","दुर्योधन लाख के महल में पाण्डवों को जलाने की योजना बनाता है; विदुर की चेतावनी से वे सुरंग से निकल जाते हैं।","துரியோதனன் அரக்கு மாளிகையில் பாண்டவர்களை எரிக்கச் சதி செய்கிறான்; விதுரனின் எச்சரிக்கையால் அவர்கள் சுரங்கம் வழியாகத் தப்புகிறார்கள்.","దుర్యోధనుడు లక్క భవనంలో పాండవులను కాల్చాలని కుట్ర చేస్తాడు; విదురుని హెచ్చరికతో వారు సొరంగం ద్వారా తప్పించుకుంటారు."] },
 { p:'adi', t:L4("Draupadi’s swayamvara|द्रौपदी का स्वयंवर|திரௌபதி சுயம்வரம்|ద్రౌపదీ స్వయంవరం"),
   d:["Arjuna strings a mighty bow and hits the target, winning Draupadi, who becomes the wife of all five brothers.","अर्जुन भारी धनुष चढ़ाकर लक्ष्य भेदते हैं और द्रौपदी को जीतते हैं, जो पाँचों भाइयों की पत्नी बनती हैं।","அர்ஜுனன் கடினமான வில்லை வளைத்து இலக்கை வீழ்த்தித் திரௌபதியை வெல்கிறான்; அவள் ஐந்து சகோதரர்களுக்கும் மனைவியாகிறாள்.","అర్జునుడు బరువైన విల్లు ఎక్కుపెట్టి లక్ష్యాన్ని కొట్టి ద్రౌపదిని గెలుస్తాడు; ఆమె ఐదుగురు సోదరులకు భార్య అవుతుంది."] },
 { p:'sabha', t:L4("Indraprastha and the Rajasuya|इन्द्रप्रस्थ और राजसूय|இந்திரப்பிரஸ்தமும் ராஜசூயமும்|ఇంద్రప్రస్థం, రాజసూయం"),
   d:["The Pandavas build a splendid capital and Yudhishthira performs the Rajasuya sacrifice, which deepens Duryodhana’s envy.","पाण्डव भव्य राजधानी बनाते हैं और युधिष्ठिर राजसूय यज्ञ करते हैं, जिससे दुर्योधन की ईर्ष्या बढ़ती है।","பாண்டவர்கள் அழகிய தலைநகரை அமைக்கிறார்கள்; யுதிஷ்டிரன் ராஜசூய யாகம் செய்கிறான்; அது துரியோதனனின் பொறாமையை மிகுதியாக்குகிறது.","పాండవులు వైభవోపేతమైన రాజధానిని నిర్మిస్తారు; యుధిష్ఠిరుడు రాజసూయ యాగం చేస్తాడు; అది దుర్యోధనుని అసూయను పెంచుతుంది."] },
 { p:'sabha', t:L4("The game of dice|द्यूत-क्रीड़ा|சூதாட்டம்|జూదం"),
   d:["Yudhishthira loses his wealth, kingdom, brothers and Draupadi to Shakuni’s dice; the Pandavas are sent into exile.","युधिष्ठिर शकुनि के पासों में धन, राज्य, भाइयों और द्रौपदी को हार जाते हैं; पाण्डवों को वनवास मिलता है।","சகுனியின் பகடையில் யுதிஷ்டிரன் செல்வம், நாடு, சகோதரர், திரௌபதி அனைத்தையும் இழக்கிறான்; பாண்டவர்கள் வனவாசம் செல்கிறார்கள்.","శకుని పాచికలలో యుధిష్ఠిరుడు సంపద, రాజ్యం, సోదరులు, ద్రౌపదిని కోల్పోతాడు; పాండవులు వనవాసానికి వెళ్తారు."] },
 { p:'vana', t:L4("Twelve years in the forest|वन में बारह वर्ष|காட்டில் பன்னிரண்டு ஆண்டுகள்|అడవిలో పన్నెండేళ్ళు"),
   d:["The Pandavas live in the forest for twelve years, meeting sages, facing trials and the yaksha’s questions.","पाण्डव बारह वर्ष वन में रहते हैं, ऋषियों से मिलते हैं और परीक्षाएँ तथा यक्ष के प्रश्न झेलते हैं।","பாண்டவர்கள் பன்னிரண்டு ஆண்டுகள் காட்டில் வாழ்ந்து முனிவர்களைச் சந்தித்து, சோதனைகளையும் யட்சனின் கேள்விகளையும் எதிர்கொள்கிறார்கள்.","పాండవులు పన్నెండేళ్ళు అడవిలో ఉండి ఋషులను కలుస్తారు; పరీక్షలను, యక్షుని ప్రశ్నలను ఎదుర్కొంటారు."] },
 { p:'virata', t:L4("A year in disguise|छिपकर एक वर्ष|மறைந்து ஓர் ஆண்டு|మారువేషంలో ఒక సంవత్సరం"),
   d:["In the thirteenth year they serve incognito at King Virata’s court, and Bhima kills Kichaka.","तेरहवें वर्ष वे पहचान छिपाकर राजा विराट के दरबार में सेवा करते हैं, और भीम कीचक का वध करते हैं।","பதின்மூன்றாம் ஆண்டில் அடையாளம் மறைத்து விராட மன்னனின் அரண்மனையில் பணியாற்றுகிறார்கள்; பீமன் கீசகனைக் கொல்கிறான்.","పదమూడవ ఏడు గుర్తు తెలియకుండా విరాటరాజు కొలువులో సేవ చేస్తారు; భీముడు కీచకుని చంపుతాడు."] },
 { p:'udyoga', t:L4("Krishna’s embassy|कृष्ण का दूतकर्म|கிருஷ்ணனின் தூது|కృష్ణ రాయబారం"),
   d:["Krishna goes to Hastinapura asking for five villages for peace, but Duryodhana refuses even a needle-point of land.","कृष्ण शान्ति के लिए पाँच गाँव माँगने हस्तिनापुर जाते हैं, पर दुर्योधन सुई की नोक भर भूमि भी नहीं देता।","அமைதிக்காக ஐந்து கிராமங்களைக் கேட்டுக் கிருஷ்ணன் ஹஸ்தினாபுரம் செல்கிறான்; துரியோதனன் ஊசி முனையளவு நிலத்தையும் தர மறுக்கிறான்.","శాంతి కోసం ఐదు గ్రామాలు అడగటానికి కృష్ణుడు హస్తినాపురానికి వెళ్తాడు; దుర్యోధనుడు సూది మొన అంత నేల కూడా ఇవ్వనంటాడు."] },
 { p:'bhishma', t:L4("Kurukshetra and the Gita|कुरुक्षेत्र और गीता|குருக்ஷேத்திரமும் கீதையும்|కురుక్షేత్రం, గీత"),
   d:["The armies meet for an eighteen-day war. Before the first arrow, Krishna teaches Arjuna the Bhagavad Gita.","सेनाएँ अठारह दिन के युद्ध के लिए आमने-सामने आती हैं। पहला बाण चलने से पहले कृष्ण अर्जुन को भगवद्गीता सुनाते हैं।","பதினெட்டு நாள் போருக்குச் சேனைகள் எதிரெதிரே நிற்கின்றன. முதல் அம்புக்கு முன் கிருஷ்ணன் அர்ஜுனனுக்குப் பகவத் கீதையை உபதேசிக்கிறான்.","పద్దెనిమిది రోజుల యుద్ధానికి సేనలు ఎదురెదురు నిలుస్తాయి. మొదటి బాణానికి ముందు కృష్ణుడు అర్జునునికి భగవద్గీతను బోధిస్తాడు."] },
 { p:'sauptika', t:L4("The war ends|युद्ध का अन्त|போரின் முடிவு|యుద్ధ ముగింపు"),
   d:["Bhishma, Drona, Karna and Duryodhana fall one by one; in the night, Ashvatthama kills the Pandavas’ sleeping sons.","भीष्म, द्रोण, कर्ण और दुर्योधन एक-एक कर गिरते हैं; रात में अश्वत्थामा पाण्डवों के सोते हुए पुत्रों को मार देता है।","பீஷ்மர், துரோணர், கர்ணன், துரியோதனன் ஒவ்வொருவராக வீழ்கிறார்கள்; இரவில் அஸ்வத்தாமன் பாண்டவர்களின் உறங்கும் மகன்களைக் கொல்கிறான்.","భీష్ముడు, ద్రోణుడు, కర్ణుడు, దుర్యోధనుడు ఒకరి తర్వాత ఒకరు పడిపోతారు; రాత్రి అశ్వత్థామ పాండవుల నిద్రిస్తున్న కుమారులను చంపుతాడు."] },
 { p:'shanti', t:L4("Yudhishthira is crowned|युधिष्ठिर का राज्याभिषेक|யுதிஷ்டிரன் முடிசூடுகிறான்|యుధిష్ఠిరుని పట్టాభిషేకం"),
   d:["Grieving but dutiful, Yudhishthira becomes king and learns the duties of a ruler from Bhishma on his bed of arrows.","शोकाकुल पर कर्तव्यनिष्ठ युधिष्ठिर राजा बनते हैं और शरशय्या पर लेटे भीष्म से राजधर्म सीखते हैं।","துயரத்தில் இருந்தாலும் கடமை தவறாத யுதிஷ்டிரன் அரசனாகிறான்; அம்புப் படுக்கையில் இருக்கும் பீஷ்மரிடம் அரசதர்மத்தைக் கற்கிறான்.","దుఃఖంలో ఉన్నా కర్తవ్యనిష్ఠుడైన యుధిష్ఠిరుడు రాజై, శరపంజరంపై ఉన్న భీష్ముని నుండి రాజధర్మం నేర్చుకుంటాడు."] },
 { p:'mahaprasthanika', t:L4("The last journey|अन्तिम यात्रा|இறுதிப் பயணம்|చివరి ప్రయాణం"),
   d:["After the Yadavas perish and Krishna departs, the Pandavas hand over the kingdom and walk toward the Himalaya; one by one the others fall, and Yudhishthira walks on with a dog.","यादवों के विनाश और कृष्ण के प्रस्थान के बाद पाण्डव राज्य सौंपकर हिमालय की ओर चलते हैं; एक-एक कर सब गिरते हैं और युधिष्ठिर एक कुत्ते के साथ आगे बढ़ते हैं।","யாதவர்கள் அழிந்து கிருஷ்ணன் மறைந்தபின், பாண்டவர்கள் அரசை ஒப்படைத்து இமயமலை நோக்கி நடக்கிறார்கள்; ஒவ்வொருவராக விழ, யுதிஷ்டிரன் ஒரு நாயுடன் தொடர்ந்து செல்கிறான்.","యాదవులు నశించి, కృష్ణుడు నిష్క్రమించాక, పాండవులు రాజ్యాన్ని అప్పగించి హిమాలయాల వైపు నడుస్తారు; ఒక్కొక్కరూ పడిపోగా యుధిష్ఠిరుడు ఒక కుక్కతో ముందుకు సాగుతాడు."] }
];

/* ---------------------------------------------------------------------
   quiz  (option keys: names in NM, or "#literal")
   --------------------------------------------------------------------- */
const QUIZ = [
 { q:["Who is traditionally regarded as the author of the Mahabharata?","परम्परा के अनुसार महाभारत के रचयिता कौन माने जाते हैं?","மகாபாரதத்தை இயற்றியவராக மரபு யாரைக் கருதுகிறது?","మహాభారత రచయితగా సంప్రదాయం ఎవరిని భావిస్తుంది?"],
   o:['vyasa','valmiki','kalidasa','tulsidas'], c:'vyasa',
   e:["Vyasa is credited as the composer, and also appears in the story as the grandfather of the Pandavas and Kauravas.","रचयिता के रूप में व्यास को श्रेय दिया जाता है, और वे कथा में पाण्डवों व कौरवों के पितामह के रूप में भी आते हैं।","இயற்றியவராக வியாசரைக் குறிப்பிடுகிறார்கள்; கதையிலும் பாண்டவர், கௌரவர் இருவருக்கும் பாட்டனாக வருகிறார்.","రచయితగా వ్యాసునికి ఘనత; కథలో కూడా పాండవులకు, కౌరవులకు పితామహుడిగా వస్తాడు."] },
 { q:["Who, by tradition, wrote down the epic as Vyasa dictated?","परम्परा के अनुसार व्यास के बोलने पर महाकाव्य किसने लिखा?","மரபுப்படி வியாசர் சொல்லச் சொல்ல காவியத்தை எழுதியவர் யார்?","సంప్రదాయం ప్రకారం వ్యాసుడు చెబుతుండగా ఇతిహాసాన్ని ఎవరు వ్రాశారు?"],
   o:['ganesha','hanuman','brahma','narada'], c:'ganesha',
   e:["Ganesha agreed to be the scribe on the condition that Vyasa never pause.","गणेश ने इस शर्त पर लेखक बनना स्वीकार किया कि व्यास रुकेंगे नहीं।","வியாசர் நிறுத்தாமல் சொல்ல வேண்டும் என்ற நிபந்தனையுடன் விநாயகர் எழுத்தாளராக ஒப்புக்கொண்டார்.","వ్యాసుడు ఆపకుండా చెప్పాలనే షరతుతో వినాయకుడు లేఖకుడిగా ఒప్పుకున్నాడు."] },
 { q:["To whom did Krishna speak the Bhagavad Gita?","कृष्ण ने भगवद्गीता किसे सुनाई?","பகவத் கீதையைக் கிருஷ்ணன் யாருக்கு உபதேசித்தான்?","భగవద్గీతను కృష్ణుడు ఎవరికి బోధించాడు?"],
   o:['arjuna','bhima','karna','yudhishthira'], c:'arjuna',
   e:["On the field of Kurukshetra, before the war began, Krishna taught Arjuna.","युद्ध आरम्भ होने से पहले कुरुक्षेत्र में कृष्ण ने अर्जुन को उपदेश दिया।","போர் தொடங்குமுன் குருக்ஷேத்திரத்தில் கிருஷ்ணன் அர்ஜுனனுக்கு உபதேசித்தான்.","యుద్ధం మొదలయ్యే ముందు కురుక్షేత్రంలో కృష్ణుడు అర్జునునికి బోధించాడు."] },
 { q:["What was Bhishma’s name before his terrible vow?","भीष्म की भीषण प्रतिज्ञा से पहले उनका नाम क्या था?","கடும் சபதத்துக்கு முன் பீஷ்மரின் பெயர் என்ன?","భయంకర ప్రతిజ్ఞకు ముందు భీష్ముని పేరు ఏమిటి?"],
   o:['devavrata','vrikodara','dhananjaya','ashvatthama'], c:'devavrata',
   e:["He was born Devavrata and became Bhishma after vowing to give up the throne and never marry.","वे देवव्रत के रूप में जन्मे और राज्य व विवाह त्यागने की प्रतिज्ञा के बाद भीष्म कहलाए।","அவன் தேவவிரதனாகப் பிறந்து, அரசையும் திருமணத்தையும் துறக்கும் சபதத்துக்குப் பின் பீஷ்மன் ஆனான்.","అతడు దేవవ్రతునిగా పుట్టి, రాజ్యాన్ని, వివాహాన్ని త్యజిస్తానని ప్రతిజ్ఞ చేశాక భీష్ముడయ్యాడు."] },
 { q:["Who was the mother of Karna?","कर्ण की माता कौन थीं?","கர்ணனின் தாய் யார்?","కర్ణుని తల్లి ఎవరు?"],
   o:['kunti','gandhari','draupadi','madri'], c:'kunti',
   e:["Kunti bore Karna before her marriage, using the mantra given by Durvasa.","कुन्ती ने दुर्वासा के दिए मन्त्र से विवाह से पहले कर्ण को जन्म दिया।","துர்வாசர் அளித்த மந்திரத்தால் குந்தி திருமணத்துக்கு முன் கர்ணனைப் பெற்றாள்.","దుర్వాసుడు ఇచ్చిన మంత్రంతో కుంతి వివాహానికి ముందే కర్ణుని కన్నది."] },
 { q:["How many days did the Kurukshetra war last?","कुरुक्षेत्र का युद्ध कितने दिन चला?","குருக்ஷேத்திரப் போர் எத்தனை நாள் நடந்தது?","కురుక్షేత్ర యుద్ధం ఎన్ని రోజులు సాగింది?"],
   o:['#10','#18','#21','#100'], c:'#18',
   e:["Tradition counts eighteen days of battle, and the epic itself has eighteen parvas.","परम्परा में युद्ध अठारह दिन का माना गया है, और महाकाव्य में अठारह पर्व भी हैं।","மரபு போரை பதினெட்டு நாள் எனக் கணக்கிடுகிறது; காவியத்திலும் பதினெட்டு பர்வங்கள் உள்ளன.","సంప్రదాయం యుద్ధాన్ని పద్దెనిమిది రోజులుగా లెక్కిస్తుంది; ఇతిహాసంలో కూడా పద్దెనిమిది పర్వాలు ఉన్నాయి."] },
 { q:["Where was the great war fought?","महायुद्ध कहाँ लड़ा गया?","பெரும்போர் எங்கு நடந்தது?","మహాయుద్ధం ఎక్కడ జరిగింది?"],
   o:['kurukshetra','ayodhya','lanka','hastinapura'], c:'kurukshetra',
   e:["The armies met at Kurukshetra, the field of the Kurus, in the plains near present-day Haryana.","सेनाएँ कुरुक्षेत्र में मिलीं, जो वर्तमान हरियाणा के पास के मैदानों में है।","இன்றைய ஹரியானா அருகிலுள்ள சமவெளியில் உள்ள குருக்ஷேத்திரத்தில் சேனைகள் மோதின.","నేటి హర్యానా సమీపంలోని మైదానాల్లోని కురుక్షేత్రంలో సేనలు తలపడ్డాయి."] },
 { q:["Which queen covered her eyes with a cloth for life?","किस रानी ने जीवन भर अपनी आँखों पर पट्टी बाँधी?","வாழ்நாள் முழுவதும் தன் கண்களைத் துணியால் கட்டிக்கொண்ட அரசி யார்?","జీవితాంతం కళ్ళకు గంతలు కట్టుకున్న రాణి ఎవరు?"],
   o:['gandhari','kunti','draupadi','madri'], c:'gandhari',
   e:["Gandhari chose to share her husband Dhritarashtra’s blindness.","गान्धारी ने पति धृतराष्ट्र के अन्धेपन में सहभागी होना चुना।","கணவன் திருதராஷ்டிரனின் பார்வையின்மையைத் தானும் பகிர்ந்துகொள்ள காந்தாரி தேர்ந்தாள்.","భర్త ధృతరాష్ట్రుని అంధత్వాన్ని తాను కూడా పంచుకోవాలని గాంధారి నిర్ణయించుకుంది."] },
 { q:["Which Pandava is known by the name Vrikodara?","कौन-से पाण्डव ‘वृकोदर’ नाम से जाने जाते हैं?","‘வ்ருகோதரன்’ என்ற பெயரால் அறியப்படும் பாண்டவன் யார்?","‘వృకోదరుడు’ అనే పేరుతో పిలువబడే పాండవుడు ఎవరు?"],
   o:['bhima','arjuna','nakula','sahadeva'], c:'bhima',
   e:["Bhima, famed for his huge appetite and strength, bears this name.","अपनी भारी भूख और बल के लिए प्रसिद्ध भीम यह नाम धारण करते हैं।","மிகுந்த பசிக்கும் பலத்துக்கும் பெயர்பெற்ற பீமனுக்கே இப்பெயர்.","అధిక ఆకలికి, బలానికి పేరుగాంచిన భీమునికి ఈ పేరు ఉంది."] },
 { q:["Who won Draupadi at her swayamvara?","स्वयंवर में द्रौपदी को किसने जीता?","சுயம்வரத்தில் திரௌபதியை வென்றவர் யார்?","స్వయంవరంలో ద్రౌపదిని ఎవరు గెలిచారు?"],
   o:['arjuna','karna','bhima','duryodhana'], c:'arjuna',
   e:["Arjuna, disguised as a brahmin, strung the bow and hit the target.","ब्राह्मण के वेश में अर्जुन ने धनुष चढ़ाकर लक्ष्य भेदा।","அந்தணர் வேடத்தில் இருந்த அர்ஜுனன் வில்லை வளைத்து இலக்கை வீழ்த்தினான்.","బ్రాహ్మణ వేషంలో ఉన్న అర్జునుడు విల్లు ఎక్కుపెట్టి లక్ష్యాన్ని కొట్టాడు."] },
 { q:["How many verses does the Bhagavad Gita traditionally have?","भगवद्गीता में परम्परा से कितने श्लोक माने जाते हैं?","பகவத் கீதையில் மரபுப்படி எத்தனை ஸ்லோகங்கள் உள்ளன?","భగవద్గీతలో సంప్రదాయంగా ఎన్ని శ్లోకాలు ఉన్నాయి?"],
   o:['#108','#700','#1000','#18'], c:'#700',
   e:["The Gita is traditionally counted as seven hundred verses in eighteen chapters.","गीता को परम्परा से अठारह अध्यायों में सात सौ श्लोकों की माना जाता है।","கீதை மரபாகப் பதினெட்டு அத்தியாயங்களில் எழுநூறு ஸ்லோகங்களாகக் கணக்கிடப்படுகிறது.","గీత సంప్రదాయంగా పద్దెనిమిది అధ్యాయాల్లో ఏడు వందల శ్లోకాలుగా లెక్కించబడుతుంది."] },
 { q:["Who was the first commander of the Kaurava army?","कौरव सेना के पहले सेनापति कौन थे?","கௌரவ சேனையின் முதல் தளபதி யார்?","కౌరవ సేన మొదటి సేనాపతి ఎవరు?"],
   o:['bhishma','drona','karna','shalya'], c:'bhishma',
   e:["Bhishma led for the first ten days, until he fell on his bed of arrows.","भीष्म ने पहले दस दिन नेतृत्व किया, जब तक वे शरशय्या पर नहीं गिरे।","முதல் பத்து நாட்கள் பீஷ்மர் வழிநடத்தினார்; பின் அம்புப் படுக்கையில் வீழ்ந்தார்.","మొదటి పది రోజులు భీష్ముడు నడిపాడు; తరువాత శరపంజరంపై పడిపోయాడు."] }
];
const QUIZ_LEN = 15;

/* =====================================================================
   EPIC SUPPORT — second epic (Rāmāyaṇa), simpler timeline paragraphs,
   extra quiz questions and the strings they need.
   ===================================================================== */
Object.assign(UI, {
  tag:        ["Read, hear and explore the Mahābhārata and the Rāmāyaṇa","महाभारत और रामायण पढ़ें, सुनें और जानें","மகாபாரதம், ராமாயணத்தைப் படியுங்கள், கேளுங்கள், அறியுங்கள்","మహాభారతం, రామాయణాలను చదవండి, వినండి, తెలుసుకోండి"],
  epic_mb:    ["Mahabharatam","महाभारत","மகாபாரதம்","మహాభారతం"],
  epic_ra:    ["Ramayanam","रामायण","ராமாயணம்","రామాయణం"],
  nav_home:   ["Home","मुख्य पृष्ठ","முகப்பு","హోమ్"],
  homeBlurb_mb:["The great story of the Pandavas and Kauravas, and the war at Kurukshetra.","पांडवों और कौरवों की महान कथा और कुरुक्षेत्र का युद्ध।","பாண்டவர்கள், கௌரவர்கள் பற்றிய பெருங்கதையும் குருக்ஷேத்திரப் போரும்.","పాండవులు, కౌరవుల మహాగాథ మరియు కురుక్షేత్ర యుద్ధం."],
  homeBlurb_ra:["The journey of Rama, Sita and Lakshmana, and the battle against Ravana.","राम, सीता और लक्ष्मण की यात्रा और रावण से युद्ध।","ராமர், சீதை, லட்சுமணன் பயணமும் ராவணனுடனான போரும்.","రాముడు, సీత, లక్ష్మణుల ప్రయాణం మరియు రావణునితో యుద్ధం."],
  itihasa:    ["ITIHASA","इतिहास","இதிகாசம்","ఇతిహాసం"],
  dd_mb:      ["Mahabharatam","महाभारत","மகாபாரதம்","మహాభారతం"],
  dd_ra:      ["Ramayanam","रामायण","ராமாயணம்","రామాయణం"],
  epicPick:   ["Choose an epic","महाकाव्य चुनें","காவியத்தைத் தேர்ந்தெடு","ఇతిహాసాన్ని ఎంచుకోండి"],
  g_others:   ["Lesser-known figures","कम ज्ञात पात्र","அதிகம் அறியப்படாதவர்கள்","అంతగా తెలియని పాత్రలు"],
  g_ayodhya:  ["House of Ayodhya","अयोध्या का राजपरिवार","அயோத்தி அரச குடும்பம்","అయోధ్య రాజవంశం"],
  g_lanka:    ["People of Lanka","लंका के लोग","இலங்கை மக்கள்","లంక వాసులు"],
  g_allies:   ["Allies, sages and devotees","सहयोगी, ऋषि और भक्त","நட்பினர், முனிவர், பக்தர்கள்","మిత్రులు, ఋషులు, భక్తులు"],
  charsIntro2:["Tap a card to read about a character, why they matter, and to hear their story.","किसी पात्र का कार्ड खोलकर उनके बारे में पढ़ें, जानें कि वे क्यों महत्त्वपूर्ण हैं, और उनकी कथा सुनें।","ஒரு கதாபாத்திரத்தின் அட்டையைத் தொட்டு அவரைப் பற்றியும் ஏன் முக்கியம் என்பதையும் படித்து, அவர் கதையைக் கேளுங்கள்.","ఒక పాత్ర కార్డును తెరిచి వారి గురించి, వారి ప్రాముఖ్యత చదివి, వారి కథను వినండి."],
  whyMatters: ["Why they matter","उनका महत्त्व","ஏன் முக்கியம்","వారి ప్రాముఖ్యత"],
  timeTitleRa:["Timeline of the Rāmāyaṇa","रामायण का कालक्रम","ராமாயணக் காலவரிசை","రామాయణ కాలక్రమం"],
  timeIntroRa:["The story in order, from Rama’s birth to his coronation.","कथा क्रम से: राम के जन्म से राज्याभिषेक तक।","கதை வரிசைப்படி: ராமரின் பிறப்பு முதல் முடிசூட்டு வரை.","కథ వరుసగా: రాముని జననం నుండి పట్టాభిషేకం వరకు."],
  quizTitleRa:["Test your memory of the Rāmāyaṇa","रामायण के बारे में अपनी स्मृति परखें","ராமாயணம் பற்றிய உங்கள் நினைவைச் சோதியுங்கள்","రామాయణంపై మీ జ్ఞాపకశక్తిని పరీక్షించుకోండి"],
  quizPick:   ["Choose an epic to be quizzed on.","प्रश्नोत्तरी के लिए महाकाव्य चुनें।","வினாடி வினாவுக்கு ஒரு காவியத்தைத் தேர்ந்தெடுங்கள்.","క్విజ్ కోసం ఇతిహాసాన్ని ఎంచుకోండి."]
});

/* Rāmāyaṇa books (kāṇḍas) shown above each event */
const KANDA = {
  bala:   L4("Bāla Kāṇḍa|बाल काण्ड|பால காண்டம்|బాల కాండ"),
  ayodhya:L4("Ayodhyā Kāṇḍa|अयोध्या काण्ड|அயோத்தியா காண்டம்|అయోధ్య కాండ"),
  aranya: L4("Araṇya Kāṇḍa|अरण्य काण्ड|ஆரண்ய காண்டம்|అరణ్య కాండ"),
  sundara:L4("Sundara Kāṇḍa|सुन्दर काण्ड|சுந்தர காண்டம்|సుందర కాండ"),
  yuddha: L4("Yuddha Kāṇḍa|युद्ध काण्ड|யுத்த காண்டம்|యుద్ధ కాండ")
};

/* Mahabharata timeline: clearer English paragraphs for first-time readers */
[
 "Prince Devavrata was the son of King Shantanu. When his father fell in love with Satyavati, her family insisted that only her children could inherit the throne. To make his father happy, Devavrata gave up his right to be king and promised never to marry. For this terrible vow he was renamed Bhishma, ‘the one of the fearsome oath’.",
 "King Vichitravirya of the Kuru family died without children, so the family line was in danger. His half-brother, the sage Vyasa, was asked to help. Three sons were born: Dhritarashtra, who was blind, Pandu, and Vidura, the wise adviser. These princes carried the Kuru family forward.",
 "Pandu became king because Dhritarashtra was blind. Pandu’s two wives, Kunti and Madri, had five sons through the blessings of gods; these are the Pandavas. Dhritarashtra’s wife Gandhari had a hundred sons, the Kauravas, and the eldest was Duryodhana. The two sets of cousins grew up together in Hastinapura.",
 "The princes trained under the teacher Drona. At a public display of their skills, Arjuna was admired as the finest archer. Then a stranger named Karna walked in, matched Arjuna’s feats and challenged him to a duel. Duryodhana made Karna a king so that the contest could be fair. This began the great rivalry between Arjuna and Karna.",
 "Duryodhana was jealous of the Pandavas and plotted to kill them. He had a palace built from lac, a material that burns easily, and invited them to stay there. Vidura secretly warned them and arranged a tunnel. The Pandavas escaped through it as the palace burned, and everyone believed they had died.",
 "Living in disguise as brahmins, the Pandavas heard that King Drupada of Panchala was holding a contest to choose a husband for his daughter Draupadi. The task was to string a huge bow and hit a target high above. Only Arjuna succeeded. Because of Kunti’s words, Draupadi became the wife of all five brothers.",
 "The Pandavas were given a rough, forested part of the kingdom and turned it into the splendid city of Indraprastha. Yudhishthira then performed the grand Rajasuya ceremony, in which many kings accepted him as an emperor. Seeing their wealth and glory made Duryodhana burn with envy.",
 "Duryodhana’s uncle Shakuni, a skilful gambler, invited Yudhishthira to a game of dice. Yudhishthira kept playing and lost his wealth, his kingdom, his brothers, himself and even Draupadi, who was insulted in the royal court. In the end the Pandavas were sent into exile for thirteen years.",
 "For twelve years the Pandavas lived in forests, meeting sages and facing many dangers. In one famous episode, a yaksha (a nature spirit) asked Yudhishthira a series of difficult questions about life and dharma. His wise answers won back the lives of his brothers.",
 "The thirteenth year had to be spent without being recognised. The Pandavas hid in the court of King Virata, working under false names as servants and teachers. When the wicked Kichaka troubled Draupadi, Bhima secretly killed him. They finished the year without being discovered.",
 "With the exile over, the Pandavas asked for their kingdom back. Krishna went to Hastinapura as their messenger to keep the peace and asked for just five villages. Duryodhana refused, saying he would not give even as much land as the point of a needle, and war became certain.",
 "Both armies gathered at the field of Kurukshetra for a war that would last eighteen days. Just before the fighting began, Arjuna was overcome by doubt about fighting his own relatives and teachers. Krishna, his charioteer, spoke to him about duty and the right way to live. These teachings are the Bhagavad Gita.",
 "Over eighteen days the great warriors Bhishma, Drona, Karna and finally Duryodhana were killed one by one. On the last night, Ashvatthama, Drona’s son, crept into the Pandava camp and killed their sleeping sons. The war left both families almost destroyed.",
 "After the war a grieving Yudhishthira did not want to rule, but he accepted the crown out of duty. Bhishma, lying on his bed of arrows, taught him what a good king must know: justice, kindness and care for his people. Yudhishthira then ruled for many years.",
 "Many years later Krishna left the world, and the Pandavas felt it was time to leave as well. They gave the kingdom to Parikshit, Arjuna’s grandson, and walked towards the Himalayas with a dog. Draupadi and four brothers fell along the way. Only Yudhishthira and the dog reached the end, where he was invited into heaven."
].forEach((s,i) => { if(EVENTS[i]) EVENTS[i].d[0] = s; });

const EVENTS_RA = [
 { p:'bala', t:L4("Birth of Lord Rama|भगवान राम का जन्म|ராமரின் பிறப்பு|శ్రీరాముని జననం"),
   d:["In the city of Ayodhya, King Dasharatha and Queen Kausalya were blessed with a son after the king performed a sacred ritual. They named him Rama. He had three younger brothers: Lakshmana, Bharata and Shatrughna. Rama grew up brave, kind and truthful, and people loved him because he always followed dharma, the path of doing what is right."] },
 { p:'bala', t:L4("Rama and Sita’s marriage|राम और सीता का विवाह|ராமர்–சீதை திருமணம்|సీతారాముల వివాహం"),
   d:["The sage Vishwamitra took Rama and Lakshmana to Mithila, where King Janaka was holding a contest to choose a husband for his daughter Sita. Whoever could lift the great bow of Lord Shiva would win her hand. Rama lifted the bow and it broke in his hands. Rama and Sita were married with great celebration."] },
 { p:'ayodhya', t:L4("Rama’s exile|राम का वनवास|ராமரின் வனவாசம்|రాముని వనవాసం"),
   d:["King Dasharatha planned to crown Rama as the next king. But Queen Kaikeyi reminded him of two promises he had once made to her. She asked that her son Bharata be made king and that Rama be sent to the forest for fourteen years. Bound by his word, the heartbroken king agreed. Rama accepted without anger, and Sita and Lakshmana chose to go with him."] },
 { p:'aranya', t:L4("Abduction of Sita|सीता का हरण|சீதையின் கடத்தல்|సీతాపహరణం"),
   d:["While Rama and Lakshmana were away from their forest hut, Ravana, the powerful king of Lanka, came disguised as a holy man. He kidnapped Sita and carried her to his island kingdom of Lanka. When Rama and Lakshmana returned and found her gone, they began a long search for her."] },
 { p:'sundara', t:L4("Hanuman finds Sita|हनुमान को सीता मिलती हैं|சீதையை அனுமன் காணுதல்|సీతను హనుమంతుడు కనుగొనడం"),
   d:["On their search, Rama and Lakshmana befriended the Vanaras (monkey-folk) and their king Sugriva, who sent search parties in every direction. Hanuman, the mighty son of the wind god, leapt across the ocean to Lanka. He found Sita sitting sadly in a garden, gave her Rama’s ring and message, and brought news of her back to Rama."] },
 { p:'yuddha', t:L4("Building Rama Setu|राम सेतु का निर्माण|ராம சேது கட்டுதல்|రామసేతు నిర్మాణం"),
   d:["To reach Lanka, Rama’s army had to cross the wide ocean. The Vanaras, led by the skilled builder Nala, piled up rocks and logs into a long bridge across the sea. This bridge is known as Rama Setu."] },
 { p:'yuddha', t:L4("Battle against Ravana|रावण से युद्ध|ராவணனுடன் போர்|రావణునితో యుద్ధం"),
   d:["A great war began between Rama’s army of Vanaras and Ravana’s army of rakshasas. Ravana’s good brother Vibhishana, who disagreed with Ravana’s wrong deed, joined Rama. After many fierce battles, in which Ravana’s brother Kumbhakarna and son Indrajit were also killed, Rama defeated Ravana and rescued Sita."] },
 { p:'yuddha', t:L4("Return to Ayodhya|अयोध्या वापसी|அயோத்திக்குத் திரும்புதல்|అయోధ్యకు తిరిగి రావడం"),
   d:["The fourteen years of exile were now complete. Rama, Sita and Lakshmana flew back to Ayodhya in the Pushpaka Vimana, a magical flying chariot. The people of Ayodhya welcomed them by lighting rows of lamps, a memory still celebrated every year at the festival of Diwali."] },
 { p:'yuddha', t:L4("Rama’s coronation|राम का राज्याभिषेक|ராமரின் முடிசூட்டு|రాముని పట్టాభిషేకం"),
   d:["Rama was crowned king of Ayodhya with Sita by his side. His return stands for the victory of dharma over wrong-doing. His reign is remembered as Rama Rajya, a time of peace, fairness and good government."] }
];

/* more Mahabharata quiz questions, including lesser-known characters */
QUIZ.push(
 { q:["Which teacher asked the archer Ekalavya for his right thumb as a fee?"], o:['drona','vyasa','bhishma','vidura'], c:'drona',
   e:["Drona asked for the thumb so that Arjuna would stay the best archer. Ekalavya, a Nishada prince, had learned archery on his own before a clay statue of Drona."] },
 { q:["Who was the wise half-brother of Dhritarashtra and Pandu who warned the Pandavas about the house of lac?"], o:['vidura','bhishma','karna','ashvatthama'], c:'vidura',
   e:["Vidura, the honest adviser of Hastinapura, secretly warned the Pandavas, who then escaped through a tunnel."] },
 { q:["Whose son was the giant warrior Ghatotkacha?"], o:['bhima','arjuna','yudhishthira','duryodhana'], c:'bhima',
   e:["Ghatotkacha was born to Bhima and the rakshasi Hidimbi. He fought for the Pandavas and was killed on the fourteenth night."] },
 { q:["Arjuna shot from behind which warrior on the tenth day, so that Bhishma would not fight back?"], o:['shikhandi','ekalavya','ghatotkacha','barbarika'], c:'shikhandi',
   e:["Bhishma had vowed not to fight anyone born a woman. Shikhandi was born as a girl, so Bhishma laid down his weapons."] },
 { q:["Which Naga princess married Arjuna during his exile?"], o:['ulupi','draupadi','kunti','gandhari'], c:'ulupi',
   e:["Ulupi, a princess of the serpent-people under the Ganga, married Arjuna. Their son was Iravan."] }
);

/* Ramayana quiz */
const RQUIZ = [
 { q:["Who is traditionally regarded as the author of the Ramayana?"], o:['valmiki','vyasa','kalidasa','tulsidas'], c:'valmiki',
   e:["Sage Valmiki is called the first poet (Adi Kavi) and is credited with composing the Ramayana. Tulsidas wrote a later Hindi retelling."] },
 { q:["In which city was Rama born?"], o:['ayodhya','lanka','hastinapura','kurukshetra'], c:'ayodhya',
   e:["Rama was born in Ayodhya, the capital of the Kosala kingdom."] },
 { q:["Who was Rama’s father?"], o:['dasharatha','janaka','sugriva','kumbhakarna'], c:'dasharatha',
   e:["King Dasharatha of Ayodhya was the father of Rama, Lakshmana, Bharata and Shatrughna."] },
 { q:["Whose request led to Rama being sent into the forest?"], o:['kaikeyi','kausalya','sumitra','mandodari'], c:'kaikeyi',
   e:["Kaikeyi asked Dasharatha to make her son Bharata king and to send Rama into exile, using two promises he had given her."] },
 { q:["For how many years was Rama exiled?"], o:['#7','#10','#12','#14'], c:'#14',
   e:["The exile lasted fourteen years."] },
 { q:["Who broke Lord Shiva’s bow at Sita’s swayamvara?"], o:['rama','lakshmana','bharata','ravana'], c:'rama',
   e:["Rama lifted the great bow and it broke, winning Sita’s hand."] },
 { q:["Which noble bird fought Ravana to try to save Sita?"], o:['jatayu','sampati','garuda','hanuman'], c:'jatayu',
   e:["The vulture king Jatayu attacked Ravana in the sky. Though fatally wounded, he told Rama where Ravana had gone."] },
 { q:["Who leapt across the ocean to Lanka and found Sita?"], o:['hanuman','sugriva','angada','jambavan'], c:'hanuman',
   e:["Hanuman crossed the sea, met Sita in the Ashoka garden and gave her Rama’s message and ring."] },
 { q:["Which brother of Ravana left Lanka and joined Rama’s side?"], o:['vibhishana','kumbhakarna','sugriva','lakshmana'], c:'vibhishana',
   e:["Vibhishana, who believed in dharma, left Ravana after failing to persuade him to return Sita."] },
 { q:["Who offered Rama wild berries after tasting each one herself?"], o:['shabari','ahalya','trijata','mandodari'], c:'shabari',
   e:["Elderly Shabari waited for years to welcome Rama, and he accepted her berries with love."] },
 { q:["Who was Ravana’s queen, known for urging him to make peace with Rama?"], o:['mandodari','sita','trijata','kaikeyi'], c:'mandodari',
   e:["Mandodari repeatedly advised Ravana to return Sita, but he ignored her."] },
 { q:["Who ruled Ayodhya in Rama’s name, keeping Rama’s sandals on the throne?"], o:['bharata','lakshmana','shatrughna','sugriva'], c:'bharata',
   e:["Bharata refused the throne and ruled as Rama’s servant throughout the fourteen years."] },
 { q:["Which sage’s wife was freed from a long curse when Rama arrived at her hermitage?"], o:['ahalya','shabari','trijata','kausalya'], c:'ahalya',
   e:["Ahalya, wife of Sage Gautama, was freed from her curse through Rama’s presence. Some tellings say she had been turned to stone."] },
 { q:["Which kind rakshasi comforted Sita by telling the guards of a dream that Rama would win?"], o:['trijata','mandodari','shabari','kaikeyi'], c:'trijata',
   e:["Trijata was among Sita’s guards in Lanka. She treated Sita kindly and spoke of a dream in which Ravana fell."] }
];
/* =====================================================================
   MORE CONTENT (v2) — extra characters, quiz questions.
   Names are in all four languages; longer texts fall back to English.
   ===================================================================== */
Object.assign(ART, {
  abhimanyu:{sk:'#c98f58',cl:'#8c2a1b',h:'crown',hc:'#1c1208',em:'wheel'},
  shakuni:{sk:'#b98350',cl:'#4a3a6a',h:'knot',hc:'#3a2a1c',b:1,em:'dice'},
  dhritarashtra:{sk:'#c98f58',cl:'#d9d2bd',h:'crown',hc:'#2b1b0f',b:1,em:'palace'},
  ashvatthama:{sk:'#b98350',cl:'#6a4a1c',h:'jata',hc:'#1c1208',em:'sun'},
  sanjaya:{sk:'#c98f58',cl:'#e9e0c8',h:'knot',hc:'#3a2a1c',em:'scroll'},
  dasharatha:{sk:'#c98f58',cl:'#e0a23a',h:'crown',hc:'#ece8de',b:1,em:'palace'},
  kaikeyi:{sk:'#d6a06a',cl:'#8a2a3a',h:'veil',hc:'#1c1208',em:'lotus'},
  sugriva:{sk:'#c9803a',cl:'#7a5a1c',h:'crown',hc:'#5a3b22',em:'mountain'},
  kumbhakarna:{sk:'#5a4a6a',cl:'#3a2a4a',h:'crown',hc:'#1c1208',b:1,em:'mace'},
  indrajit:{sk:'#5a4a6a',cl:'#6a1d12',h:'crown',hc:'#1c1208',em:'arrows'}
});
CHARS.push(
 { id:'abhimanyu', epic:'mb', g:'pandava', name:L4("Abhimanyu|अभिमन्यु|அபிமன்யு|అభిమన్యుడు"),
   role:["Young hero, son of Arjuna and Subhadra"],
   bio:["Abhimanyu was the brave son of Arjuna and Subhadra, Krishna’s sister. Even before his birth he is said to have heard how to enter the chakravyuha, a spiralling battle formation, but not how to leave it."],
   imp:["On the thirteenth day of the war he broke into the chakravyuha to open a path for the Pandavas. Surrounded by many warriors, he fought alone with great courage until he fell. His story is remembered for bravery and sacrifice."] },
 { id:'shakuni', epic:'mb', g:'kaurava', name:L4("Shakuni|शकुनि|சகுனி|శకుని"),
   role:["Prince of Gandhara, uncle of Duryodhana"],
   bio:["Shakuni was Gandhari’s brother and Duryodhana’s clever uncle. He was a master of dice and often gave Duryodhana crafty advice against the Pandavas."],
   imp:["He played the fateful game of dice against Yudhishthira, which cost the Pandavas their kingdom and sent them into exile. This game set the whole war in motion."] },
 { id:'dhritarashtra', epic:'mb', g:'elders', name:L4("Dhritarashtra|धृतराष्ट्र|திருதராஷ்டிரன்|ధృతరాష్ట్రుడు"),
   role:["Blind king of Hastinapura, father of the Kauravas"],
   bio:["Dhritarashtra was the eldest son in the Kuru line but, being blind, he could not at first take the throne. He later ruled as king and was the father of the hundred Kauravas."],
   imp:["His love for his eldest son Duryodhana made it hard for him to stop the dice game and the quarrel with the Pandavas. He listened to the war through Sanjaya’s account and grieved deeply at its end."] },
 { id:'ashvatthama', epic:'mb', g:'kaurava', name:L4("Ashvatthama|अश्वत्थामा|அஸ்வத்தாமன்|అశ్వత్థామ"),
   role:["Son of Drona and one of the last warriors of the Kauravas"],
   bio:["Ashvatthama was the son of the teacher Drona and was born with a jewel on his forehead. He was a skilled and fierce warrior who fought for the Kauravas."],
   imp:["After the war he attacked the sleeping Pandava camp at night. He was cursed by Krishna to wander the earth, and his story warns about anger and revenge."] },
 { id:'sanjaya', epic:'mb', g:'others', name:L4("Sanjaya|संजय|சஞ்சயன்|సంజయుడు"),
   role:["Royal charioteer and narrator of the war"],
   bio:["Sanjaya served King Dhritarashtra and was granted by Vyasa the gift of divine sight, so that he could see the battle at Kurukshetra from afar."],
   imp:["He told Dhritarashtra everything that happened in the war, including the Bhagavad Gita. Through him, the epic reaches us as a story told from the inside of the battlefield."] },
 { id:'dasharatha', epic:'ra', g:'ayodhya', name:L4("King Dasharatha|राजा दशरथ|தசரதன்|దశరథుడు"),
   role:["King of Ayodhya, father of Rama"],
   bio:["Dasharatha ruled Ayodhya wisely and had four sons: Rama, Bharata, Lakshmana and Shatrughna. He loved Rama most of all."],
   imp:["Bound by an old promise to Kaikeyi, he had to send Rama to the forest. Unable to bear the separation, he died of grief, a story about the weight of a given word."] },
 { id:'kaikeyi', epic:'ra', g:'ayodhya', name:L4("Kaikeyi|कैकेयी|கைகேயி|కైకేయి"),
   role:["Queen of Ayodhya, mother of Bharata"],
   bio:["Kaikeyi was King Dasharatha’s youngest queen. She once saved his life in battle, and he promised her two boons."],
   imp:["Persuaded by her maid Manthara, she asked that Bharata be crowned and that Rama be exiled for fourteen years. Her choice set the whole Ramayana in motion, though she later regretted it."] },
 { id:'sugriva', epic:'ra', g:'allies', name:L4("Sugriva|सुग्रीव|சுக்ரீவன்|సుగ్రీవుడు"),
   role:["Vanara king of Kishkindha"],
   bio:["Sugriva was the exiled king of the vanaras (forest people with monkey-like features) of Kishkindha. He met Rama while hiding from his brother Vali."],
   imp:["Rama helped him regain his throne, and in return Sugriva sent his vast army to search for Sita and to fight Ravana. Their friendship shows how kindness is repaid."] },
 { id:'kumbhakarna', epic:'ra', g:'lanka', name:L4("Kumbhakarna|कुम्भकर्ण|கும்பகர்ணன்|కుంభకర్ణుడు"),
   role:["Giant warrior, younger brother of Ravana"],
   bio:["Kumbhakarna was a huge and mighty rakshasa who, because of a boon gone wrong, slept for months at a time."],
   imp:["Though he told Ravana that kidnapping Sita was wrong, he still fought for his brother out of family loyalty and fell in battle. He is remembered for his strength and his sense of duty."] },
 { id:'indrajit', epic:'ra', g:'lanka', name:L4("Indrajit|इन्द्रजित्|இந்திரஜித்|ఇంద్రజిత్తు"),
   role:["Prince of Lanka, son of Ravana"],
   bio:["Indrajit, also called Meghanada, was Ravana’s eldest son. He earned his name by defeating Indra, king of the gods, and was famous for his magic weapons."],
   imp:["He wounded Rama and Lakshmana with the serpent-arrows, but was finally defeated by Lakshmana during a fire ritual he was performing for victory."] }
);
CHARS.forEach(c => { if(!NM[c.id]) NM[c.id] = c.name; });
QUIZ.push(
 { q:["Which young hero broke into the chakravyuha formation on the thirteenth day of the war?"], o:['abhimanyu','arjuna','bhima','karna'], c:'abhimanyu',
   e:["Abhimanyu, Arjuna’s son, entered the chakravyuha to help the Pandavas, but he had not learned how to leave it."] },
 { q:["Who was Duryodhana’s clever uncle, a master of the game of dice?"], o:['shakuni','drona','vidura','sanjaya'], c:'shakuni',
   e:["Shakuni of Gandhara played the dice game against Yudhishthira and won the Pandavas’ kingdom for Duryodhana."] },
 { q:["Who described the war at Kurukshetra to the blind king, using divine sight?"], o:['sanjaya','vyasa','vidura','ashvatthama'], c:'sanjaya',
   e:["Vyasa gave Sanjaya the gift of divine sight, so he could narrate the whole battle, including the Gita, to Dhritarashtra."] },
 { q:["Who was the blind king of Hastinapura and father of the hundred Kauravas?"], o:['dhritarashtra','yudhishthira','bhishma','vyasa'], c:'dhritarashtra',
   e:["Dhritarashtra, husband of Gandhari, ruled Hastinapura and was the father of Duryodhana and his ninety-nine brothers."] },
 { q:["Who attacked the sleeping Pandava camp on the last night of the war?"], o:['ashvatthama','karna','duryodhana','shakuni'], c:'ashvatthama',
   e:["Ashvatthama, the son of Drona, attacked the camp at night out of grief and anger over his father’s death."] }
);
RQUIZ.push(
 { q:["Whose promise to Kaikeyi led to Rama being sent to the forest?"], o:['dasharatha','bharata','sugriva','ravana'], c:'dasharatha',
   e:["King Dasharatha had promised Kaikeyi two boons, and she used them to ask for Rama’s exile and Bharata’s coronation."] },
 { q:["Which queen of Ayodhya asked for Rama to be exiled for fourteen years?"], o:['kaikeyi','sita','mandodari','trijata'], c:'kaikeyi',
   e:["Kaikeyi, persuaded by her maid Manthara, asked for Rama’s exile and Bharata’s crowning."] },
 { q:["Who was the vanara king that sent his army to help Rama search for Sita?"], o:['sugriva','hanuman','vibhishana','jatayu'], c:'sugriva',
   e:["Rama helped Sugriva regain Kishkindha, and Sugriva in turn organised the search for Sita."] },
 { q:["Which giant brother of Ravana slept for months at a time?"], o:['kumbhakarna','vibhishana','indrajit','ravana'], c:'kumbhakarna',
   e:["Kumbhakarna slept for months because of a boon, and was woken to fight in the war at Lanka."] },
 { q:["Which son of Ravana earned his name by defeating Indra?"], o:['indrajit','kumbhakarna','vibhishana','bharata'], c:'indrajit',
   e:["Indrajit, also called Meghanada, was Ravana’s eldest son and was famed for his magical weapons."] }
);

/* Hindi / Tamil / Telugu texts for the v2 additions (English is already set above) */
(function(){
  const ID={"abhimanyu":{"role":["युवा वीर, अर्जुन और सुभद्रा के पुत्र","இளம் வீரன், அர்ஜுனன்–சுபத்திரையின் மகன்","యువ వీరుడు, అర్జునుడు–సుభద్రల కుమారుడు"],"bio":["अभिमन्यु अर्जुन और कृष्ण की बहन सुभद्रा के वीर पुत्र थे। कहा जाता है कि जन्म से पहले ही उन्होंने चक्रव्यूह में प्रवेश करने की विधि सुन ली थी, पर बाहर निकलने की नहीं।","அபிமன்யு அர்ஜுனனுக்கும் கிருஷ்ணனின் தங்கை சுபத்திரைக்கும் பிறந்த வீர மகன். பிறப்பதற்கு முன்பே சக்கரவியூகத்துக்குள் நுழையும் வழியைக் கேட்டறிந்தான், ஆனால் வெளியேறும் வழியை அல்ல என்று சொல்லப்படுகிறது.","అభిమన్యుడు అర్జునుడు, కృష్ణుని చెల్లెలు సుభద్రల ధైర్యవంతుడైన కుమారుడు. పుట్టకముందే చక్రవ్యూహంలోకి ప్రవేశించే విధానం విన్నాడని, కానీ బయటకు రావడం గురించి కాదని చెబుతారు."],"imp":["युद्ध के तेरहवें दिन उन्होंने पाण्डवों के लिए मार्ग खोलने हेतु चक्रव्यूह भेदा। अनेक योद्धाओं से घिरकर वे अकेले अद्भुत साहस से लड़े और वीरगति को प्राप्त हुए। उनकी कथा वीरता और बलिदान के लिए स्मरण की जाती है।","போரின் பதின்மூன்றாம் நாள் பாண்டவர்களுக்கு வழி திறக்க சக்கரவியூகத்தை உடைத்து உள்ளே நுழைந்தான். பல வீரர்களால் சூழப்பட்டும் தனியாக மிகுந்த துணிவுடன் போரிட்டு வீழ்ந்தான். அவன் கதை வீரத்துக்கும் தியாகத்துக்கும் நினைவுகூரப்படுகிறது.","యుద్ధం పదమూడవ రోజున పాండవులకు దారి తెరవడానికి చక్రవ్యూహాన్ని ఛేదించాడు. ఎందరో యోధులు చుట్టుముట్టినా ఒంటరిగా అపార ధైర్యంతో పోరాడి నేలకొరిగాడు. అతని కథ వీరత్వానికి, త్యాగానికి గుర్తుగా నిలిచింది."]},"shakuni":{"role":["गान्धार के राजकुमार, दुर्योधन के मामा","காந்தார இளவரசன், துரியோதனனின் மாமன்","గాంధార రాకుమారుడు, దుర్యోధనుని మేనమామ"],"bio":["शकुनि गान्धारी के भाई और दुर्योधन के चतुर मामा थे। वे पासे के खेल में निपुण थे और अक्सर दुर्योधन को पाण्डवों के विरुद्ध कपटपूर्ण सलाह देते थे।","சகுனி காந்தாரியின் சகோதரனும் துரியோதனனின் சூழ்ச்சி மிக்க மாமனும் ஆவான். பகடையாட்டத்தில் வல்லவன்; பாண்டவர்களுக்கு எதிராகத் துரியோதனனுக்குத் தந்திரமான ஆலோசனைகள் கூறுவான்.","శకుని గాంధారి సోదరుడు, దుర్యోధనుని తెలివైన మేనమామ. పాచికల ఆటలో నిపుణుడు; పాండవులకు వ్యతిరేకంగా దుర్యోధనుడికి కపట సలహాలు ఇచ్చేవాడు."],"imp":["उन्होंने युधिष्ठिर के साथ वह निर्णायक द्यूत खेला, जिससे पाण्डवों का राज्य छिन गया और वे वनवास गए। इसी खेल से पूरे युद्ध की शुरुआत हुई।","யுதிஷ்டிரனுடன் அவன் ஆடிய விதிசமைத்த பகடையாட்டம் பாண்டவர்களின் அரசை இழக்கச் செய்து வனவாசத்துக்கு அனுப்பியது. இந்த ஆட்டமே போர் முழுவதையும் தொடங்கி வைத்தது.","యుధిష్ఠిరునితో అతను ఆడిన విధిరాత పాచికల ఆట పాండవుల రాజ్యాన్ని పోగొట్టి వారిని వనవాసానికి పంపింది. ఈ ఆటే యుద్ధమంతటికీ నాంది పలికింది."]},"dhritarashtra":{"role":["हस्तिनापुर के अन्धे राजा, कौरवों के पिता","ஹஸ்தினாபுரத்தின் பார்வையற்ற மன்னன், கௌரவர்களின் தந்தை","హస్తినాపురపు అంధ రాజు, కౌరవుల తండ్రి"],"bio":["धृतराष्ट्र कुरुवंश में सबसे बड़े पुत्र थे, पर अन्धे होने के कारण आरम्भ में सिंहासन नहीं पा सके। बाद में उन्होंने राज्य किया और सौ कौरवों के पिता बने।","திருதராஷ்டிரன் குருவம்சத்தின் மூத்த மகன்; ஆனால் பார்வையற்றவன் என்பதால் முதலில் அரியணை ஏற முடியவில்லை. பின்னர் அரசாண்டு நூறு கௌரவர்களுக்குத் தந்தையானான்.","ధృతరాష్ట్రుడు కురువంశంలో పెద్ద కుమారుడు, కానీ అంధుడు కావడంతో మొదట సింహాసనం పొందలేకపోయాడు. తరువాత రాజ్యపాలన చేసి వంద మంది కౌరవులకు తండ్రి అయ్యాడు."],"imp":["ज्येष्ठ पुत्र दुर्योधन के प्रति स्नेह के कारण वे द्यूत और पाण्डवों से विवाद को रोक न सके। उन्होंने युद्ध का वृत्तान्त संजय से सुना और उसके अन्त पर गहरा शोक किया।","மூத்த மகன் துரியோதனன் மீதான பாசத்தால் பகடையாட்டத்தையும் பாண்டவர்களுடனான பகையையும் தடுக்க அவனால் இயலவில்லை. போரை சஞ்சயன் வாயிலாகக் கேட்டு, அதன் முடிவில் ஆழ்ந்த துயரம் அடைந்தான்.","పెద్ద కుమారుడు దుర్యోధనుని పట్ల ప్రేమ వల్ల పాచికల ఆటను, పాండవులతో వైరాన్ని ఆపలేకపోయాడు. యుద్ధ వృత్తాంతాన్ని సంజయుని ద్వారా విని, దాని ముగింపులో తీవ్రంగా దుఃఖించాడు."]},"ashvatthama":{"role":["द्रोण के पुत्र और कौरवों के अन्तिम योद्धाओं में से एक","துரோணரின் மகன், கௌரவர் தரப்பின் கடைசி வீரர்களில் ஒருவன்","ద్రోణుని కుమారుడు, కౌరవ పక్షపు చివరి యోధులలో ఒకడు"],"bio":["अश्वत्थामा आचार्य द्रोण के पुत्र थे और माथे पर मणि के साथ जन्मे थे। वे कुशल और प्रचण्ड योद्धा थे और कौरवों की ओर से लड़े।","அஸ்வத்தாமன் ஆசிரியர் துரோணரின் மகன்; நெற்றியில் மணியுடன் பிறந்தவன். திறமையான, உக்கிரமான போர்வீரனாகக் கௌரவர் பக்கம் போரிட்டான்.","అశ్వత్థామ గురువు ద్రోణుని కుమారుడు, నుదుటిపై మణితో పుట్టాడు. నైపుణ్యం గల, తీవ్రమైన యోధుడై కౌరవుల పక్షాన పోరాడాడు."],"imp":["युद्ध के बाद उसने रात में सोते हुए पाण्डव शिविर पर आक्रमण किया। कृष्ण ने उसे पृथ्वी पर भटकते रहने का शाप दिया; उसकी कथा क्रोध और प्रतिशोध के प्रति चेतावनी है।","போருக்குப் பின் இரவில் உறங்கிக்கொண்டிருந்த பாண்டவர் பாசறையைத் தாக்கினான். கிருஷ்ணன் அவனைப் பூமியில் அலைந்து திரியுமாறு சபித்தார்; அவன் கதை கோபம், பழிவாங்கலுக்கு எதிரான எச்சரிக்கை.","యుద్ధం తర్వాత రాత్రివేళ నిద్రిస్తున్న పాండవ శిబిరంపై దాడి చేశాడు. కృష్ణుడు అతన్ని భూమిపై తిరుగుతూ ఉండమని శపించాడు; అతని కథ కోపం, ప్రతీకారాలకు వ్యతిరేకంగా హెచ్చరిక."]},"sanjaya":{"role":["राजा का सारथी और युद्ध का वर्णन करने वाला","அரசரின் தேர்ப்பாகன், போரை விவரித்தவன்","రాజు సారథి, యుద్ధాన్ని వర్ణించినవాడు"],"bio":["संजय राजा धृतराष्ट्र की सेवा में थे। व्यास ने उन्हें दिव्य दृष्टि दी, जिससे वे कुरुक्षेत्र का युद्ध दूर से देख सकते थे।","சஞ்சயன் மன்னன் திருதராஷ்டிரனுக்குச் சேவை செய்தான். வியாசர் அவனுக்கு திவ்விய பார்வை அளித்தார்; அதனால் குருக்ஷேத்திரப் போரைத் தொலைவிலிருந்தே காண முடிந்தது.","సంజయుడు రాజు ధృతరాష్ట్రునికి సేవ చేశాడు. వ్యాసుడు అతనికి దివ్యదృష్టిని ప్రసాదించాడు; దానితో కురుక్షేత్ర యుద్ధాన్ని దూరం నుంచే చూడగలిగాడు."],"imp":["उन्होंने भगवद्गीता सहित युद्ध की सारी घटनाएँ धृतराष्ट्र को सुनाईं। उन्हीं के माध्यम से यह महाकाव्य युद्धभूमि के भीतर से कही गई कथा के रूप में हम तक पहुँचता है।","பகவத் கீதை உட்பட போரில் நடந்த அனைத்தையும் திருதராஷ்டிரனுக்கு உரைத்தான். அவன் வழியாகவே இந்தக் காவியம் போர்க்களத்தின் உள்ளிருந்து சொல்லப்பட்ட கதையாக நம்மை வந்தடைகிறது.","భగవద్గీతతో సహా యుద్ధంలో జరిగిన ప్రతిదీ ధృతరాష్ట్రునికి చెప్పాడు. అతని ద్వారానే ఈ ఇతిహాసం యుద్ధభూమి లోపల నుంచి చెప్పిన కథగా మనకు చేరింది."]},"dasharatha":{"role":["अयोध्या के राजा, राम के पिता","அயோத்தியின் மன்னன், ராமனின் தந்தை","అయోధ్య రాజు, రాముని తండ్రి"],"bio":["दशरथ ने अयोध्या पर न्यायपूर्वक शासन किया। उनके चार पुत्र थे: राम, भरत, लक्ष्मण और शत्रुघ्न। वे राम को सबसे अधिक प्रेम करते थे।","தசரதன் அயோத்தியை நீதியுடன் ஆண்டான். ராமன், பரதன், லட்சுமணன், சத்ருக்னன் என நான்கு மகன்கள்; ராமனிடம் அவனுக்குத் தனிப் பாசம்.","దశరథుడు అయోధ్యను ధర్మబద్ధంగా పాలించాడు. రాముడు, భరతుడు, లక్ష్మణుడు, శత్రుఘ్నుడు అనే నలుగురు కుమారులు; రాముడంటే అతనికి అత్యంత ప్రేమ."],"imp":["कैकेयी को दिए पुराने वचन से बँधे होने के कारण उन्हें राम को वन भेजना पड़ा। वियोग सह न सकने से उन्होंने शोक में प्राण त्याग दिए—यह दिए हुए वचन के भार की कथा है।","கைகேயிக்கு அளித்த பழைய வாக்குறுதியால் கட்டுண்டு ராமனைக் காட்டுக்கு அனுப்ப வேண்டியதாயிற்று. பிரிவைத் தாங்க முடியாமல் துயரத்தால் உயிர்நீத்தான்; இது கொடுத்த வாக்கின் சுமையைச் சொல்லும் கதை.","కైకేయికి ఇచ్చిన పాత వాగ్దానానికి కట్టుబడి రాముని అడవికి పంపవలసి వచ్చింది. ఎడబాటును భరించలేక దుఃఖంతో ప్రాణాలు విడిచాడు; ఇది ఇచ్చిన మాట బరువును చెప్పే కథ."]},"kaikeyi":{"role":["अयोध्या की रानी, भरत की माता","அயோத்தியின் அரசி, பரதனின் தாய்","అయోధ్య రాణి, భరతుని తల్లి"],"bio":["कैकेयी राजा दशरथ की सबसे छोटी रानी थीं। उन्होंने एक बार युद्ध में उनके प्राण बचाए थे, और राजा ने उन्हें दो वर देने का वचन दिया था।","கைகேயி தசரத மன்னனின் இளைய அரசி. ஒருமுறை போரில் அவன் உயிரைக் காத்தாள்; அதற்காக அவன் இரண்டு வரங்கள் தருவதாக வாக்களித்தான்.","కైకేయి దశరథ మహారాజు చిన్న రాణి. ఒకసారి యుద్ధంలో అతని ప్రాణాలు కాపాడింది; అందుకు అతడు రెండు వరాలు ఇస్తానని మాట ఇచ్చాడు."],"imp":["दासी मन्थरा के बहकावे में आकर उन्होंने भरत का राज्याभिषेक और राम को चौदह वर्ष का वनवास माँगा। उनके इस निर्णय से रामायण की कथा आरम्भ हुई, यद्यपि बाद में उन्हें पछतावा हुआ।","பணிப்பெண் மந்தரையின் தூண்டுதலால் பரதனுக்கு முடிசூட்டவும் ராமனைப் பதினான்கு ஆண்டுகள் காட்டுக்கு அனுப்பவும் கேட்டாள். அவளுடைய தேர்வே ராமாயணத்தைத் தொடங்கி வைத்தது; பின்னர் வருந்தினாள்.","దాసి మంథర ప్రేరణతో భరతునికి పట్టాభిషేకం, రామునికి పద్నాలుగు ఏళ్ల వనవాసం కోరింది. ఆమె నిర్ణయమే రామాయణాన్ని ప్రారంభించింది; తరువాత ఆమె పశ్చాత్తాపపడింది."]},"sugriva":{"role":["किष्किन्धा का वानर राजा","கிஷ்கிந்தையின் வானர மன்னன்","కిష్కింధ వానర రాజు"],"bio":["सुग्रीव किष्किन्धा के निर्वासित वानर राजा थे (वानर: वन में रहने वाले, वानर-जैसे लक्षणों वाले लोग)। भाई बालि से छिपते हुए उनकी राम से भेंट हुई।","சுக்ரீவன் கிஷ்கிந்தையின் நாடுகடத்தப்பட்ட வானர மன்னன் (வானரர்: குரங்கு போன்ற தோற்றமுடைய காட்டுவாசிகள்). சகோதரன் வாலியிடமிருந்து மறைந்திருந்தபோது ராமனைச் சந்தித்தான்.","సుగ్రీవుడు కిష్కింధ నుండి వెడలగొట్టబడిన వానర రాజు (వానరులు: కోతి లక్షణాలు గల అరణ్యవాసులు). అన్న వాలి నుండి దాగి ఉన్నప్పుడు రాముని కలిశాడు."],"imp":["राम ने उन्हें राज्य वापस दिलाया, और बदले में सुग्रीव ने सीता की खोज और रावण से युद्ध के लिए अपनी विशाल सेना भेजी। उनकी मित्रता दिखाती है कि दया का प्रतिफल मिलता है।","ராமன் அவனுக்கு அரசைத் திரும்பப் பெற்றுத் தந்தான்; பதிலுக்குச் சுக்ரீவன் சீதையைத் தேடவும் ராவணனுடன் போரிடவும் தன் பெரும் படையை அனுப்பினான். இவர்களின் நட்பு அன்பின் பலனைக் காட்டுகிறது.","రాముడు అతనికి రాజ్యం తిరిగి ఇప్పించాడు; బదులుగా సుగ్రీవుడు సీతను వెతకడానికి, రావణునితో యుద్ధానికి తన విశాల సేనను పంపాడు. వారి స్నేహం దయకు ప్రతిఫలం దక్కుతుందని చూపుతుంది."]},"kumbhakarna":{"role":["रावण का विशालकाय योद्धा भाई","ராவணனின் தம்பி, பேருருவம் கொண்ட வீரன்","రావణుని తమ్ముడు, భారీకాయ యోధుడు"],"bio":["कुम्भकर्ण विशालकाय और अत्यन्त बलशाली राक्षस था, जो एक वर के उलट पड़ जाने से महीनों तक सोता रहता था।","கும்பகர்ணன் மிகப் பெரிய உடலும் பெருவலிமையும் கொண்ட அரக்கன்; ஒரு வரம் தவறாகிப் போனதால் மாதக்கணக்கில் உறங்குவான்.","కుంభకర్ణుడు భారీ శరీరం, అపార బలం గల రాక్షసుడు; ఒక వరం వికటించడంతో నెలల తరబడి నిద్రపోయేవాడు."],"imp":["उसने रावण से कहा कि सीता का हरण अनुचित था, फिर भी परिवार के प्रति निष्ठा के कारण भाई के लिए लड़ा और रण में गिरा। वह अपनी शक्ति और कर्तव्य-भावना के लिए स्मरण किया जाता है।","சீதையைக் கவர்ந்தது தவறு என்று ராவணனிடம் சொன்னான்; ஆயினும் குடும்பப் பற்றால் தமையனுக்காகப் போரிட்டு வீழ்ந்தான். வலிமைக்கும் கடமை உணர்வுக்கும் நினைவுகூரப்படுகிறான்.","సీతను అపహరించడం తప్పని రావణునితో చెప్పాడు; అయినా కుటుంబ విధేయతతో అన్న కోసం పోరాడి యుద్ధంలో పడిపోయాడు. తన బలానికి, కర్తవ్య భావనకు గుర్తుండిపోయాడు."]},"indrajit":{"role":["लंका का राजकुमार, रावण का पुत्र","இலங்கை இளவரசன், ராவணனின் மகன்","లంక రాకుమారుడు, రావణుని కుమారుడు"],"bio":["इन्द्रजित्, जिसे मेघनाद भी कहते हैं, रावण का ज्येष्ठ पुत्र था। देवराज इन्द्र को हराने से उसे यह नाम मिला, और वह अपने मायावी अस्त्रों के लिए प्रसिद्ध था।","இந்திரஜித், மேகநாதன் என்றும் அழைக்கப்படுபவன், ராவணனின் மூத்த மகன். தேவர் தலைவன் இந்திரனை வென்றதால் இப்பெயர் பெற்றான்; மாயா ஆயுதங்களுக்குப் புகழ்பெற்றவன்.","ఇంద్రజిత్తు, మేఘనాదుడు అని కూడా పిలుస్తారు, రావణుని పెద్ద కుమారుడు. దేవరాజు ఇంద్రుని ఓడించడంతో ఈ పేరు వచ్చింది; మాయా అస్త్రాలకు ప్రసిద్ధి."],"imp":["उसने नागपाश बाणों से राम और लक्ष्मण को घायल किया, पर अन्त में विजय के लिए यज्ञ करते समय लक्ष्मण के हाथों पराजित हुआ।","நாகபாச அம்புகளால் ராமனையும் லட்சுமணனையும் காயப்படுத்தினான்; இறுதியில் வெற்றிக்கான வேள்வியைச் செய்துகொண்டிருந்தபோது லட்சுமணனால் வீழ்த்தப்பட்டான்.","నాగపాశ బాణాలతో రామలక్ష్మణులను గాయపరిచాడు; చివరికి విజయం కోసం యజ్ఞం చేస్తుండగా లక్ష్మణుని చేతిలో ఓడిపోయాడు."]}};
  CHARS.forEach(c=>{ const t=ID[c.id]; if(!t) return; ['role','bio','imp'].forEach(k=>{ if(c[k]) c[k]=[c[k][0],...t[k]]; }); });
  const addQ=(bank,tr)=>bank.slice(-tr.length).forEach((x,i)=>{ x.q=[x.q[0],...tr[i][0]]; x.e=[x.e[0],...tr[i][1]]; });
  addQ(QUIZ,[[["युद्ध के तेरहवें दिन किस युवा वीर ने चक्रव्यूह में प्रवेश किया?","போரின் பதின்மூன்றாம் நாள் சக்கரவியூகத்துக்குள் நுழைந்த இளம் வீரன் யார்?","యుద్ధం పదమూడవ రోజున చక్రవ్యూహంలోకి ప్రవేశించిన యువ వీరుడు ఎవరు?"],["अर्जुन के पुत्र अभिमन्यु ने पाण्डवों की सहायता के लिए चक्रव्यूह में प्रवेश किया, पर उसे बाहर निकलना नहीं आता था।","அர்ஜுனனின் மகன் அபிமன்யு பாண்டவர்களுக்கு உதவ சக்கரவியூகத்துக்குள் நுழைந்தான்; ஆனால் வெளியேறும் வழியை அவன் கற்கவில்லை.","అర్జునుని కుమారుడు అభిమన్యుడు పాండవులకు సహాయపడటానికి చక్రవ్యూహంలోకి ప్రవేశించాడు, కానీ బయటకు రావడం నేర్చుకోలేదు."]],[["पासे के खेल में निपुण, दुर्योधन के चतुर मामा कौन थे?","பகடையாட்டத்தில் வல்லவனான, துரியோதனனின் தந்திரமான மாமன் யார்?","పాచికల ఆటలో నిపుణుడైన, దుర్యోధనుని తెలివైన మేనమామ ఎవరు?"],["गान्धार के शकुनि ने युधिष्ठिर के विरुद्ध द्यूत खेला और दुर्योधन के लिए पाण्डवों का राज्य जीत लिया।","காந்தாரத்தின் சகுனி யுதிஷ்டிரனுடன் பகடையாடி, பாண்டவர்களின் அரசைத் துரியோதனனுக்காக வென்றான்.","గాంధార శకుని యుధిష్ఠిరునితో పాచికలాడి పాండవుల రాజ్యాన్ని దుర్యోధనుని కోసం గెలిచాడు."]],[["दिव्य दृष्टि से कुरुक्षेत्र के युद्ध का वर्णन अन्धे राजा को किसने सुनाया?","திவ்விய பார்வையால் குருக்ஷேத்திரப் போரைப் பார்வையற்ற மன்னனுக்கு விவரித்தவர் யார்?","దివ్యదృష్టితో కురుక్షేత్ర యుద్ధాన్ని అంధ రాజుకు వర్ణించినవారు ఎవరు?"],["व्यास ने संजय को दिव्य दृष्टि दी, जिससे उन्होंने गीता सहित पूरा युद्ध धृतराष्ट्र को सुनाया।","வியாசர் சஞ்சயனுக்கு திவ்விய பார்வை அளித்தார்; அதனால் கீதை உட்பட போர் முழுவதையும் திருதராஷ்டிரனுக்கு உரைத்தான்.","వ్యాసుడు సంజయునికి దివ్యదృష్టి ఇచ్చాడు; దానితో గీతతో సహా యుద్ధమంతటినీ ధృతరాష్ట్రునికి చెప్పాడు."]],[["हस्तिनापुर के अन्धे राजा और सौ कौरवों के पिता कौन थे?","ஹஸ்தினாபுரத்தின் பார்வையற்ற மன்னனும் நூறு கௌரவர்களின் தந்தையும் யார்?","హస్తినాపురపు అంధ రాజు, వంద మంది కౌరవుల తండ్రి ఎవరు?"],["गान्धारी के पति धृतराष्ट्र ने हस्तिनापुर पर शासन किया और वे दुर्योधन व उसके निन्यानवे भाइयों के पिता थे।","காந்தாரியின் கணவன் திருதராஷ்டிரன் ஹஸ்தினாபுரத்தை ஆண்டான்; துரியோதனனுக்கும் அவன் தொண்ணூற்றொன்பது சகோதரர்களுக்கும் தந்தை.","గాంధారి భర్త ధృతరాష్ట్రుడు హస్తినాపురాన్ని పాలించాడు; దుర్యోధనుడికి, అతని తొంభై తొమ్మిది మంది తమ్ముళ్లకు తండ్రి."]],[["युद्ध की अन्तिम रात सोते हुए पाण्डव शिविर पर किसने आक्रमण किया?","போரின் கடைசி இரவில் உறங்கிய பாண்டவர் பாசறையைத் தாக்கியவர் யார்?","యుద్ధం చివరి రాత్రి నిద్రిస్తున్న పాండవ శిబిరంపై దాడి చేసినవారు ఎవరు?"],["द्रोण के पुत्र अश्वत्थामा ने अपने पिता की मृत्यु के दुःख और क्रोध में रात को शिविर पर आक्रमण किया।","துரோணரின் மகன் அஸ்வத்தாமன் தந்தையின் மரணத்தால் ஏற்பட்ட துயரம், கோபத்தால் இரவில் பாசறையைத் தாக்கினான்.","ద్రోణుని కుమారుడు అశ్వత్థామ తండ్రి మరణంపై దుఃఖం, కోపంతో రాత్రివేళ శిబిరంపై దాడి చేశాడు."]]]);
  addQ(RQUIZ,[[["कैकेयी को दिए किसके वचन के कारण राम को वन भेजा गया?","கைகேயிக்கு யாருடைய வாக்குறுதியால் ராமன் காட்டுக்கு அனுப்பப்பட்டான்?","కైకేయికి ఎవరు ఇచ్చిన వాగ్దానం వల్ల రాముడు అడవికి వెళ్లాడు?"],["राजा दशरथ ने कैकेयी को दो वर देने का वचन दिया था; उसने उनसे राम का वनवास और भरत का राज्याभिषेक माँगा।","தசரத மன்னன் கைகேயிக்கு இரண்டு வரங்கள் தருவதாக வாக்களித்திருந்தான்; அவள் ராமனின் வனவாசத்தையும் பரதனின் முடிசூட்டலையும் கேட்டாள்.","దశరథ మహారాజు కైకేయికి రెండు వరాలు ఇస్తానని మాట ఇచ్చాడు; ఆమె రాముని వనవాసాన్ని, భరతుని పట్టాభిషేకాన్ని కోరింది."]],[["अयोध्या की किस रानी ने राम के लिए चौदह वर्ष का वनवास माँगा?","ராமனுக்குப் பதினான்கு ஆண்டு வனவாசம் கேட்ட அயோத்தி அரசி யார்?","రామునికి పద్నాలుగు ఏళ్ల వనవాసం కోరిన అయోధ్య రాణి ఎవరు?"],["दासी मन्थरा के कहने पर कैकेयी ने राम का वनवास और भरत का राज्याभिषेक माँगा।","பணிப்பெண் மந்தரையின் தூண்டுதலால் கைகேயி ராமனின் வனவாசத்தையும் பரதனின் முடிசூட்டலையும் கேட்டாள்.","దాసి మంథర ప్రేరణతో కైకేయి రాముని వనవాసాన్ని, భరతుని పట్టాభిషేకాన్ని కోరింది."]],[["सीता की खोज में राम की सहायता के लिए अपनी सेना भेजने वाला वानर राजा कौन था?","சீதையைத் தேட ராமனுக்கு உதவத் தன் படையை அனுப்பிய வானர மன்னன் யார்?","సీతను వెతకడంలో రామునికి సహాయంగా తన సేనను పంపిన వానర రాజు ఎవరు?"],["राम ने सुग्रीव को किष्किन्धा वापस दिलाया, और बदले में सुग्रीव ने सीता की खोज का आयोजन किया।","ராமன் சுக்ரீவனுக்கு கிஷ்கிந்தையை மீட்டுத் தந்தான்; பதிலுக்குச் சுக்ரீவன் சீதையைத் தேடும் முயற்சியை ஏற்பாடு செய்தான்.","రాముడు సుగ్రీవునికి కిష్కింధను తిరిగి ఇప్పించాడు; బదులుగా సుగ్రీవుడు సీత కోసం అన్వేషణను ఏర్పాటు చేశాడు."]],[["रावण का कौन-सा विशालकाय भाई महीनों तक सोता रहता था?","மாதக்கணக்கில் உறங்கும் ராவணனின் பேருருவம் கொண்ட தம்பி யார்?","నెలల తరబడి నిద్రపోయే రావణుని భారీకాయ తమ్ముడు ఎవరు?"],["कुम्भकर्ण एक वर के कारण महीनों सोता था, और लंका के युद्ध में लड़ने के लिए उसे जगाया गया।","கும்பகர்ணன் ஒரு வரத்தால் மாதக்கணக்கில் உறங்கினான்; இலங்கைப் போரில் போரிட அவன் எழுப்பப்பட்டான்.","కుంభకర్ణుడు ఒక వరం వల్ల నెలల తరబడి నిద్రపోయాడు; లంకా యుద్ధంలో పోరాడటానికి అతన్ని లేపారు."]],[["रावण के किस पुत्र ने इन्द्र को हराकर अपना नाम पाया?","இந்திரனை வென்றதால் பெயர் பெற்ற ராவணனின் மகன் யார்?","ఇంద్రుని ఓడించడం వల్ల పేరు పొందిన రావణుని కుమారుడు ఎవరు?"],["इन्द्रजित्, जिसे मेघनाद भी कहा जाता है, रावण का ज्येष्ठ पुत्र था और अपने मायावी अस्त्रों के लिए प्रसिद्ध था।","இந்திரஜித், மேகநாதன் எனவும் அழைக்கப்படுபவன், ராவணனின் மூத்த மகன்; மாயா ஆயுதங்களுக்குப் புகழ்பெற்றவன்.","ఇంద్రజిత్తు, మేఘనాదుడు అని కూడా పిలుస్తారు, రావణుని పెద్ద కుమారుడు; మాయా అస్త్రాలకు ప్రసిద్ధి."]]]);
})();
/* Character photos: drop images/characters/<id>.webp|jpg|png and they replace the drawn portrait. */
(function(){
  const exts=['webp','jpg','jpeg','png']; let found=0, pending=CHARS.length;
  CHARS.forEach(c=>{
    const tryExt=i=>{
      if(i>=exts.length){ if(--pending===0&&found&&window.__rerender) window.__rerender(); return; }
      const im=new Image(), src='images/characters/'+c.id+'.'+exts[i];
      im.onload=()=>{ IMAGES[c.id]=src; found++; if(--pending===0&&window.__rerender) window.__rerender(); };
      im.onerror=()=>tryExt(i+1); im.src=src;
    };
    tryExt(0);
  });
})();
const QUIZZES = { mb:QUIZ, ra:RQUIZ };

/* ---------------------------------------------------------------------
   state
   --------------------------------------------------------------------- */
function guessLang(){
  const n=(navigator.language||'en').slice(0,2).toLowerCase();
  return IDX[n]!=null ? n : 'en';
}
const settings = Object.assign({ lang:guessLang(), rate:0.9, readVerse:true, autoNext:false, online:false, voices:{} }, store.get('pathaka.settings',{}));
if(IDX[settings.lang]==null) settings.lang='en';
const saveSettings = () => store.set('pathaka.settings', settings);

const state = { lang:settings.lang, user:store.get('pathaka.session',null), view:'home', idx:0, charFilter:'all', epic:'mb', quiz:null, autoplay:false };
const li = () => IDX[state.lang];
const tx = arr => arr[li()] || arr[0];              // falls back to English when a translation is missing
const spLang = arr => arr[li()] ? LANGS[li()].speech : 'en-IN';
const t = (k, v) => { let s=(UI[k]||[k,k,k,k])[li()]; if(v) for(const x in v) s=s.split('{'+x+'}').join(v[x]); return s; };
const optText = key => key[0]==='#' ? key.slice(1) : tx(NM[key]);
const users = () => store.get('pathaka.users',{});
const sb = (CLOUD.url && CLOUD.anonKey && window.supabase) ? window.supabase.createClient(CLOUD.url, CLOUD.anonKey) : null;
let cloudUser = null;                 // { id, name, email, scores:[{s,m,d,l}] }
const me = () => sb ? cloudUser : (state.user ? users()[state.user] : null);
async function cloudAdopt(session){
  if(!session){ cloudUser=null; state.user=null; return; }
  const uid=session.user.id;
  const [p,s]=await Promise.all([
    sb.from('profiles').select('name').eq('id',uid).maybeSingle(),
    sb.from('quiz_scores').select('score,total,lang,created_at').order('created_at',{ascending:false}).limit(20)]);
  cloudUser={ id:uid, email:session.user.email, name:(p.data&&p.data.name)||session.user.email.split('@')[0],
    scores:(s.data||[]).map(r=>({s:r.score,m:r.total,l:r.lang,d:Date.parse(r.created_at)})) };
  state.user=session.user.email;
}
if(sb) state.user=null;
if(!sb && state.user && !me()){ state.user=null; store.set('pathaka.session',null); }

function sentences(text){
  const m = String(text).match(/[^.।॥?!]+(?:[.।॥?!]+[’”'")\]]*)?\s*/g);
  return (m||[text]).map(s=>s.trim()).filter(Boolean);
}
function toast(msg){
  const el=$('#toast'); el.textContent=msg; el.hidden=false;
  clearTimeout(toast.t); toast.t=setTimeout(()=>{el.hidden=true},3200);
}

/* ---------------------------------------------------------------------
   narrator (Web Speech API)
   --------------------------------------------------------------------- */
const SILENT = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA=';
const Narr = {
  hasSpeech: 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window,
  canAudio: typeof Audio !== 'undefined',
  voices: [], segs: [], i: 0, p: 0, parts: null, gen: 0, state: 'idle', active: null,
  cur: null, wd: 0, retried: false, useDefault: false, quick: 0, errRun: 0, warned: false,
  forceOnline: {}, told: {}, els: null,
  get supported(){ return this.hasSpeech || this.canAudio; },
  load(){ if(this.hasSpeech) this.voices = speechSynthesis.getVoices() || []; },
  norm(l){ return String(l).toLowerCase().replace('_','-'); },
  forLang(pre){ return this.voices.filter(v => this.norm(v.lang).startsWith(pre)); },
  pick(code){
    const pre = code.slice(0,2).toLowerCase(), list = this.forLang(pre);
    const saved = settings.voices[pre];
    if(saved){ const v=list.find(v=>v.voiceURI===saved); if(v) return v; }
    return list.find(v=>this.norm(v.lang)===this.norm(code)) || list[0] || null;
  },
  setActive(el){
    if(this.active) this.active.classList.remove('speaking');
    this.active = el || null;
    if(el){ el.classList.add('speaking'); try{ el.scrollIntoView({block:'nearest', behavior: reduceMotion?'auto':'smooth'}); }catch(e){} }
  },
  emit(){ updReader(); updTimeline(); updChar(); },

  /* Which voice speaks a language: the device's own (Web Speech) when it has one, otherwise an
     online voice. Many laptops/browsers ship no Tamil or Telugu voice, which is why those two
     were silent or broken while Hindi and English worked. */
  engineFor(lang){
    const pre = String(lang).slice(0,2).toLowerCase();
    if(!this.canAudio) return 'local';
    if(!this.hasSpeech) return 'online';
    if(settings.online || this.forceOnline[pre]) return 'online';
    if(pre!=='en' && this.voices.length && !this.forLang(pre).length) return 'online';
    return 'local';
  },
  langName(pre){ const l=LANGS.find(x=>x.id===pre); return l ? l.native : pre; },
  tell(pre){ if(this.told[pre]) return; this.told[pre]=1; toast(t('noVoice',{l:this.langName(pre)})); },
  warnOnce(){ if(this.warned) return; this.warned=true; toast(t('noVoice',{l:t('langName')})); },

  /* Short chunks: engines cut off or stall on long utterances. The highlighted sentence is unchanged. */
  chunk(text, code){
    const indic = !/^en/i.test(code);
    const max = Math.max(60, Math.round((indic ? 120 : 170) * Math.min(1, settings.rate)));
    text = String(text).replace(/\s+/g,' ').trim();
    const out = [];
    while(text.length > max){
      const win = text.slice(0, max+1), re = /[,;:—–،.।॥?!]["'’”)\]]*\s/g;
      let cut = -1, m;
      while((m = re.exec(win))){ const e = m.index + m[0].length - 1; if(e >= max*0.4) cut = e; }
      if(cut < 0) cut = win.lastIndexOf(' ');
      if(cut <= 0) cut = max;
      out.push(text.slice(0,cut).trim()); text = text.slice(cut).trim();
    }
    if(text) out.push(text);
    return out;
  },
  partsOf(seg){ return this.chunk(seg.text, seg.lang).filter(x=>/[\p{L}\p{N}]/u.test(x)); },
  peek(){
    const s=this.segs[this.i]; if(!s || !this.parts) return null;
    if(this.p+1 < this.parts.length) return {text:this.parts[this.p+1], lang:s.lang};
    const n=this.segs[this.i+1]; if(!n) return null;
    const c=this.partsOf(n); return c.length ? {text:c[0], lang:n.lang} : null;
  },

  /* ---- online voice: two <audio> elements, one plays while the next chunk preloads ---- */
  ensureAudio(){
    if(this.els || !this.canAudio) return;
    this.els = [new Audio(), new Audio()];
    // started inside the tap/click so iOS and Safari allow later playback
    this.els.forEach(a=>{ a.preload='auto'; a.src=SILENT; a._url=null; const pr=a.play(); if(pr && pr.catch) pr.catch(()=>{}); });
  },
  haltAudio(){ if(this.els) this.els.forEach(a=>{ a.onended=a.onerror=a.onplaying=null; try{ a.pause(); }catch(e){} }); },
  ttsUrl(text, lang){
    const pre = String(lang).slice(0,2).toLowerCase();
    if(CLOUD.ttsUrl) return CLOUD.ttsUrl + (CLOUD.ttsUrl.indexOf('?')<0 ? '?' : '&') + 'lang=' + pre + '&text=' + encodeURIComponent(text);
    return 'https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=' + pre + '&q=' + encodeURIComponent(text);
  },
  speakOnline(text, lang, hooks){
    this.ensureAudio();
    const els=this.els, url=this.ttsUrl(text,lang);
    let a = els.find(x=>x._url===url && !this.retried) || els[0];
    if(a===els[0] && els[1]._url===url && !this.retried) a = els[1];
    const other = a===els[0] ? els[1] : els[0];
    other.onended = other.onerror = other.onplaying = null; if(!other.paused) try{ other.pause(); }catch(e){}
    if(a._url!==url || this.retried){ a.src=url; a._url=url; }
    else { try{ a.currentTime=0; }catch(e){} }
    a.playbackRate = Math.min(1.5, Math.max(.5, settings.rate)); a.preservesPitch = true; a.webkitPreservesPitch = true;
    a.onplaying = () => hooks.start();
    a.onended = () => hooks.end();
    a.onerror = () => hooks.err();
    this.cur = a;
    const pr = a.play();
    if(pr && pr.catch) pr.catch(e=>{ if(!e) return hooks.err(); if(e.name==='NotAllowedError') hooks.denied(); else if(e.name!=='AbortError') hooks.err(); });
    // preload the next chunk on the other element so there is no gap
    const nx=this.peek();
    if(nx && this.engineFor(nx.lang)==='online'){
      const nu=this.ttsUrl(nx.text,nx.lang);
      if(other._url!==nu){ other.src=nu; other._url=nu; other.preload='auto'; try{ other.load(); }catch(e){} }
    }
  },

  reset(){ this.p=0; this.parts=null; this.retried=false; this.useDefault=false; this.quick=0; this.errRun=0; this.warned=false; clearTimeout(this.wd); this.cur=null; },
  play(segs, from){
    if(!this.supported){ toast(t('noSpeech')); return false; }
    this.gen++; if(this.hasSpeech) speechSynthesis.cancel(); this.haltAudio();
    this.setActive(null); this.onDone = null; this.reset();
    this.segs = segs; this.i = from||0; this.state = 'playing';
    if(this.hasSpeech && !this.voices.length) this.load();
    const pre = (segs[0] ? segs[0].lang : 'en').slice(0,2).toLowerCase();
    if(segs.some(x=>this.engineFor(x.lang)==='online')){ this.ensureAudio(); if(!settings.online) this.tell(pre); }
    const g=this.gen; setTimeout(()=>this.speak(g), 60); this.emit(); return true;
  },
  speak(g){
    if(g!==this.gen || this.state!=='playing') return;
    if(this.hasSpeech && !this.voices.length) this.load();
    if(this.i >= this.segs.length){ this.state='idle'; this.setActive(null); this.emit(); if(this.onDone) this.onDone(); return; }
    const s=this.segs[this.i];
    if(!this.parts){ this.parts = this.partsOf(s); this.p = 0; }
    if(this.p >= this.parts.length){ this.i++; this.parts=null; this.p=0; this.emit(); return this.speak(g); }
    const text = this.parts[this.p], pre = s.lang.slice(0,2).toLowerCase(), engine = this.engineFor(s.lang);
    const t0 = Date.now(); let done = false, begun = false;
    const stopEngine = () => { try{ if(engine==='online') this.haltAudio(); else speechSynthesis.cancel(); }catch(e){} };
    const started = () => { if(begun || g!==this.gen) return; begun = true; this.setActive(s.el); this.emit(); };
    const denied  = () => { if(done) return; done = true; clearTimeout(this.wd); this.state='idle'; this.setActive(null); this.emit(); };
    const advance = (failed) => {
      if(done || g!==this.gen) return; done = true; clearTimeout(this.wd); this.cur = null;
      const took = Date.now() - t0;
      const bad = failed || (engine==='local' && took < 120 + text.length*8);   // local engine "finished" without speaking
      if(bad){
        // first failure: say the same chunk again once
        if(!this.retried){ this.retried = true; this.useDefault = true; setTimeout(()=>this.speak(g), 100); return; }
        // the device voice does not work for this language: use the online voice from here on
        if(engine==='local' && pre!=='en' && this.canAudio && !this.forceOnline[pre]){
          this.forceOnline[pre] = true; this.retried = false; this.useDefault = false; this.tell(pre);
          this.ensureAudio(); setTimeout(()=>this.speak(g), 50); return;
        }
        if(failed){
          if(++this.errRun >= 4){ this.state='idle'; this.setActive(null); this.emit(); toast(t(engine==='online'?'errTts':'noVoice',{l:this.langName(pre)})); return; }
        } else if(++this.quick >= 2) this.warnOnce();
      } else { this.errRun = 0; this.quick = 0; }
      this.retried = false; this.useDefault = false; this.p++;
      this.speak(g);
    };
    if(engine==='online'){
      this.speakOnline(text, s.lang, { start:started, end:()=>advance(false), err:()=>advance(true), denied });
    } else {
      const u = new SpeechSynthesisUtterance(text);
      u.lang = s.lang; u.rate = settings.rate;
      const v = this.useDefault ? null : this.pick(s.lang); if(v) u.voice = v;
      u.onstart = started;
      u.onend = () => advance(false);
      u.onerror = e => {
        if(g!==this.gen) return;
        if(e.error==='canceled' || e.error==='interrupted') return;     // our own cancel() calls
        if(e.error==='not-allowed'){ denied(); return; }
        advance(true);
      };
      this.cur = u;                    // keep a reference: Chrome may garbage-collect it and never fire onend
      speechSynthesis.speak(u);
    }
    // safety net: if no end/error event ever arrives, repeat once, then move on instead of freezing
    clearTimeout(this.wd);
    this.wd = setTimeout(() => {
      if(done || g!==this.gen) return; done = true; this.cur = null; stopEngine();
      if(!this.retried){ this.retried = true; this.useDefault = true; }
      else { this.retried = false; this.useDefault = false; this.p++; }
      setTimeout(()=>this.speak(g), 100);
    }, (engine==='online' ? 9000 : 4000) + text.length*100/Math.max(.5, settings.rate));
  },
  pause(){ if(this.state!=='playing') return; this.gen++; clearTimeout(this.wd); if(this.hasSpeech) speechSynthesis.cancel(); this.haltAudio(); this.state='paused'; this.emit(); },
  resume(){ if(this.state!=='paused') return; this.state='playing'; this.gen++; this.retried=false; this.useDefault=false; const g=this.gen; setTimeout(()=>this.speak(g),60); this.emit(); },
  stop(silent){
    this.gen++; clearTimeout(this.wd); if(this.hasSpeech) speechSynthesis.cancel(); this.haltAudio();
    this.state='idle'; this.segs=[]; this.i=0; this.reset(); this.setActive(null); this.onDone=null;
    if(!silent) this.emit();
  }
};
if(Narr.hasSpeech){ Narr.load(); speechSynthesis.onvoiceschanged = () => { Narr.load(); refreshVoiceUi(); }; }
window.addEventListener('pagehide', () => Narr.stop(true));

/* ---------------------------------------------------------------------
   chrome: header, nav, auth box, footer
   --------------------------------------------------------------------- */
const VIEWS = ['home','scan','chars','time','quiz','about','book','me'];
const EPIC_VIEWS = ['chars','time','quiz','book'];     // sections controlled by the selected epic
function renderChrome(){
  document.documentElement.lang = state.lang;
  document.title = 'Pāṭhaka — ' + t('tag');
  $('#tagline').textContent = t('tag');
  $('#skipLink').textContent = t('skip');
  $('#langLabel').textContent = t('language');
  const sel=$('#langSel'); sel.setAttribute('aria-label', t('language'));
  sel.innerHTML = LANGS.map(l=>`<option value="${l.id}" lang="${l.id}"${l.id===state.lang?' selected':''}>${esc(l.native)}</option>`).join('');
  const link = ([v,k]) => `<a class="nav-link" href="#/${v}"${state.view===v?' aria-current="page"':''}>${esc(t(k))}</a>`;
  const inEpic = EPIC_VIEWS.includes(state.view), onChars = state.view==='chars';
  const dd = `<div class="nav-dd" id="navDd">
    <button class="nav-link nav-dd-btn" type="button" id="ddBtn" data-act="dd-toggle" aria-haspopup="menu" aria-expanded="false" aria-controls="ddMenu"${onChars?' aria-current="true"':''}>${esc(t('itihasa'))}${inEpic?` <small>· ${esc(t('dd_'+state.epic))}</small>`:''} <span class="caret" aria-hidden="true">▾</span></button>
    <ul class="dd-menu" id="ddMenu" role="menu" aria-label="${esc(t('itihasa'))}" hidden>${
      ['mb','ra'].map(k=>`<li role="none"><button class="dd-item" type="button" role="menuitemradio" tabindex="-1" data-act="dd-epic" data-e="${k}" aria-checked="${state.epic===k}">${esc(t('dd_'+k))}</button></li>`).join('')
    }</ul></div>`;
  // Home | Manuscript | ITIHASA ▾ | Timeline | Quiz | Folio reader   (Characters lives inside ITIHASA)
  $('#nav').innerHTML = link(['home','nav_home']) + dd + link(['book','nav_book']) + link(['time','nav_time']) + link(['quiz','nav_quiz']) + link(['scan','nav_scan']) + (me()?link(['me','nav_me']):'');
  const u=me();
  $('#authBox').innerHTML = u
    ? `<span class="hello">${esc(t('hello',{n:u.name}))}</span><button class="brass" data-act="logout" type="button">${esc(t('logout'))}</button>`
    : `<button class="brass" data-act="login-open" type="button">${esc(t('login'))}</button><button class="brass" data-act="signup-open" type="button">${esc(t('signup'))}</button>`;
  $('#readerNote').textContent = t('scanNote');
  $('#foot').textContent = t('footer');
}

/* ---------------------------------------------------------------------
   views
   --------------------------------------------------------------------- */
function page(inner, opts={}){
  return `<div class="spread${opts.single?' single':''}">${inner}</div>`;
}

/* ----- reader ----- */
function viewRead(){
  const n=PASSAGES.length, p=PASSAGES[state.idx], pre=state.lang;
  const verse = p.verse ? `
    <div class="verse" id="verseBlock" lang="sa">
      <p class="dev">${esc(p.verse.dev).replace(/\n/g,'<br>')}</p>
      <p class="iast">${esc(p.verse.iast).replace(/\n/g,'<br>')}</p>
    </div>
    <p class="meaning" id="meaningBlock" lang="${pre}"><span class="lab">${esc(t('meaning'))}</span>${esc(tx(p.verse.meaning))}</p>` : '';
  const story = sentences(tx(p.text)).map((s,i)=>`<span class="sent" data-i="${i}">${esc(s)}</span>`).join(' ');
  const left = `
  <section class="page page-left" aria-label="${esc(tx(p.title))}">
    <div class="frame">
      <div class="runhead"><span class="title">${esc(tx(PARVA[p.parva]))}</span><span>${esc(t('folio',{n:state.idx+1,m:n}))}</span></div>
      <div class="scroll" lang="${pre}">
        <h2 class="folio-title" id="folioTitle">${esc(tx(p.title))}</h2>
        ${verse}
        <p class="story" id="story">${story}</p>
        <div class="folio-nav">
          <button class="quiet small" data-act="prevf" type="button"${state.idx===0?' disabled':''}>${esc(t('prev'))}</button>
          <button class="quiet small" data-act="nextf" type="button"${state.idx===n-1?' disabled':''}>${esc(t('next'))}</button>
        </div>
      </div>
    </div>
  </section>`;
  const index = PASSAGES.map((q,i)=>`
    <li><button type="button" data-act="goto" data-i="${i}"${i===state.idx?' aria-current="true"':''}>
      <span class="n">${i+1}</span><span>${esc(tx(q.title))}</span><span class="p">${esc(tx(PARVA[q.parva]))}</span>
    </button></li>`).join('');
  const hasVoices = Narr.voices.length>0, missing = hasVoices && !Narr.forLang(pre).length && pre!=='en';
  const right = `
  <section class="page page-right" aria-label="${esc(t('narrator'))}">
    <div class="frame">
      <div class="runhead"><span class="title">${esc(t('narrator'))}</span><span id="narrProg" class="progress"></span></div>
      <div class="scroll">
        <div class="narr">
          <h3>${esc(t('narrator'))}</h3>
          <div class="narr-row">
            <button class="seal" id="bPlay" data-act="play" type="button">${esc(t('listen'))}</button>
            <button class="seal" id="bPause" data-act="pause" type="button" hidden>${esc(t('pause'))}</button>
            <button class="quiet" id="bStop" data-act="stop" type="button" hidden>${esc(t('stop'))}</button>
          </div>
          <div class="warn" id="voiceNote"${missing?'':' hidden'}>${esc(t('noVoice',{l:t('langName')}))}</div>
          <label class="ctl"><span>${esc(t('speed'))} <output id="rateOut">${settings.rate.toFixed(2)}×</output></span>
            <input type="range" id="rate" min="0.6" max="1.3" step="0.05" value="${settings.rate}"></label>
          <label class="ctl"><span>${esc(t('voice'))}</span><select class="inp" id="voiceSel"></select></label>
          <label class="check"><input type="checkbox" id="chkVerse"${settings.readVerse?' checked':''}> ${esc(t('readVerse'))}</label>
          <label class="check"><input type="checkbox" id="chkOnline"${settings.online?' checked':''}> ${esc(t('onlineVoice'))}</label>
          <label class="check"><input type="checkbox" id="chkNext"${settings.autoNext?' checked':''}> ${esc(t('autoNext'))}</label>
        </div>
        <h3>${esc(t('folios'))}</h3>
        <ul class="index" lang="${pre}">${index}</ul>
      </div>
    </div>
  </section>`;
  return page(left+right);
}
function readerSegs(){
  const p=PASSAGES[state.idx], sp=LANGS[li()].speech, segs=[];
  segs.push({ text:tx(p.title), lang:sp, el:$('#folioTitle') });
  if(p.verse){
    if(settings.readVerse) segs.push({ text:p.verse.dev.replace(/\n/g,' '), lang:'hi-IN', el:$('#verseBlock') });
    segs.push({ text:tx(p.verse.meaning), lang:sp, el:$('#meaningBlock') });
  }
  $$('#story .sent').forEach(el => segs.push({ text:el.textContent, lang:sp, el }));
  return segs;
}
function startReader(){
  const ok = Narr.play(readerSegs(), 0);
  if(!ok) return;
  Narr.onDone = () => {
    if(settings.autoNext && state.view==='read' && state.idx < PASSAGES.length-1){
      state.autoplay = true; location.hash = '#/read/' + (state.idx+1);
    }
  };
}
function updReader(){
  const pl=$('#bPlay'), pa=$('#bPause'), st=$('#bStop'); if(!pl) return;
  const s=Narr.state;
  pl.hidden = s==='playing'; pa.hidden = s!=='playing'; st.hidden = s==='idle';
  const pr=$('#narrProg'); if(pr) pr.textContent = (s!=='idle' && Narr.segs.length) ? `${Math.min(Narr.i+1,Narr.segs.length)} / ${Narr.segs.length}` : '';
}
function refreshVoiceUi(){
  const sel=$('#voiceSel');
  if(sel){
    const pre=state.lang, list=Narr.forLang(pre);
    sel.innerHTML = `<option value="">${esc(t('voiceAuto'))}</option>` + list.map(v=>`<option value="${esc(v.voiceURI)}"${settings.voices[pre]===v.voiceURI?' selected':''}>${esc(v.name)} (${esc(v.lang)})</option>`).join('');
    const note=$('#voiceNote'); if(note) note.hidden = !(Narr.voices.length && !list.length && pre!=='en');
  }
}

/* ----- characters ----- */
function initialOf(devName){
  const m = devName.match(/^(?:[\u0915-\u0939]\u094D)*[\u0915-\u0939\u0905-\u0914][\u093E-\u094C\u0901-\u0903]*/);
  return m ? m[0] : devName.slice(0,1);
}
/* ----- epic tabs shared by Characters, Timeline and Quiz ----- */
function epicTabs(){
  return `<div class="epic-tabs" role="tablist" aria-label="${esc(t('epicPick'))}">`+
    ['mb','ra'].map(k=>`<button class="epic-tab" type="button" role="tab" data-act="epic" data-e="${k}" aria-selected="${state.epic===k}" tabindex="${state.epic===k?0:-1}">${esc(t('epic_'+k))}</button>`).join('')+`</div>`+
    `<nav class="sec-tabs" aria-label="${esc(t('dd_'+state.epic))}">`+
    ['chars','time','quiz'].map(v=>`<a href="#/${v}"${state.view===v?' aria-current="page"':''}>${esc(t('nav_'+v))}</a>`).join('')+`</nav>`;
}
const CHAR_GROUPS = { mb:['all','pandava','kaurava','elders','others'], ra:['all','ayodhya','lanka','allies'] };
function viewChars(){
  const pool = CHARS.filter(c => (c.epic||'mb')===state.epic);
  const chips = CHAR_GROUPS[state.epic].map(g=>`<button class="chip" type="button" data-act="filter" data-g="${g}" aria-pressed="${state.charFilter===g}">${esc(g==='all'?t('all'):t('g_'+g))}</button>`).join('');
  const list = pool.filter(c => state.charFilter==='all' || c.g===state.charFilter);
  const cards = list.map(c=>`
    <button class="char" type="button" data-act="char" data-id="${c.id}" data-g="${c.g}">
      <span class="portrait">${portrait(c)}</span>
      <span class="nm">${esc(tx(c.name))}</span>
      ${state.lang!=='hi' ? `<span class="dv" lang="hi">${esc(c.name[1])}</span>` : ''}
      <span class="rl">${esc(tx(c.role))}</span>
      <span class="sd">${esc(sentences(tx(c.bio))[0]||'')}</span>
    </button>`).join('');
  return page(`
  <section class="page page-left" aria-label="${esc(t('charsTitle'))}">
    <div class="frame">
      <div class="runhead"><span class="title">${esc(t('charsTitle'))}</span><span>${list.length} / ${pool.length}</span></div>
      <div class="scroll" lang="${state.lang}">
        ${epicTabs()}
        <p class="lede">${esc(t('charsIntro2'))}</p>
        <div class="chips" role="group" aria-label="${esc(t('charsTitle'))}">${chips}</div>
        <div class="grid">${cards}</div>
      </div>
    </div>
  </section>`, {single:true});
}
function openChar(id){
  const c = CHARS.find(x=>x.id===id); if(!c) return;
  const dlg=$('#dlg'); dlg.dataset.kind='char'; dlg.className='slip wide';
  const bio = sentences(tx(c.bio)).map(s=>`<span class="sent">${esc(s)}</span>`).join(' ');
  const imp = c.imp ? sentences(tx(c.imp)).map(s=>`<span class="sent">${esc(s)}</span>`).join(' ') : '';
  dlg.innerHTML = `<div class="slipbody" lang="${state.lang}">
    <span class="portrait pic-lg">${portrait(c)}</span>
    <span class="tag">${esc(t('g_'+c.g))}</span>
    <h2 id="cName">${esc(tx(c.name))}</h2>
    ${state.lang!=='hi' ? `<p class="dev-sub" lang="hi">${esc(c.name[1])}</p>` : ''}
    <p class="role" id="cRole" style="color:var(--rubric);font-style:italic">${esc(tx(c.role))}</p>
    <p id="cBio">${bio}</p>
    ${imp ? `<p id="cImp" class="why"><span class="lab">${esc(t('whyMatters'))}</span> ${imp}</p>` : ''}
    <div class="row">
      <button class="seal" id="cPlay" data-act="char-play" data-id="${c.id}" type="button">${esc(t('listen'))}</button>
      <button class="quiet" id="cStop" data-act="char-stop" type="button" hidden>${esc(t('stop'))}</button>
      <button class="quiet" data-act="closeDlg" type="button">${esc(t('close'))}</button>
    </div></div>`;
  if(!dlg.open) dlg.showModal();
}
function playChar(id){
  const c=CHARS.find(x=>x.id===id), lg=spLang(c.bio);
  const segs=[{text:tx(c.name)+'. '+tx(c.role), lang:lg, el:$('#cName')}];
  $$('#cBio .sent, #cImp .sent').forEach(el=>segs.push({text:el.textContent, lang:lg, el}));
  Narr.play(segs,0);
}
function updChar(){
  const p=$('#cPlay'), s=$('#cStop'); if(!p||!s) return;
  p.hidden = Narr.state==='playing'; s.hidden = Narr.state==='idle';
}

/* ----- timeline ----- */
const evList = () => state.epic==='ra' ? EVENTS_RA : EVENTS;
function viewTime(){
  const ra = state.epic==='ra', list = evList(), sect = ra ? KANDA : PARVA;
  const ttl = t(ra?'timeTitleRa':'timeTitle');
  const parts=[...new Set(list.map(e=>e.p))], tl=state.tl||(state.tl={mb:0,ra:0}), cur=Math.min(tl[state.epic]||0,list.length-1), cp=list[cur].p;
  const chips=parts.map(p=>`<button class="quiet small tlp" type="button" data-act="tl-part" data-p="${p}" aria-current="${p===cp}">${esc(tx(sect[p]))} <small>(${list.filter(e=>e.p===p).length})</small></button>`).join('');
  const pills=list.map((e,i)=>`<button class="quiet small tlp" type="button" data-act="tl-ev" data-i="${i}" data-p="${e.p}" aria-current="${i===cur}"${e.p===cp?'':' hidden'}>${i+1}. ${esc(tx(e.t))}</button>`).join('');
  const items = list.map((e,i)=>`
    <li data-i="${i}"${i===cur?'':' hidden'}>
      <span class="no" aria-hidden="true">${i+1}</span>
      <span class="pv">${esc(tx(sect[e.p]))}</span>
      <h3>${esc(tx(e.t))}</h3>
      <p>${esc(tx(e.d))}</p>
      <button class="quiet small" type="button" data-act="tl-play" data-i="${i}">${esc(t('listen'))}</button>
    </li>`).join('');
  return page(`
  <section class="page page-left" aria-label="${esc(ttl)}">
    <div class="frame">
      <div class="runhead"><span class="title">${esc(ttl)}</span><span>${list.length}</span></div>
      <div class="scroll" lang="${state.lang}">
        ${epicTabs()}
        <p class="lede">${esc(t(ra?'timeIntroRa':'timeIntro'))}</p>
        <div class="tl-top">
          <button class="seal" id="tlPlay" data-act="tl-all" type="button">${esc(t('listenAll'))}</button>
          <button class="quiet" id="tlPause" data-act="pause" type="button" hidden>${esc(t('pause'))}</button>
          <button class="quiet" id="tlStop" data-act="stop" type="button" hidden>${esc(t('stop'))}</button>
        </div>
        <div class="tl-parts" role="group" aria-label="${esc(ttl)}">${chips}</div>
        <div class="tl-parts tl-evs" id="tlEvs">${pills}</div>
        <ol class="tl" id="tl">${items}</ol>
        <div class="tl-step"><button class="quiet" type="button" data-act="tl-step" data-d="-1" id="tlPrev" aria-label="Previous">◀</button><span id="tlCount">${cur+1} / ${list.length}</span><button class="quiet" type="button" data-act="tl-step" data-d="1" id="tlNext" aria-label="Next">▶</button></div>
      </div>
    </div>
  </section>`, {single:true});
}

function tlShow(i){
  const list=evList(), n=list.length; i=Math.max(0,Math.min(n-1,i)); const p=list[i].p;
  (state.tl||(state.tl={mb:0,ra:0}))[state.epic]=i;
  $$('#tl li').forEach(li=>li.hidden=(+li.dataset.i!==i));
  $$('[data-act=tl-part]').forEach(b=>b.setAttribute('aria-current',b.dataset.p===p));
  $$('#tlEvs [data-act=tl-ev]').forEach(b=>{ b.hidden=b.dataset.p!==p; b.setAttribute('aria-current',+b.dataset.i===i); });
  const c=$('#tlCount'); if(c) c.textContent=(i+1)+' / '+n;
  const a=$('#tlPrev'), z=$('#tlNext'); if(a) a.disabled=i===0; if(z) z.disabled=i===n-1;
}
let tlObs=null;
function tlInit(){ if(tlObs){ tlObs.disconnect(); tlObs=null; } const ol=$('#tl'); if(!ol) return; tlShow(Math.min((state.tl&&state.tl[state.epic])||0,evList().length-1));
  tlObs=new MutationObserver(ms=>{ for(const m of ms){ const li=m.target; if(li.classList&&li.classList.contains('speaking')&&li.dataset.i!=null) tlShow(+li.dataset.i); } });
  tlObs.observe(ol,{attributes:true,attributeFilter:['class'],subtree:true}); }
function eventSeg(i){
  const e=evList()[i];
  return { text: tx(e.t)+'. '+tx(e.d), lang: spLang(e.d), el: $('#tl li[data-i="'+i+'"]') };
}
function updTimeline(){
  const pl=$('#tlPlay'); if(!pl) return;
  const s=Narr.state;
  pl.hidden = s==='playing'; $('#tlPause').hidden = s!=='playing'; $('#tlStop').hidden = s==='idle';
  pl.textContent = s==='paused' ? t('listen') : t('listenAll');
}

/* ----- quiz ----- */
function shuffle(a){ a=a.slice(); for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; }

/* ===== Quiz levels: easy (choose), medium (type), hard (passage) ===== */
const MED = { mb:[
 {q:["Who composed the Mahabharata, according to tradition?","परम्परा के अनुसार महाभारत की रचना किसने की?","மரபின்படி மகாபாரதத்தை இயற்றியவர் யார்?","సంప్రదాయం ప్రకారం మహాభారతాన్ని రచించినవారు ఎవరు?"],a:["Vyasa","व्यास","வியாசர்","వ్యాసుడు","vyas","வியாசன்","వ్యాస"]},
 {q:["Who wrote the epic down as Vyasa dictated it?","व्यास के बोलने पर महाकाव्य किसने लिखा?","வியாசர் சொல்லச் சொல்ல காவியத்தை எழுதியவர் யார்?","వ్యాసుడు చెబుతుంటే ఇతిహాసాన్ని వ్రాసినవారు ఎవరు?"],a:["Ganesha","गणेश","விநாயகர்","వినాయకుడు","ganesh","vinayaka","கணேசன்","గణేశుడు"]},
 {q:["By what name is Devavrata known after his terrible vow?","भीषण प्रतिज्ञा के बाद देवव्रत किस नाम से जाने गए?","கடுமையான சபதத்துக்குப் பின் தேவவிரதன் எந்தப் பெயரால் அறியப்பட்டான்?","భయంకర ప్రతిజ్ఞ తరువాత దేవవ్రతుడు ఏ పేరుతో పిలువబడ్డాడు?"],a:["Bhishma","भीष्म","பீஷ்மர்","భీష్ముడు","பீஷ்மன்","భీష్మ"]},
 {q:["Who played the dice on Duryodhana’s behalf?","दुर्योधन की ओर से पासे किसने खेले?","துரியோதனனுக்காகப் பகடை ஆடியவர் யார்?","దుర్యోధనుని తరఫున పాచికలు ఆడినవారు ఎవరు?"],a:["Shakuni","शकुनि","சகுனி","శకుని","shakuni"]},
 {q:["Who described the war to the blind king Dhritarashtra?","अन्धे राजा धृतराष्ट्र को युद्ध का वर्णन किसने सुनाया?","பார்வையற்ற மன்னன் திருதராஷ்டிரனுக்குப் போரை விவரித்தவர் யார்?","అంధరాజు ధృతరాష్ట్రునికి యుద్ధాన్ని వివరించినవారు ఎవరు?"],a:["Sanjaya","सञ्जय","சஞ்சயன்","సంజయుడు","sanjay","संजय","సంజయ"]}],
 ra:[
 {q:["Whom did Rama marry?","राम ने किससे विवाह किया?","ராமர் யாரை மணந்தார்?","రాముడు ఎవరిని వివాహం చేసుకున్నాడు?"],a:["Sita","सीता","சீதை","సీత","seetha"]},
 {q:["Who was the king of Lanka?","लंका का राजा कौन था?","இலங்கையின் மன்னன் யார்?","లంక రాజు ఎవరు?"],a:["Ravana","रावण","ராவணன்","రావణుడు","ravan","రావణ"]},
 {q:["Which queen asked for Rama to be sent to the forest?","किस रानी ने राम को वन भेजने की माँग की?","ராமரைக் காட்டுக்கு அனுப்பக் கேட்ட ராணி யார்?","రాముడిని అడవికి పంపమని కోరిన రాణి ఎవరు?"],a:["Kaikeyi","कैकेयी","கைகேயி","కైకేయి","kaikei"]},
 {q:["Who leapt across the ocean to find Sita?","सीता को खोजने के लिए समुद्र किसने लाँघा?","சீதையைத் தேடிக் கடலைத் தாண்டியவர் யார்?","సీతను వెతకడానికి సముద్రాన్ని దాటినవారు ఎవరు?"],a:["Hanuman","हनुमान","அனுமன்","హనుమంతుడు","hanumaan","ஹனுமான்","హనుమాన్"]},
 {q:["What is the bridge built across the sea to Lanka called?","लंका तक समुद्र पर बने पुल का नाम क्या है?","இலங்கைக்குக் கடலில் கட்டிய பாலத்தின் பெயர் என்ன?","లంకకు సముద్రంపై కట్టిన వంతెన పేరు ఏమిటి?"],a:["Rama Setu","राम सेतु","ராமர் பாலம்","రామసేతు","setu","ramsetu","சேது","సేతు"]}]};
Object.values(MED).forEach(b=>b.forEach(x=>{ x.c='ok'; x.e=["Answer: "+x.a[0],"उत्तर: "+x.a[1],"விடை: "+x.a[2],"సమాధానం: "+x.a[3]]; }));
const HARD = { mb:[
 {ps:['mb','p2'],q:["Why did Devavrata vow never to marry?","देवव्रत ने कभी विवाह न करने की प्रतिज्ञा क्यों की?","தேவவிரதன் ஏன் திருமணமே செய்வதில்லை என்று சபதம் செய்தான்?","దేవవ్రతుడు పెళ్ళే చేసుకోనని ఎందుకు ప్రతిజ్ఞ చేశాడు?"],
  o:[["So no son of his could rival Satyavati’s children","ताकि उसकी सन्तान सत्यवती के पुत्रों की प्रतिद्वन्द्वी न बने","தன் பிள்ளைகள் சத்தியவதியின் பிள்ளைகளுக்குப் போட்டியாகாமல் இருக்க","తన సంతానం సత్యవతి పుత్రులకు పోటీ కాకుండా ఉండేందుకు"],["Because he wanted to become a sage","क्योंकि वे ऋषि बनना चाहते थे","அவன் முனிவராக விரும்பியதால்","అతడు ఋషి కావాలనుకున్నందున"],["Because the gods commanded it","क्योंकि देवताओं ने आज्ञा दी थी","தேவர்கள் கட்டளையிட்டதால்","దేవతలు ఆజ్ఞాపించినందున"]],c:'0'},
 {ps:['mb','p3'],q:["What question did Draupadi ask the hall?","द्रौपदी ने सभा से कौन-सा प्रश्न पूछा?","திரௌபதி சபையில் எந்தக் கேள்வியை எழுப்பினாள்?","ద్రౌపది సభను ఏ ప్రశ్న అడిగింది?"],
  o:[["Whether a man who had lost himself could stake her","क्या स्वयं को हार चुका व्यक्ति उन्हें दाँव पर लगा सकता है","தன்னையே இழந்தவன் தன்னைப் பணயம் வைக்கலாமா என்று","తనను తాను ఓడినవాడు తనను పణం పెట్టగలడా అని"],["Whether Shakuni had cheated at dice","क्या शकुनि ने पासों में छल किया था","சகுனி பகடையில் ஏமாற்றினானா என்று","శకుని పాచికలలో మోసం చేశాడా అని"],["Why the Pandavas had to leave Hastinapura","पाण्डवों को हस्तिनापुर क्यों छोड़ना पड़ा","பாண்டவர்கள் ஏன் ஹஸ்தினாபுரத்தை விட்டு நீங்க வேண்டும் என்று","పాండవులు హస్తినాపురాన్ని ఎందుకు వీడాలని"]],c:'0'}],
 ra:[
 {ps:['ra',2],q:["What two things did Kaikeyi ask for?","कैकेयी ने कौन-सी दो बातें माँगीं?","கைகேயி கேட்ட இரண்டு வரங்கள் எவை?","కైకేయి కోరిన రెండు వరాలు ఏవి?"],
  o:[["Bharata crowned, and Rama exiled for fourteen years","भरत का राज्याभिषेक और राम को चौदह वर्ष का वनवास","பரதனுக்கு முடிசூட்டல், ராமருக்குப் பதினான்கு ஆண்டு வனவாசம்","భరతునికి పట్టాభిషేకం, రామునికి పద్నాలుగేళ్ల వనవాసం"],["Rama crowned, and Bharata exiled for fourteen years","राम का राज्याभिषेक और भरत को चौदह वर्ष का वनवास","ராமருக்கு முடிசூட்டல், பரதனுக்குப் பதினான்கு ஆண்டு வனவாசம்","రామునికి పట్టాభిషేకం, భరతునికి పద్నాలుగేళ్ల వనవాసం"],["Sita sent away and Lakshmana crowned","सीता का त्याग और लक्ष्मण का राज्याभिषेक","சீதையை அனுப்புதல், லட்சுமணனுக்கு முடிசூட்டல்","సీతను పంపివేయడం, లక్ష్మణునికి పట్టాభిషేకం"]],c:'0'},
 {ps:['ra',4],q:["What did Hanuman give Sita in Lanka?","हनुमान ने लंका में सीता को क्या दिया?","அனுமன் இலங்கையில் சீதைக்கு என்ன கொடுத்தான்?","హనుమంతుడు లంకలో సీతకు ఏమి ఇచ్చాడు?"],
  o:[["Rama’s ring and message","राम की अँगूठी और सन्देश","ராமரின் மோதிரமும் செய்தியும்","రాముని ఉంగరం, సందేశం"],["A bow from Lakshmana","लक्ष्मण का धनुष","லட்சுமணனின் வில்","లక్ష్మణుని విల్లు"],["A garland from Sugriva","सुग्रीव की माला","சுக்ரீவனின் மாலை","సుగ్రీవుని మాల"]],c:'0'}]};
Object.values(HARD).forEach(b=>b.forEach(x=>{ x.e=x.o[+x.c]; }));
const BANKS={easy:QUIZZES,medium:MED,hard:HARD};
/* ===== Questions generated from the existing four-language characters & events ===== */
(function(){
  const sh=a=>a.slice().sort(()=>Math.random()-.5), pick=(a,x,n)=>sh(a.filter(y=>y!==x)).slice(0,n);
  const T=(tpl,v)=>tpl.map((s,i)=>s.split('{x}').join(v[i]!=null?v[i]:v[0]));
  const medE=a=>["Answer: "+a[0],"उत्तर: "+a[1],"விடை: "+a[2],"సమాధానం: "+a[3]];
  const al=n=>n.concat(n.map(x=>x.split(/\s+/)[0]).filter(f=>f.length>2));
  const TP={
   role:["Which character is described as: “{x}”?","किस पात्र का वर्णन इस प्रकार है: “{x}”?","“{x}” என்று விவரிக்கப்படும் கதாபாத்திரம் யார்?","“{x}” అని వర్ణించబడిన పాత్ర ఎవరు?"],
   grp:["Which group does {x} belong to?","{x} किस समूह से सम्बन्धित हैं?","{x} எந்தக் குழுவைச் சேர்ந்தவர்?","{x} ఏ సమూహానికి చెందినవారు?"],
   part:["In which part of the epic does the event “{x}” occur?","“{x}” घटना महाकाव्य के किस भाग में आती है?","“{x}” என்ற நிகழ்வு காவியத்தின் எந்தப் பகுதியில் வருகிறது?","“{x}” అనే ఘట్టం ఇతిహాసంలో ఏ భాగంలో వస్తుంది?"],
   pev:["Which of these events belongs to {x}?","इनमें से कौन-सी घटना {x} की है?","இவற்றில் {x} பகுதியைச் சேர்ந்த நிகழ்வு எது?","వీటిలో {x}కు చెందిన ఘట్టం ఏది?"],
   wev:["Which event does this passage describe?","यह अनुच्छेद किस घटना का वर्णन करता है?","இந்தப் பகுதி எந்த நிகழ்வை விவரிக்கிறது?","ఈ భాగం ఏ ఘట్టాన్ని వివరిస్తుంది?"],
   wch:["Which character does this passage describe?","यह अनुच्छेद किस पात्र का वर्णन करता है?","இந்தப் பகுதி எந்தக் கதாபாத்திரத்தை விவரிக்கிறது?","ఈ భాగం ఏ పాత్రను వివరిస్తుంది?"],
   tname:["Type the name of the character described as: “{x}”","वह पात्र लिखिए जिसका वर्णन है: “{x}”","“{x}” என்று விவரிக்கப்படும் கதாபாத்திரத்தின் பெயரைத் தட்டச்சு செய்யுங்கள்","“{x}” అని వర్ణించబడిన పాత్ర పేరు టైప్ చేయండి"],
   tpart:["Type the name of the part of the epic in which “{x}” occurs","“{x}” जिस भाग में आती है, उसका नाम लिखिए","“{x}” வரும் பகுதியின் பெயரைத் தட்டச்சு செய்யுங்கள்","“{x}” వచ్చే భాగం పేరు టైప్ చేయండి"]};
  ['mb','ra'].forEach(ep=>{
    const names=ep==='ra'?KANDA:PARVA, ev=ep==='ra'?EVENTS_RA:EVENTS, ch=CHARS.filter(c=>(c.epic||'mb')===ep), easy=QUIZZES[ep], med=MED[ep], hard=HARD[ep];
    const parts=[...new Set(ev.map(e=>e.p))], ids=ch.map(c=>c.id), grps=CHAR_GROUPS[ep].slice(1).filter(g=>ch.some(c=>c.g===g));
    parts.forEach(p=>NM['pt:'+p]=names[p]); ev.forEach((e,i)=>NM['ev:'+ep+i]=e.t); grps.forEach(g=>NM['gr:'+g]=UI['g_'+g]);
    ch.forEach(c=>{
      easy.push({q:T(TP.role,c.role),o:[c.id].concat(pick(ids,c.id,3)),c:c.id,e:c.bio});
      if(grps.length>2) easy.push({q:T(TP.grp,c.name),o:grps.map(g=>'gr:'+g),c:'gr:'+c.g,e:c.role});
      med.push({q:T(TP.tname,c.role),a:al(c.name),c:'ok',e:medE(c.name)});
      hard.push({pt:c.bio,q:TP.wch,o:[c.name].concat(pick(ch.map(x=>x.name),c.name,3)),c:'0',e:c.name});
    });
    ev.forEach((e,i)=>{
      const exp=e.d.length>=4?e.d:medE(names[e.p]), others=ev.map((x,j)=>j).filter(j=>ev[j].p!==e.p);
      easy.push({q:T(TP.part,e.t),o:['pt:'+e.p].concat(pick(parts,e.p,3).map(p=>'pt:'+p)),c:'pt:'+e.p,e:exp});
      easy.push({q:T(TP.pev,names[e.p]),o:['ev:'+ep+i].concat(pick(others,-1,3).map(j=>'ev:'+ep+j)),c:'ev:'+ep+i,e:exp});
      med.push({q:T(TP.tpart,e.t),a:al(names[e.p]),c:'ok',e:medE(names[e.p])});
      hard.push({pt:e.d,q:TP.wev,o:[e.t].concat(pick(ev.map(x=>x.t),e.t,3)),c:'0',e:e.t});
    });
  });
})();

const nrm=v=>String(v).normalize('NFD').replace(/[\u0300-\u036f\s'’.\-]/g,'').toLowerCase();
const LV=[['easy',["Easy","आसान","எளிது","సులభం"],["Choose the answer","उत्तर चुनें","விடையைத் தேர்ந்தெடுங்கள்","సమాధానం ఎంచుకోండి"]],['medium',["Medium","मध्यम","நடுத்தரம்","మధ్యస్థం"],["Type the answer","उत्तर लिखें","விடையைத் தட்டச்சு செய்யுங்கள்","సమాధానం టైప్ చేయండి"]],['hard',["Hard","कठिन","கடினம்","కఠినం"],["Read a passage, then answer","अनुच्छेद पढ़ें, फिर उत्तर दें","பகுதியைப் படித்து விடையளியுங்கள்","భాగం చదివి సమాధానం ఇవ్వండి"]]];
function lvlPick(){ const cur=state.level||'easy'; return `<div class="row" role="group" style="margin:10px 0">${LV.map(l=>`<button class="${cur===l[0]?'seal':'quiet'}" type="button" data-act="quiz-level" data-l="${l[0]}" aria-pressed="${cur===l[0]}">${esc(tx(l[1]))}</button>`).join('')}</div><p class="note">${esc(tx(LV.find(l=>l[0]===cur)[2]))}</p><p class="note">${esc(tx(["{n} questions in this pool · {k} random questions each round","इस पूल में {n} प्रश्न · हर राउंड में {k} यादृच्छिक प्रश्न","இத்தொகுப்பில் {n} கேள்விகள் · ஒவ்வொரு சுற்றிலும் {k} சீரற்ற கேள்விகள்","ఈ పూల్‌లో {n} ప్రశ్నలు · ప్రతి రౌండ్‌లో {k} యాదృచ్ఛిక ప్రశ్నలు"]).split('{n}').join(BANKS[cur][state.epic].length).split('{k}').join(Math.min(QUIZ_LEN,BANKS[cur][state.epic].length)))}</p>`; }
function medInput(q,item,answered){
  if(!answered) return `<div class="row"><input id="qIn" type="text" autocomplete="off" spellcheck="false" style="flex:1;min-width:180px;padding:8px;font:inherit" placeholder="${esc(tx(["Type your answer","अपना उत्तर लिखें","உங்கள் விடையைத் தட்டச்சு செய்யுங்கள்","మీ సమాధానం టైప్ చేయండి"]))}"><button class="seal" type="button" data-act="quiz-submit">OK</button></div>`;
  return `<div class="opt ${q.chosen==='ok'?'ok':'no'}"><span class="mk" aria-hidden="true">${q.chosen==='ok'?'✓':'✗'}</span><span>${esc(q.typed)}</span></div>`;
}
function passHtml(q,item){ if(q.level!=='hard') return ''; const s=item.ps||[], tx0=item.pt||(s[0]==='mb'?PASSAGES.find(p=>p.id===s[1]).text:EVENTS_RA[s[1]].d), note=(tx0.length<4&&li()>0)?`<small style="display:block;font-style:normal;opacity:.7">${esc(tx(["","(अंग्रेज़ी अनुच्छेद)","(ஆங்கிலப் பகுதி)","(ఆంగ్ల భాగం)"]))}</small>`:'';
  return `<blockquote style="border-left:3px solid #c29a3c;margin:8px 0 14px;padding:4px 14px;font-style:italic">${esc(tx(tx0))}${note}</blockquote>`; }
function medSubmit(){ const q=state.quiz; if(!q||q.level!=='medium'||q.chosen!==null) return; const inp=$('#qIn'); if(!inp||!inp.value.trim()) return;
  const item=BANKS.medium[q.epic][q.order[q.i]], ok=item.a.some(x=>nrm(x)===nrm(inp.value)); q.typed=inp.value.trim(); q.chosen=ok?'ok':'x'; if(ok) q.score++; render(); const nx=$('[data-act="quiz-next"]'); if(nx) nx.focus(); }
document.addEventListener('keydown',e=>{ if(e.target.id==='qIn'&&e.key==='Enter'){ e.preventDefault(); medSubmit(); } });
function startQuiz(){
  const lv=state.level||'easy', bank = BANKS[lv][state.epic];
  const order = shuffle(bank.map((_,i)=>i)).slice(0,QUIZ_LEN);
  state.quiz = { epic:state.epic, order, level:lv, opts: order.map(i=> lv==='easy'?shuffle(bank[i].o):lv==='hard'?shuffle(bank[i].o.map((_,j)=>String(j))):[]), i:0, score:0, chosen:null, done:false };
}
function viewQuiz(){
  let inner='';
  const u=me(), q=state.quiz, ep=(q&&q.epic)||state.epic, title=esc(t(ep==='ra'?'quizTitleRa':'quizTitle'));
  const histList = sc => `<ul class="hist">${sc.slice(0,6).map(x=>`<li><span>${esc(new Date(x.d).toLocaleDateString(state.lang==='en'?'en-IN':state.lang+'-IN'))}${x.e?` · ${esc(t('epic_'+x.e))}`:''}</span><span>${x.s} / ${x.m}</span></li>`).join('')}</ul>`;
  if(!u){
    inner = `<div class="gate"><div style="display:flex;justify-content:center">${epicTabs()}</div><h2 class="folio-title">${title}</h2>
      <p class="lede">${esc(t('gateText'))}</p>
      <div class="row" style="justify-content:center">
        <button class="seal" data-act="login-open" type="button">${esc(t('login'))}</button>
        <button class="quiet" data-act="signup-open" type="button">${esc(t('signup'))}</button>
      </div></div>`;
  } else if(!q){
    const sc=(u.scores||[]);
    const best=sc.reduce((b,x)=> (!b||x.s>b.s)?x:b, null);
    const hist = sc.length ? histList(sc) : `<p class="note">${esc(t('noScores'))}</p>`;
    inner = `${epicTabs()}<h2 class="folio-title">${title}</h2>
      <p class="lede">${esc(t('quizPick'))} ${esc(t('quizIntro'))}</p>
      ${lvlPick()}<p><button class="seal" data-act="quiz-start" type="button">${esc(t('start'))}</button></p>
      <h3 style="margin-top:1.4em">${esc(t('yourScores'))}${best?` <span class="note">— ${esc(t('best',{s:best.s,m:best.m}))}</span>`:''}</h3>${hist}`;
  } else if(q.done){
    const total=q.order.length, msg = q.score>=8?'great':(q.score>=5?'good':'low');
    const sc=u.scores||[];
    inner = `${epicTabs()}<h2 class="folio-title">${title}</h2>
      <p class="bigscore">${esc(t('score',{s:q.score,m:total}))}</p>
      <p class="lede">${esc(t(msg))}</p>
      <div class="row"><button class="seal" data-act="quiz-start" type="button">${esc(t('again'))}</button><button class="quiet" data-act="quiz-menu" type="button">${esc(tx(["Change level","स्तर बदलें","நிலையை மாற்று","స్థాయి మార్చు"]))}</button></div>
      <h3 style="margin-top:1.4em">${esc(t('yourScores'))}</h3>
      ${histList(sc)}`;
  } else {
    const item=BANKS[q.level||'easy'][q.epic][q.order[q.i]], total=q.order.length, answered=q.chosen!==null;
    const opts = q.level==='medium' ? medInput(q,item,answered) : q.opts[q.i].map((k,j)=>{
      let cls='opt', mk='', dis=answered?' disabled':'';
      if(answered){ if(k===item.c){cls+=' ok'; mk='✓';} else if(k===q.chosen){cls+=' no'; mk='✗';} }
      return `<button class="${cls}" type="button" data-act="quiz-ans" data-k="${esc(k)}"${dis}><span class="mk" aria-hidden="true">${mk||String.fromCharCode(65+j)}</span><span>${esc(q.level==='hard'?tx(item.o[+k]):optText(k))}</span></button>`;
    }).join('');
    const right = q.chosen===item.c;
    const fb = answered ? `<div class="explain" role="status"><strong>${esc(right?t('correct'):t('wrong'))}</strong> ${esc(tx(item.e))}</div>
      <div class="row"><button class="seal" data-act="quiz-next" type="button">${esc(q.i===total-1?t('seeResult'):t('nextQ'))}</button></div>` : '';
    inner = `<p class="q-count">${esc(t('epic_'+q.epic))} · ${esc(t('qOf',{n:q.i+1,m:total}))}</p>
      ${passHtml(q,item)}<h2 class="q-text">${esc(tx(item.q))}</h2>
      <div class="opts" role="group" aria-label="${esc(tx(item.q))}">${opts}</div>${fb}`;
  }
  return page(`
  <section class="page page-left" aria-label="${esc(t('nav_quiz'))}">
    <div class="frame">
      <div class="runhead"><span class="title">${esc(t('nav_quiz'))}</span><span>${me()?esc(me().name):''}</span></div>
      <div class="scroll" lang="${state.lang}">${inner}</div>
    </div>
  </section>`, {single:true});
}

/* ----- about ----- */
function makerData(){ return Object.assign({}, MAKER_DEFAULTS, store.get('pathaka.maker',{})); }
function safeUrl(u){
  u=(u||'').trim(); if(!u) return '';
  if(!/^https?:\/\//i.test(u)) u='https://'+u;
  try{ const x=new URL(u); return /^https?:$/.test(x.protocol)?x.href:''; }catch(e){ return ''; }
}
function viewHome(){
  const card = k => `<article class="epic-card" data-e="${k}">
      <h3>${esc(t('dd_'+k))}</h3>
      <p>${esc(t('homeBlurb_'+k))}</p>
      <div class="epic-card-links">${['chars','time','quiz'].map(v=>`<button class="chip" type="button" data-act="home-go" data-e="${k}" data-v="${v}">${esc(t('nav_'+v))}</button>`).join('')}</div>
    </article>`;
  const left = `
  <section class="page page-left" aria-label="${esc(t('epicPick'))}">
    <div class="frame">
      <div class="runhead"><span class="title">${esc(t('itihasa'))}</span><span>${esc(t('epicPick'))}</span></div>
      <div class="scroll" lang="${state.lang}">
        ${card('mb')}${card('ra')}
        <p class="home-more"><a href="#/about">${esc(t('aboutMaker'))}</a></p>
      </div>
    </div>
  </section>`;
  const right = `
  <section class="page page-right" aria-label="${esc(t('aboutSite'))}">
    <div class="frame">
      <div class="runhead"><span class="title">${esc(t('aboutSite'))}</span><span lang="sa">पाठकः</span></div>
      <div class="scroll" lang="${state.lang}">
        <p>${esc(t('siteText'))}</p>
        <p class="note">${esc(t('siteNote'))}</p>
        <p>${LANGS.map(l=>`<span class="tag" lang="${l.id}">${esc(l.native)}</span>`).join('')}</p>
      </div>
    </div>
  </section>`;
  return page(left+right);
}
function viewAbout(){
  const ini = n => (n.replace(/^(MVS|K\.)\s*/,'').trim().charAt(0) || n.charAt(0)).toUpperCase();
  const cards = TEAM.map(m=>`
    <li class="member${m.lead?' lead':''}">
      <div class="avatar" aria-hidden="true">${esc(ini(m.name))}</div>
      <div>
        <h3>${esc(m.name)}${m.lead?` <span class="tag lead-tag">${esc(t('teamLead'))}</span>`:''}</h3>
        <p class="role">${esc(tx(m.role))}</p>
        <p class="bio">${esc(tx(m.desc))}</p>
      </div>
    </li>`).join('');
  const left = `
  <section class="page page-left" aria-label="${esc(t('aboutMaker'))}">
    <div class="frame">
      <div class="runhead"><span class="title">${esc(t('aboutMaker'))}</span><span>${TEAM.length}</span></div>
      <div class="scroll" lang="${state.lang}">
        <ul class="team">${cards}</ul>
      </div>
    </div>
  </section>`;
  const right = `
  <section class="page page-right" aria-label="${esc(t('aboutSite'))}">
    <div class="frame">
      <div class="runhead"><span class="title">${esc(t('aboutSite'))}</span><span lang="sa">पाठकः</span></div>
      <div class="scroll" lang="${state.lang}">
        <p>${esc(t('siteText'))}</p>
        <p class="note">${esc(t('siteNote'))}</p>
        <p>${LANGS.map(l=>`<span class="tag" lang="${l.id}">${esc(l.native)}</span>`).join('')}</p>
      </div>
    </div>
  </section>`;
  return page(left+right);
}

/* ---------------------------------------------------------------------
   render + router
   --------------------------------------------------------------------- */
/* ===== Digital books: Mahabharatam & Ramayanam (3D page-turn reader) ===== */
const BK_ORD = Object.keys(PARVA).concat(Object.keys(KANDA));
function bookItems(ep){
  const src = ep==='ra' ? EVENTS_RA.map(e=>({sec:e.p,title:e.t,text:e.d}))
    : PASSAGES.map(p=>({sec:p.parva,title:p.title,text:p.text,verse:p.verse})).concat(EVENTS.map(e=>({sec:e.p,title:e.t,text:e.d})));
  return src.map((x,i)=>Object.assign({o:i},x)).sort((a,b)=>BK_ORD.indexOf(a.sec)-BK_ORD.indexOf(b.sec)||a.o-b.o);
}
let BK=null;
const bkLoad=ep=>store.get('pathaka.book.'+ep,{page:0,marks:[]});
const bkTwo=()=>window.innerWidth>=900;
function bookBuild(ep){
  const names=ep==='ra'?KANDA:PARVA, it=bookItems(ep), P=[], first={}, ttl=t('dd_'+ep);
  const intro = ep==='ra'
    ? 'The Ramayana tells of Rama, prince of Ayodhya: his exile, the abduction of Sita by Ravana, and the war in Lanka. It is traditionally ascribed to the sage Valmiki and is arranged in kandas (books).'
    : 'The Mahabharata is the great story of the Kuru family and the war of Kurukshetra. It is traditionally ascribed to the sage Vyasa and is arranged in eighteen parvas (books). It also contains the Bhagavad Gita.';
  P.push(`<div class="cv"><i>॥</i><h1>${esc(ttl)}</h1><p>${esc(ep==='ra'?'Rāmāyaṇa · Valmiki':'Mahābhārata · Vyasa')}</p><i>❖</i></div>`);
  P.push(`<h2>${esc(ttl)}</h2><p>${esc(intro)}</p><div class="note"><b>About this text.</b> These pages are short retellings written for Pāṭhaka, available in four languages. They are <b>not</b> the original scripture or a published translation. Sanskrit verses (where shown) are the traditional public-domain text. For the full epic, read a complete translation.</div>`);
  P.push('TOC');
  it.forEach(x=>{ const pg=P.length; if(!(x.sec in first)) first[x.sec]=pg;
    P.push(`<div class="sec">${esc(tx(names[x.sec]))}</div><h2>${esc(tx(x.title))}</h2>`+(x.verse?`<div class="verse">${esc(x.verse.dev)}</div><p><i>${esc(tx(x.verse.meaning))}</i></p>`:'')+`<p>${esc(tx(x.text))}</p>`); });
  P.push(`<h2>${esc(ttl)}</h2><p>${esc(tx(["End of this book.","इस ग्रन्थ का समापन।","இந்த நூல் முற்றிற்று.","ఈ గ్రంథం ముగిసింది."]))}</p><div class="note">Retelling: Pāṭhaka project. Not a substitute for the complete epic.</div>`);
  P[2]=null; return {ep,P,first,names};
}
function bkToc(){
  const m=BK.mk, rows=Object.keys(BK.first).map(k=>`<button data-go="${BK.first[k]}">${esc(tx(BK.names[k]))} <span style="float:right">${BK.first[k]}</span></button>`).join('');
  const marks=m.length?`<h2 style="font-size:1.05em;margin-top:14px">Bookmarks</h2><div class="mk">${m.map(n=>`<button data-go="${n}">Page ${n}</button>`).join('')}</div>`:'';
  return `<h2>Contents</h2><div class="toc">${rows}</div>${marks}`;
}
const bkPage=i=>{ if(i<0||i>=BK.P.length) return '<div></div>'; const h=BK.pdf?(i===0?BK.P[0]:`<canvas class="pdfc" data-pg="${i}"></canvas>`):(i===2?bkToc():BK.P[i]); return h+(i>0?`<div class="bk-pgn">${i}</div>`:''); };
const BK_LINKS={
 mb:[['Mahabharata, Volume 1','https://archive.org/details/mahabharata-volume-1_202301/page/n5/mode/2up'],['Mahabharata, Volume 2','https://archive.org/details/mahabharata-volume-2'],['Mahabharata, Volume 3','https://archive.org/details/mahabharata-volume-3'],['Mahabharata, Volume 4','https://archive.org/details/mahabharata-volume-4'],['Mahabharata, Volume 5','https://archive.org/details/mahabharata-volume-5'],['Mahabharata, Volume 6','https://archive.org/details/mahabharata-volume-6']],
 ra:[['Adhyātma Rāmāyaṇa (Hindi, Gita Press Gorakhpur)','https://archive.org/details/adhyatma-ramayan-hindi-tr.-munilal-gita-press-gorakhpur']]};
function bkLinks(ep){ return `<div class="bk-links"><h3>Read online (archive.org)</h3><ul>${BK_LINKS[ep].map(l=>`<li><a href="${l[1]}" target="_blank" rel="noopener">${esc(l[0])}</a></li>`).join('')}</ul></div>`; }
function viewBook(){
  return `<div class="bk" id="bk" data-th="${esc(store.get('pathaka.book.th','parch'))}" style="--fs:${store.get('pathaka.book.fs',18)}px"><div class="bk-bar" id="bkBar"></div><div class="bk-book" id="bkBook" tabindex="0" aria-label="${esc(t('dd_'+state.epic))}"></div>${bkLinks(state.epic)}</div>`;
}
function bookInit(){
  bkClean();
  const ep=state.epic, sv=bkLoad(ep); BK=bookBuild(ep); BK.mk=sv.marks||[]; BK.busy=false; BK.two=bkTwo();
  const cur=Math.max(0,Math.min(BK.P.length-1,sv.page||0));
  BK.pos=BK.two?(cur%2?cur:cur-1):cur; bkDraw(); if(cur>0) toast('Resumed at page '+cur); bkAutoPdf(ep);
}
const bkCur=()=>BK.two?Math.max(0,BK.pos+1):BK.pos;
function bkSave(){ store.set('pathaka.book.'+(BK.pdf?'pdf.':'')+BK.ep,{page:bkCur(),marks:BK.mk}); }
function bkDraw(){
  const bk=$('#bkBook'); if(!bk) return; const two=BK.two, n=BK.P.length, c=bkCur();
  bk.className='bk-book'+(two?'':' one')+(BK.pdf?' pdfp'+((BK.zoom||1)>1?' zoomed':''):'');
  bk.innerHTML=`<div class="bk-pg bk-l" data-side="-1">${two?bkPage(BK.pos):''}</div><div class="bk-pg bk-r" data-side="1">${bkPage(two?BK.pos+1:BK.pos)}</div>`;
  const mk=BK.mk.includes(c);
  $('#bkBar').innerHTML=`<button data-a="full" aria-label="Full screen">${$('#bk').classList.contains('bk-full')?'⛶ Exit full screen':'⛶ Full screen'}</button><button data-a="prev" ${BK.pos<=(two?-1:0)?'disabled':''} aria-label="Previous page">◀ Prev</button><span>Page ${c} / ${n-1}</span><span class="bk-prog"><i style="width:${Math.round(c/(n-1)*100)}%"></i></span><button data-a="next" ${(two?BK.pos+2:BK.pos+1)>=n?'disabled':''} aria-label="Next page">Next ▶</button><button data-a="${BK.pdf?'goto':'toc'}">${BK.pdf?'Go to page':'Contents'}</button><label class="bk-open">Open PDF<input type="file" accept="application/pdf" data-a="pdf" hidden></label><button data-a="mark" aria-pressed="${mk}">${mk?'★ Bookmarked':'☆ Bookmark'}</button>${BK.pdf?`<button data-a="z-" aria-label="Zoom out">🔍−</button><span class="bk-z" id="bkZ">${Math.round((BK.zoom||1)*100)}%</span><button data-a="z+" aria-label="Zoom in">🔍+</button><button data-a="z0">Fit</button>`:`<button data-a="fs-">A−</button><button data-a="fs+">A+</button>`}<select data-a="th" aria-label="Theme">${[['paper','Light paper'],['parch','Parchment'],['dark','Dark']].map(o=>`<option value="${o[0]}"${$('#bk').dataset.th===o[0]?' selected':''}>${o[1]}</option>`).join('')}</select>`;
  bkPaint(bk); bkSave();
}
function bkGo(page){ if(BK.busy) return; const cur=Math.max(0,Math.min(BK.P.length-1,page)); BK.pos=BK.two?(cur%2?cur:cur-1):cur; bkDraw(); }
function bkFlip(dir){
  if(!BK||BK.busy) return; const two=BK.two, st=two?2:1, np=BK.pos+dir*st, n=BK.P.length;
  if(np<(two?-1:0)||np>=n) return;
  const bk=$('#bkBook'), pos=BK.pos, rm=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(rm){ BK.pos=np; return bkDraw(); }
  BK.busy=true; const L=bk.querySelector('.bk-l'), R=bk.querySelector('.bk-r'), leaf=document.createElement('div'); leaf.className='bk-leaf';
  let f,b;
  if(dir>0){ f=bkPage(two?pos+1:pos); b=two?bkPage(pos+2):''; R.innerHTML=bkPage(two?pos+3:pos+1); }
  else { f=bkPage(two?pos-1:pos-1); b=two?bkPage(pos):''; if(two) L.innerHTML=bkPage(pos-2); else R.innerHTML=bkPage(pos); }
  leaf.innerHTML=`<div class="f">${f}</div><div class="b">${b}</div>`; bk.append(leaf); bkPaint(bk);
  const kf=[{transform:'rotateY(0deg)','--sh':0},{transform:'rotateY(-70deg) skewY(-3deg)','--sh':.7,offset:.45},{transform:'rotateY(-180deg)','--sh':0}];
  const shade=document.createElement('div'); shade.style.cssText='position:absolute;top:0;bottom:0;left:'+(two?'50%':'0')+';width:'+(two?'50%':'100%')+';z-index:3;pointer-events:none;background:linear-gradient(90deg,rgba(0,0,0,.45),transparent);opacity:0'; bk.append(shade);
  shade.animate([{opacity:0},{opacity:.8},{opacity:0}],{duration:950,easing:'ease-in-out'});
  const an=leaf.animate(dir>0?kf:kf.slice().reverse().map((k,i,a)=>Object.assign({},k,{offset:undefined})),{duration:950,easing:'cubic-bezier(.45,.05,.25,1)',fill:'forwards'});
  const done=()=>{ BK.busy=false; BK.pos=np; bkDraw(); }; an.onfinish=done; an.oncancel=done;
}

let pdfLibP=null;
function pdfLib(){ return pdfLibP||(pdfLibP=new Promise((res,rej)=>{ if(window.pdfjsLib) return res(window.pdfjsLib); const s=document.createElement('script'); s.src='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js'; s.onload=()=>{ pdfjsLib.GlobalWorkerOptions.workerSrc='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js'; res(pdfjsLib); }; s.onerror=()=>{ pdfLibP=null; rej(new Error('pdf.js could not be loaded (offline?)')); }; document.head.append(s); })); }
async function bkOpenPdf(src){ try{ const lib=await pdfLib(), doc=await lib.getDocument(src).promise, ep=state.epic; if(!BK||BK.ep!==ep||state.view!=='book') return;
  const sv=store.get('pathaka.book.pdf.'+ep,{page:0,marks:[]}); BK=Object.assign({},BK,{pdf:doc,P:[BK.P[0]].concat(Array.from({length:doc.numPages},()=>null)),first:{},mk:sv.marks||[],busy:false,cache:{}}); bkGo(sv.page||0); toast('PDF loaded: '+doc.numPages+' pages'); }catch(e){ toast('Could not open the PDF: '+e.message); } }
async function bkAutoPdf(ep){ const f={mb:'mahabharatam',ra:'ramayanam'}[ep]; try{ const r=await fetch('books/'+f+'.pdf',{method:'HEAD'}); if(r.ok) bkOpenPdf('books/'+f+'.pdf'); }catch(e){} }
async function bkBitmap(i){ const q=Math.ceil(BK.zoom||1), key=i+'@'+q; if(BK.cache[key]) return BK.cache[key]; const pg=await BK.pdf.getPage(i), h=pg.getViewport({scale:1}).height, vp=pg.getViewport({scale:Math.min(5,Math.min(3200,1300*q)/h)}), c=document.createElement('canvas'); c.width=vp.width; c.height=vp.height; await pg.render({canvasContext:c.getContext('2d'),viewport:vp}).promise; const ks=Object.keys(BK.cache); if(ks.length>=8) delete BK.cache[ks[0]]; return BK.cache[key]=c; }
function bkFit(cv){ const box=cv.parentElement, z=BK.zoom||1, ar=cv.width/cv.height; if(!box||!ar) return; const w=Math.min(box.clientWidth,box.clientHeight*ar); cv.style.width=(w*z)+'px'; cv.style.height=(w*z/ar)+'px'; }
function bkZoom(z){ BK.zoom=Math.max(1,Math.min(4,Math.round(z*100)/100)); const bk=$('#bkBook'); bk.classList.toggle('zoomed',BK.zoom>1); const l=$('#bkZ'); if(l) l.textContent=Math.round(BK.zoom*100)+'%'; bk.querySelectorAll('canvas.pdfc').forEach(bkFit); bkPaint(bk); }
function bkPaint(root){ if(!BK||!BK.pdf) return; const doc=BK.pdf; root.querySelectorAll('canvas.pdfc').forEach(cv=>{ bkBitmap(+cv.dataset.pg).then(c=>{ if(BK.pdf!==doc) return; cv.width=c.width; cv.height=c.height; cv.getContext('2d').drawImage(c,0,0); bkFit(cv); }).catch(()=>{}); }); }
document.addEventListener('click',e=>{
  if(state.view!=='book'||!BK) return; const el=e.target.closest('[data-a],[data-go],.bk-pg'); if(!el||!el.closest('#bk')) return;
  if(el.dataset.go){ bkGo(+el.dataset.go); return; }
  const a=el.dataset.a;
  if(a==='next') bkFlip(1); else if(a==='prev') bkFlip(-1); else if(a==='toc') bkGo(2);
  else if(a==='goto'){ const n=parseInt(prompt('Page (1–'+(BK.P.length-1)+')'),10); if(n) bkGo(n); }
  else if(a==='mark'){ const c=bkCur(), i=BK.mk.indexOf(c); i<0?BK.mk.push(c):BK.mk.splice(i,1); BK.mk.sort((x,y)=>x-y); bkDraw(); }
  else if(a==='full') bkFull();
  else if(a==='z+'||a==='z-'||a==='z0') bkZoom(a==='z0'?1:(BK.zoom||1)+(a==='z+'?.5:-.5));
  else if(a==='fs+'||a==='fs-'){ const v=Math.max(13,Math.min(28,store.get('pathaka.book.fs',18)+(a==='fs+'?2:-2))); store.set('pathaka.book.fs',v); $('#bk').style.setProperty('--fs',v+'px'); }
  else if(el.classList.contains('bk-pg')&&!e.target.closest('button,a')&&!(BK.pdf&&BK.zoom>1)&&!bkDragged) bkFlip(+el.dataset.side);
});
document.addEventListener('change',async e=>{ if(e.target.dataset&&e.target.dataset.a==='pdf'&&e.target.files[0]&&BK){ bkOpenPdf(await e.target.files[0].arrayBuffer()); return; } if(e.target.dataset&&e.target.dataset.a==='th'&&$('#bk')){ $('#bk').dataset.th=e.target.value; store.set('pathaka.book.th',e.target.value); } });
document.addEventListener('keydown',e=>{ if(state.view!=='book'||!BK||/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return; if(e.key==='f'||e.key==='F'){ bkFull(); return; } if(e.key==='Escape'&&$('#bk')&&$('#bk').classList.contains('bk-full')&&!document.fullscreenElement){ bkFull(false); return; } if(BK.pdf&&(e.key==='+'||e.key==='=')){ bkZoom((BK.zoom||1)+.5); } else if(BK.pdf&&(e.key==='-'||e.key==='_')){ bkZoom((BK.zoom||1)-.5); } else if(e.key==='ArrowRight'){ bkFlip(1); } else if(e.key==='ArrowLeft'){ bkFlip(-1); } });

let bkPH=null;
function bkClean(){ document.querySelectorAll('body > .bk').forEach(e=>e.remove()); document.body.classList.remove('bk-lock'); bkPH=null; if(document.fullscreenElement) document.exitFullscreen().catch(()=>{}); }
function bkFull(on){
  const bk=$('#bk'); if(!bk) return; on=on===undefined?!bk.classList.contains('bk-full'):on;
  if(on&&bk.parentNode!==document.body){ bkPH=document.createComment('bk'); bk.parentNode.insertBefore(bkPH,bk); document.body.appendChild(bk); }
  else if(!on&&bkPH&&bkPH.parentNode){ bkPH.parentNode.insertBefore(bk,bkPH); bkPH.remove(); bkPH=null; }
  bk.classList.toggle('bk-full',on); document.body.classList.toggle('bk-lock',on);
  if(on){ if(bk.requestFullscreen) bk.requestFullscreen().catch(()=>{}); } else if(document.fullscreenElement) document.exitFullscreen().catch(()=>{});
  const b=bk.querySelector('[data-a=full]'); if(b) b.textContent=on?'⛶ Exit full screen':'⛶ Full screen';
  setTimeout(()=>{ if(BK&&BK.pdf) $$('#bkBook canvas.pdfc').forEach(bkFit); },250);
}
document.addEventListener('fullscreenchange',()=>{ const bk=$('#bk'); if(!document.fullscreenElement&&bk&&bk.classList.contains('bk-full')) bkFull(false); });
window.addEventListener('hashchange',()=>setTimeout(()=>{ if(state.view!=='book') bkClean(); },0));
window.addEventListener('resize',()=>{ if(BK&&BK.pdf&&state.view==='book') $$('#bkBook canvas.pdfc').forEach(bkFit); });
let bkDragged=false, bkDrag=null;
document.addEventListener('wheel',e=>{ if(state.view!=='book'||!BK||!BK.pdf||!e.ctrlKey||!e.target.closest('#bkBook')) return; e.preventDefault(); bkZoom((BK.zoom||1)+(e.deltaY<0?.25:-.25)); },{passive:false});
document.addEventListener('mousedown',e=>{ const pg=e.target.closest&&e.target.closest('.bk-pg'); if(state.view==='book'&&BK&&BK.pdf&&BK.zoom>1&&pg){ bkDrag={x:e.clientX,y:e.clientY,l:pg.scrollLeft,t:pg.scrollTop,pg}; bkDragged=false; pg.style.cursor='grabbing'; } });
document.addEventListener('mousemove',e=>{ if(!bkDrag) return; const dx=e.clientX-bkDrag.x, dy=e.clientY-bkDrag.y; if(Math.abs(dx)+Math.abs(dy)>3) bkDragged=true; bkDrag.pg.scrollLeft=bkDrag.l-dx; bkDrag.pg.scrollTop=bkDrag.t-dy; });
document.addEventListener('mouseup',()=>{ if(bkDrag){ bkDrag.pg.style.cursor=''; bkDrag=null; setTimeout(()=>{bkDragged=false;},0); } });
let bkX=null; document.addEventListener('touchstart',e=>{ bkX=e.target.closest&&e.target.closest('#bkBook')?e.touches[0].clientX:null; },{passive:true});
document.addEventListener('touchend',e=>{ if(bkX==null||state.view!=='book') return; const dx=e.changedTouches[0].clientX-bkX; bkX=null; if(Math.abs(dx)>50&&!(BK&&BK.pdf&&BK.zoom>1)) bkFlip(dx<0?1:-1); },{passive:true});
window.addEventListener('resize',()=>{ if(state.view==='book'&&BK&&!BK.busy&&BK.two!==bkTwo()){ const c=bkCur(); BK.two=bkTwo(); bkGo(c); } });

const app = $('#app');
function ensureReader(){
  const f=$('#readerFrame'); if(f.dataset.ready) return;
  f.srcdoc='<!DOCTYPE html><html lang="en">'+$('#readerSrc').innerHTML+'</html>';
  f.dataset.ready='1';
}

/* ---------------------------------------------------------------------
   progress + leaderboard (#/me)
   --------------------------------------------------------------------- */
function viewMe(){
  const u=me();
  if(!u) return '<section class="page page-left"><div class="folio"><h2 class="folio-title">'+esc(t('meTitle'))+'</h2><p class="lede">'+esc(t('meGate'))+'</p><div class="row"><button class="seal" data-act="login-open" type="button">'+esc(t('login'))+'</button></div></div></section>';
  const pct = x => x.m ? x.s/x.m*100 : 0, avg = a => a.length ? a.reduce((n,x)=>n+pct(x),0)/a.length : 0;
  const sc=u.scores||[], best=sc.reduce((b,x)=>(!b||pct(x)>pct(b))?x:b,null);
  const recent=avg(sc.slice(0,3)), older=avg(sc.slice(3,6));
  const trend = sc.length<4 ? '—' : (recent>older+2 ? '▲' : (recent<older-2 ? '▼' : '►'));
  const tile=(k,v)=>'<div class="stat"><div class="stat-v">'+esc(String(v))+'</div><div class="stat-k">'+esc(t(k))+'</div></div>';
  const rows = sb ? [{name:u.name,sc}] : Object.values(users()).map(a=>({name:a.name,sc:a.scores||[]}));
  const board = rows.filter(r=>r.sc.length).map(r=>({name:r.name,n:r.sc.length,a:avg(r.sc),b:Math.max(...r.sc.map(pct))})).sort((x,y)=>y.a-x.a||y.n-x.n).slice(0,10);
  const list = board.length ? '<ol class="board">'+board.map(r=>'<li'+(r.name===u.name?' class="me"':'')+'><span>'+esc(r.name)+'</span><span>'+Math.round(r.a)+'% · '+r.n+'×</span></li>').join('')+'</ol>' : '<p class="note">'+esc(t('noScores'))+'</p>';
  return '<section class="page page-left"><div class="folio"><h2 class="folio-title">'+esc(t('meTitle'))+'</h2><div class="stats">'+tile('statPlayed',sc.length)+tile('statAvg',sc.length?Math.round(avg(sc))+'%':'—')+tile('statBest',best?best.s+'/'+best.m:'—')+tile('statStreak',trend)+'</div><h3 style="margin-top:1.4em">'+esc(t('yourScores'))+'</h3>'+(sc.length?'<ul class="hist">'+sc.slice(0,10).map(x=>'<li><span>'+esc(new Date(x.d).toLocaleDateString(state.lang==='en'?'en-IN':state.lang+'-IN'))+(x.e?' · '+esc(t('epic_'+x.e)):'')+'</span><span>'+x.s+' / '+x.m+'</span></li>').join('')+'</ul>':'<p class="note">'+esc(t('noScores'))+'</p>')+'</div></section>'
   +'<section class="page page-right"><div class="folio"><h2 class="folio-title">'+esc(t('board'))+'</h2>'+list+'<p class="note">'+esc(sb?t('boardOwn'):t('boardNote'))+'</p></div></section>';
}

function render(){
  document.documentElement.dataset.epic = ['chars','time','quiz','book'].includes(state.view) ? state.epic : 'mb';
  const host=$('#readerHost'), book=$('main.book');
  if(state.view==='scan'){ app.innerHTML=''; book.hidden=true; host.hidden=false; ensureReader(); return; }
  host.hidden=true; book.hidden=false;
  const fn = { book:viewBook, home:viewHome, read:viewRead, chars:viewChars, time:viewTime, quiz:viewQuiz, about:viewAbout, me:viewMe }[state.view];
  app.innerHTML = fn();
  if(state.view==='read') refreshVoiceUi();
  if(state.view==='book') bookInit();
  updReader(); updTimeline(); tlInit();
}
function route(){
  Narr.stop(true);
  const parts = (location.hash||'#/home').replace(/^#\/?/,'').split('/');
  state.view = VIEWS.includes(parts[0]) ? parts[0] : 'home';
  if(state.view==='read') state.idx = Math.max(0, Math.min(PASSAGES.length-1, parseInt(parts[1],10)||0));
  renderChrome(); render();
  if(state.autoplay){ state.autoplay=false; startReader(); }
}
window.addEventListener('hashchange', route);
window.__rerender=()=>{ if(state.view==='chars') render(); };

/* ---------------------------------------------------------------------
   accounts
   --------------------------------------------------------------------- */
async function hashPw(pw, salt){
  try{
    const enc=new TextEncoder();
    const key=await crypto.subtle.importKey('raw', enc.encode(pw), 'PBKDF2', false, ['deriveBits']);
    const bits=await crypto.subtle.deriveBits({name:'PBKDF2', salt:enc.encode(salt), iterations:100000, hash:'SHA-256'}, key, 256);
    return [...new Uint8Array(bits)].map(b=>b.toString(16).padStart(2,'0')).join('');
  }catch(e){
    let h=5381; const s=salt+pw; for(let i=0;i<s.length;i++) h=((h<<5)+h+s.charCodeAt(i))|0; return 'f'+h;
  }
}
function openAuth(mode){
  const dlg=$('#dlg'); dlg.dataset.kind='auth'; dlg.className='slip';
  const signup = mode==='signup';
  dlg.innerHTML = `<form class="slipbody" id="authForm" novalidate lang="${state.lang}">
    <h2>${esc(signup?t('signup'):t('login'))}</h2>
    ${signup?`<label class="field"><span>${esc(t('fName'))}</span><input class="inp" id="aName" autocomplete="name" maxlength="60"></label>`:''}
    <label class="field"><span>${esc(t('fEmail'))}</span><input class="inp" id="aEmail" type="email" autocomplete="email" inputmode="email"></label>
    <label class="field"><span>${esc(t('fPass'))}</span><input class="inp" id="aPass" type="password" autocomplete="${signup?'new-password':'current-password'}"></label>
    <p class="err" id="authErr" role="alert"></p>
    <p class="note">${esc(sb?t('authNoteCloud'):t('authNote'))}</p>
    <div class="row">
      <button class="seal" type="submit">${esc(signup?t('signup'):t('login'))}</button>
      <button class="quiet" type="button" data-act="closeDlg">${esc(t('cancel'))}</button>
    </div>
    <p class="switch">${esc(signup?t('haveAcct'):t('noAcct'))} <button class="linkbtn" type="button" data-act="${signup?'login-open':'signup-open'}">${esc(signup?t('login'):t('signup'))}</button></p>
  </form>`;
  if(!dlg.open) dlg.showModal();
  $('#authForm').addEventListener('submit', e=>{ e.preventDefault(); submitAuth(signup); });
  setTimeout(()=>{ const f=$(signup?'#aName':'#aEmail'); if(f) f.focus(); },30);
}
async function submitAuth(signup){
  const err=$('#authErr'), name=signup?$('#aName').value.trim():'', email=$('#aEmail').value.trim().toLowerCase(), pw=$('#aPass').value;
  if((signup && !name) || !email || !pw){ err.textContent=t('errFill'); return; }
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){ err.textContent=t('errEmail'); return; }
  if(sb){
    const btn=$('#authForm button[type=submit]'); if(btn) btn.disabled=true;
    try{
      let r;
      if(signup){
        if(pw.length<6){ err.textContent=t('errPass'); return; }
        r=await sb.auth.signUp({email,password:pw,options:{data:{name}}});
        if(r.error){ err.textContent=/registered|exists/i.test(r.error.message)?t('errTaken'):r.error.message; return; }
        if(r.data.user && r.data.user.identities && r.data.user.identities.length===0){ err.textContent=t('errTaken'); return; }
        if(!r.data.session){ $('#dlg').close(); toast(t('confirmMail')); return; }
      } else {
        r=await sb.auth.signInWithPassword({email,password:pw});
        if(r.error){ err.textContent=/invalid/i.test(r.error.message)?t('errCreds'):r.error.message; return; }
      }
      await cloudAdopt(r.data.session);
      $('#dlg').close(); renderChrome(); render(); toast(t('welcome',{n:cloudUser.name}));
    }catch(e){ err.textContent=t('errNet'); }
    finally{ if(btn) btn.disabled=false; }
    return;
  }
  const all=users();
  if(signup){
    if(pw.length<6){ err.textContent=t('errPass'); return; }
    if(all[email]){ err.textContent=t('errTaken'); return; }
    const salt=Math.random().toString(36).slice(2)+Date.now().toString(36);
    all[email]={ name, salt, hash:await hashPw(pw,salt), scores:[], created:Date.now() };
    store.set('pathaka.users', all);
  } else {
    const u=all[email];
    if(!u || (await hashPw(pw,u.salt))!==u.hash){ err.textContent=t('errCreds'); return; }
  }
  state.user=email; store.set('pathaka.session', email);
  $('#dlg').close(); renderChrome(); render();
  toast(t('welcome',{n:all[email].name}));
}
function logout(){
  Narr.stop(true);
  if(sb){ sb.auth.signOut(); cloudUser=null; }
  state.user=null; state.quiz=null; store.set('pathaka.session', null);
  renderChrome(); render(); toast(t('bye'));
}
function saveScore(s,m,e){
  if(sb){
    if(!cloudUser) return;
    cloudUser.scores=[{s,m,d:Date.now(),l:state.lang,e}, ...cloudUser.scores].slice(0,20);
    sb.from('quiz_scores').insert({score:s,total:m,lang:state.lang}).then(r=>{ if(r.error) toast(t('errNet')); });
    return;
  }
  const all=users(), u=all[state.user]; if(!u) return;
  u.scores=[{s,m,d:Date.now(),l:state.lang,e}, ...(u.scores||[])].slice(0,20);
  store.set('pathaka.users', all);
}

/* ---------------------------------------------------------------------
   edit maker dialog
   --------------------------------------------------------------------- */
let pendingPhoto = null;
function openMaker(){
  const m=makerData(); pendingPhoto = m.photo || '';
  const dlg=$('#dlg'); dlg.dataset.kind='maker'; dlg.className='slip wide';
  dlg.innerHTML = `<form class="slipbody" id="makerForm" novalidate lang="${state.lang}">
    <h2>${esc(t('editMaker'))}</h2>
    <label class="field"><span>${esc(t('fName'))}</span><input class="inp" id="mName" maxlength="80" value="${esc(m.name)}"></label>
    <label class="field"><span>${esc(t('fRole'))}</span><input class="inp" id="mRole" maxlength="100" value="${esc(m.role)}"></label>
    <label class="field"><span>${esc(t('fBio'))}</span><textarea class="inp" id="mBio" rows="5" maxlength="900">${esc(m.bio)}</textarea></label>
    <label class="field"><span>${esc(t('fEmail'))}</span><input class="inp" id="mEmail" type="email" maxlength="120" value="${esc(m.email)}"></label>
    <label class="field"><span>${esc(t('fWeb'))}</span><input class="inp" id="mWeb" maxlength="200" value="${esc(m.web)}"></label>
    <label class="field"><span>${esc(t('fPhoto'))}</span><input class="inp" id="mPhoto" type="file" accept="image/*"></label>
    <p class="err" id="makerErr" role="alert"></p>
    <div class="row">
      <button class="seal" type="submit">${esc(t('save'))}</button>
      <button class="quiet" type="button" data-act="closeDlg">${esc(t('cancel'))}</button>
    </div>
  </form>`;
  if(!dlg.open) dlg.showModal();
  $('#mPhoto').addEventListener('change', e=>{
    const f=e.target.files && e.target.files[0]; if(!f) return;
    const img=new Image(), url=URL.createObjectURL(f);
    img.onload=()=>{
      const S=240, c=document.createElement('canvas'); c.width=c.height=S;
      const side=Math.min(img.width,img.height), sx=(img.width-side)/2, sy=(img.height-side)/2;
      c.getContext('2d').drawImage(img,sx,sy,side,side,0,0,S,S);
      pendingPhoto=c.toDataURL('image/jpeg',0.85); URL.revokeObjectURL(url);
    };
    img.onerror=()=>URL.revokeObjectURL(url);
    img.src=url;
  });
  $('#makerForm').addEventListener('submit', e=>{
    e.preventDefault();
    const data={ name:$('#mName').value.trim(), role:$('#mRole').value.trim(), bio:$('#mBio').value.trim(), email:$('#mEmail').value.trim(), web:$('#mWeb').value.trim(), photo:pendingPhoto||'' };
    if(!data.name){ $('#makerErr').textContent=t('errFill'); return; }
    store.set('pathaka.maker', data);
    $('#dlg').close(); render(); toast(t('saved'));
  });
}

/* ---------------------------------------------------------------------
   events
   --------------------------------------------------------------------- */
/* ----- ITIHASA dropdown + epic switching ----- */
function setEpic(ep){
  if(!QUIZZES[ep] || ep===state.epic) return false;
  Narr.stop(true); state.epic=ep; state.charFilter='all'; state.quiz=null;
  return true;
}
function fadeContent(){
  const sc=$('#app .scroll'); if(sc){ sc.classList.remove('epic-fade'); void sc.offsetWidth; sc.classList.add('epic-fade'); }
}
function openDd(focusItem){
  const btn=$('#ddBtn'), m=$('#ddMenu'); if(!btn||!m) return;
  m.hidden=false; btn.setAttribute('aria-expanded','true');
  m.style.left='0px'; const r=m.getBoundingClientRect();
  if(r.right>window.innerWidth-8) m.style.left=(window.innerWidth-8-r.right)+'px';   // keep inside small screens
  if(focusItem){ const it=$$('.dd-item',m); (it.find(i=>i.getAttribute('aria-checked')==='true')||it[0]).focus(); }
}
function closeDd(refocus){
  const btn=$('#ddBtn'), m=$('#ddMenu'); if(!m||m.hidden) return;
  m.hidden=true; btn.setAttribute('aria-expanded','false'); if(refocus) btn.focus();
}
document.addEventListener('click', e=>{ if(!e.target.closest('#navDd')) closeDd(false); });
document.addEventListener('keydown', e=>{
  const m=$('#ddMenu'); if(!m) return;
  const open=!m.hidden, onBtn=e.target.closest&&e.target.closest('#ddBtn'), item=e.target.closest&&e.target.closest('.dd-item');
  if(e.key==='Escape' && open){ e.preventDefault(); closeDd(true); return; }
  if(onBtn && (e.key==='ArrowDown'||e.key==='ArrowUp')){ e.preventDefault(); openDd(true); return; }
  if(item){
    const its=$$('.dd-item',m), i=its.indexOf(item);
    if(e.key==='ArrowDown'){ e.preventDefault(); its[(i+1)%its.length].focus(); }
    else if(e.key==='ArrowUp'){ e.preventDefault(); its[(i-1+its.length)%its.length].focus(); }
    else if(e.key==='Home'){ e.preventDefault(); its[0].focus(); }
    else if(e.key==='End'){ e.preventDefault(); its[its.length-1].focus(); }
    else if(e.key==='Tab'){ closeDd(false); }
  }
});

document.addEventListener('click', e=>{
  const dlg=$('#dlg');
  if(e.target===dlg){ dlg.close(); return; }
  const b=e.target.closest('[data-act]'); if(!b) return;
  const act=b.dataset.act;
  switch(act){
    case 'play': Narr.state==='paused' ? Narr.resume() : startReader(); break;
    case 'pause': Narr.pause(); break;
    case 'stop': Narr.stop(); break;
    case 'prevf': location.hash='#/read/'+Math.max(0,state.idx-1); break;
    case 'nextf': location.hash='#/read/'+Math.min(PASSAGES.length-1,state.idx+1); break;
    case 'goto': location.hash='#/read/'+b.dataset.i; break;
    case 'filter': state.charFilter=b.dataset.g; render(); break;
    case 'epic': {
      if(!setEpic(b.dataset.e)) break;
      renderChrome(); render(); fadeContent();
      const tb=$('.epic-tab[aria-selected="true"]'); if(tb) tb.focus();
      break; }
    case 'home-go': setEpic(b.dataset.e); location.hash = '#/'+b.dataset.v; break;
    case 'dd-toggle': { const m=$('#ddMenu'); if(m && m.hidden) openDd(e.detail===0); else closeDd(false); break; }
    case 'dd-epic': {
      const changed = setEpic(b.dataset.e);
      closeDd(false);
      if(EPIC_VIEWS.includes(state.view)){
        if(changed){ renderChrome(); render(); fadeContent(); }
      } else { location.hash = '#/chars'; }      // route() renders the chosen epic
      setTimeout(()=>{ const bt=$('#ddBtn'); if(bt) bt.focus(); }, 0);
      break; }
    case 'char': openChar(b.dataset.id); break;
    case 'char-play': playChar(b.dataset.id); break;
    case 'char-stop': Narr.stop(); break;
    case 'closeDlg': dlg.close(); break;
    case 'tl-all': {
      if(Narr.state==='paused'){ Narr.resume(); break; }
      Narr.play(evList().map((_,i)=>eventSeg(i)),0); break; }
    case 'tl-part': { Narr.stop(true); const i=evList().findIndex(e=>e.p===b.dataset.p); tlShow(i); break; }
    case 'tl-ev': Narr.stop(true); tlShow(+b.dataset.i); break;
    case 'tl-step': Narr.stop(true); tlShow(((state.tl&&state.tl[state.epic])||0)+(+b.dataset.d)); break;
    case 'tl-play': Narr.play([eventSeg(parseInt(b.dataset.i,10))],0); break;
    case 'quiz-level': state.level=b.dataset.l; render(); break;
    case 'quiz-submit': medSubmit(); break;
    case 'quiz-menu': state.quiz=null; render(); break;
    case 'quiz-start': startQuiz(); render(); break;
    case 'quiz-ans': {
      const q=state.quiz; if(!q||q.chosen!==null) break;
      q.chosen=b.dataset.k; if(q.chosen===BANKS[q.level||'easy'][q.epic][q.order[q.i]].c) q.score++;
      render(); const nx=$('[data-act="quiz-next"]'); if(nx) nx.focus(); break; }
    case 'quiz-next': {
      const q=state.quiz; if(!q) break;
      if(q.i===q.order.length-1){ q.done=true; saveScore(q.score,q.order.length,q.epic); }
      else { q.i++; q.chosen=null; }
      render(); break; }
    case 'login-open': openAuth('login'); break;
    case 'signup-open': openAuth('signup'); break;
    case 'logout': logout(); break;
    case 'edit-maker': openMaker(); break;
  }
});
document.addEventListener('keydown', e=>{
  const tb = e.target.closest && e.target.closest('.epic-tab'); if(!tb) return;
  if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){
    e.preventDefault();
    const other=$('.epic-tab[aria-selected="false"]'); if(other) other.click();
  }
});
document.addEventListener('change', e=>{
  const id=e.target.id;
  if(id==='langSel'){
    Narr.stop(true); state.lang=e.target.value; settings.lang=state.lang; saveSettings();
    renderChrome(); render();
    const d=$('#dlg'); if(d.open && d.dataset.kind!=='char') { /* auth / maker forms rebuild in the new language */ if(d.dataset.kind==='auth') openAuth($('#aName')?'signup':'login'); else if(d.dataset.kind==='maker') openMaker(); }
    else if(d.open && d.dataset.kind==='char') d.close();
  }
  if(id==='chkVerse'){ settings.readVerse=e.target.checked; saveSettings(); }
  if(id==='chkOnline'){ settings.online=e.target.checked; saveSettings(); }
  if(id==='chkNext'){ settings.autoNext=e.target.checked; saveSettings(); }
  if(id==='voiceSel'){ const pre=state.lang; if(e.target.value) settings.voices[pre]=e.target.value; else delete settings.voices[pre]; saveSettings(); }
});
document.addEventListener('input', e=>{
  if(e.target.id==='rate'){ settings.rate=parseFloat(e.target.value); $('#rateOut').textContent=settings.rate.toFixed(2)+'×'; saveSettings(); }
});
$('#dlg').addEventListener('close', ()=>{ if($('#dlg').dataset.kind==='char') Narr.stop(true); });

/* ---------------------------------------------------------------------
   start
   --------------------------------------------------------------------- */
route();
if(sb){ sb.auth.getSession().then(r=>cloudAdopt(r.data.session)).catch(()=>{}).then(()=>{ renderChrome(); render(); }); }
})();

/* PWA: cache the app shell so Pāṭhaka opens offline */
if('serviceWorker' in navigator && /^https?:/.test(location.protocol)) window.addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
