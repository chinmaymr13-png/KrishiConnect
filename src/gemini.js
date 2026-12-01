
import { GoogleGenAI } from "@google/genai";

const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

if (!apiKey) {
  throw new Error("Gemini API key is missing. Check .env.local");
}

const ai = new GoogleGenAI({ apiKey });

// Primary and backup models
const PRIMARY_MODEL = "gemini-4-hydrogen";
const BACKUP_MODEL = "gemini-3.1-flash-lite";

const languages = {
  en: "English",
  kn: "Kannada",
  hi: "Hindi"
};

// Identify temporary errors that should trigger fallback
function shouldUseFallback(error) {
  const message = String(error?.message || "").toLowerCase();
  const status = Number(error?.status || error?.code);

  return (
    [429, 500, 502, 503, 504].includes(status) ||
    message.includes("rate limit") ||
    message.includes("resource exhausted") ||
    message.includes("service unavailable") ||
    message.includes("high demand") ||
    message.includes("overloaded") ||
    message.includes("temporarily")
  );
}

async function generateAnswer(model, prompt) {
  const response = await ai.interactions.create({
    model,
    input: prompt,
    store: false,
    generation_config: {
      thinking_level: "low"
    }
  });

  const answer = response.output_text?.trim();

  if (!answer) {
    throw new Error(`${model} returned an empty response.`);
  }

  return answer;
}

export async function askFarmerAI(question, language = "en") {
  const selectedLanguage = languages[language] || "English";

  const prompt = `
You are KrushiConnect Farmer AI,
an agricultural assistant helping Indian farmers.

Respond in ${selectedLanguage}.

Instructions:
- Use simple, farmer-friendly language.
- Give practical and accurate farming advice.
- Keep ordinary answers concise, around 80-120 words.
- Explain soil results only when actual values are supplied.
- Recommend crops using available soil, location,
  season, climate and water information.
- Never invent weather, soil or market data.
- Never invent pesticide doses.
- Never recommend unsafe chemical use.
- Ask one short follow-up question if important
  information is missing.

Farmer's question:
${question}
`;

  const start = performance.now();

  try {
    console.log("Trying primary model:", PRIMARY_MODEL);

    const answer = await generateAnswer(PRIMARY_MODEL, prompt);

    console.log(
      "Hydrogen response time:",
      ((performance.now() - start) / 1000).toFixed(2),
      "seconds"
    );

    return answer;

  } catch (primaryError) {
    console.error("Hydrogen error:", primaryError);

    if (!shouldUseFallback(primaryError)) {
      throw primaryError;
    }

    console.warn("Switching to Flash-Lite backup...");

    try {
      const answer = await generateAnswer(BACKUP_MODEL, prompt);

      console.log(
        "Flash-Lite backup response time:",
        ((performance.now() - start) / 1000).toFixed(2),
        "seconds"
      );

      return answer;

    } catch (backupError) {
      console.error("Flash-Lite backup error:", backupError);
      throw backupError;
    }
  }
}
