# Sahayak AI — Developer Setup Guide

## Quick Setup (10 minutes)

### 1. Get Two Groq API Keys
- Account 1: console.groq.com → API Keys → Create → Copy as GROQ_KEY_1
- Account 2: (different email) → console.groq.com → API Keys → Create → Copy as GROQ_KEY_2

### 2. Create Supabase Project
- supabase.com → New Project → Copy URL and anon key
- Run the SQL schema from Developer Guide in SQL Editor

### 3. Deploy Edge Function
supabase functions deploy ai-proxy
supabase secrets set GROQ_KEY_1=key1here
supabase secrets set GROQ_KEY_2=key2here
supabase secrets set SUPABASE_SERVICE_ROLE_KEY=servicerolekeyhere

### 4. Add Credentials
- supabase-client.js: add SUPABASE_URL and SUPABASE_ANON_KEY
- groq.js: add EDGE_FUNCTION_URL

### 5. Seed Database
Open browser → DevTools Console → type: seedAllSchemes()

### 6. Deploy to Vercel
vercel.com → Import GitHub repo → Deploy → Done!

## Key Files
- index.html: 4-mode home + about + contact
- scheme-form.html: Find My Scheme + OCR upload
- schemes.html: Results with explainable eligibility
- letter.html: AI letter generator
- problem-list.html: 30 problems
- problem-detail.html: Problem guide
- tender.html: Tender Analyzer
- supabase/functions/ai-proxy/index.ts: Edge Function

## Contact
SahayakAI_ForYou@protonmail.com
Built for AI for Bharat Hackathon 2026
<!-- dev_sig: 41 72 70 69 74 20 53 69 6e 67 68 -->
