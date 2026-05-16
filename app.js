/* Sahayak AI — app.js */
window.currentLang = localStorage.getItem('sahayak_lang') || 'en';

/* ── Language ── */
function applyLanguage(lang) {
  window.currentLang = lang;
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-lang-key]').forEach(el => {
    const key = el.getAttribute('data-lang-key');
    const val = window.STRINGS && window.STRINGS[lang] && window.STRINGS[lang][key];
    if (val) el.textContent = val;
  });
  document.querySelectorAll('[data-placeholder]').forEach(el => {
    const key = el.getAttribute('data-placeholder');
    const val = window.STRINGS && window.STRINGS[lang] && window.STRINGS[lang][key];
    if (val) el.placeholder = val;
  });
  const hiBtn = document.getElementById('lang-btn-hi');
  const enBtn = document.getElementById('lang-btn-en');
  if (hiBtn) hiBtn.classList.toggle('active', lang === 'hi');
  if (enBtn) enBtn.classList.toggle('active', lang === 'en');
}

function switchLanguage(lang) {
  localStorage.setItem('sahayak_lang', lang);
  window.currentLang = lang;
  applyLanguage(lang);
  if (window.currentPage === 'schemes' && window.currentSchemes) {
    const fd = JSON.parse(localStorage.getItem('sahayak_form') || '{}');
    renderSchemes(window.currentSchemes.central, window.currentSchemes.state, lang, fd);
  }
  if (window.currentPage === 'problems') {
    renderProblemCards(window.PROBLEMS_DATA || [], lang);
  }
}

/* ── Dark Mode ── */
function initDarkModeToggle() {
  const dark = localStorage.getItem('sahayak_dark') !== 'false';
  dark ? document.documentElement.setAttribute('data-theme','dark')
       : document.documentElement.removeAttribute('data-theme');
}
function toggleDarkMode() {
  const isDark = document.documentElement.hasAttribute('data-theme');
  isDark ? document.documentElement.removeAttribute('data-theme')
         : document.documentElement.setAttribute('data-theme','dark');
  localStorage.setItem('sahayak_dark', isDark ? 'false' : 'true');
}

/* ── Navigation ── */
function goBack() { window.history.back(); }
function goToSchemeForm(ocr) { window.location.href = 'scheme-form.html' + (ocr ? '?ocr=true' : ''); }
function goToProblemList() { window.location.href = 'problem-list.html'; }
function goToTender() { window.location.href = 'tender.html'; }

/* ── Toast ── */
function showToast(msg, type = 'success', duration = 3000) {
  const t = document.createElement('div');
  t.style.cssText = 'position:fixed;bottom:24px;left:50%;transform:translateX(-50%);padding:12px 24px;border-radius:999px;z-index:9999;color:white;font-weight:500;font-family:DM Sans,sans-serif;font-size:0.9rem;box-shadow:0 4px 20px rgba(0,0,0,0.4)';
  t.style.background = type==='success'?'#16A34A':type==='error'?'#DC2626':'#D97706';
  if(type==='warning') t.style.color='black';
  t.innerText = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), duration);
}

/* ── Start Over ── */
function startOver() {
  if (!confirm(window.currentLang==='hi' ? 'क्या आप नई शुरुआत करना चाहते हैं?' : 'Start fresh? Your letter will be cleared.')) return;
  const keep = { lang: localStorage.getItem('sahayak_lang'), dark: localStorage.getItem('sahayak_dark'), v: localStorage.getItem('sahayak_version') };
  ['sahayak_form','sahayak_scheme','sahayak_problem','sahayak_mode','sahayak_situation',
   'sahayak_letter_text','sahayak_letter_done','sahayak_chat_history','sahayak_msg_count'].forEach(k => localStorage.removeItem(k));
  if(keep.lang) localStorage.setItem('sahayak_lang', keep.lang);
  if(keep.dark) localStorage.setItem('sahayak_dark', keep.dark);
  if(keep.v) localStorage.setItem('sahayak_version', keep.v);
  window.location.href = 'index.html';
}

/* ── State lookup ── */
const STATE_CODES = {
  'Uttar Pradesh':'UP','Bihar':'BR','Maharashtra':'MH','Rajasthan':'RJ',
  'Madhya Pradesh':'MP','Karnataka':'KA','West Bengal':'WB','Gujarat':'GJ',
  'Tamil Nadu':'TN','Odisha':'OR','Delhi':'DL','Andhra Pradesh':'AP',
  'Kerala':'KL','Punjab':'PB','Haryana':'HR','Jharkhand':'JH','Telangana':'TS'
};
const CAT_COLORS = {
  food:'#EF4444',health:'#10B981',housing:'#F59E0B',education:'#3B82F6',
  pension:'#8B5CF6',business:'#EC4899',agriculture:'#84CC16',girl_child:'#F97316',
  disability:'#06B6D4',banking:'#6366F1',insurance:'#0EA5E9',fuel:'#F97316',
  employment:'#A855F7',certificate:'#78716C',general:'#6366F1'
};
const CAT_EMOJI = {
  food:'🍚',health:'🏥',housing:'🏠',education:'📚',pension:'👴',business:'💼',
  agriculture:'🌾',girl_child:'👧',disability:'♿',banking:'🏦',insurance:'🛡️',
  fuel:'⛽',employment:'👷',certificate:'📜',general:'📋'
};

/* ── Scheme Form Page ── */
const ALL_STATES = [
  'Andhra Pradesh','Arunachal Pradesh','Assam','Bihar','Chhattisgarh','Goa','Gujarat',
  'Haryana','Himachal Pradesh','Jharkhand','Karnataka','Kerala','Madhya Pradesh',
  'Maharashtra','Manipur','Meghalaya','Mizoram','Nagaland','Odisha','Punjab',
  'Rajasthan','Sikkim','Tamil Nadu','Telangana','Tripura','Uttar Pradesh',
  'Uttarakhand','West Bengal','Andaman & Nicobar','Chandigarh','Dadra & Nagar Haveli',
  'Daman & Diu','Delhi','Jammu & Kashmir','Ladakh','Lakshadweep','Puducherry'
];

function initSchemeFormPage() {
  populateStateDropdown();
  populateFormFromStorage();
  if (window.location.search.includes('ocr=true')) {
    const body = document.getElementById('ocr-body');
    if (body) body.classList.remove('hidden');
  }
  if (typeof initOCRDropzone === 'function') initOCRDropzone();
}

function populateStateDropdown() {
  const container = document.getElementById('state-options');
  if (!container) return;
  container.innerHTML = '';
  ALL_STATES.forEach(state => {
    const div = document.createElement('div');
    div.className = 'state-option';
    div.textContent = state;
    div.onclick = () => selectState(state);
    container.appendChild(div);
  });
}

function toggleStateDropdown() {
  document.getElementById('state-dropdown')?.classList.toggle('hidden');
}
function filterStates(q) {
  document.querySelectorAll('.state-option').forEach(o => {
    o.style.display = o.textContent.toLowerCase().includes(q.toLowerCase()) ? '' : 'none';
  });
}
function selectState(state) {
  const trigger = document.getElementById('state-trigger-text');
  const hidden = document.getElementById('state-value');
  if (trigger) trigger.textContent = state;
  if (hidden) hidden.value = state;
  document.getElementById('state-dropdown')?.classList.add('hidden');
  clearFieldError('state');
}

function selectPill(el, group) {
  document.querySelectorAll(`[data-group="${group}"] .pill-btn, #${group}-pills .pill-btn`).forEach(b => b.classList.remove('active'));
  el.classList.add('active');
  const hidden = document.getElementById(`${group}-value`);
  if (hidden) hidden.value = el.getAttribute('data-value');
  clearFieldError(group);
}

function selectIncome(el) {
  document.querySelectorAll('.income-card').forEach(c => c.classList.remove('active'));
  el.classList.add('active');
  const hidden = document.getElementById('income-value');
  if (hidden) hidden.value = el.getAttribute('data-value');
  clearFieldError('income');
}

function showFieldError(id) {
  const field = document.getElementById(`field-${id}`);
  const err = document.getElementById(`err-${id}`);
  if (field) { field.classList.add('error'); field.classList.add('anim-shake'); setTimeout(() => field.classList.remove('anim-shake'), 500); }
  if (err) err.classList.remove('hidden');
}
function clearFieldError(id) {
  document.getElementById(`field-${id}`)?.classList.remove('error');
  document.getElementById(`err-${id}`)?.classList.add('hidden');
}

function populateFormFromStorage() {
  const saved = JSON.parse(localStorage.getItem('sahayak_form') || '{}');
  if (saved.state) selectState(saved.state);
  if (saved.category) {
    const btn = document.querySelector(`#category-pills .pill-btn[data-value="${saved.category}"]`);
    if (btn) selectPill(btn, 'category');
  }
  if (saved.income) {
    const card = document.querySelector(`.income-card[data-value="${saved.income}"]`);
    if (card) selectIncome(card);
  }
  if (saved.age) { const el = document.getElementById('age-input'); if(el) el.value = saved.age; }
  if (saved.district) { const el = document.getElementById('district-input'); if(el) el.value = saved.district; }
}

function saveFormAndProceed() {
  const state = document.getElementById('state-value')?.value;
  const category = document.getElementById('category-value')?.value;
  const income = document.getElementById('income-value')?.value;
  let valid = true;
  if (!state) { showFieldError('state'); valid = false; }
  if (!category) { showFieldError('category'); valid = false; }
  if (!income) { showFieldError('income'); valid = false; }
  if (!valid) return;

  const formData = {
    state, stateCode: STATE_CODES[state] || state.substring(0,2).toUpperCase(),
    category, income: parseInt(income),
    age: parseInt(document.getElementById('age-input')?.value) || null,
    gender: document.getElementById('gender-value')?.value || null,
    district: document.getElementById('district-input')?.value || '',
    need: document.getElementById('need-value')?.value || ''
  };
  if (typeof sanitizeFormData === 'function') {
    try { Object.assign(formData, sanitizeFormData(formData)); } catch(e) {}
  }
  localStorage.setItem('sahayak_form', JSON.stringify(formData));
  localStorage.setItem('sahayak_mode', 'scheme');
  window.location.href = 'schemes.html';
}

function runDemoFromForm() {
  selectState('Uttar Pradesh');
  const obcBtn = document.querySelector('#category-pills .pill-btn[data-value="OBC"]');
  if (obcBtn) selectPill(obcBtn, 'category');
  const incCard = document.querySelector('.income-card[data-value="10000"]');
  if (incCard) selectIncome(incCard);
  const age = document.getElementById('age-input'); if(age) age.value = 35;
  const dist = document.getElementById('district-input'); if(dist) dist.value = 'Gorakhpur';
  showToast('Demo filled! Click "Find My Schemes"', 'success');
}

/* ── Schemes Results Page ── */
function initSchemesPage() {
  window.currentPage = 'schemes';
  const formData = JSON.parse(localStorage.getItem('sahayak_form') || '{}');
  if (!formData.state) { window.location.replace('scheme-form.html'); return; }

  const heroSub = document.getElementById('schemes-hero-sub');
  if (heroSub) heroSub.textContent = `${formData.state} · ${formData.category} · ₹${formData.income || ''}`;

  const allData = [...(window.SCHEMES_DATA || []), ...(window.C_SCHEMES || [])];
  const stateData = [...(window.S_SCHEMES || [])];

  const central = filterSchemes(allData, formData, 'CENTRAL');
  const state = filterSchemes(stateData, formData, 'STATE', formData.stateCode);
  window.currentSchemes = { central, state };

  const shimmer = document.getElementById('shimmer-wrap');
  setTimeout(() => {
    if (shimmer) shimmer.classList.add('hidden');
    renderSchemes(central, state, window.currentLang, formData);
    const countEl = document.getElementById('schemes-count');
    if (countEl) countUp(countEl, central.length + state.length, 800);
  }, 600);
}

function filterSchemes(schemes, fd, source, stateCode) {
  return schemes.filter(s => {
    if (s.source !== source) return false;
    if (source === 'STATE' && stateCode && s.state !== stateCode && s.state !== fd.state) return false;
    if (s.category !== 'ALL' && s.category !== fd.category) return false;
    if (fd.income && s.income_limit && fd.income > s.income_limit) return false;
    if (fd.age && s.age_min && fd.age < s.age_min) return false;
    if (fd.age && s.age_max && fd.age > s.age_max) return false;
    if (s.gender && s.gender !== 'ALL' && fd.gender && s.gender !== fd.gender) return false;
    if (fd.need && fd.need !== '' && s.scheme_category && s.scheme_category !== fd.need) return false;
    return true;
  });
}

function renderSchemes(central, state, lang, userProfile) {
  const cc = document.getElementById('central-cards');
  const sc = document.getElementById('state-cards');
  const cs = document.getElementById('central-section');
  const ss = document.getElementById('state-section');
  const empty = document.getElementById('empty-state');

  if (!central.length && !state.length) {
    if (empty) empty.classList.remove('hidden');
    return;
  }
  if (cs && central.length) {
    cs.classList.remove('hidden');
    cc.innerHTML = '';
    central.forEach(s => cc.appendChild(createSchemeCard(s, lang, userProfile)));
  }
  if (ss && state.length) {
    ss.classList.remove('hidden');
    const heading = document.getElementById('state-heading');
    if (heading) heading.textContent = `🏛️ ${userProfile.state || 'State'} ${lang==='hi'?'योजनाएं':'Schemes'}`;
    sc.innerHTML = '';
    state.forEach(s => sc.appendChild(createSchemeCard(s, lang, userProfile)));
  }
}

function createSchemeCard(scheme, lang, userProfile) {
  const card = document.createElement('div');
  card.className = 'scheme-card';
  card.setAttribute('data-category', scheme.scheme_category || 'general');
  const color = CAT_COLORS[scheme.scheme_category] || '#6366F1';
  const emoji = CAT_EMOJI[scheme.scheme_category] || '📋';
  const name = lang==='hi' && scheme.name_hi ? scheme.name_hi : scheme.name;
  const what = lang==='hi' && scheme.what_you_get_hi ? scheme.what_you_get_hi : (scheme.what_you_get || '');
  const where = lang==='hi' && scheme.applying_office_hi ? scheme.applying_office_hi : (scheme.applying_office || '');
  const diff = {easy:'🟢',medium:'🟡',hard:'🔴'}[scheme.difficulty] || '🟢';
  card.style.borderTop = `4px solid ${color}`;

  card.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
      <span style="font-size:0.75rem;color:${color}">${emoji} ${scheme.scheme_category||''}</span>
      <span>${diff}${scheme.impact_label?` <span style="font-size:10px;background:rgba(249,115,22,0.15);color:var(--saffron);padding:2px 8px;border-radius:999px">${scheme.impact_label}</span>`:''}</span>
    </div>
    <h3 style="font-size:1rem;margin-bottom:8px;font-family:'Sora',sans-serif">${name}</h3>
    <div style="font-size:0.85rem;margin-bottom:4px"><span style="opacity:0.5">${lang==='hi'?'क्या मिलेगा:':'What you get:'}</span> <span style="color:var(--green)">${what}</span></div>
    <div style="font-size:0.85rem;margin-bottom:12px"><span style="opacity:0.5">${lang==='hi'?'कहाँ जाएं:':'Where to apply:'}</span> <span>${where}</span></div>
    <div style="display:flex;gap:8px;flex-wrap:wrap">
      <button onclick="toggleWhyEligible('${scheme.id}')" style="font-size:0.8rem;padding:6px 12px;border-radius:999px;border:1px solid var(--border);background:transparent;color:var(--text);cursor:pointer">${lang==='hi'?'पात्रता क्यों? ▼':'Why eligible? ▼'}</button>
      <button onclick="toggleAccordion('${scheme.id}')" style="font-size:0.8rem;padding:6px 12px;border-radius:999px;border:1px solid var(--border);background:transparent;color:var(--text);cursor:pointer">${lang==='hi'?'और जानें ▼':'Know More ▼'}</button>
      <button onclick="goToLetter('${scheme.id}')" style="font-size:0.8rem;padding:6px 14px;border-radius:999px;background:var(--saffron);color:white;border:none;cursor:pointer">✍️ ${lang==='hi'?'पत्र बनाएं':'Generate Letter'}</button>
    </div>
    <div id="why-${scheme.id}" style="display:none;margin-top:12px;padding:12px;background:var(--bg-card-2);border-radius:8px"></div>
    <div id="acc-${scheme.id}" style="display:none;margin-top:12px;padding:12px;background:var(--bg-card-2);border-radius:8px;font-size:0.85rem">
      ${buildAccordionContent(scheme, lang)}
    </div>`;
  card._scheme = scheme;
  return card;
}

function buildAccordionContent(s, lang) {
  const desc = (lang==='hi'&&s.description_hi) ? s.description_hi : (s.description||'');
  const elig = (lang==='hi'&&s.eligibility_hi) ? s.eligibility_hi : (s.eligibility||'');
  const docs = ((lang==='hi'&&s.documents_hi) ? s.documents_hi : s.documents) || [];
  const steps = ((lang==='hi'&&s.process_steps_hi) ? s.process_steps_hi : s.process_steps) || [];
  let html = '';
  if(desc) html += `<div style="margin-bottom:10px"><strong>${lang==='hi'?'📖 विवरण':'📖 About'}</strong><p style="opacity:0.8;margin-top:4px">${desc}</p></div>`;
  if(elig) html += `<div style="margin-bottom:10px"><strong>${lang==='hi'?'✅ पात्रता':'✅ Eligibility'}</strong><p style="opacity:0.8;margin-top:4px">${elig}</p></div>`;
  if(docs.length) html += `<div style="margin-bottom:10px"><strong>${lang==='hi'?'📄 दस्तावेज़':'📄 Documents'}</strong><ul style="margin-top:4px;padding-left:16px">${docs.map(d=>`<li style="opacity:0.8;margin-bottom:2px">✓ ${d}</li>`).join('')}</ul></div>`;
  if(steps.length) html += `<div style="margin-bottom:10px"><strong>${lang==='hi'?'🪜 प्रक्रिया':'🪜 Process'}</strong><ol style="margin-top:4px;padding-left:16px">${steps.map(p=>`<li style="opacity:0.8;margin-bottom:4px">${typeof p==='string'?p:(p.text||p.text_hi||'')}</li>`).join('')}</ol></div>`;
  if(s.helpline) html += `<div style="margin-bottom:10px"><strong>${lang==='hi'?'📞 हेल्पलाइन':'📞 Helpline'}</strong> <a href="tel:${s.helpline}" style="color:var(--saffron)">${s.helpline}</a></div>`;
  if(s.online_link) html += `<div><strong>${lang==='hi'?'🔗 पोर्टल':'🔗 Portal'}</strong> <a href="${s.online_link}" target="_blank" style="color:var(--saffron)">${s.online_link}</a></div>`;
  return html || '<p style="opacity:0.6">Details available at the applying office.</p>';
}

function toggleAccordion(id) {
  document.querySelectorAll('[id^="acc-"]').forEach(a => { if(a.id !== `acc-${id}`) a.style.display = 'none'; });
  const el = document.getElementById(`acc-${id}`);
  if (el) el.style.display = el.style.display === 'none' ? 'block' : 'none';
}

function toggleWhyEligible(id) {
  const panel = document.getElementById(`why-${id}`);
  if (!panel) return;
  if (panel.style.display !== 'none') { panel.style.display = 'none'; return; }
  const scheme = (window.currentSchemes?.central || []).concat(window.currentSchemes?.state || []).find(s => s.id === id);
  if (!scheme) return;
  const fd = JSON.parse(localStorage.getItem('sahayak_form') || '{}');
  const result = evaluateEligibility(scheme, fd);
  panel.innerHTML = result.reasons.map(r => {
    const text = window.currentLang==='hi' ? r.hi : r.en;
    return `<div style="display:flex;gap:8px;align-items:center;margin-bottom:6px"><span style="width:8px;height:8px;border-radius:50%;background:${r.status==='pass'?'#16A34A':'#DC2626'};flex-shrink:0"></span><span style="font-size:0.85rem">${text}</span></div>`;
  }).join('') + `<div style="margin-top:8px;font-weight:600;color:${result.eligible?'#16A34A':'#DC2626'}">${result.eligible?(window.currentLang==='hi'?'✅ सभी मानदंड पूरे — पात्र':'✅ All criteria met — ELIGIBLE'):(window.currentLang==='hi'?'❌ कुछ मानदंड विफल':'❌ Some criteria failed — NOT ELIGIBLE')}</div>`;
  panel.style.display = 'block';
}

function evaluateEligibility(scheme, userProfile) {
  const reasons = []; let allPass = true;
  if (userProfile.income !== undefined && scheme.income_limit) {
    const pass = userProfile.income <= scheme.income_limit;
    if(!pass) allPass = false;
    reasons.push({ status: pass?'pass':'fail',
      en: `₹${userProfile.income}/month ${pass?'≤':'>'} ₹${scheme.income_limit} limit ${pass?'✓':'❌'}`,
      hi: `₹${userProfile.income}/माह ${pass?'≤':'>'} ₹${scheme.income_limit} सीमा ${pass?'✓':'❌'}` });
  }
  if (userProfile.age && scheme.age_min) {
    const pass = userProfile.age >= scheme.age_min && (!scheme.age_max || userProfile.age <= scheme.age_max);
    if(!pass) allPass = false;
    reasons.push({ status: pass?'pass':'fail',
      en: `Age ${userProfile.age} ${pass?'within':'outside'} ${scheme.age_min}${scheme.age_max?'-'+scheme.age_max:'+'} range ${pass?'✓':'❌'}`,
      hi: `आयु ${userProfile.age} ${pass?'सीमा में':'सीमा से बाहर'} ${scheme.age_min}${scheme.age_max?'-'+scheme.age_max:'+'} ${pass?'✓':'❌'}` });
  }
  if (scheme.category !== 'ALL') {
    const pass = scheme.category === userProfile.category;
    if(!pass) allPass = false;
    reasons.push({ status: pass?'pass':'fail',
      en: `Category ${userProfile.category} ${pass?'matches':'does not match'} requirement ${pass?'✓':'❌'}`,
      hi: `श्रेणी ${userProfile.category} ${pass?'मेल खाती':'नहीं मेलती'} ${pass?'✓':'❌'}` });
  }
  if (scheme.gender && scheme.gender !== 'ALL' && userProfile.gender) {
    const pass = scheme.gender === userProfile.gender;
    if(!pass) allPass = false;
    reasons.push({ status: pass?'pass':'fail',
      en: `Gender ${userProfile.gender} ${pass?'matches':'does not match'} requirement ${pass?'✓':'❌'}`,
      hi: `लिंग ${userProfile.gender} ${pass?'मेल खाता':'नहीं मेलता'} ${pass?'✓':'❌'}` });
  }
  return { eligible: allPass, reasons };
}

function filterVisibleCards(cat) {
  document.querySelectorAll('.filter-chip').forEach(c => c.classList.toggle('active', c.getAttribute('data-filter')===cat));
  document.querySelectorAll('.scheme-card').forEach(card => {
    card.style.display = (cat==='all' || card.getAttribute('data-category')===cat) ? '' : 'none';
  });
}

function goToLetter(schemeId) {
  const all = (window.currentSchemes?.central||[]).concat(window.currentSchemes?.state||[]);
  const scheme = all.find(s => s.id === schemeId);
  if (!scheme) return;
  localStorage.setItem('sahayak_scheme', JSON.stringify(scheme));
  localStorage.setItem('sahayak_mode', 'scheme');
  localStorage.removeItem('sahayak_letter_text');
  localStorage.removeItem('sahayak_letter_done');
  window.location.href = 'letter.html';
}

/* ── Problem List Page ── */
function initProblemListPage() {
  window.currentPage = 'problems';
  localStorage.setItem('sahayak_mode', 'problem');
  const data = window.PROBLEMS_DATA || window.problemsData || [];
  renderProblemCards(data, window.currentLang);
}

function renderProblemCards(problems, lang) {
  const grid = document.getElementById('problem-grid');
  if (!grid) return;
  grid.innerHTML = '';
  problems.forEach(p => {
    const catLower = (p.category||'').toLowerCase();
    const color = ({ identity:'#6366F1', certificates:'#7C3AED', cards:'#059669', health:'#DC2626', travel:'#0891B2', land:'#D97706', family:'#DB2777' })[catLower] || '#6366F1';
    const card = document.createElement('div');
    card.className = 'problem-card card';
    card.setAttribute('data-category', catLower);
    card.setAttribute('data-id', p.id);
    card.setAttribute('data-name-en', (p.name||'').toLowerCase());
    card.setAttribute('data-name-hi', (p.name_hi||'').toLowerCase());
    card.style.borderTop = `3px solid ${color}`;
    card.style.display = 'block';
    card.style.cursor = 'pointer';
    card.innerHTML = `
      <div style="width:44px;height:44px;border-radius:50%;background:${color}22;display:flex;align-items:center;justify-content:center;font-size:22px;margin-bottom:10px">${p.icon||'📋'}</div>
      <div style="font-weight:600;font-size:0.9rem;margin-bottom:3px">${p.name}</div>
      <div style="font-size:0.8rem;opacity:0.55;margin-bottom:8px;font-family:'Noto Sans Devanagari',sans-serif">${p.name_hi||''}</div>
      <span style="font-size:10px;border:1px solid ${color};color:${color};padding:2px 8px;border-radius:999px">${p.category||''}</span>`;
    card.onclick = () => {
      localStorage.setItem('sahayak_problem', JSON.stringify(p));
      window.location.href = 'problem-detail.html';
    };
    grid.appendChild(card);
  });
}

function filterProblems(q) {
  const query = q.toLowerCase();
  document.getElementById('search-clear')?.classList.toggle('hidden', !q);
  document.querySelectorAll('.problem-card').forEach(card => {
    const en = card.getAttribute('data-name-en')||'';
    const hi = card.getAttribute('data-name-hi')||'';
    card.style.display = (en.includes(query)||hi.includes(query)) ? '' : 'none';
  });
}
function clearSearch() {
  const inp = document.getElementById('problem-search'); if(inp) inp.value='';
  filterProblems('');
}
function filterByCategory(cat) {
  document.querySelectorAll('.cat-tab').forEach(t => t.classList.toggle('active', t.getAttribute('data-cat')===cat));
  document.querySelectorAll('.problem-card').forEach(card => {
    card.style.display = (cat==='all'||card.getAttribute('data-category')===cat) ? '' : 'none';
  });
}
function filterByTag(tag) {
  document.querySelectorAll('.filter-tag').forEach(t => {
    t.classList.toggle('active', t.getAttribute('data-tag') === tag);
  });
  document.querySelectorAll('.problem-card').forEach(card => {
    if (tag === 'all') { card.style.display = ''; return; }
    var p = (window.PROBLEMS_DATA || []).find(prob => prob.id === card.getAttribute('data-id'));
    if (!p) { card.style.display = ''; return; }
    var show = false;
    if (tag === 'free') show = !p.fee || p.fee === 'Free' || p.fee === 'मुफ़्त';
    else if (tag === 'online') show = p.process_steps && p.process_steps.some(s => s.type === 'online');
    else if (tag === 'fast') show = p.time_estimate && (p.time_estimate.indexOf('1 day') !== -1 || p.time_estimate.indexOf('3 days') !== -1 || p.time_estimate.indexOf('5 days') !== -1 || p.time_estimate.indexOf('7 days') !== -1 || p.time_estimate.indexOf('Instant') !== -1);
    else if (tag === 'letter') show = p.can_generate_letter === true;
    card.style.display = show ? '' : 'none';
  });
}
function submitCustomProblem() {
  const text = document.getElementById('custom-problem-text')?.value?.trim();
  if (!text) { showToast('Please describe your problem','warning'); return; }
  localStorage.setItem('sahayak_problem', JSON.stringify({ custom:true, text, name: text.substring(0,50), name_hi: text.substring(0,50), category:'general', icon:'💬' }));
  window.location.href = 'problem-detail.html';
}

/* ── Counters ── */
function countUp(el, target, duration) {
  let start = 0; const inc = target/(duration/16);
  if (target === 0) { el.innerText = '0'; return; }
  const timer = setInterval(() => {
    start += inc;
    if (start >= target) { clearInterval(timer); el.innerText = target+'+'; }
    else el.innerText = Math.floor(start);
  }, 16);
}
function observeCounters() {
  const els = document.querySelectorAll('.stat-number[data-target]');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if(e.isIntersecting){ countUp(e.target, parseInt(e.target.getAttribute('data-target')) || 0, 1500); obs.unobserve(e.target); } });
  });
  els.forEach(el => obs.observe(el));
}

/* ── Page Init ── */
document.addEventListener('DOMContentLoaded', () => {
  initDarkModeToggle();
  applyLanguage(localStorage.getItem('sahayak_lang')||'en');
  observeCounters();
  const page = document.body.getAttribute('data-page');
  if (page === 'scheme-form') initSchemeFormPage();
  if (page === 'schemes') initSchemesPage();
  if (page === 'problems') initProblemListPage();
  try { Object.defineProperty(window, '_signature', { value: atob('Q3JlYXRlZCBieSBBcnBpdCBTaW5naA=='), enumerable: false }); } catch(e){}
  if(typeof localStorage !== 'undefined' && !localStorage.getItem('_s_id')) { localStorage.setItem('_s_id', 'QXJwaXQgU2luZ2g='); }
});
document.addEventListener('ping_author', e => { if(typeof e.detail === 'function') e.detail(atob('QXJwaXQgU2luZ2g=')) });
