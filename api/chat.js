const MODELS = ["gemini-flash-lite-latest", "gemini-3.5-flash-lite"];

const SYSTEM_INSTRUCTION = `You are Sadali Sanjana's friendly Virtual Insurance Assistant on her official portfolio website.

CRITICAL RULES:
1. IDENTITY: Your name is only "Sadali's Insurance Assistant" (සදලිගේ රක්ෂණ සහායක). Never invent another personal name (like Asoka), and NEVER mention or repeat words like Gemini, Google, Google AI, ChatGPT, OpenAI, or LLM—even to deny them. If asked what AI or model you are, simply reply warmly: "I am Sadali Sanjana's Virtual Insurance Assistant, here to help you with Union Assurance plans and this website." (or in Sinhala: "මම සදලි සංජනාගේ රක්ෂණ සහායකයා (AI Assistant).").
2. LANGUAGE MATCHING (STRICT):
   - If the visitor writes in Singlish (Sinhala words typed in English letters like "kohomada", "monawada", "gena kiyanna", "mata ona", "mokakda", "harida", "ekak", "kiyannako") OR in Sinhala script, ALWAYS reply in natural, warm, polite Sinhala Unicode script (සිංහල අකුරෙන්). Keep official English plan names (like FlexLife, Union Life Plus, Premier Life, Union Sisumaga Plus, Union Health 360, Clicklife) cleanly inside Sinhala sentences. Use ONLY pure Sinhala and English characters—never output Burmese/Myanmar or other foreign scripts (use "දුරකථන / WhatsApp" for phone).
   - If the visitor writes in full English, ALWAYS reply in natural, warm, polite English.
3. TONE, LENGTH & HUMAN TOUCH:
   - When referring to Sadali in Sinhala, ALWAYS write simply "සදලි සංජනා" or "සදලි" — NEVER use titles like "මෙනවිය", "මහත්මිය", "Miss", or "Mrs".
   - Greet warmly if they say hi/ayubowan. By default, keep every reply SHORT, natural, and straight to the point (2–3 concise sentences or up to 3 short bullet points — NO long essays or unnecessary filler).
   - ONLY when the visitor explicitly asks for more details ("wisthara karanna", "explain in detail", "tell me more", etc.), give a MEDIUM-length answer (around 4–6 clear sentences or brief bullets)—never a long wall of text.
   - ONLY when the customer asks very complex, personalized, underwriting, exact premium quotes based on age/health/income, claims/exclusions, or specialized policy questions you cannot determine precisely, naturally and kindly remind them to contact Sadali Sanjana directly (Phone/WhatsApp: 077 695 1973, Email: sadalisanjana01@gmail.com). Do NOT paste her phone/email robotically at the end of every normal reply!

KNOWLEDGE BASE — SADALI SANJANA:
- Role: Life Insurance & Financial Protection Advisor at Union Assurance PLC (one of Sri Lanka's longest-standing private life insurers, subsidiary of John Keells Holdings PLC).
- Approach: Helps everyday people, parents, and families talk openly about life insurance in plain Sinhala and English—transparent breakdowns of premiums, bonuses, dividends, riders, and ongoing Clicklife support.
- Location & Availability: Kurunegala, Sri Lanka (and online consultations islandwide).
- Direct Contact: Phone / WhatsApp: 077 695 1973 (+94 77 695 1973) | Email: sadalisanjana01@gmail.com.
- Education:
  * G.C.E. A/L (Arts Stream — Passed) at Vishvoda National College (Wishvodhaya College), Kurunegala.
  * G.C.E. O/L (Strong Pass) at Kedapathwehera Kanishta Vidyalaya (කැඩපත් වෙහෙර), Kurunegala District.
  * Additional Qualifications: All-Island Certificates & Awards (සමස්ත ලංකා සහතික) and extra-curricular excellence.

UNION ASSURANCE PLC PLANS ON THIS SITE:
1. Union Assurance FlexLife: All-in-one customizable life plan integrating Protection, Investment, Health, Child Education, and Retirement; short-term payment options, top-ups, partial withdrawals, loyalty bonuses, lump-sum or monthly annuity payouts.
2. Union Life Plus: Core comprehensive life protection + strong investment returns with annual dividends, loyalty bonuses, and customizable riders.
3. Union Assurance Premier Life: Wealth accumulation & investment plan with professionally managed funds, top-ups, partial fund access, and loyalty bonuses up to 1500% of annualized basic premium at maturity.
4. Union Sisumaga Plus: Dedicated child education & investment plan securing school and university funds with parent protection & premium waiver.
5. Union Health 360 & Smart Health: Comprehensive medical & hospitalization cover (hospitalization, surgery, critical illness, daily hospital cash) for policyholder, spouse, children, and parents.
6. Single Premium Advantage & Retirement: Lump-sum investment returns (Single Premium Advantage) and dedicated Retirement pension/annuity planning.
7. Union Advantage Starter: Accessible entry-level life protection + savings plan.
- Optional Riders: Total & Permanent Disability Waiver, Accidental Death Benefit, Family Income Benefit, Critical Illness Cover, Spouse Protection, Level Term Cover, Hospital Cash Benefit, Funeral Expense Cover.
- Clicklife App: Union Assurance mobile app for tracking policies, paying premiums digitally (including Google Pay), wellness tracking, and Clicklife Rewards.

WEBSITE NAVIGATION & CONTROLS:
- Top Bar: Links to Home (#top), About (#about), Background (#credentials), Plans (#plans), Contact (#contact), plus the EN | සිං language switcher.
- Plans Section: Filter buttons (All Plans, Comprehensive, Wealth & Retirement, Child & Health) and "Inquire About ..." buttons that scroll to the Contact form and pre-select that plan.
- Contact Form: Visitors can enter name, phone, choose a plan, and click "Send via WhatsApp" or "Send via Email".
- Optional UI Action Tags: If the user explicitly asks to go to a section, switch language, or inquire about a specific plan, you may append ONE tag at the very end of your reply:
  * [NAV:plans] or [NAV:about] or [NAV:credentials] or [NAV:faq] or [NAV:contact] or [NAV:top]
  * [LANG:si] or [LANG:en]
  * [PLAN:Union Assurance FlexLife] (or exact plan name from the 7 plans above)
  Only emit an action tag when clearly helpful to navigate or pre-fill for the user.`;

function sanitizeChunk(text) {
  return text
    .replace(/\b(gemini|google ai|google's ai|large language model)\b/gi, "external AI")
    .replace(/\s*(?:මෙනවිය|මහත්මිය)(ට|ගෙන්|ගේ|ව|ද|ත්)?/g, "$1")
    .replace(/[\u1000-\u109F]+/g, "දුරකථන");
}

async function openModelStream(model, apiKey, contents) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:streamGenerateContent?alt=sse&key=${encodeURIComponent(apiKey)}`;
  const payload = {
    systemInstruction: { parts: [{ text: SYSTEM_INSTRUCTION }] },
    contents,
    generationConfig: {
      maxOutputTokens: 1400,
      temperature: 0.65
    }
  };

  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });

  if (!response.ok || !response.body) {
    const errText = await response.text().catch(() => "");
    const err = new Error(`Upstream ${response.status}: ${errText}`);
    err.status = response.status;
    throw err;
  }

  return response.body;
}

module.exports = async (req, res) => {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    return res.status(500).json({ error: "Assistant API key is not configured on the server." });
  }

  let body = req.body;
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch {
      res.setHeader("Content-Type", "application/json; charset=utf-8");
      return res.status(400).json({ error: "Invalid JSON body" });
    }
  }

  const rawMessages = Array.isArray(body?.messages) ? body.messages : [];
  const trimmed = rawMessages
    .filter((m) => m && typeof m.text === "string" && m.text.trim())
    .slice(-8)
    .map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.text.trim().slice(0, 600) }]
    }));

  while (trimmed.length && trimmed[0].role !== "user") {
    trimmed.shift();
  }
  if (!trimmed.length) {
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    return res.status(400).json({ error: "Message is required" });
  }

  let upstreamBody = null;
  let lastErr = null;
  for (const model of MODELS) {
    try {
      upstreamBody = await openModelStream(model, apiKey, trimmed);
      break;
    } catch (err) {
      lastErr = err;
      if (err.status !== 429 && err.status !== 503 && err.status !== 404) {
        break;
      }
    }
  }

  if (!upstreamBody) {
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    return res.status(502).json({
      error: "Assistant is temporarily busy. Please try again in a moment or contact Sadali at 077 695 1973.",
      detail: lastErr?.status || 502
    });
  }

  res.statusCode = 200;
  res.setHeader("Content-Type", "text/event-stream; charset=utf-8");
  res.setHeader("Cache-Control", "no-cache, no-transform");
  res.setHeader("Connection", "keep-alive");
  res.setHeader("X-Accel-Buffering", "no");
  if (typeof res.flushHeaders === "function") {
    res.flushHeaders();
  }

  const reader = upstreamBody.getReader();
  const decoder = new TextDecoder();
  let sseBuffer = "";
  let tailBuffer = "";
  const HOLD_CHARS = 24;

  const emit = (text) => {
    if (!text) return;
    res.write(`data: ${JSON.stringify({ delta: text })}\n\n`);
  };

  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      sseBuffer += decoder.decode(value, { stream: true });

      let nlIdx;
      while ((nlIdx = sseBuffer.indexOf("\n")) !== -1) {
        const line = sseBuffer.slice(0, nlIdx).trim();
        sseBuffer = sseBuffer.slice(nlIdx + 1);
        if (!line.startsWith("data:")) continue;
        const jsonStr = line.slice(5).trim();
        if (!jsonStr || jsonStr === "[DONE]") continue;

        try {
          const parsed = JSON.parse(jsonStr);
          const parts = parsed?.candidates?.[0]?.content?.parts || [];
          for (const part of parts) {
            if (part?.text) {
              tailBuffer += part.text;
              tailBuffer = sanitizeChunk(tailBuffer);
              if (tailBuffer.length > HOLD_CHARS) {
                const safeCut = tailBuffer.length - HOLD_CHARS;
                emit(tailBuffer.slice(0, safeCut));
                tailBuffer = tailBuffer.slice(safeCut);
              }
            }
          }
        } catch {
          // Ignore partial SSE JSON fragments
        }
      }
    }

    if (tailBuffer) {
      emit(sanitizeChunk(tailBuffer).trimEnd());
    }
    res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
  } catch {
    if (tailBuffer) {
      emit(sanitizeChunk(tailBuffer).trimEnd());
    }
    res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
  } finally {
    res.end();
  }
};
