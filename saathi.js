function initSaathi() {
  if (localStorage.getItem('sahayak_letter_done') !== 'true') return;
  if (document.getElementById('saathi-bubble')) return;
  
  const bubble = document.createElement('div');
  bubble.id = 'saathi-bubble';
  bubble.style = `position: fixed; bottom: 80px; right: 20px; width: 64px; height: 64px; border-radius: 50%; background: linear-gradient(135deg, var(--navy), #2D2A6E); box-shadow: 0 4px 12px rgba(0,0,0,0.3); display: flex; align-items: center; justify-content: center; cursor: pointer; z-index: 1000; animation: pulse 2s infinite;`;
  
  bubble.innerHTML = `<svg fill="#fff" width="28" height="28" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12c0 1.54.36 2.98.97 4.29L1.5 22.5l6.39-1.34C9.15 21.7 10.53 22 12 22c5.52 0 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/></svg> <div style="position:absolute; top:2px; right:2px; width:12px; height:12px; background:red; border-radius:50%"></div>`;
  
  document.body.appendChild(bubble);
  bubble.onclick = openSaathiPanel;
}

function openSaathiPanel() {
  let panel = document.getElementById('saathi-panel');
  if(!panel) {
    panel = document.createElement('div');
    panel.id = 'saathi-panel';
    panel.style = `position: fixed; bottom: 104px; right: 20px; width: min(340px, 92vw); height: min(500px, 65vh); background: var(--bg-card); border-radius: 20px; box-shadow: 0 24px 80px rgba(0,0,0,0.5); z-index: 1001; display:flex; flex-direction:column; overflow:hidden; animation: panel-slide-up 300ms;`;
    
    panel.innerHTML = `
      <div style="background: linear-gradient(135deg, var(--navy), #2D2A6E); padding: 16px; color: white; display: flex; justify-content: space-between; align-items: center;">
         <span style="font-family: Sora; font-weight: 700">Saathi AI</span>
         <button onclick="document.getElementById('saathi-panel').style.display='none'" style="background:transparent; border:none; color:white; font-size:20px; cursor:pointer">✕</button>
      </div>
       <div id="saathi-messages" style="flex:1; padding: 16px; overflow-y: auto; display:flex; flex-direction:column; gap:12px; font-size: 0.9rem">
         <div style="background: var(--bg-card-2); padding: 12px; border-radius: 12px; align-self: flex-start; max-width: 85%;">
           ${window.currentLang === 'hi' ? "नमस्ते! 🙏 मैं साथी हूं। कोई सवाल?" : "Namaste! 🙏 I'm Saathi. Got questions? Ask me anything!"}
         </div>
      </div>
      <div style="padding: 12px; border-top: 1px solid var(--border); display:flex; gap:8px;">
         <input id="saathi-input" type="text" placeholder="${window.currentLang === 'hi' ? 'अपना संदेश टाइप करें...' : 'Type your message...'}" style="flex:1; border-radius: 999px; height: 40px; padding: 0 16px; border: 1px solid var(--border); background: var(--bg)" onkeydown="if(event.key==='Enter') sendSaathiMessage()">
         <button onclick="sendSaathiMessage()" style="width: 40px; height: 40px; border-radius: 50%; background: var(--saffron); color: white; border: none; cursor:pointer">→</button>
      </div>
    `;
    document.body.appendChild(panel);
  }
  panel.style.display = 'flex';
}

function sendSaathiMessage() {
  const btn = document.getElementById('saathi-input');
  if(!btn.value.trim()) return;
  const msgContainer = document.getElementById('saathi-messages');
  msgContainer.innerHTML += `<div style="background: var(--saffron); color: white; padding: 12px; border-radius: 12px; align-self: flex-end; max-width: 85%;">${btn.value}</div>`;
  msgContainer.scrollTop = msgContainer.scrollHeight;
  btn.value = '';
  setTimeout(() => {
      msgContainer.innerHTML += `<div style="background: var(--bg-card-2); padding: 12px; border-radius: 12px; align-self: flex-start; max-width: 85%;">This is a mock simulated response from Saathi AI. Real queries will be passed to Groq via the edge function.</div>`;
      msgContainer.scrollTop = msgContainer.scrollHeight;
  }, 1000);
}

window.initSaathi = initSaathi;
