const problemsData = [
  // IDENTITY (6)
  { id:'p1', category:'identity', icon:'🆔', name:'New Aadhaar Card', name_hi:'नया आधार कार्ड', description:'Detailed guide and requirements for New Aadhaar Card.', description_hi:'नया आधार कार्ड के लिए विस्तृत मार्गदर्शिका और आवश्यकताएं।', time_estimate:'15-30 days', fee:'Free', website:'https://uidai.gov.in', helpline:'1947', can_generate_letter:false,
    documents:['Proof of Identity (PAN/Passport/Voter ID)','Proof of Address (Electricity bill/Bank statement)'],
    documents_hi:['पहचान प्रमाण (PAN/पासपोर्ट/वोटर ID)','पता प्रमाण (बिजली बिल/बैंक स्टेटमेंट)'],
    process_steps:[{step:1,type:'online',text:'Book appointment at uidai.gov.in or visit Aadhaar centre'},{step:2,type:'offline',text:'Biometric capture — fingerprints, iris, photo'},{step:3,type:'online',text:'Track status — Aadhaar delivered in 15-30 days'}],
    process_steps_hi:[{step:1,type:'online',text_hi:'uidai.gov.in पर अपॉइंटमेंट बुक करें'},{step:2,type:'offline',text_hi:'बायोमेट्रिक कैप्चर — उंगलियों के निशान, आइरिस'},{step:3,type:'online',text_hi:'15-30 दिनों में आधार डिलीवर'}] },

  { id:'p2', category:'identity', icon:'✏️', name:'Update Aadhaar Details', name_hi:'आधार विवरण अपडेट', description:'Detailed guide and requirements for Update Aadhaar Details.', description_hi:'आधार विवरण अपडेट के लिए विस्तृत मार्गदर्शिका और आवश्यकताएं।', time_estimate:'7-15 days', fee:'₹50 (biometric)', website:'https://myaadhaar.uidai.gov.in', helpline:'1947', can_generate_letter:false,
    documents:['Current Aadhaar','Supporting document for change (new address/marriage cert)'],
    documents_hi:['वर्तमान आधार','बदलाव के लिए दस्तावेज़ (नया पता/विवाह प्रमाण)'],
    process_steps:[{step:1,type:'online',text:'Visit myaadhaar.uidai.gov.in for address/mobile update'},{step:2,type:'offline',text:'Visit Aadhaar centre for biometric update'}],
    process_steps_hi:[{step:1,type:'online',text_hi:'पता/मोबाइल अपडेट के लिए myaadhaar.uidai.gov.in'},{step:2,type:'offline',text_hi:'बायोमेट्रिक के लिए आधार केंद्र जाएं'}] },

  { id:'p3', category:'identity', icon:'🪪', name:'PAN Card — New Application', name_hi:'PAN कार्ड — नया आवेदन', description:'Detailed guide and requirements for PAN Card — New Application.', description_hi:'PAN कार्ड — नया आवेदन के लिए विस्तृत मार्गदर्शिका और आवश्यकताएं।', time_estimate:'15 days', fee:'₹107', website:'https://onlineservices.tin.egov-nsdl.com', helpline:'020-27218080', can_generate_letter:false,
    documents:['Aadhaar card','Date of birth proof','Passport photo'],
    documents_hi:['आधार कार्ड','जन्म तिथि प्रमाण','पासपोर्ट फोटो'],
    process_steps:[{step:1,type:'online',text:'Apply at onlineservices.tin.egov-nsdl.com'},{step:2,type:'online',text:'Upload documents and pay fee'},{step:3,type:'online',text:'PAN delivered within 15 days'}],
    process_steps_hi:[{step:1,type:'online',text_hi:'onlineservices.tin.egov-nsdl.com पर आवेदन'},{step:2,type:'online',text_hi:'दस्तावेज़ अपलोड करें और शुल्क भुगतान करें'},{step:3,type:'online',text_hi:'15 दिनों में PAN डिलीवर'}] },

  { id:'p4', category:'identity', icon:'🗳️', name:'Voter ID — New Enrollment', name_hi:'वोटर ID — नया नामांकन', description:'Detailed guide and requirements for Voter ID — New Enrollment.', description_hi:'वोटर ID — नया नामांकन के लिए विस्तृत मार्गदर्शिका और आवश्यकताएं।', time_estimate:'30 days', fee:'Free', website:'https://voters.eci.gov.in', helpline:'1950', can_generate_letter:false,
    documents:['Aadhaar or Date of Birth proof','Address proof','Passport photo'],
    documents_hi:['आधार या जन्म प्रमाण','पता प्रमाण','पासपोर्ट फोटो'],
    process_steps:[{step:1,type:'online',text:'Register at voters.eci.gov.in (Form 6)'},{step:2,type:'offline',text:'BLO verification at your address'},{step:3,type:'online',text:'EPIC card delivered within 30 days'}],
    process_steps_hi:[{step:1,type:'online',text_hi:'voters.eci.gov.in पर पंजीकरण (फॉर्म 6)'},{step:2,type:'offline',text_hi:'BLO द्वारा पते पर सत्यापन'},{step:3,type:'online',text_hi:'30 दिनों में EPIC कार्ड डिलीवर'}] },

  { id:'p5', category:'identity', icon:'📝', name:'PAN Card Correction', name_hi:'PAN कार्ड सुधार', description:'Detailed guide and requirements for PAN Card Correction.', description_hi:'PAN कार्ड सुधार के लिए विस्तृत मार्गदर्शिका और आवश्यकताएं।', time_estimate:'15 days', fee:'₹107', website:'https://onlineservices.tin.egov-nsdl.com', helpline:'020-27218080', can_generate_letter:false,
    documents:['Existing PAN','Aadhaar','Supporting document for correction'],
    documents_hi:['मौजूदा PAN','आधार','सुधार के लिए दस्तावेज़'],
    process_steps:[{step:1,type:'online',text:'Apply for correction at NSDL portal'},{step:2,type:'online',text:'Upload supporting documents'},{step:3,type:'online',text:'Corrected PAN delivered in 15 days'}],
    process_steps_hi:[{step:1,type:'online',text_hi:'NSDL पोर्टल पर सुधार के लिए आवेदन'},{step:2,type:'online',text_hi:'दस्तावेज़ अपलोड करें'},{step:3,type:'online',text_hi:'15 दिन में सुधरा PAN मिलेगा'}] },

  { id:'p6', category:'identity', icon:'🔄', name:'Voter ID Correction/Transfer', name_hi:'वोटर ID सुधार/स्थानांतरण', description:'Detailed guide and requirements for Voter ID Correction/Transfer.', description_hi:'वोटर ID सुधार/स्थानांतरण के लिए विस्तृत मार्गदर्शिका और आवश्यकताएं।', time_estimate:'30 days', fee:'Free', website:'https://voters.eci.gov.in', helpline:'1950', can_generate_letter:true,
    documents:['Existing EPIC','New address proof (for transfer)'],
    documents_hi:['मौजूदा EPIC','नया पता प्रमाण (स्थानांतरण के लिए)'],
    process_steps:[{step:1,type:'online',text:'File Form 8 (correction) or Form 8A (transfer) at voters.eci.gov.in'},{step:2,type:'offline',text:'BLO verification'},{step:3,type:'online',text:'Updated EPIC within 30 days'}],
    process_steps_hi:[{step:1,type:'online',text_hi:'voters.eci.gov.in पर फॉर्म 8 या 8A दाखिल करें'},{step:2,type:'offline',text_hi:'BLO सत्यापन'},{step:3,type:'online',text_hi:'30 दिनों में अपडेटेड EPIC'}] },

  // TRAVEL & DRIVING (4)
  { id:'p7', category:'travel', icon:'✈️', name:'Passport — Fresh Application', name_hi:'पासपोर्ट — नया आवेदन', description:'Detailed guide and requirements for Passport — Fresh Application.', description_hi:'पासपोर्ट — नया आवेदन के लिए विस्तृत मार्गदर्शिका और आवश्यकताएं।', time_estimate:'30-45 days', fee:'₹1,500 (Normal)', website:'https://passportindia.gov.in', helpline:'1800-258-1800', can_generate_letter:false,
    documents:['Aadhaar card','Proof of address','Proof of date of birth','Passport-size photos'],
    documents_hi:['आधार कार्ड','पता प्रमाण','जन्म तिथि प्रमाण','पासपोर्ट फोटो'],
    process_steps:[{step:1,type:'online',text:'Register at passportindia.gov.in and fill Form-1'},{step:2,type:'online',text:'Book appointment at nearest PSK/POPSK'},{step:3,type:'offline',text:'Visit PSK with original documents'},{step:4,type:'online',text:'Police verification, then passport dispatched'}],
    process_steps_hi:[{step:1,type:'online',text_hi:'passportindia.gov.in पर फॉर्म-1 भरें'},{step:2,type:'online',text_hi:'निकटतम PSK/POPSK पर अपॉइंटमेंट बुक करें'},{step:3,type:'offline',text_hi:'मूल दस्तावेजों के साथ PSK जाएं'},{step:4,type:'online',text_hi:'पुलिस सत्यापन, फिर पासपोर्ट भेजा जाएगा'}] },

  { id:'p8', category:'travel', icon:'🔁', name:'Passport — Renewal', name_hi:'पासपोर्ट — नवीनीकरण', description:'Detailed guide and requirements for Passport — Renewal.', description_hi:'पासपोर्ट — नवीनीकरण के लिए विस्तृत मार्गदर्शिका और आवश्यकताएं।', time_estimate:'15-30 days', fee:'₹1,500', website:'https://passportindia.gov.in', helpline:'1800-258-1800', can_generate_letter:false,
    documents:['Current/Expired Passport','Aadhaar','Self-attested address proof'],
    documents_hi:['वर्तमान/समाप्त पासपोर्ट','आधार','स्व-सत्यापित पता प्रमाण'],
    process_steps:[{step:1,type:'online',text:'Login at passportindia.gov.in and apply for renewal'},{step:2,type:'online',text:'Book appointment'},{step:3,type:'offline',text:'Visit PSK with original documents'}],
    process_steps_hi:[{step:1,type:'online',text_hi:'passportindia.gov.in पर लॉगिन कर नवीनीकरण आवेदन'},{step:2,type:'online',text_hi:'अपॉइंटमेंट बुक करें'},{step:3,type:'offline',text_hi:'PSK जाएं'}] },

  { id:'p9', category:'travel', icon:'🚗', name:'Driving Licence — New', name_hi:'ड्राइविंग लाइसेंस — नया', description:'Detailed guide and requirements for Driving Licence — New.', description_hi:'ड्राइविंग लाइसेंस — नया के लिए विस्तृत मार्गदर्शिका और आवश्यकताएं।', time_estimate:'30 days', fee:'₹200 + test fee', website:'https://sarathi.parivahan.gov.in', helpline:'0120-2459169', can_generate_letter:false,
    documents:['Aadhaar','Address proof','Passport photos','Form 1 (fitness)','Learner licence'],
    documents_hi:['आधार','पता प्रमाण','पासपोर्ट फोटो','फॉर्म 1 (स्वास्थ्य)','लर्नर लाइसेंस'],
    process_steps:[{step:1,type:'online',text:'Apply for Learner Licence at sarathi.parivahan.gov.in'},{step:2,type:'offline',text:'Pass LL test at RTO'},{step:3,type:'online',text:'Apply for Driving Licence 30 days after LL'},{step:4,type:'offline',text:'Pass driving test at RTO, DL issued'}],
    process_steps_hi:[{step:1,type:'online',text_hi:'sarathi.parivahan.gov.in पर लर्नर लाइसेंस'},{step:2,type:'offline',text_hi:'RTO में LL टेस्ट पास करें'},{step:3,type:'online',text_hi:'LL के 30 दिन बाद DL के लिए आवेदन'},{step:4,type:'offline',text_hi:'RTO में ड्राइविंग टेस्ट, DL जारी'}] },

  { id:'p10', category:'travel', icon:'🔄', name:'Driving Licence — Renewal', name_hi:'ड्राइविंग लाइसेंस — नवीनीकरण', description:'Detailed guide and requirements for Driving Licence — Renewal.', description_hi:'ड्राइविंग लाइसेंस — नवीनीकरण के लिए विस्तृत मार्गदर्शिका और आवश्यकताएं।', time_estimate:'7-15 days', fee:'₹200', website:'https://sarathi.parivahan.gov.in', helpline:'0120-2459169', can_generate_letter:false,
    documents:['Existing DL','Aadhaar','Form 1 (fitness)','Passport photo'],
    documents_hi:['मौजूदा DL','आधार','फॉर्म 1','पासपोर्ट फोटो'],
    process_steps:[{step:1,type:'online',text:'Apply online at sarathi.parivahan.gov.in'},{step:2,type:'online',text:'Pay fee online'},{step:3,type:'online',text:'Renewed DL dispatched within 7-15 days'}],
    process_steps_hi:[{step:1,type:'online',text_hi:'sarathi.parivahan.gov.in पर ऑनलाइन आवेदन'},{step:2,type:'online',text_hi:'ऑनलाइन शुल्क भुगतान'},{step:3,type:'online',text_hi:'7-15 दिनों में DL भेजा जाएगा'}] },

  // CERTIFICATES (7)
  { id:'p11', category:'certificates', icon:'👶', name:'Birth Certificate', name_hi:'जन्म प्रमाण पत्र', description:'Detailed guide and requirements for Birth Certificate.', description_hi:'जन्म प्रमाण पत्र के लिए विस्तृत मार्गदर्शिका और आवश्यकताएं।', time_estimate:'7-15 days', fee:'₹0', website:'https://crsorgi.gov.in', helpline:'Contact local municipality', can_generate_letter:true,
    documents:['Hospital discharge summary','Parent Aadhaar','Marriage certificate'],
    documents_hi:['अस्पताल छुट्टी पर्ची','माता-पिता आधार','विवाह प्रमाण पत्र'],
    process_steps:[{step:1,type:'offline',text:'Register birth within 21 days at municipal office/hospital'},{step:2,type:'online',text:'Apply online at crsorgi.gov.in for certificate'},{step:3,type:'offline',text:'Collect from municipal office within 7-15 days'}],
    process_steps_hi:[{step:1,type:'offline',text_hi:'21 दिनों के भीतर नगर निगम/अस्पताल में जन्म पंजीकरण'},{step:2,type:'online',text_hi:'crsorgi.gov.in पर ऑनलाइन आवेदन'},{step:3,type:'offline',text_hi:'7-15 दिनों में नगर निगम से प्राप्त करें'}] },

  { id:'p12', category:'certificates', icon:'🕊️', name:'Death Certificate', name_hi:'मृत्यु प्रमाण पत्र', description:'Detailed guide and requirements for Death Certificate.', description_hi:'मृत्यु प्रमाण पत्र के लिए विस्तृत मार्गदर्शिका और आवश्यकताएं।', time_estimate:'7 days', fee:'₹0', website:'https://crsorgi.gov.in', helpline:'Contact local municipality', can_generate_letter:true,
    documents:['Hospital death record','Deceased person Aadhaar','Family member Aadhaar'],
    documents_hi:['अस्पताल मृत्यु रिकॉर्ड','मृतक का आधार','परिवार के सदस्य का आधार'],
    process_steps:[{step:1,type:'offline',text:'Report death to local registrar within 21 days'},{step:2,type:'online',text:'Apply at crsorgi.gov.in'},{step:3,type:'offline',text:'Collect certificate from municipal office'}],
    process_steps_hi:[{step:1,type:'offline',text_hi:'21 दिनों में स्थानीय रजिस्ट्रार को मृत्यु रिपोर्ट करें'},{step:2,type:'online',text_hi:'crsorgi.gov.in पर आवेदन'},{step:3,type:'offline',text_hi:'नगर कार्यालय से प्रमाण पत्र लें'}] },

  { id:'p13', category:'certificates', icon:'💒', name:'Marriage Certificate', name_hi:'विवाह प्रमाण पत्र', description:'Detailed guide and requirements for Marriage Certificate.', description_hi:'विवाह प्रमाण पत्र के लिए विस्तृत मार्गदर्शिका और आवश्यकताएं।', time_estimate:'15-30 days', fee:'₹100-500', website:null, helpline:'Contact local Sub-Registrar', can_generate_letter:true,
    documents:['Aadhaar of bride and groom','Marriage invitation card','Wedding photos','2 witnesses with ID'],
    documents_hi:['वर-वधू का आधार','शादी का निमंत्रण','शादी की फोटो','2 गवाह ID सहित'],
    process_steps:[{step:1,type:'offline',text:'Visit Sub-Registrar office with both spouses and witnesses'},{step:2,type:'offline',text:'Submit documents and register marriage'},{step:3,type:'offline',text:'Certificate issued within 15-30 days'}],
    process_steps_hi:[{step:1,type:'offline',text_hi:'दोनों पक्ष और गवाहों के साथ उप-रजिस्ट्रार कार्यालय जाएं'},{step:2,type:'offline',text_hi:'दस्तावेज़ जमा करें और विवाह पंजीकृत करें'},{step:3,type:'offline',text_hi:'15-30 दिनों में प्रमाण पत्र मिलेगा'}] },

  { id:'p14', category:'certificates', icon:'📜', name:'Caste Certificate (SC/ST/OBC)', name_hi:'जाति प्रमाण पत्र (SC/ST/OBC)', description:'Detailed guide and requirements for Caste Certificate (SC/ST/OBC).', description_hi:'जाति प्रमाण पत्र (SC/ST/OBC) के लिए विस्तृत मार्गदर्शिका और आवश्यकताएं।', time_estimate:'15-30 days', fee:'₹0-50', website:null, helpline:'Contact Tehsildar/SDM', can_generate_letter:true,
    documents:['Aadhaar','Parent caste certificate','School certificate showing caste'],
    documents_hi:['आधार','माता-पिता का जाति प्रमाण','जाति दर्शाता स्कूल प्रमाण'],
    process_steps:[{step:1,type:'offline',text:'Visit Tehsildar or SDM office with documents'},{step:2,type:'offline',text:'Fill caste certificate form'},{step:3,type:'offline',text:'Revenue officer field verification'},{step:4,type:'offline',text:'Certificate issued within 30 days'}],
    process_steps_hi:[{step:1,type:'offline',text_hi:'दस्तावेजों के साथ तहसीलदार/SDM कार्यालय जाएं'},{step:2,type:'offline',text_hi:'जाति प्रमाण पत्र फॉर्म भरें'},{step:3,type:'offline',text_hi:'राजस्व अधिकारी क्षेत्र सत्यापन'},{step:4,type:'offline',text_hi:'30 दिनों में प्रमाण पत्र जारी'}] },

  { id:'p15', category:'certificates', icon:'💰', name:'Income Certificate', name_hi:'आय प्रमाण पत्र', description:'Detailed guide and requirements for Income Certificate.', description_hi:'आय प्रमाण पत्र के लिए विस्तृत मार्गदर्शिका और आवश्यकताएं।', time_estimate:'7-15 days', fee:'₹0-50', website:null, helpline:'Contact Tehsildar', can_generate_letter:true,
    documents:['Aadhaar','Self-declaration of income','Salary slip (if salaried)'],
    documents_hi:['आधार','आय स्व-घोषणा','वेतन पर्ची (यदि नौकरी हो)'],
    process_steps:[{step:1,type:'offline',text:'Visit Tehsildar office'},{step:2,type:'offline',text:'Fill income certificate application'},{step:3,type:'offline',text:'Submit with supporting documents'},{step:4,type:'offline',text:'Certificate issued within 7-15 days'}],
    process_steps_hi:[{step:1,type:'offline',text_hi:'तहसीलदार कार्यालय जाएं'},{step:2,type:'offline',text_hi:'आय प्रमाण पत्र आवेदन भरें'},{step:3,type:'offline',text_hi:'दस्तावेजों के साथ जमा करें'},{step:4,type:'offline',text_hi:'7-15 दिनों में प्रमाण पत्र'}] },

  { id:'p16', category:'certificates', icon:'🏡', name:'Domicile/Residence Certificate', name_hi:'निवास प्रमाण पत्र', description:'Detailed guide and requirements for Domicile/Residence Certificate.', description_hi:'निवास प्रमाण पत्र के लिए विस्तृत मार्गदर्शिका और आवश्यकताएं।', time_estimate:'7-15 days', fee:'₹0-50', website:null, helpline:'Contact Tehsildar', can_generate_letter:true,
    documents:['Aadhaar (with current address)','Electricity/water bill','Ration card'],
    documents_hi:['आधार (वर्तमान पते सहित)','बिजली/पानी बिल','राशन कार्ड'],
    process_steps:[{step:1,type:'offline',text:'Visit Tehsildar office with address proof'},{step:2,type:'offline',text:'Fill domicile certificate form'},{step:3,type:'offline',text:'Submit documents and pay nominal fee'},{step:4,type:'offline',text:'Certificate issued within 7-15 days'}],
    process_steps_hi:[{step:1,type:'offline',text_hi:'पता प्रमाण के साथ तहसीलदार कार्यालय'},{step:2,type:'offline',text_hi:'निवास प्रमाण पत्र फॉर्म भरें'},{step:3,type:'offline',text_hi:'दस्तावेज़ जमा करें और शुल्क दें'},{step:4,type:'offline',text_hi:'7-15 दिनों में प्रमाण पत्र'}] },

  { id:'p17', category:'certificates', icon:'🧾', name:'Character Certificate / Police Verification', name_hi:'चरित्र प्रमाण पत्र', description:'Detailed guide and requirements for Character Certificate / Police Verification.', description_hi:'चरित्र प्रमाण पत्र के लिए विस्तृत मार्गदर्शिका और आवश्यकताएं।', time_estimate:'15-30 days', fee:'₹100-200', website:null, helpline:'Contact local Police Station', can_generate_letter:true,
    documents:['Aadhaar','Address proof','Passport photo','Purpose letter'],
    documents_hi:['आधार','पता प्रमाण','पासपोर्ट फोटो','उद्देश्य पत्र'],
    process_steps:[{step:1,type:'offline',text:'Visit nearest police station with application'},{step:2,type:'offline',text:'Police conducts local enquiry'},{step:3,type:'offline',text:'Certificate issued within 15-30 days'}],
    process_steps_hi:[{step:1,type:'offline',text_hi:'आवेदन के साथ नजदीकी पुलिस थाना जाएं'},{step:2,type:'offline',text_hi:'पुलिस स्थानीय जांच करती है'},{step:3,type:'offline',text_hi:'15-30 दिनों में प्रमाण पत्र'}] },

  // LAND & PROPERTY (3)
  { id:'p18', category:'land', icon:'🌾', name:'Land Records — Khatauni Copy', name_hi:'भूमि रिकॉर्ड — खतौनी', description:'Detailed guide and requirements for Land Records — Khatauni Copy.', description_hi:'भूमि रिकॉर्ड — खतौनी के लिए विस्तृत मार्गदर्शिका और आवश्यकताएं।', time_estimate:'Instant', fee:'₹0', website:null, helpline:'Contact Tehsil office', can_generate_letter:false,
    documents:['Khasra number (plot number)','Aadhaar'],
    documents_hi:['खसरा नंबर (प्लॉट नंबर)','आधार'],
    process_steps:[{step:1,type:'online',text:'Visit your state land records portal (e.g. bhulekh.up.gov.in for UP)'},{step:2,type:'online',text:'Enter district, tehsil, village, khasra number'},{step:3,type:'online',text:'Download Khatauni instantly — free online'}],
    process_steps_hi:[{step:1,type:'online',text_hi:'अपने राज्य का भूमि रिकॉर्ड पोर्टल खोलें (जैसे UP के लिए bhulekh.up.gov.in)'},{step:2,type:'online',text_hi:'जिला, तहसील, गांव, खसरा नंबर डालें'},{step:3,type:'online',text_hi:'खतौनी तुरंत डाउनलोड करें — मुफ़्त ऑनलाइन'}] },

  { id:'p19', category:'land', icon:'🏢', name:'Property Registration', name_hi:'संपत्ति पंजीकरण', description:'Detailed guide and requirements for Property Registration.', description_hi:'संपत्ति पंजीकरण के लिए विस्तृत मार्गदर्शिका और आवश्यकताएं।', time_estimate:'1-3 days', fee:'1-3% of property value', website:'https://igrs.gov.in', helpline:'Contact Sub-Registrar Office', can_generate_letter:false,
    documents:['Sale deed (drafted by lawyer)','Both parties Aadhaar + PAN','NOC (if applicable)','Stamp duty receipt'],
    documents_hi:['बिक्री विलेख (वकील से)','दोनों पक्षों का आधार + PAN','NOC (यदि लागू)','स्टांप शुल्क रसीद'],
    process_steps:[{step:1,type:'offline',text:'Get sale deed drafted by registered advocate'},{step:2,type:'online',text:'Pay stamp duty online at state treasury'},{step:3,type:'offline',text:'Book appointment at Sub-Registrar office'},{step:4,type:'offline',text:'Both parties appear and sign for registration'}],
    process_steps_hi:[{step:1,type:'offline',text_hi:'पंजीकृत वकील से बिक्री विलेख तैयार कराएं'},{step:2,type:'online',text_hi:'राज्य कोष में स्टांप शुल्क ऑनलाइन भुगतान'},{step:3,type:'offline',text_hi:'उप-रजिस्ट्रार कार्यालय में अपॉइंटमेंट बुक'},{step:4,type:'offline',text_hi:'दोनों पक्ष उपस्थित होकर हस्ताक्षर करें'}] },

  { id:'p20', category:'land', icon:'📋', name:'Mutation / Dakhil Kharij', name_hi:'म्युटेशन / दाखिल खारिज', description:'Detailed guide and requirements for Mutation / Dakhil Kharij.', description_hi:'म्युटेशन / दाखिल खारिज के लिए विस्तृत मार्गदर्शिका और आवश्यकताएं।', time_estimate:'30-90 days', fee:'₹50-200', website:null, helpline:'Contact Tehsildar', can_generate_letter:true,
    documents:['Sale deed / Will / Inheritance papers','Aadhaar','Khatauni copy'],
    documents_hi:['बिक्री विलेख / वसीयत / उत्तराधिकार कागजात','आधार','खतौनी प्रति'],
    process_steps:[{step:1,type:'offline',text:'Apply for mutation at Tehsil office after property registration'},{step:2,type:'offline',text:'Revenue officer verification'},{step:3,type:'offline',text:'Objection period (30 days)'},{step:4,type:'offline',text:'Mutation order issued'}],
    process_steps_hi:[{step:1,type:'offline',text_hi:'संपत्ति पंजीकरण के बाद तहसील में म्युटेशन आवेदन'},{step:2,type:'offline',text_hi:'राजस्व अधिकारी सत्यापन'},{step:3,type:'offline',text_hi:'आपत्ति अवधि (30 दिन)'},{step:4,type:'offline',text_hi:'म्युटेशन आदेश जारी'}] },

  // ESSENTIAL CARDS (5)
  { id:'p21', category:'cards', icon:'🍚', name:'Ration Card — New Application', name_hi:'राशन कार्ड — नया आवेदन', description:'Detailed guide and requirements for Ration Card — New Application.', description_hi:'राशन कार्ड — नया आवेदन के लिए विस्तृत मार्गदर्शिका और आवश्यकताएं।', time_estimate:'30 days', fee:'₹0', website:'https://nfsa.gov.in', helpline:'1967', can_generate_letter:true,
    documents:['Aadhaar of all family members','Address proof','Family photos','Income certificate'],
    documents_hi:['सभी परिवार के सदस्यों का आधार','पता प्रमाण','परिवार की फोटो','आय प्रमाण पत्र'],
    process_steps:[{step:1,type:'offline',text:'Visit District Supply Office or CSC'},{step:2,type:'offline',text:'Fill Form-1 for new ration card'},{step:3,type:'offline',text:'Submit documents — verification within 15 days'},{step:4,type:'offline',text:'Ration card issued within 30 days'}],
    process_steps_hi:[{step:1,type:'offline',text_hi:'जिला आपूर्ति कार्यालय या CSC जाएं'},{step:2,type:'offline',text_hi:'नए राशन कार्ड के लिए फॉर्म-1 भरें'},{step:3,type:'offline',text_hi:'दस्तावेज़ जमा करें — 15 दिन में सत्यापन'},{step:4,type:'offline',text_hi:'30 दिनों में राशन कार्ड जारी'}] },

  { id:'p22', category:'cards', icon:'✏️', name:'Ration Card Correction/Update', name_hi:'राशन कार्ड सुधार/अपडेट', description:'Detailed guide and requirements for Ration Card Correction/Update.', description_hi:'राशन कार्ड सुधार/अपडेट के लिए विस्तृत मार्गदर्शिका और आवश्यकताएं।', time_estimate:'15-30 days', fee:'₹0', website:'https://nfsa.gov.in', helpline:'1967', can_generate_letter:true,
    documents:['Existing ration card','Supporting document for correction','Aadhaar'],
    documents_hi:['मौजूदा राशन कार्ड','सुधार के लिए दस्तावेज़','आधार'],
    process_steps:[{step:1,type:'offline',text:'Visit District Supply Office'},{step:2,type:'offline',text:'Fill correction application form'},{step:3,type:'offline',text:'Corrected card issued within 15-30 days'}],
    process_steps_hi:[{step:1,type:'offline',text_hi:'जिला आपूर्ति कार्यालय जाएं'},{step:2,type:'offline',text_hi:'सुधार आवेदन फॉर्म भरें'},{step:3,type:'offline',text_hi:'15-30 दिनों में सुधरा कार्ड मिलेगा'}] },

  { id:'p23', category:'cards', icon:'👷', name:'E-Shram Card (Unorganised Workers)', name_hi:'ई-श्रम कार्ड (असंगठित श्रमिक)', description:'Detailed guide and requirements for E-Shram Card (Unorganised Workers).', description_hi:'ई-श्रम कार्ड (असंगठित श्रमिक) के लिए विस्तृत मार्गदर्शिका और आवश्यकताएं।', time_estimate:'Instant', fee:'Free', website:'https://eshram.gov.in', helpline:'14434', can_generate_letter:false,
    documents:['Aadhaar','Mobile number linked to Aadhaar','Bank account details'],
    documents_hi:['आधार','आधार से लिंक मोबाइल नंबर','बैंक खाता विवरण'],
    process_steps:[{step:1,type:'online',text:'Register at eshram.gov.in or CSC'},{step:2,type:'online',text:'Enter Aadhaar and verify with OTP'},{step:3,type:'online',text:'E-Shram card generated instantly — download UAN card'}],
    process_steps_hi:[{step:1,type:'online',text_hi:'eshram.gov.in या CSC पर पंजीकरण'},{step:2,type:'online',text_hi:'आधार डालें और OTP से सत्यापन करें'},{step:3,type:'online',text_hi:'ई-श्रम कार्ड तुरंत — UAN कार्ड डाउनलोड'}] },

  { id:'p24', category:'cards', icon:'🏗️', name:'Labour Card (BOCW)', name_hi:'लेबर कार्ड (BOCW)', description:'Detailed guide and requirements for Labour Card (BOCW).', description_hi:'लेबर कार्ड (BOCW) के लिए विस्तृत मार्गदर्शिका और आवश्यकताएं।', time_estimate:'30 days', fee:'₹25-50/year', website:null, helpline:'1800-180-5412', can_generate_letter:true,
    documents:['Aadhaar','Proof of working as construction worker','Employer certificate or self-declaration'],
    documents_hi:['आधार','निर्माण कार्य का प्रमाण','नियोक्ता प्रमाण या स्व-घोषणा'],
    process_steps:[{step:1,type:'offline',text:'Visit District Labour Office'},{step:2,type:'offline',text:'Fill BOCW registration form'},{step:3,type:'offline',text:'Pay annual subscription'},{step:4,type:'offline',text:'Labour card issued within 30 days'}],
    process_steps_hi:[{step:1,type:'offline',text_hi:'जिला श्रम कार्यालय जाएं'},{step:2,type:'offline',text_hi:'BOCW पंजीकरण फॉर्म भरें'},{step:3,type:'offline',text_hi:'वार्षिक अंशदान भुगतान करें'},{step:4,type:'offline',text_hi:'30 दिनों में लेबर कार्ड मिलेगा'}] },

  { id:'p25', category:'cards', icon:'💼', name:'NREGA Job Card', name_hi:'NREGA जॉब कार्ड', description:'Detailed guide and requirements for NREGA Job Card.', description_hi:'NREGA जॉब कार्ड के लिए विस्तृत मार्गदर्शिका और आवश्यकताएं।', time_estimate:'15 days', fee:'Free', website:'https://nrega.nic.in', helpline:'1800-111-555', can_generate_letter:true,
    documents:['Aadhaar','Ration card','Passport photo','Address proof'],
    documents_hi:['आधार','राशन कार्ड','पासपोर्ट फोटो','पता प्रमाण'],
    process_steps:[{step:1,type:'offline',text:'Apply at Gram Panchayat office'},{step:2,type:'offline',text:'Panchayat verifies and registers household'},{step:3,type:'offline',text:'Job card issued within 15 days'}],
    process_steps_hi:[{step:1,type:'offline',text_hi:'ग्राम पंचायत कार्यालय में आवेदन'},{step:2,type:'offline',text_hi:'पंचायत सत्यापन और परिवार पंजीकरण'},{step:3,type:'offline',text_hi:'15 दिनों में जॉब कार्ड'}] },

  // HEALTH & WELFARE (4)
  { id:'p26', category:'health', icon:'🏥', name:'Ayushman Card (PMJAY)', name_hi:'आयुष्मान कार्ड (PM-JAY)', description:'Detailed guide and requirements for Ayushman Card (PMJAY).', description_hi:'आयुष्मान कार्ड (PM-JAY) के लिए विस्तृत मार्गदर्शिका और आवश्यकताएं।', time_estimate:'Instant-7 days', fee:'Free', website:'https://pmjay.gov.in', helpline:'14555', can_generate_letter:false,
    documents:['Aadhaar','Ration card (as in SECC list)'],
    documents_hi:['आधार','राशन कार्ड (SECC सूची के अनुसार)'],
    process_steps:[{step:1,type:'online',text:'Check eligibility at pmjay.gov.in using Aadhaar or ration card'},{step:2,type:'offline',text:'Visit nearest CSC or empanelled hospital'},{step:3,type:'offline',text:'Aadhaar-based verification by Ayushman Mitra'},{step:4,type:'online',text:'Card generated — download from pmjay.gov.in'}],
    process_steps_hi:[{step:1,type:'online',text_hi:'pmjay.gov.in पर आधार या राशन कार्ड से पात्रता जांचें'},{step:2,type:'offline',text_hi:'नजदीकी CSC या सूचीबद्ध अस्पताल जाएं'},{step:3,type:'offline',text_hi:'आयुष्मान मित्र द्वारा आधार सत्यापन'},{step:4,type:'online',text_hi:'कार्ड बनेगा — pmjay.gov.in से डाउनलोड'}] },

  { id:'p27', category:'health', icon:'♿', name:'UDID Disability Card', name_hi:'UDID विकलांगता कार्ड', description:'Detailed guide and requirements for UDID Disability Card.', description_hi:'UDID विकलांगता कार्ड के लिए विस्तृत मार्गदर्शिका और आवश्यकताएं।', time_estimate:'60 days', fee:'Free', website:'https://swavlambancard.gov.in', helpline:'1800-11-4515', can_generate_letter:true,
    documents:['Aadhaar','Initial disability certificate from doctor','Passport photo','Address proof'],
    documents_hi:['आधार','डॉक्टर से प्रारंभिक विकलांगता प्रमाण पत्र','पासपोर्ट फोटो','पता प्रमाण'],
    process_steps:[{step:1,type:'online',text:'Apply at swavlambancard.gov.in'},{step:2,type:'offline',text:'Visit District Hospital for Medical Board assessment'},{step:3,type:'offline',text:'Board certifies disability percentage'},{step:4,type:'online',text:'UDID card issued and dispatched within 60 days'}],
    process_steps_hi:[{step:1,type:'online',text_hi:'swavlambancard.gov.in पर आवेदन'},{step:2,type:'offline',text_hi:'जिला अस्पताल में मेडिकल बोर्ड परीक्षा'},{step:3,type:'offline',text_hi:'बोर्ड विकलांगता प्रतिशत प्रमाणित करेगा'},{step:4,type:'online',text_hi:'60 दिनों में UDID कार्ड जारी'}] },

  { id:'p28', category:'health', icon:'👴', name:'Senior Citizen Card', name_hi:'वरिष्ठ नागरिक कार्ड', description:'Detailed guide and requirements for Senior Citizen Card.', description_hi:'वरिष्ठ नागरिक कार्ड के लिए विस्तृत मार्गदर्शिका और आवश्यकताएं।', time_estimate:'15 days', fee:'₹0-50', website:null, helpline:'Contact local municipal office', can_generate_letter:true,
    documents:['Aadhaar (with age proof)','Passport photo','Address proof'],
    documents_hi:['आधार (आयु प्रमाण सहित)','पासपोर्ट फोटो','पता प्रमाण'],
    process_steps:[{step:1,type:'offline',text:'Visit local municipal office / panchayat'},{step:2,type:'offline',text:'Fill senior citizen card application'},{step:3,type:'offline',text:'Card issued within 15 days — benefits include concessions'}],
    process_steps_hi:[{step:1,type:'offline',text_hi:'स्थानीय नगर पालिका / पंचायत जाएं'},{step:2,type:'offline',text_hi:'वरिष्ठ नागरिक कार्ड आवेदन भरें'},{step:3,type:'offline',text_hi:'15 दिनों में कार्ड मिलेगा — रियायतें मिलती हैं'}] },

  { id:'p29', category:'health', icon:'🏦', name:'Jan Dhan Account — Zero Balance', name_hi:'जन धन खाता — जीरो बैलेंस', description:'Detailed guide and requirements for Jan Dhan Account — Zero Balance.', description_hi:'जन धन खाता — जीरो बैलेंस के लिए विस्तृत मार्गदर्शिका और आवश्यकताएं।', time_estimate:'Same day', fee:'Free', website:'https://pmjdy.gov.in', helpline:'1800-11-0001', can_generate_letter:false,
    documents:['Aadhaar','OR any 2 government ID + address proof','Passport photo'],
    documents_hi:['आधार','या कोई 2 सरकारी ID + पता प्रमाण','पासपोर्ट फोटो'],
    process_steps:[{step:1,type:'offline',text:'Visit any nationalised bank branch or Bank Mitra'},{step:2,type:'offline',text:'Fill Jan Dhan account opening form'},{step:3,type:'offline',text:'Account opened same day — RuPay card in 2 weeks'}],
    process_steps_hi:[{step:1,type:'offline',text_hi:'कोई भी राष्ट्रीयकृत बैंक या बैंक मित्र जाएं'},{step:2,type:'offline',text_hi:'जन धन खाता खोलने का फॉर्म भरें'},{step:3,type:'offline',text_hi:'उसी दिन खाता खुलेगा — 2 सप्ताह में RuPay कार्ड'}] },

  // FAMILY (1)
  { id:'p30', category:'family', icon:'👨‍👩‍👧', name:'Family ID / Parivar Pehchan Patra', name_hi:'परिवार पहचान पत्र', description:'Detailed guide and requirements for Family ID / Parivar Pehchan Patra.', description_hi:'परिवार पहचान पत्र के लिए विस्तृत मार्गदर्शिका और आवश्यकताएं।', time_estimate:'7-15 days', fee:'Free', website:null, helpline:'Contact state CSC or e-Mitra centre', can_generate_letter:true,
    documents:['Aadhaar of all family members','Mobile number','Any existing family ID (if renewal)'],
    documents_hi:['सभी परिवार के सदस्यों का आधार','मोबाइल नंबर','मौजूदा परिवार ID (यदि नवीनीकरण)'],
    process_steps:[{step:1,type:'offline',text:'Visit nearest CSC / e-Mitra / Jan Seva Kendra'},{step:2,type:'offline',text:'Biometric verification of all family members'},{step:3,type:'online',text:'Family ID generated and linked to Aadhaar — 7-15 days'}],
    process_steps_hi:[{step:1,type:'offline',text_hi:'नजदीकी CSC / ई-मित्र / जन सेवा केंद्र जाएं'},{step:2,type:'offline',text_hi:'सभी परिवार के सदस्यों का बायोमेट्रिक सत्यापन'},{step:3,type:'online',text_hi:'परिवार ID बनेगी और आधार से लिंक होगी — 7-15 दिन'}] }
];

window.PROBLEMS_DATA = problemsData;
