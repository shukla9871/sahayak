const OCR = {
  worker: null,
  initialized: false,
  
  async init(progressCallback) {
    if (this.initialized) return;
    this.worker = await Tesseract.createWorker(['eng', 'hin'], 1, {
      logger: m => {
        if (m.status === 'recognizing text' && progressCallback) {
          progressCallback(Math.round(m.progress * 100));
        }
      }
    });
    this.initialized = true;
  },
  
  async scan(imageFile, progressCallback) {
    await this.init(progressCallback);
    const { data: { text, confidence } } = await this.worker.recognize(imageFile);
    return { text, confidence };
  },
  
  async terminate() {
    if (this.worker) {
      await this.worker.terminate();
      this.worker = null;
      this.initialized = false;
    }
  }
};

function detectDocumentType(text) {
  const t = text.toLowerCase();
  if (t.includes('aadhaar') || t.includes('आधार') || t.includes('uid')) return 'aadhaar';
  if (t.includes('income') || t.includes('आय')) return 'income_cert';
  if (t.includes('ration') || t.includes('राशन')) return 'ration_card';
  if (t.includes('caste') || t.includes('जाति') || t.includes('obc') || t.includes('sc')) return 'caste_cert';
  return 'unknown';
}

async function processUploadedDocument(file, onProgress, onComplete, onError) {
  try {
    updateOCRUI('scanning...');
    const { text, confidence } = await OCR.scan(file, onProgress);
    const docType = detectDocumentType(text);
    
    updateOCRUI('analyzing fields...');
    // We mock edge function call here for static demo unless backend connected
    const fieldData = mockEdgeFunctionParser(text, docType);
    
    updateOCRUI('Done', docType, confidence, fieldData);
    onComplete(fieldData);
    await OCR.terminate();
  } catch(e) {
    onError(e);
    await OCR.terminate();
  }
}

function updateOCRUI(status, docType, confidence, fieldData) {
  const p = document.getElementById('ocr-progress-text');
  if(p) p.innerText = status === 'Done' ? `✅ ${docType} detected — ${Math.round(confidence)}% confidence` : status;
}

function mockEdgeFunctionParser(text, docType) {
  const res = {};
  const txt = text.toLowerCase();
  if (docType === 'income_cert') res.income = 15000;
  if (docType === 'caste_cert' && txt.includes('obc')) res.category = 'OBC';
  if (docType === 'aadhaar') res.age = 45;
  return res;
}

window.OCR = OCR;
window.processUploadedDocument = processUploadedDocument;
