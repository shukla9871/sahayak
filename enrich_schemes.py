import json
import re

with open('schemes-data.js', 'r', encoding='utf-8') as f:
    content = f.read()

# Replace the C_SCHEMES array with an enriched and expanded one
new_schemes_js = """const C_SCHEMES = [
  { 
    id: 'c1', name: 'NFSA Ration Card', name_hi: 'NFSA राशन कार्ड', source: 'CENTRAL', state: 'ALL', category: 'ALL', income_limit: 25000, age_min: null, age_max: null, gender: 'ALL', scheme_category: 'food',
    what_you_get: 'Subsidized food grains (5kg/person)', what_you_get_hi: 'रियायती अनाज (5 किलो/व्यक्ति)', applying_office: 'Food Supply Office', applying_office_hi: 'खाद्य आपूर्ति कार्यालय',
    description: 'Provides highly subsidized food grains to eligible households under the National Food Security Act.',
    description_hi: 'राष्ट्रीय खाद्य सुरक्षा अधिनियम के तहत पात्र परिवारों को अत्यधिक रियायती खाद्यान्न प्रदान करता है।',
    eligibility: 'Must belong to BPL or priority households as defined by the state government.',
    eligibility_hi: 'राज्य सरकार द्वारा परिभाषित BPL या प्राथमिकता वाले परिवारों से होना चाहिए।',
    documents: ['Aadhaar Card', 'Income Certificate', 'Address Proof', 'Family Photographs'],
    documents_hi: ['आधार कार्ड', 'आय प्रमाण पत्र', 'पता प्रमाण', 'परिवार की तस्वीरें'],
    process_steps: ['Visit local CSC or food supply office', 'Submit application form with documents', 'Verification by inspector', 'Ration card issued']
  },
  { 
    id: 'c2', name: 'PM Awas Yojana Gramin', name_hi: 'पीएम आवास योजना ग्रामीण', source: 'CENTRAL', state: 'ALL', category: 'ALL', income_limit: 25000, age_min: 18, age_max: null, gender: 'ALL', scheme_category: 'housing',
    what_you_get: 'Financial assistance for house construction', what_you_get_hi: 'घर निर्माण के लिए वित्तीय सहायता', applying_office: 'Gram Panchayat', applying_office_hi: 'ग्राम पंचायत',
    description: 'Financial assistance to construct a pucca house for the rural poor.',
    eligibility: 'Must be houseless or living in zero/one/two room houses with kutcha wall/roof.',
    documents: ['Aadhaar Card', 'Bank Account', 'Job Card (MGNREGA)', 'Swachh Bharat Mission Number'],
    process_steps: ['Selection via SECC 2011 list', 'Gram Sabha verification', 'Sanction order issued', 'Funds transferred in installments']
  },
  { 
    id: 'c3', name: 'PM Awas Yojana Urban', name_hi: 'पीएम आवास योजना शहरी', source: 'CENTRAL', state: 'ALL', category: 'ALL', income_limit: 50000, age_min: 18, age_max: null, gender: 'ALL', scheme_category: 'housing',
    what_you_get: 'Housing subsidy up to ₹2.67 Lakh', what_you_get_hi: '₹2.67 लाख तक की आवास सब्सिडी', applying_office: 'Municipal Corporation', applying_office_hi: 'नगर निगम',
    description: 'Credit-linked subsidy for purchasing or constructing a house in urban areas.',
    eligibility: 'Must not own a pucca house anywhere in India. Income criteria apply.',
    documents: ['Aadhaar Card', 'Income Proof', 'Property Documents'],
    process_steps: ['Apply online or via bank', 'Document verification', 'Subsidy credited to loan account']
  },
  { 
    id: 'c4', name: 'Ayushman Bharat PM-JAY', name_hi: 'आयुष्मान भारत पीएम-जय', source: 'CENTRAL', state: 'ALL', category: 'ALL', income_limit: 15000, age_min: null, age_max: null, gender: 'ALL', scheme_category: 'health',
    what_you_get: 'Health cover of ₹5 Lakh/family', what_you_get_hi: '₹5 लाख/परिवार का स्वास्थ्य कवर', applying_office: 'CSC / Empanelled Hospital', applying_office_hi: 'सीएससी / पंजीकृत अस्पताल',
    description: 'Provides cashless access to healthcare services for poor and vulnerable families.',
    eligibility: 'Based on SECC 2011 data or active ration card.',
    documents: ['Aadhaar Card', 'Ration Card', 'PMJAY Letter'],
    process_steps: ['Visit empanelled hospital/CSC', 'Verify identity', 'Generate Ayushman Card', 'Avail cashless treatment']
  },
  { 
    id: 'c5', name: 'PM Kisan Samman Nidhi', name_hi: 'पीएम किसान सम्मान निधि', source: 'CENTRAL', state: 'ALL', category: 'ALL', income_limit: 999999, age_min: 18, age_max: null, gender: 'ALL', scheme_category: 'agriculture',
    what_you_get: '₹6000/year for farmers', what_you_get_hi: 'किसानों के लिए ₹6000/वर्ष', applying_office: 'Agriculture Dept', applying_office_hi: 'कृषि विभाग',
    description: 'Income support to all landholding farmer families.',
    eligibility: 'Must own cultivable land. Excludes high-income earners/taxpayers.',
    documents: ['Land ownership papers', 'Aadhaar Card', 'Bank Passbook'],
    process_steps: ['Apply at pmkisan.gov.in or CSC', 'Verification by Patwari/Revenue officer', 'Direct benefit transfer']
  },
  { 
    id: 'c6', name: 'NSP Pre-Matric Scholarship', name_hi: 'NSP प्री-मैट्रिक छात्रवृत्ति', source: 'CENTRAL', state: 'ALL', category: 'SC', income_limit: 25000, age_min: 5, age_max: 16, gender: 'ALL', scheme_category: 'education',
    what_you_get: 'Educational financial aid', what_you_get_hi: 'शैक्षिक वित्तीय सहायता', applying_office: 'School / NSP Portal', applying_office_hi: 'स्कूल / एनएसपी पोर्टल',
    description: 'Scholarship for SC students studying in classes 9 and 10.',
    eligibility: 'Parental income must not exceed ₹2.5 Lakh per annum.',
    documents: ['Caste Certificate', 'Income Certificate', 'Aadhaar Card', 'Bank Details'],
    process_steps: ['Register on National Scholarship Portal', 'Submit application', 'School verification', 'Fund transfer']
  },
  { 
    id: 'c7', name: 'NSP Post-Matric Scholarship', name_hi: 'NSP पोस्ट-मैट्रिक छात्रवृत्ति', source: 'CENTRAL', state: 'ALL', category: 'SC', income_limit: 25000, age_min: 16, age_max: 25, gender: 'ALL', scheme_category: 'education',
    what_you_get: 'Higher education financial aid', what_you_get_hi: 'उच्च शिक्षा वित्तीय सहायता', applying_office: 'College / NSP Portal', applying_office_hi: 'कॉलेज / एनएसपी पोर्टल',
    description: 'Financial assistance for SC students pursuing higher education (Class 11 onwards).',
    eligibility: 'Parental income below ₹2.5 Lakh per annum.',
    documents: ['Caste Certificate', 'Income Certificate', 'Previous Marksheet', 'Fee Receipt'],
    process_steps: ['Apply on NSP', 'Institute verification', 'State nodal officer verification', 'Direct fund transfer']
  },
  { 
    id: 'c8', name: 'PM Ujjwala Yojana', name_hi: 'पीएम उज्ज्वला योजना', source: 'CENTRAL', state: 'ALL', category: 'ALL', income_limit: 15000, age_min: 18, age_max: null, gender: 'Female', scheme_category: 'fuel',
    what_you_get: 'Free LPG Connection', what_you_get_hi: 'मुफ़्त एलपीजी कनेक्शन', applying_office: 'LPG Distributor', applying_office_hi: 'एलपीजी वितरक',
    description: 'Deposit-free LPG connection to women of BPL families.',
    eligibility: 'Applicant must be an adult woman from a poor household without an existing LPG connection.',
    documents: ['Aadhaar Card', 'Ration Card', 'Bank Account Details'],
    process_steps: ['Fill KYC form at nearest LPG distributor', 'Submit documents', 'Connection issued after verification']
  },
  { 
    id: 'c9', name: 'Sukanya Samriddhi Yojana', name_hi: 'सुकन्या समृद्धि योजना', source: 'CENTRAL', state: 'ALL', category: 'ALL', income_limit: 999999, age_min: 0, age_max: 10, gender: 'Female', scheme_category: 'girl_child',
    what_you_get: 'High interest savings for girl child', what_you_get_hi: 'बालिका के लिए उच्च ब्याज बचत', applying_office: 'Post Office / Bank', applying_office_hi: 'डाकघर / बैंक',
    description: 'Small savings scheme specifically designed for a girl child to fund her education and marriage.',
    eligibility: 'Girl child below 10 years of age. Max 2 accounts per family.',
    documents: ['Birth Certificate of Girl Child', 'Parent Identity Proof', 'Address Proof'],
    process_steps: ['Visit Post Office or authorized bank', 'Fill account opening form', 'Deposit minimum amount (₹250)']
  },
  { 
    id: 'c10', name: 'PM Jan Dhan Yojana', name_hi: 'पीएम जन धन योजना', source: 'CENTRAL', state: 'ALL', category: 'ALL', income_limit: 999999, age_min: 10, age_max: null, gender: 'ALL', scheme_category: 'banking',
    what_you_get: 'Zero balance account + Insurance', what_you_get_hi: 'जीरो बैलेंस खाता + बीमा', applying_office: 'Any Bank', applying_office_hi: 'कोई भी बैंक',
    description: 'National mission for financial inclusion to ensure access to banking services.',
    eligibility: 'Any Indian citizen above 10 years of age.',
    documents: ['Aadhaar Card', 'Passport size photo'],
    process_steps: ['Visit any bank branch or Bank Mitra', 'Fill the account opening form', 'Account opened instantly']
  },
  { 
    id: 'c11', name: 'PM Mudra Yojana', name_hi: 'पीएम मुद्रा योजना', source: 'CENTRAL', state: 'ALL', category: 'ALL', income_limit: 999999, age_min: 18, age_max: null, gender: 'ALL', scheme_category: 'business',
    what_you_get: 'Collateral-free business loan up to ₹10L', what_you_get_hi: '₹10 लाख तक का बिना गारंटी व्यवसाय ऋण', applying_office: 'Banks / NBFCs', applying_office_hi: 'बैंक / एनबीएफसी',
    description: 'Provides loans up to ₹10 lakh to non-corporate, non-farm small/micro enterprises.',
    eligibility: 'Must have a viable business plan. No past default history.',
    documents: ['Identity Proof', 'Address Proof', 'Business Proof', 'Project Report'],
    process_steps: ['Approach bank/NBFC', 'Submit loan application and project report', 'Loan sanctioned after evaluation']
  },
  { 
    id: 'c12', name: 'PM SVANidhi', name_hi: 'पीएम स्वनिधि', source: 'CENTRAL', state: 'ALL', category: 'ALL', income_limit: 999999, age_min: 18, age_max: null, gender: 'ALL', scheme_category: 'business',
    what_you_get: '₹10,000 loan for street vendors', what_you_get_hi: 'स्ट्रीट वेंडर्स के लिए ₹10,000 का ऋण', applying_office: 'ULBs / Banks', applying_office_hi: 'यूएलबी / बैंक',
    description: 'Special micro-credit facility for street vendors to resume their livelihoods.',
    eligibility: 'Street vendors engaged in vending in urban areas.',
    documents: ['Aadhaar Card', 'Vending Certificate / ID Card', 'Bank details'],
    process_steps: ['Apply online at pmsvanidhi.mohua.gov.in', 'Approval by ULB', 'Loan disbursed by bank']
  },
  { 
    id: 'c13', name: 'MGNREGA', name_hi: 'मनरेगा', source: 'CENTRAL', state: 'ALL', category: 'ALL', income_limit: 25000, age_min: 18, age_max: null, gender: 'ALL', scheme_category: 'employment',
    what_you_get: '100 days guaranteed wage employment', what_you_get_hi: '100 दिन का गारंटीशुदा रोजगार', applying_office: 'Gram Panchayat', applying_office_hi: 'ग्राम पंचायत',
    description: 'Guarantees 100 days of wage employment in a financial year to a rural household.',
    eligibility: 'Adult members of rural households willing to do unskilled manual work.',
    documents: ['Aadhaar Card', 'Bank Account', 'Passport Photo'],
    process_steps: ['Register at Gram Panchayat', 'Get Job Card', 'Demand work', 'Wages credited to bank']
  },
  { 
    id: 'c14', name: 'Disability Certificate/UDID', name_hi: 'विकलांगता प्रमाण पत्र/यूडीआईडी', source: 'CENTRAL', state: 'ALL', category: 'ALL', income_limit: 999999, age_min: null, age_max: null, gender: 'ALL', scheme_category: 'disability',
    what_you_get: 'Unique Disability ID Card', what_you_get_hi: 'विशिष्ट विकलांगता पहचान पत्र', applying_office: 'CMO Office / Online Portal', applying_office_hi: 'सीएमओ कार्यालय / ऑनलाइन पोर्टल',
    description: 'A national database for persons with disabilities to issue a unique ID card.',
    eligibility: 'Persons with benchmark disabilities as certified by a medical board.',
    documents: ['Aadhaar Card', 'Medical Certificate', 'Passport Photo'],
    process_steps: ['Apply online at swavlambancard.gov.in', 'Medical assessment', 'UDID generated']
  },
  { 
    id: 'c15', name: 'Old Age Pension NSAP', name_hi: 'वृद्धावस्था पेंशन NSAP', source: 'CENTRAL', state: 'ALL', category: 'ALL', income_limit: 10000, age_min: 60, age_max: null, gender: 'ALL', scheme_category: 'pension',
    what_you_get: 'Monthly pension for senior citizens', what_you_get_hi: 'वरिष्ठ नागरिकों के लिए मासिक पेंशन', applying_office: 'Social Welfare Dept', applying_office_hi: 'समाज कल्याण विभाग',
    description: 'Financial assistance to elderly persons living below the poverty line.',
    eligibility: 'Age 60 years or above and belonging to a BPL household.',
    documents: ['Aadhaar Card', 'Age Proof', 'BPL Card', 'Bank Details'],
    process_steps: ['Submit application to Janpad Panchayat / Municipality', 'Verification', 'Pension credited monthly']
  },
  { 
    id: 'c16', name: 'Widow Pension NSAP', name_hi: 'विधवा पेंशन NSAP', source: 'CENTRAL', state: 'ALL', category: 'ALL', income_limit: 10000, age_min: 40, age_max: null, gender: 'Female', scheme_category: 'pension',
    what_you_get: 'Monthly pension for widows', what_you_get_hi: 'विधवाओं के लिए मासिक पेंशन', applying_office: 'Social Welfare Dept', applying_office_hi: 'समाज कल्याण विभाग',
    description: 'Pension for destitute widows living below the poverty line.',
    eligibility: 'Widows aged 40-79 years from BPL households.',
    documents: ['Aadhaar Card', 'Husband Death Certificate', 'BPL Card', 'Bank Details'],
    process_steps: ['Submit application to Social Welfare office', 'Verification', 'Pension credited monthly']
  },
  { 
    id: 'c17', name: 'Beti Bachao Beti Padhao', name_hi: 'बेटी बचाओ बेटी पढ़ाओ', source: 'CENTRAL', state: 'ALL', category: 'ALL', income_limit: 999999, age_min: 0, age_max: 18, gender: 'Female', scheme_category: 'girl_child',
    what_you_get: 'Aims to protect and educate the girl child', what_you_get_hi: 'बालिका की सुरक्षा और शिक्षा', applying_office: 'WCD Dept / Collectorate', applying_office_hi: 'महिला एवं बाल विकास विभाग',
    description: 'A campaign to generate awareness and improve the efficiency of welfare services intended for girls.',
    eligibility: 'All girl children.',
    documents: ['None required (Awareness & welfare scheme)'],
    process_steps: ['Various benefits delivered via local Anganwadi/Schools']
  },
  { 
    id: 'c18', name: 'SC/ST Post Matric Scholarship', name_hi: 'SC/ST पोस्ट मैट्रिक छात्रवृत्ति', source: 'CENTRAL', state: 'ALL', category: 'ST', income_limit: 25000, age_min: 16, age_max: 25, gender: 'ALL', scheme_category: 'education',
    what_you_get: 'Financial assistance for college', what_you_get_hi: 'कॉलेज के लिए वित्तीय सहायता', applying_office: 'College Portal', applying_office_hi: 'कॉलेज पोर्टल',
    description: 'Financial assistance to ST students studying at post-matriculation or post-secondary stage.',
    eligibility: 'ST students with family income less than ₹2.5 lakh.',
    documents: ['Caste Certificate', 'Income Certificate', 'Fee Receipt'],
    process_steps: ['Apply via state scholarship portal', 'Institution verification', 'Fund transfer']
  },
  { 
    id: 'c19', name: 'EWS Certificate', name_hi: 'EWS प्रमाण पत्र', source: 'CENTRAL', state: 'ALL', category: 'EWS', income_limit: 66000, age_min: null, age_max: null, gender: 'ALL', scheme_category: 'certificate',
    what_you_get: 'Reservation benefits (10%)', what_you_get_hi: 'आरक्षण लाभ (10%)', applying_office: 'Tehsildar Office', applying_office_hi: 'तहसीलदार कार्यालय',
    description: 'Income and Asset Certificate to produce for Economically Weaker Sections reservation.',
    eligibility: 'Gross family income below ₹8 Lakh and property conditions met.',
    documents: ['Aadhaar Card', 'Income Proof', 'Property Documents'],
    process_steps: ['Apply at Tehsil office', 'Revenue officer verification', 'Certificate issued']
  },
  { 
    id: 'c20', name: 'PM Jeevan Jyoti Bima', name_hi: 'पीएम जीवन ज्योति बीमा', source: 'CENTRAL', state: 'ALL', category: 'ALL', income_limit: 999999, age_min: 18, age_max: 50, gender: 'ALL', scheme_category: 'insurance',
    what_you_get: 'Life insurance cover of ₹2 Lakhs', what_you_get_hi: '₹2 लाख का जीवन बीमा कवर', applying_office: 'Bank Branch', applying_office_hi: 'बैंक शाखा',
    description: 'One year life insurance scheme renewable from year to year offering coverage for death.',
    eligibility: 'People in the age group of 18-50 years having a bank account.',
    documents: ['Aadhaar Card', 'Consent-cum-declaration form'],
    process_steps: ['Visit your bank', 'Submit auto-debit consent form', '₹436 deducted annually']
  },
  { 
    id: 'c21', name: 'Stand-Up India Scheme', name_hi: 'स्टैंड-अप इंडिया योजना', source: 'CENTRAL', state: 'ALL', category: 'SC', income_limit: 999999, age_min: 18, age_max: null, gender: 'ALL', scheme_category: 'business',
    what_you_get: 'Bank loans between ₹10L to ₹1Cr', what_you_get_hi: '₹10 लाख से ₹1 करोड़ तक बैंक ऋण', applying_office: 'Bank Branch', applying_office_hi: 'बैंक शाखा',
    description: 'Facilitates bank loans between 10 lakh and 1 Crore to at least one SC/ST or woman borrower per bank branch for setting up a greenfield enterprise.',
    eligibility: 'SC/ST and/or women entrepreneurs, above 18 years of age.',
    documents: ['Identity Proof', 'Business Plan', 'Category Certificate'],
    process_steps: ['Apply at standupmitra.in or bank branch', 'Submit detailed project report', 'Loan approval and disbursement']
  },
  { 
    id: 'c22', name: 'PM Matru Vandana Yojana', name_hi: 'पीएम मातृ वंदना योजना', source: 'CENTRAL', state: 'ALL', category: 'ALL', income_limit: 999999, age_min: 19, age_max: null, gender: 'Female', scheme_category: 'health',
    what_you_get: 'Maternity benefit of ₹5,000', what_you_get_hi: '₹5,000 का मातृत्व लाभ', applying_office: 'Anganwadi Centre', applying_office_hi: 'आंगनवाड़ी केंद्र',
    description: 'Maternity benefit program providing conditional cash transfer for pregnant and lactating women.',
    eligibility: 'Pregnant women and lactating mothers for their first living child.',
    documents: ['Aadhaar Card', 'MCP Card', 'Bank Passbook'],
    process_steps: ['Register at nearest Anganwadi', 'Submit form in trimesters', 'Cash transferred in 3 installments']
  }
];

if(typeof window !== 'undefined') window.SCHEMES_DATA = C_SCHEMES;
"""

with open('schemes-data.js', 'w', encoding='utf-8') as f:
    f.write(new_schemes_js)
