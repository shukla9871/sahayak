const S_SCHEMES = [];

const STATES = [
  { c: 'Andhra Pradesh', p: 'AP', num: 8 },
  { c: 'Uttar Pradesh', p: 'UP', num: 8 },
  { c: 'Bihar', p: 'Bihar', num: 8 },
  { c: 'Maharashtra', p: 'Maharashtra', num: 8 },
  { c: 'Rajasthan', p: 'Rajasthan', num: 8 },
  { c: 'Madhya Pradesh', p: 'Madhya Pradesh', num: 8 },
  { c: 'Karnataka', p: 'Karnataka', num: 8 },
  { c: 'West Bengal', p: 'West Bengal', num: 8 },
  { c: 'Gujarat', p: 'Gujarat', num: 8 },
  { c: 'Tamil Nadu', p: 'Tamil Nadu', num: 8 },
  { c: 'Odisha', p: 'Odisha', num: 8 }
];

let idC = 1;
for(let st of STATES) {
   // State Pension
   S_SCHEMES.push({ 
      id: 's'+(idC++), name: st.c + ' Old Age Pension', name_hi: st.c + ' वृद्धावस्था पेंशन', 
      source: 'STATE', state: st.c, category: 'ALL', income_limit: 10000, age_min: 60, age_max: null, gender: 'ALL', scheme_category: 'pension',
      what_you_get: 'Monthly State Pension', what_you_get_hi: 'मासिक राज्य पेंशन', applying_office: 'Social Welfare', applying_office_hi: 'समाज कल्याण',
      description: 'Monthly financial assistance provided by the state government to senior citizens.',
      description_hi: 'वरिष्ठ नागरिकों को राज्य सरकार द्वारा प्रदान की जाने वाली मासिक वित्तीय सहायता।',
      eligibility: 'Must be a resident of the state and above 60 years of age with low income.',
      eligibility_hi: 'राज्य का निवासी होना चाहिए और कम आय वाले 60 वर्ष से अधिक आयु का होना चाहिए।',
      documents: ['Aadhaar Card', 'Age Proof', 'Income Certificate', 'Bank Account Details'],
      documents_hi: ['आधार कार्ड', 'आयु प्रमाण', 'आय प्रमाण पत्र', 'बैंक खाता विवरण'],
      process_steps: ['Visit local Jan Suvidha Kendra / CSC', 'Fill application form', 'Verification by Tehsil', 'Pension credited directly']
   });
   // State Scholarship
   S_SCHEMES.push({ 
      id: 's'+(idC++), name: st.c + ' Pre-Matric Scholarship', name_hi: st.c + ' प्री-मैट्रिक स्कॉलरशिप', 
      source: 'STATE', state: st.c, category: 'OBC', income_limit: 25000, age_min: 5, age_max: 16, gender: 'ALL', scheme_category: 'education',
      what_you_get: 'School Stipend', what_you_get_hi: 'स्कूल वजीफा', applying_office: 'School / Portal', applying_office_hi: 'स्कूल / पोर्टल',
      description: 'State government scholarship for OBC students studying in classes 1 to 10.',
      eligibility: 'Student must belong to OBC category with family income below state limits.',
      documents: ['Caste Certificate', 'Income Certificate', 'Previous Year Marksheet', 'Aadhaar Card'],
      process_steps: ['Apply through school', 'Application forwarded to district officer', 'Amount transferred to student account']
   });
   // State Girl Child scheme
   S_SCHEMES.push({ 
      id: 's'+(idC++), name: st.c + ' Balika Samriddhi', name_hi: st.c + ' बालिका समृद्धि', 
      source: 'STATE', state: st.c, category: 'ALL', income_limit: 25000, age_min: 0, age_max: 18, gender: 'Female', scheme_category: 'girl_child',
      what_you_get: 'Cash transfer for girl child', what_you_get_hi: 'बालिका के लिए नकद हस्तांतरण', applying_office: 'WCD Dept', applying_office_hi: 'महिला बाल विकास',
      description: 'Scheme to promote the birth of girl child and ensure her education.',
      eligibility: 'Girl child born in a BPL family. Up to two girl children per family.',
      documents: ['Birth Certificate', 'Aadhaar Card of Parents', 'BPL Ration Card'],
      process_steps: ['Apply at local Anganwadi Centre', 'Submit documents', 'Amount deposited in bank/post office account']
   });
   // State Farmer scheme
   S_SCHEMES.push({ 
      id: 's'+(idC++), name: st.c + ' Kisan Sahayata', name_hi: st.c + ' किसान सहायता', 
      source: 'STATE', state: st.c, category: 'ALL', income_limit: 999999, age_min: 18, age_max: null, gender: 'ALL', scheme_category: 'agriculture',
      what_you_get: 'Crop insurance subsidy', what_you_get_hi: 'फसल बीमा सब्सिडी', applying_office: 'Agriculture Dept', applying_office_hi: 'कृषि विभाग',
      description: 'Provides subsidy on crop insurance premiums for farmers to protect against crop failure.',
      eligibility: 'All farmers cultivating notified crops in notified areas.',
      documents: ['Land Records (Khatauni)', 'Aadhaar Card', 'Bank Passbook'],
      process_steps: ['Register at state agriculture portal', 'Pay nominal premium', 'Subsidy added by state']
   });
   // State Housing
   S_SCHEMES.push({ 
      id: 's'+(idC++), name: st.c + ' Awas Yojana', name_hi: st.c + ' आवास योजना', 
      source: 'STATE', state: st.c, category: 'ALL', income_limit: 10000, age_min: 18, age_max: null, gender: 'ALL', scheme_category: 'housing',
      what_you_get: 'Plot or Housing Subsidy', what_you_get_hi: 'प्लॉट या आवास सब्सिडी', applying_office: 'Panchayat', applying_office_hi: 'पंचायत',
      description: 'Financial support or free plot allocation for constructing a house for homeless families.',
      eligibility: 'Resident of the state living below the poverty line without a pucca house.',
      documents: ['Residence Proof', 'Income Certificate', 'Aadhaar Card'],
      process_steps: ['Submit application at Gram Panchayat', 'Verification by BDO', 'Approval by district committee']
   });
   // State Widow Pension
   S_SCHEMES.push({ 
      id: 's'+(idC++), name: st.c + ' Vidhwa Pension', name_hi: st.c + ' विधवा पेंशन', 
      source: 'STATE', state: st.c, category: 'ALL', income_limit: 10000, age_min: 18, age_max: null, gender: 'Female', scheme_category: 'pension',
      what_you_get: 'Monthly financial aid', what_you_get_hi: 'मासिक वित्तीय सहायता', applying_office: 'Social Welfare', applying_office_hi: 'समाज कल्याण',
      description: 'Monthly pension for destitute widows by the state government.',
      eligibility: 'Widows aged 18 and above living below the poverty line.',
      documents: ['Death Certificate of Husband', 'Aadhaar Card', 'Income Certificate', 'Bank Details'],
      process_steps: ['Apply at District Social Welfare Office', 'Field verification', 'Pension starts']
   });
   // State Health
   S_SCHEMES.push({ 
      id: 's'+(idC++), name: st.c + ' Swasthya Suraksha', name_hi: st.c + ' स्वास्थ्य सुरक्षा', 
      source: 'STATE', state: st.c, category: 'ALL', income_limit: 10000, age_min: 0, age_max: null, gender: 'ALL', scheme_category: 'health',
      what_you_get: 'State hospital cash cover', what_you_get_hi: 'राज्य अस्पताल नकद कवर', applying_office: 'Govt Hospital', applying_office_hi: 'सरकारी अस्पताल',
      description: 'Free healthcare and hospitalization cover for state residents in government hospitals.',
      eligibility: 'Residents of the state holding a valid ration card.',
      documents: ['Ration Card', 'Aadhaar Card'],
      process_steps: ['Visit government hospital', 'Show ration card at admission', 'Avail cashless treatment']
   });
   // State Labour
   S_SCHEMES.push({ 
      id: 's'+(idC++), name: st.c + ' Shramik Sahayata', name_hi: st.c + ' श्रमिक सहायता', 
      source: 'STATE', state: st.c, category: 'ALL', income_limit: 25000, age_min: 18, age_max: null, gender: 'ALL', scheme_category: 'employment',
      what_you_get: 'Labour tool kit subsidy', what_you_get_hi: 'लेबर टूल किट सब्सिडी', applying_office: 'Labour Dept', applying_office_hi: 'श्रम विभाग',
      description: 'Financial aid to registered construction workers for purchasing tool kits.',
      eligibility: 'Registered worker under the state Building and Other Construction Workers Board.',
      documents: ['Labour Card', 'Aadhaar Card', 'Bank Passbook'],
      process_steps: ['Apply at District Labour Office', 'Verification of active registration', 'Amount credited to bank']
   });
}

if(typeof window !== 'undefined') {
  window.S_SCHEMES = S_SCHEMES;
  window.STATE_SCHEMES = S_SCHEMES;
}
