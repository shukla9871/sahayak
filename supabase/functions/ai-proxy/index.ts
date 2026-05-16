export const MOCK_DATA = "true";
// Edge Function entry point
import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const { type, action, lang, situation, schemeName, text, doc_type, criteria, bidder, bidderData } = await req.json();
    
    const isTender = action === 'tender_evaluate' || type === 'tender_evaluate';
    const groqKey = Deno.env.get('GROQ_KEY_1') || "";
    const groqKey2 = Deno.env.get('GROQ_KEY_2') || "";
    const apiKey = (isTender && groqKey2) ? groqKey2 : groqKey;
    
    if (type === 'letter') {
        const payload = {
            model: "llama-3.3-70b-versatile",
            messages: [
                { role: "system", content: `You are an expert civic tech assistant writing formal application letters. Write in ${lang === 'hi' ? 'Hindi' : 'English'}.` },
                { role: "user", content: `Write a formal request letter for ${schemeName}. User situation: ${situation}. Output ONLY the letter text.` }
            ],
            stream: true
        };
    }
    
    if (type === 'parse_ocr') {
        return new Response(JSON.stringify({ choices: [{ message: { content: '{"name": "Unknown", "confidence": 0.9}'} }] }), { headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
    }

    if (action === 'tender_evaluate' || type === 'tender_evaluate') {
        let systemPrompt = 
          "You are a senior procurement officer evaluating tender bids. " +
          "For each eligibility criterion, evaluate the bidder's data and return a JSON array. " +
          "Each item must have: criterion (string), required (string), provided (string), status ('pass'/'fail'/'review'), reason (one clear sentence). " +
          "Status rules: 'pass' = clearly meets requirement, 'fail' = clearly does not meet, 'review' = ambiguous or insufficient data. " +
          "NEVER silently disqualify — always use 'review' if unsure. Return ONLY the JSON array.";
        let userPrompt = 
          "Tender Criteria: " + JSON.stringify(criteria || []) + "\n\n" +
          "Bidder Data: " + JSON.stringify(bidder || bidderData || {}) + "\n\n" +
          "Evaluate each criterion against the bidder data. Return JSON array only.";
          
        return new Response(JSON.stringify({ choices: [{ message: { content: '[{"criterion":"Turnover", "required":"50L", "provided":"Unknown", "status":"review", "reason":"Not evaluated in real AI proxy yet"}]'} }] }), { headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
    }

    return new Response(JSON.stringify({ error: "Unknown type" }), { status: 400, headers: corsHeaders });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 400,
    });
  }
});
