const TENDER_SAMPLES = [
  {
    id: 'sample1',
    title: 'Civil Construction Works (CRPF Style)',
    criteria: [
      { id:'C1', text:'Valid GST Registration Certificate is mandatory', type:'MANDATORY', field:'gst_registered', required_value:'Yes' },
      { id:'C2', text:'Average Annual Turnover not less than ₹5 Crore in last 3 financial years', type:'FINANCIAL', field:'turnover', required_value:'₹5,00,00,000' },
      { id:'C3', text:'Minimum 5 years of experience in similar civil construction works', type:'TECHNICAL', field:'experience_years', required_value:'5 years' },
      { id:'C4', text:'Completion of at least 3 similar projects of value not less than ₹1 Crore each in last 5 years', type:'TECHNICAL', field:'similar_projects', required_value:'3 projects' },
      { id:'C5', text:'Valid Labour License under Contract Labour Act', type:'MANDATORY', field:'labour_license', required_value:'Yes' },
      { id:'C6', text:'EMD (Earnest Money Deposit) of ₹2,00,000 to be submitted', type:'MANDATORY', field:'emd_amount', required_value:'₹2,00,000' }
    ]
  },
  {
    id: 'sample2',
    title: 'IT Services & Software (Government Procurement)',
    criteria: [
      { id:'C1', text:'MSME Registration is preferred (MSMEs get 25% quota)', type:'MANDATORY', field:'msme_registered', required_value:'Yes (preferred)' },
      { id:'C2', text:'Annual turnover minimum ₹1 Crore from IT services in last 2 years', type:'FINANCIAL', field:'turnover', required_value:'₹1,00,00,000' },
      { id:'C3', text:'ISO 9001:2015 Certification mandatory for quality management', type:'MANDATORY', field:'iso_cert', required_value:'Valid ISO 9001' },
      { id:'C4', text:'Minimum 3 years of experience in delivering IT solutions to government', type:'TECHNICAL', field:'experience_years', required_value:'3 years' },
      { id:'C5', text:'Minimum 10 full-time technical employees on payroll', type:'TECHNICAL', field:'employee_count', required_value:'10 employees' }
    ]
  },
  {
    id: 'sample3',
    title: 'Supply & Procurement (Goods/Equipment)',
    criteria: [
      { id:'C1', text:'GST Registration Certificate mandatory', type:'MANDATORY', field:'gst_registered', required_value:'Yes' },
      { id:'C2', text:'Manufacturing License or Authorised Dealer Certificate', type:'MANDATORY', field:'mfg_license', required_value:'Yes' },
      { id:'C3', text:'Net Worth not less than ₹25 Lakhs as per latest CA certificate', type:'FINANCIAL', field:'net_worth', required_value:'₹25,00,000' },
      { id:'C4', text:'Self-declaration of no criminal background on stamp paper', type:'MANDATORY', field:'clean_record', required_value:'Yes (affidavit)' },
      { id:'C5', text:'Experience of supplying similar goods to government departments for minimum 2 years', type:'TECHNICAL', field:'experience_years', required_value:'2 years' }
    ]
  }
];

window.TENDER_SAMPLES = TENDER_SAMPLES;
