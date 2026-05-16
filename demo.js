function startDemo() {
   // A tiny script just to trigger things for judges
   localStorage.clear();
   localStorage.setItem('sahayak_lang', 'en');
   localStorage.setItem('sahayak_version', '1.1');
   window.location.href = 'index.html';
}

if(typeof window !== 'undefined') window.startDemo = startDemo;
