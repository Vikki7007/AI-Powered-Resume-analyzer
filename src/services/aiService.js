const OPENAI_API_KEY = import.meta.env.VITE_OPENAI_API_KEY;
const API_URL = "https://api.openai.com/v1/chat/completions";

// --- helper function ---
async function callOpenAI(prompt, options = {}) {
  if (!OPENAI_API_KEY) {
    console.error("❌ Missing API Key! Did you set VITE_OPENAI_API_KEY in .env?");
    return { error: "Missing API Key" };
  }

  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${OPENAI_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [{ role: "user", content: prompt }],
        max_tokens: 200,
        ...options, // allow overrides
      }),
    });

    const data = await res.json();
    if (data.error) {
      console.error("❌ OpenAI Error:", data.error);
      return { error: data.error.message };
    }

    return data.choices?.[0]?.message?.content || "";
  } catch (err) {
    console.error("❌ Fetch Error:", err);
    return { error: err.message };
  }
}

// --- generate question ---
export async function generateQuestion(difficulty, role = "Full Stack React/Node") {
  const prompt = `Give me one ${difficulty} level interview question for a ${role} candidate.`;
  return await callOpenAI(prompt, { max_tokens: 100 });
}

// --- extract profile ---
export async function extractProfileFromResume(resumeText) {
  const prompt = `
  Extract Name, Email, and Phone from this resume text:
  ${resumeText}

  If any field is missing, leave it as empty string.
  Return JSON strictly like:
  { "name": "John Doe", "email": "john@example.com", "phone": "1234567890" }
  `;

  const raw = await callOpenAI(prompt);
  try {
    return JSON.parse(raw);
  } catch {
    console.warn("⚠️ Could not parse JSON, got:", raw);
    return { name: "", email: "", phone: "" };
  }
}

// --- score answer ---
export async function scoreAnswer(question, answer) {
  const prompt = `Question: ${question}\nAnswer: ${answer}\n
  Score this answer out of 10 and explain why. 
  Return JSON like:
  { "score": 7, "explanation": "..." }`;

  const raw = await callOpenAI(prompt);
  try {
    return JSON.parse(raw);
  } catch {
    console.warn("⚠️ Could not parse JSON, got:", raw);
    return { score: 0, explanation: "Error parsing AI response." };
  }
}

// --- summarize candidate ---
export async function summarizeCandidate(profile, answers) {
  const prompt = `Summarize this candidate’s interview performance.

Profile: ${JSON.stringify(profile)}
Answers: ${JSON.stringify(answers)}

Write a short professional summary.`;

  return await callOpenAI(prompt, { max_tokens: 250 });
}
