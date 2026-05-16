const EDGE_FUNCTION_URL = ""; 

async function callEdgeFunction(payload) {
  if (!EDGE_FUNCTION_URL) {
      // Mock streaming for demo purposes
      console.log('Mocking edge function call due to missing URL', payload);
      return {
          ok: true,
          body: {
              getReader: () => {
                  let str = "Dear Sir/Madam,\n\nI am writing to formally request my eligibility evaluation. This is a simulated response indicating your letter is complete. \n\nYours faithfully,\n[Your Name]";
                  if (payload.lang === 'hi') str = "महोदय/महोदया,\n\nमैं औपचारिकता से अपनी पात्रता मूल्यांकन का अनुरोध कर रहा हूँ। यह एक सिम्युलेटेड प्रतिक्रिया है। \n\nभवदीय,\n[आपका नाम]";
                  let i = 0;
                  return {
                      read: async () => {
                          if (i >= str.length) return { done: true };
                          const chunk = 'data: {"choices":[{"delta":{"content":' + JSON.stringify(str.charAt(i++)) + '}}]}\n';
                          return { done: false, value: new TextEncoder().encode(chunk) };
                      }
                  }
              }
          }
      };
  }

  const response = await fetch(EDGE_FUNCTION_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  
  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.error || 'API error');
  }
  
  return response;
}

async function streamLetter(payload, onChunk, onComplete, onError) {
  let retries = 0;
  
  async function attempt() {
    try {
      const response = await callEdgeFunction({ ...payload, stream: true });
      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let letterText = '';
      
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        
        const chunk = decoder.decode(value, { stream: true });
        const lines = chunk.split('\n');
        
        for (const line of lines) {
          if (line.startsWith('data: ') && line !== 'data: [DONE]') {
            try {
              const data = JSON.parse(line.slice(6));
              const text = data.choices?.[0]?.delta?.content || '';
              if (text) {
                letterText += text;
                localStorage.setItem('sahayak_letter_text', letterText);
                onChunk(text);
              }
            } catch(e) {}
          }
        }
      }
      onComplete(letterText);
    } catch(e) {
      if (retries < 2) {
        retries++;
        setTimeout(attempt, 2000);
      } else {
        onError(e);
      }
    }
  }
  
  attempt();
}

window.callEdgeFunction = callEdgeFunction;
window.streamLetter = streamLetter;
