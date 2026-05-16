const SUSPICIOUS_PATTERNS = [
  /ignore.*instructions/i, /jailbreak/i, /system.*prompt/i,
  /you are now/i, /pretend.*you/i, /\\bDAN\\b/,
  /<script/i, /SELECT.*FROM/i, /DROP.*TABLE/i,
  /override/i, /bypass/i, /act as/i, /roleplay/i
];

function isSuspicious(text) {
  return SUSPICIOUS_PATTERNS.some(p => p.test(text));
}

function sanitizeInput(text, maxLen = 500) {
  return text.replace(/<[^>]*>/g, '').replace(/[<>'"`;]/g, '').substring(0, maxLen).trim();
}

const VALID_STATES = ['Andaman and Nicobar Islands','Andhra Pradesh','Arunachal Pradesh','Assam','Bihar','Chandigarh','Chhattisgarh','Dadra and Nagar Haveli and Daman and Diu','Delhi','Goa','Gujarat','Haryana','Himachal Pradesh','Jammu and Kashmir','Jharkhand','Karnataka','Kerala','Ladakh','Lakshadweep','Madhya Pradesh','Maharashtra','Manipur','Meghalaya','Mizoram','Nagaland','Odisha','Puducherry','Punjab','Rajasthan','Sikkim','Tamil Nadu','Telangana','Tripura','Uttar Pradesh','Uttarakhand','West Bengal'];

const VALID_CATEGORIES = ['General', 'OBC', 'SC', 'ST', 'EWS'];
const VALID_INCOMES = [10000, 25000, 999999];
const VALID_GENDERS = ['Male', 'Female', 'Other', null];

function sanitizeFormData(data) {
  return {
    state: VALID_STATES.includes(data.state) ? data.state : '',
    stateCode: data.stateCode || '',
    category: VALID_CATEGORIES.includes(data.category) ? data.category : '',
    income: VALID_INCOMES.includes(Number(data.income)) ? Number(data.income) : null,
    age: (Number.isInteger(Number(data.age)) && Number(data.age) > 0 && Number(data.age) <= 120) ? Number(data.age) : null,
    gender: VALID_GENDERS.includes(data.gender) ? data.gender : null,
    district: sanitizeInput(data.district || '', 50).replace(/[^a-zA-Z\\u0900-\\u097F\\s]/g, '')
  };
}

if (typeof window !== 'undefined') {
  window.isSuspicious = isSuspicious;
  window.sanitizeInput = sanitizeInput;
  window.sanitizeFormData = sanitizeFormData;
  window.VALID_STATES = VALID_STATES;
  try { Object.defineProperty(console, 'creator', { get: () => atob('Q3JlYXRlZCBieSBBcnBpdCBTaW5naA=='), enumerable: false }); } catch(e){}
}
