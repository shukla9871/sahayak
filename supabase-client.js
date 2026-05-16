const SUPABASE_URL = "";
const SUPABASE_ANON_KEY = "";

let _supabase = null;
function getSupabase() {
  if (!_supabase && window.supabase) {
    _supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  }
  return _supabase;
}

async function querySchemes(formData) {
  try {
    const sb = getSupabase();
    if (!sb || !SUPABASE_URL) throw new Error('No Supabase');
    
    const { stateCode, category, income, age, gender } = formData;
    
    let centralQuery = sb.from('schemes').select('*')
      .eq('source', 'CENTRAL')
      .or(`category.eq.${category},category.eq.ALL`)
      .gte('income_limit', income)
      .limit(4);
    
    let stateQuery = sb.from('schemes').select('*')
      .eq('source', 'STATE')
      .eq('state', stateCode)
      .or(`category.eq.${category},category.eq.ALL`)
      .gte('income_limit', income)
      .limit(4);
    
    const [{ data: central }, { data: state }] = await Promise.all([centralQuery, stateQuery]);
    return { central: central || [], state: state || [] };
  } catch (err) {
    console.log("Supabase not configured, returning local filter fallback.");
    return filterLocalSchemes(formData);
  }
}

function filterLocalSchemes(formData) {
  const allSchemes = [];
  if (typeof window !== 'undefined' && window.SCHEMES_DATA) allSchemes.push(...window.SCHEMES_DATA);
  if (typeof window !== 'undefined' && window.STATE_SCHEMES) allSchemes.push(...window.STATE_SCHEMES);

  const { stateCode, category, income, need } = formData;
  
  const filterNeedFn = s => {
    if (!need) return true;
    const catHi = s.what_you_get_hi ? s.what_you_get_hi.toLowerCase() : '';
    const catEn = s.what_you_get ? s.what_you_get.toLowerCase() : '';
    const nameMatch = (s.name||'').toLowerCase().includes(need);
    
    // basic category heuristics from expected what_you_get texts
    if (need === 'food' && (catEn.includes('food') || catEn.includes('ration'))) return true;
    if (need === 'housing' && (catEn.includes('house') || catEn.includes('housing') || catEn.includes('plot'))) return true;
    if (need === 'health' && (catEn.includes('health') || catEn.includes('hospital') || catEn.includes('medical'))) return true;
    if (need === 'education' && (catEn.includes('educat') || catEn.includes('scholarship') || catEn.includes('stipend') || catEn.includes('school'))) return true;
    if (need === 'pension' && (catEn.includes('pension'))) return true;
    if (need === 'business' && (catEn.includes('business') || catEn.includes('loan') || catEn.includes('vendor'))) return true;
    if (need === 'agriculture' && (catEn.includes('farmer') || catEn.includes('crop') || catEn.includes('agriculture'))) return true;
    
    return nameMatch;
  };

  const central = allSchemes.filter(s =>
    s.source === 'CENTRAL' &&
    (s.category === category || s.category === 'ALL') &&
    s.income_limit >= (income || 0) && filterNeedFn(s)
  ).slice(0, 4);
  
  const state = allSchemes.filter(s =>
    s.source === 'STATE' &&
    s.state === stateCode &&
    (s.category === category || s.category === 'ALL') &&
    s.income_limit >= (income || 0) && filterNeedFn(s)
  ).slice(0, 4);
  
  return { central, state };
}

async function seedAllSchemes() {
  const sb = getSupabase();
  const all = [...(window.SCHEMES_DATA||[]), ...(window.STATE_SCHEMES||[])];
  console.log('Seeding', all.length, 'schemes...');
  
  const batchSize = 20;
  for (let i = 0; i < all.length; i += batchSize) {
    const batch = all.slice(i, i + batchSize);
    const { error } = await sb.from('schemes').upsert(batch);
    if (error) console.error('Batch error:', error);
    else console.log('Seeded batch', i/batchSize + 1);
  }
  console.log('✅ Done!', all.length, 'schemes loaded.');
}

async function logAuditEvent(action, data) {
  try {
    const sb = getSupabase();
    if (!sb || !SUPABASE_URL) return;
    await sb.from('audit_logs').insert({
      action_type: action,
      mode: data.mode || null,
      scheme_name: data.schemeName || null,
      state: data.state || null,
      category: data.category || null,
      lang: localStorage.getItem('sahayak_lang'),
      letter_generated: data.letterGenerated || false,
      tender_analyzed: data.tenderAnalyzed || false
    });
  } catch(e) {}
}

if (typeof window !== 'undefined') {
  window.querySchemes = querySchemes;
  window.filterLocalSchemes = filterLocalSchemes;
  window.seedAllSchemes = seedAllSchemes;
  window.logAuditEvent = logAuditEvent;
}
