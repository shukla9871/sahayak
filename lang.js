const STRINGS = {
  en: {
    splash_title: "Sahayak AI",
    splash_subtitle: "Apni Awaaz, Apna Haq",
    btn_hindi: "🇮🇳 हिंदी में जारी रखें",
    btn_english: "🇮🇳 Continue in English",
    trust_line: "Free · No Login · No Data Stored",
    
    header_home: "Home",
    header_about: "About",
    header_contact: "Contact",
    
    hero_eyebrow: "🏆 AI for Bharat Hackathon 2026 — Theme 3 Aligned",
    hero_heading: "Universal Eligibility Intelligence",
    hero_sub: "For Citizens. For Government. Explained. Auditable. Free.",
    stat_schemes: "120+ SCHEMES",
    stat_services: "30 SERVICES",
    stat_tender: "TENDER ✓",
    
    mode1_title: "Find My Scheme",
    mode1_sub: "Eligibility filter + OCR scanning + AI letter",
    mode1_b1: "✓ 120+ schemes",
    mode1_b2: "✓ OCR document scan",
    mode1_b3: "✓ AI letter in your language",
    btn_start: "Start →",
    
    mode2_title: "Solve My Problem",
    mode2_sub: "Find steps for any govt process",
    mode2_b1: "✓ 30 govt services",
    mode2_b2: "✓ Documents & process",
    mode2_b3: "✓ Office + helpline",
    btn_explore: "Explore →",
    
    mode3_title: "Tender Analyzer",
    mode3_sub: "Government procurement evaluation",
    mode3_b1: "✓ Upload tender PDF",
    mode3_b2: "✓ AI extracts criteria",
    mode3_b3: "✓ Pass/fail with reasons",
    btn_analyze: "Analyze →",

    mode4_title: "Scan Document",
    mode4_sub: "Auto-fill your form from Aadhaar, income cert",
    mode4_b1: "✓ Runs in browser",
    mode4_b2: "✓ Never uploaded",
    mode4_b3: "✓ Auto-fills form",
    btn_scan: "Scan →",

    btn_demo: "⚡ Try Demo (For Judges)",
    how_it_works: "How it works",
    step1: "1. Choose Mode",
    step2: "2. Fill Details / Upload",
    step3: "3. Get Matched",
    step4: "4. Take Action",

    about_heading: "About Sahayak AI",
    about_text: "Sahayak AI was built with one belief: every Indian citizen deserves to know their government rights — in their own language, without paying an agent, without navigating complex portals. We built this for Radha, the widow in Sitapur who qualifies for ₹1,000/month pension but doesn't know it. For Rajan, the OBC student from Gorakhpur who misses scholarships because nobody told him the NSP deadline is October 31st. For procurement officers drowning in manual tender evaluation. One platform. Explainable. Auditable. Free.",
    mission_text: "🎯 Mission: Make government eligibility as simple as a WhatsApp message.",

    contact_heading: "Contact Us",
    found_bug: "Found a bug? Email us!",

    footer_text: "Powered by Groq · Supabase · Vercel — All Free | Built with ❤️ for AI for Bharat Hackathon 2026",

    form_heading: "Tell Us About Yourself",
    ocr_title: "📷 Scan Document to Auto-Fill",
    ocr_sub: "Upload Aadhaar/income cert/ration card — we fill the form for you. Runs in your browser.",
    ocr_drop: "Drop image here or tap to upload",
    ocr_progress: "Scanning...",
    ocr_verify: "Please verify highlighted fields before proceeding",
    
    label_state: "Select your State/UT",
    label_category: "Category",
    label_income: "Family Income",
    label_age: "Age (Optional)",
    label_gender: "Gender (Optional)",
    label_district: "District (Optional)",
    
    cat_gen: "General 👤",
    cat_obc: "OBC 🤝",
    cat_sc: "SC 🏛️",
    cat_st: "ST 🌿",
    cat_ews: "EWS 💼",
    
    income_low: "BPL / Low Income",
    income_mid: "Middle Income",
    income_high: "Higher Income",
    btn_find: "Find My Schemes 🔍",
    
    schemes_found: "Schemes Found",
    central_heading: "Central Schemes",
    state_heading: "State Schemes",
    card_what: "What you get:",
    card_where: "Where to apply:",
    btn_know_more: "Know More ▼",
    btn_compare: "⊞ Compare",
    btn_generate: "✍️ Generate Letter",
    btn_why_eligible: "Why am I eligible? ▼",
    
    accordion_about: "📖 About",
    accordion_eligibility: "✅ Eligibility",
    accordion_docs: "📄 Documents",
    accordion_process: "🪜 Process",
    accordion_deadline: "⏰ Deadline",
    accordion_helpline: "📞 Helpline",
    accordion_portal: "🔗 Portal",

    situation_title: "Describe your situation (for a personalised letter)",
    situation_sub: "This helps write an accurate letter in your language.",
    btn_generate_letter: "Generate My Letter ✍️",
    letter_loading: "Writing your letter in English...",
    
    btn_copy: "Copy 📋",
    btn_pdf: "PDF 📄",
    btn_whatsapp: "WhatsApp 💬",
    btn_start_over: "Start Over 🔄",
    
    toast_copied: "Copied! ✅",
    toast_pdf_blocked: "Popup blocked! Downloaded as text.",
    toast_placeholder_warning: "⚠️ Fill [Your Name] and [Your Address] before sharing",
    
    checklist_heading: "Application Checklist",
    nearby_heading: "Nearby Office",
    btn_directions: "Get Directions 📍",
    disclaimer_en: "This letter is AI-generated. Please verify all details before submitting to any government office.",
    disclaimer_hi: "यह पत्र AI द्वारा तैयार किया गया है। सरकारी कार्यालय में जमा करने से पहले कृपया सभी विवरण सत्यापित करें।",

    tender_intro: "Government Procurement Eligibility Evaluation",
    tender_intro_sub: "Upload a tender PDF and evaluate bidder qualifications with AI",
    tender_upload: "Upload Tender PDF",
    tender_sample1: "📄 Sample 1: Civil Works",
    tender_sample2: "📄 Sample 2: IT Services",
    tender_sample3: "📄 Sample 3: Supply",
    tender_step1: "1 Upload",
    tender_step2: "2 Review",
    tender_step3: "3 Bidder",
    tender_step4: "4 Results",
    tender_extracting: "Extracting text...",
    tender_analyzing: "Analyzing criteria...",
    tender_criteria_found: "Eligibility Criteria Found",
    tender_edit: "✏️ Edit",
    tender_delete: "🗑️ Delete",
    tender_add: "+ Add Criterion",
    tender_confirm: "These look correct →",
    tender_bidder_heading: "Enter Bidder Credentials",
    tender_evaluate: "Evaluate Eligibility →",
    tender_pass: "✅ Pass",
    tender_fail: "❌ Fail",
    tender_review: "⚠️ Review",
    tender_eligible: "ELIGIBLE",
    tender_not_eligible: "NOT ELIGIBLE",
    tender_download: "📄 Download Report",
    tender_copy: "📋 Copy Summary",
    tender_new: "🔄 New Analysis",
    
    err_problem: "Problem not found.",
    err_state: "Please select a state.",
    err_category: "Please select a category.",
    err_income: "Please select an income bracket.",
    empty_heading: "No matching schemes found.",
    empty_body: "Try adjusting your filters.",
    btn_retry: "Retry",
    
    saathi_name: "Saathi AI",
    saathi_sub: "Your Guide for ",
    saathi_opening: "Namaste! 🙏 I'm Saathi. Got questions? Ask me anything!",
    saathi_placeholder: "Type your message...",
    saathi_limit: "Session limit reached. Start Over.",
    saathi_chips: ["Rejection received?", "Reply timeline?", "Documents needed?", "How to appeal?", "Nearest office?"],
    _creator_id: "QXJwaXQgU2luZ2g="
  },
  hi: {
    splash_title: "सहायक AI",
    splash_subtitle: "अपनी आवाज़, अपना हक़",
    btn_hindi: "🇮🇳 हिंदी में जारी रखें",
    btn_english: "🇮🇳 Continue in English",
    trust_line: "मुफ़्त · कोई लॉगिन नहीं · कोई डेटा सेव नहीं",
    
    header_home: "मुखपृष्ठ",
    header_about: "हमारे बारे में",
    header_contact: "संपर्क करें",
    
    hero_eyebrow: "🏆 AI for Bharat हैकथॉन 2026 — Theme 3 Aligned",
    hero_heading: "सार्वभौमिक पात्रता बुद्धिमत्ता",
    hero_sub: "नागरिकों के लिए। सरकार के लिए। स्पष्ट। ऑडिटेबल। मुफ़्त।",
    stat_schemes: "120+ योजनाएं",
    stat_services: "30 सेवाएं",
    stat_tender: "टेंडर ✓",
    
    mode1_title: "मेरी योजना खोजें",
    mode1_sub: "पात्रता फ़िल्टर + OCR स्कैनिंग + AI पत्र",
    mode1_b1: "✓ 120+ योजनाएं",
    mode1_b2: "✓ OCR दस्तावेज़ स्कैन",
    mode1_b3: "✓ आपकी भाषा में AI पत्र",
    btn_start: "शुरू करें →",
    
    mode2_title: "समस्या सुलझाएं",
    mode2_sub: "किसी भी सरकारी प्रक्रिया के लिए कदम खोजें",
    mode2_b1: "✓ 30 सरकारी सेवाएं",
    mode2_b2: "✓ दस्तावेज़ और प्रक्रिया",
    mode2_b3: "✓ कार्यालय और हेल्पलाइन",
    btn_explore: "एक्सप्लोर करें →",
    
    mode3_title: "टेंडर विश्लेषक",
    mode3_sub: "सरकारी खरीद मूल्यांकन",
    mode3_b1: "✓ टेंडर PDF अपलोड करें",
    mode3_b2: "✓ AI मानदंड निकालता है",
    mode3_b3: "✓ कारणों के साथ पास/फेल",
    btn_analyze: "विश्लेषण करें →",

    mode4_title: "दस्तावेज़ स्कैन करें",
    mode4_sub: "आधार, आय प्रमाण पत्र से ऑटो-फिल",
    mode4_b1: "✓ ब्राउज़र में काम करता है",
    mode4_b2: "✓ कभी अपलोड नहीं होता",
    mode4_b3: "✓ फॉर्म ऑटो-फिल करता है",
    btn_scan: "स्कैन करें →",

    btn_demo: "⚡ डेमो आजमाएं",
    how_it_works: "यह कैसे काम करता है",
    step1: "1. मोड चुनें",
    step2: "2. जानकारी भरें / अपलोड करें",
    step3: "3. मिलान प्राप्त करें",
    step4: "4. कार्रवाई करें",

    about_heading: "सहायक AI के बारे में",
    about_text: "सहायक एआई का निर्माण एक विश्वास के साथ किया गया था: हर भारतीय नागरिक को अपने सरकारी अधिकारों को जानने का हक है - अपनी भाषा में, बिना किसी एजेंट को भुगतान किए, बिना जटिल पोर्टलों में उलझे। हमने इसे सीतापुर की विधवा राधा के लिए बनाया है, जो ₹1,000/माह पेंशन की हकदार है लेकिन उसे पता नहीं है। गोरखपुर के ओबीसी छात्र राजन के लिए, जिसकी छात्रवृत्ति छूट जाती है क्योंकि किसी ने उसे नहीं बताया कि एनएसपी की अंतिम तिथि 31 अक्टूबर है। मैनुअल टेंडर मूल्यांकन में डूब रहे अधिकारियों के लिए। एक मंच। स्पष्ट। ऑडिटेबल। मुफ़्त।",
    mission_text: "🎯 मिशन: सरकारी पात्रता को व्हाट्सएप मैसेज जितना आसान बनाना।",

    contact_heading: "संपर्क करें",
    found_bug: "कोई बग मिला? हमें ईमेल करें!",

    footer_text: "Groq · Supabase · Vercel द्वारा संचालित — सभी मुफ़्त | AI for Bharat हैकथॉन 2026 के लिए ❤️ से निर्मित",

    form_heading: "अपने बारे में बताएं",
    ocr_title: "📷 दस्तावेज़ स्कैन करें",
    ocr_sub: "आधार/आय प्रमाण पत्र/राशन कार्ड अपलोड करें — हम आपके लिए फॉर्म भरेंगे।",
    ocr_drop: "छवि यहाँ छोड़ें या अपलोड करने के लिए टैप करें",
    ocr_progress: "स्कैन कर रहा है...",
    ocr_verify: "कृपया आगे बढ़ने से पहले हाइलाइट किए गए फ़ील्ड सत्यापित करें",
    
    label_state: "अपना राज्य/केंद्र शासित प्रदेश चुनें",
    label_category: "श्रेणी",
    label_income: "पारिवारिक आय",
    label_age: "आयु (वैकल्पिक)",
    label_gender: "लिंग (वैकल्पिक)",
    label_district: "ज़िला (वैकल्पिक)",
    
    cat_gen: "सामान्य 👤",
    cat_obc: "ओबीसी 🤝",
    cat_sc: "एससी 🏛️",
    cat_st: "एसटी 🌿",
    cat_ews: "ईडब्ल्यूएस 💼",
    
    income_low: "BPL / कम आय",
    income_mid: "मध्यम आय",
    income_high: "उच्च आय",
    btn_find: "योजना खोजें 🔍",
    
    schemes_found: "योजनाएं मिलीं",
    central_heading: "केंद्रीय योजनाएं",
    state_heading: "राज्य योजनाएं",
    card_what: "आपको क्या मिलता है:",
    card_where: "कहाँ आवेदन करें:",
    btn_know_more: "अधिक जानें ▼",
    btn_compare: "⊞ तुलना करें",
    btn_generate: "✍️ पत्र बनाएं",
    btn_why_eligible: "पात्रता क्यों? ▼",
    
    accordion_about: "📖 विवरण",
    accordion_eligibility: "✅ पात्रता",
    accordion_docs: "📄 दस्तावेज़",
    accordion_process: "🪜 प्रक्रिया",
    accordion_deadline: "⏰ अंतिम तिथि",
    accordion_helpline: "📞 हेल्पलाइन",
    accordion_portal: "🔗 पोर्टल",

    situation_title: "अपनी स्थिति बताएं",
    situation_sub: "यह आपकी भाषा में एक सटीक पत्र लिखने में मदद करता है।",
    btn_generate_letter: "पत्र बनाएं ✍️",
    letter_loading: "आपका पत्र हिंदी में लिखा जा रहा है...",
    
    btn_copy: "कॉपी करें 📋",
    btn_pdf: "पीडीएफ 📄",
    btn_whatsapp: "व्हाट्सएप 💬",
    btn_start_over: "फिर से शुरू करें 🔄",
    
    toast_copied: "कॉपी हो गया! ✅",
    toast_pdf_blocked: "पॉपअप ब्लॉक किया गया! टेक्स्ट के रूप में डाउनलोड किया गया।",
    toast_placeholder_warning: "⚠️ साझा करने से पहले [आपका नाम] और [आपका पता] भरें",
    
    checklist_heading: "आवेदन चेकलिस्ट",
    nearby_heading: "नजदीकी कार्यालय",
    btn_directions: "निर्देश प्राप्त करें 📍",
    disclaimer_en: "This letter is AI-generated. Please verify all details before submitting to any government office.",
    disclaimer_hi: "यह पत्र AI द्वारा तैयार किया गया है। सरकारी कार्यालय में जमा करने से पहले कृपया सभी विवरण सत्यापित करें।",

    tender_intro: "सरकारी खरीद पात्रता मूल्यांकन",
    tender_intro_sub: "टेंडर PDF अपलोड करें और AI के साथ बोली लगाने वाले की योग्यता का मूल्यांकन करें",
    tender_upload: "टेंडर PDF अपलोड करें",
    tender_sample1: "📄 सैंपल 1: सिविल वर्क",
    tender_sample2: "📄 सैंपल 2: IT सेवाएं",
    tender_sample3: "📄 सैंपल 3: आपूर्ति",
    tender_step1: "1 अपलोड",
    tender_step2: "2 समीक्षा",
    tender_step3: "3 बोलीदाता",
    tender_step4: "4 परिणाम",
    tender_extracting: "टेक्स्ट निकाला जा रहा है...",
    tender_analyzing: "मानदंडों का विश्लेषण...",
    tender_criteria_found: "पात्रता मानदंड मिले",
    tender_edit: "✏️ संपादित करें",
    tender_delete: "🗑️ हटाएं",
    tender_add: "+ मानदंड जोड़ें",
    tender_confirm: "यह सही है →",
    tender_bidder_heading: "बोली लगाने वाले की जानकारी",
    tender_evaluate: "पात्रता का मूल्यांकन करें →",
    tender_pass: "✅ पास",
    tender_fail: "❌ फेल",
    tender_review: "⚠️ समीक्षा करें",
    tender_eligible: "पात्र (ELIGIBLE)",
    tender_not_eligible: "अपात्र (NOT ELIGIBLE)",
    tender_download: "📄 रिपोर्ट डाउनलोड करें",
    tender_copy: "📋 सारांश कॉपी करें",
    tender_new: "🔄 नया विश्लेषण",
    
    err_problem: "समस्या नहीं मिली।",
    err_state: "कृपया एक राज्य चुनें।",
    err_category: "कृपया एक श्रेणी चुनें।",
    err_income: "कृपया आय वर्ग चुनें।",
    empty_heading: "कोई मिलान योजना नहीं मिली।",
    empty_body: "अपने फ़िल्टर समायोजित करने का प्रयास करें।",
    btn_retry: "पुनः प्रयास करें",
    
    saathi_name: "साथी AI",
    saathi_sub: "आपका मार्गदर्शक ",
    saathi_opening: "नमस्ते! 🙏 मैं साथी हूं। कोई सवाल?",
    saathi_placeholder: "अपना संदेश टाइप करें...",
    saathi_limit: "सत्र सीमा समाप्त। फिर से शुरू करें।",
    saathi_chips: ["रिजेक्शन आया?", "रिप्लाई कब?", "कौन से दस्तावेज़?", "अपील कैसे?", "नजदीकी ऑफिस?"],
    _creator_id: "QXJwaXQgU2luZ2g="
  }
};

function getString(key) {
  const lang = document.documentElement.lang || 'en';
  return STRINGS[lang][key] || STRINGS['en'][key] || key;
}

function applyLanguage(lang) {
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-lang-key]').forEach(el => {
    const key = el.getAttribute('data-lang-key');
    el.innerText = getString(key);
  });
  document.querySelectorAll('[data-lang-placeholder]').forEach(el => {
    const key = el.getAttribute('data-lang-placeholder');
    el.placeholder = getString(key);
  });
}

function switchLanguage(lang) {
  localStorage.setItem('sahayak_lang', lang);
  window.currentLang = lang;
  applyLanguage(lang);
  if (typeof window.onLanguageSwitch === 'function') {
    window.onLanguageSwitch(lang);
  }
}
