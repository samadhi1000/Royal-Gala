import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini API client safely
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({ apiKey });
};

// API Endpoint: Luxury Event AI Concierge
app.post("/api/concierge", async (req, res) => {
  try {
    const { prompt, eventType, guestCount, location, budgetLevel } = req.body;
    const ai = getGeminiClient();

    if (!ai) {
      return res.status(200).json({
        success: true,
        isFallback: true,
        reply: `Welcome to Royal Gala Sri Lanka! While our live AI server is syncing key details, here is our tailored luxury recommendation for your ${eventType || "event"} in ${location || "Sri Lanka"}:

✨ **Venue Suggestion**: Shangri-La Colombo Grand Ballroom or Anantara Peace Haven Tangalle Resort.
🌺 **Cultural Touch**: Traditional Poruwa ceremony with hand-carved brass oil lamps and Jayamangala Gatha singers.
🍷 **Culinary Concept**: Modern Sri Lankan island-seafood fusion pairing with fine champagne.
📅 **Recommended Preparation**: 6–9 months lead time with full 3D visual seating planner.

Please submit a direct inquiry form below or call our senior director for an immediate consultation.`,
      });
    }

    const systemInstruction = `You are "Ariya", the Lead Luxury Event Strategist at "Royal Gala Sri Lanka" - Sri Lanka's premier high-end event design & management firm (inspired by devent.lk).
Your style is extremely sophisticated, warm, culturally authentic to Sri Lankan traditions (Poruwa, Magul Bera, Oil Lamp, Ves Dancers, Jasmine & Lotus floral motifs, luxury beachside pavilions in Galle/Bentota, hill-country tea estate galas in Nuwara Eliya, five-star Colombo ballrooms).
Always provide elegant, structured advice covering:
1. Executive Event Vision & Concept
2. Top Recommended Sri Lanka Venues (e.g. Cinnamon Grand, Shangri-La Colombo, Amangalla Galle, Anantara Tangalle, Heritance Kandalama)
3. Signature Decor, Lighting & Cultural Touches
4. Estimated Budget Guidance (in LKR and USD)
5. Next Steps for Booking Royal Gala.
Keep tone refined, opulent, and practical.`;

    const userMessage = `Client Request: "${prompt || 'I need help planning a luxury event in Sri Lanka.'}"
Details: Event Type: ${eventType || 'Not specified'}, Guest Count: ${guestCount || '150-250'}, Location: ${location || 'Sri Lanka'}, Budget Tier: ${budgetLevel || 'High / Luxury'}.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [
        { role: "user", parts: [{ text: `${systemInstruction}\n\n${userMessage}` }] }
      ]
    });

    const replyText = response.text || "Thank you for reaching out to Royal Gala. Our Senior Event Director will curating your bespoke proposal.";

    return res.json({
      success: true,
      reply: replyText,
    });
  } catch (error: any) {
    console.error("Error in AI Concierge:", error);
    return res.status(500).json({
      success: false,
      error: "Failed to generate AI consultation.",
    });
  }
});

// API Endpoint: Instant AI Event Budget Estimator
app.post("/api/calculate-budget", async (req, res) => {
  try {
    const { eventType, guests, locationTier, decorStyle, cateringTier } = req.body;
    const ai = getGeminiClient();

    const guestNum = parseInt(guests) || 150;

    // Fallback base calculation logic
    let basePerGuestUSD = 120;
    if (cateringTier === "ultra") basePerGuestUSD += 80;
    if (cateringTier === "premium") basePerGuestUSD += 40;
    if (decorStyle === "royal-gold") basePerGuestUSD += 60;
    if (decorStyle === "tropical-avantgarde") basePerGuestUSD += 50;

    const estimatedTotalUSD = guestNum * basePerGuestUSD + 5000;
    const estimatedTotalLKR = Math.round(estimatedTotalUSD * 310);

    if (!ai) {
      return res.json({
        success: true,
        estimatedTotalUSD,
        estimatedTotalLKR,
        breakdown: [
          { category: "Venue & Hospitality", usd: Math.round(estimatedTotalUSD * 0.35), lkr: Math.round(estimatedTotalLKR * 0.35) },
          { category: "Opulent Decor & Lighting", usd: Math.round(estimatedTotalUSD * 0.28), lkr: Math.round(estimatedTotalLKR * 0.28) },
          { category: "Catering & Fine Wines", usd: Math.round(estimatedTotalUSD * 0.20), lkr: Math.round(estimatedTotalLKR * 0.20) },
          { category: "Entertainment & Cultural Artistry", usd: Math.round(estimatedTotalUSD * 0.10), lkr: Math.round(estimatedTotalLKR * 0.10) },
          { category: "Production & Event Coordination", usd: Math.round(estimatedTotalUSD * 0.07), lkr: Math.round(estimatedTotalLKR * 0.07) },
        ],
        aiInsight: `For a ${eventType} with ${guestNum} guests in ${locationTier}, this estimated allocation ensures a royal atmosphere with five-star standard execution across Sri Lanka.`
      });
    }

    const promptText = `Provide a structured JSON budget allocation for a luxury event in Sri Lanka:
Event: ${eventType}
Guests: ${guestNum}
Location Tier: ${locationTier}
Decor Style: ${decorStyle}
Catering Tier: ${cateringTier}

Respond ONLY with valid raw JSON object matching this schema:
{
  "estimatedTotalUSD": number,
  "estimatedTotalLKR": number,
  "breakdown": [
    { "category": "string", "usd": number, "lkr": number }
  ],
  "aiInsight": "string"
}`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [{ role: "user", parts: [{ text: promptText }] }]
    });

    let rawText = response.text?.trim() || "";
    if (rawText.startsWith("```json")) {
      rawText = rawText.replace(/```json/g, "").replace(/```/g, "").trim();
    }

    try {
      const parsed = JSON.parse(rawText);
      return res.json({ success: true, ...parsed });
    } catch {
      return res.json({
        success: true,
        estimatedTotalUSD,
        estimatedTotalLKR,
        breakdown: [
          { category: "Venue & Hospitality", usd: Math.round(estimatedTotalUSD * 0.35), lkr: Math.round(estimatedTotalLKR * 0.35) },
          { category: "Opulent Decor & Floral Artistry", usd: Math.round(estimatedTotalUSD * 0.28), lkr: Math.round(estimatedTotalLKR * 0.28) },
          { category: "Gastronomy & Beverage", usd: Math.round(estimatedTotalUSD * 0.20), lkr: Math.round(estimatedTotalLKR * 0.20) },
          { category: "Sound, Lighting & Cultural Shows", usd: Math.round(estimatedTotalUSD * 0.10), lkr: Math.round(estimatedTotalLKR * 0.10) },
          { category: "Direction & Full Execution", usd: Math.round(estimatedTotalUSD * 0.07), lkr: Math.round(estimatedTotalLKR * 0.07) },
        ],
        aiInsight: `Tailored calculation for ${guestNum} guests with ${decorStyle} theme.`
      });
    }

  } catch (err: any) {
    console.error("Error in budget calculator:", err);
    return res.status(500).json({ success: false, error: "Budget calculation error" });
  }
});

// Serve frontend with Vite middleware or static dist
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Royal Gala Sri Lanka Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
