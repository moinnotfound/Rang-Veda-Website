import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-loaded Gemini AI client to prevent crash on startup if key is missing
let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY environment variable is required. Please add it via Secrets configuration.");
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// AI Scent & Ritual Alchemist Route
app.post("/api/alchemist", async (req, res) => {
  const { mood, scentPref, skinRitual } = req.body;

  try {
    const ai = getGeminiClient();
    
    const prompt = `
      You are the Master Scent Alchemist and Vedic Wellness Guide for "Rang & Veda", an elite Indian luxury personal care brand that fuses rich Desi maximalism (heritage craft, jewel tones, temple rituals) with the disciplined, poetic restraint of luxury houses like Aesop and Officine Universelle Buly.
      
      Formulate a personalized self-care ritual based on the user's choices:
      - Occasion/Mood: ${mood || "Daily devotion & cleansing"}
      - Preferred Scent Family: ${scentPref || "Sandalwood & Vetiver"}
      - Skin & Sensory Goal: ${skinRitual || "Deep calming and spiritual renewal"}

      Recommend a tailored combination of products from our core four:
      - soap (Sandalwood Vetiver Soap)
      - candle (Jasmine Rose Candle)
      - toothpaste (Neem & Saffron Toothpaste)
      - toothbrush (Marigold Cedar Toothbrush)

      Provide:
      1. A custom, poetic, Sanskrit or Hindi-infused title for the ritual (e.g., "The Sandalwood Samadhi Ritual", "The Dawn Devotion of Varanasi", "The Saffron & Marigold Snana").
      2. A sensory description of the ritual in elegant, evocative prose (similar to Aesop's essay-style product stories). Describe how the scents interact, the warmth of the flame, and the spiritual purification of the bath.
      3. A step-by-step sequence of performing this ritual (3-5 detailed steps).
      4. A curation of 1 to 3 recommended product IDs ('soap', 'candle', 'toothpaste', 'toothbrush') that make up this bundle.
      5. A short, inspiring quote or piece of ancient Vedic wisdom regarding self-care, botanical therapy, or ritual mindfulness.

      Return the response in JSON format matching the schema.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "You write elegant, poetic, luxury copy in the voice of an elite wellness house. Blend heritage Indian lore, deep botanical notes, and slow-living aesthetic instructions.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: {
              type: Type.STRING,
              description: "The poetic title of the personalized ritual."
            },
            description: {
              type: Type.STRING,
              description: "An evocative, luxury-prose description detailing the olfactory and spiritual synergy."
            },
            stepByStep: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "3 to 5 precise, elegant steps to conduct the ritual."
            },
            recommendedBundle: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Array of product keys included in the bundle: 'soap', 'candle', 'toothpaste', 'toothbrush'."
            },
            vedicWisdom: {
              type: Type.STRING,
              description: "A beautiful, memorable Vedic wellness insight or herbal proverb."
            }
          },
          required: ["title", "description", "stepByStep", "recommendedBundle", "vedicWisdom"]
        }
      }
    });

    const resultText = response.text;
    if (!resultText) {
      throw new Error("No response returned from the Scent Alchemist.");
    }

    const data = JSON.parse(resultText);
    res.json(data);
  } catch (error: any) {
    console.error("Alchemist API Error:", error);
    // Return a beautiful graceful mock response if the API key is missing or failed
    if (error.message && error.message.includes("GEMINI_API_KEY")) {
      res.status(500).json({
        error: "API_KEY_MISSING",
        message: "Gemini API key is not configured yet. Enjoy our beautifully curated default rituals below!",
        title: "The Shanti Sandalwood Snana",
        description: "An ancient dawn bath purification ritual. As the morning light filters through Varanasi's ancient jaali screens, cold-pressed Himalayan Sandalwood and grounding Khus (Vetiver) soothe the skin, while a slow-burning Jasmine candle invokes the festival devotion of a temple courtyard. Ideal for modern restoration.",
        stepByStep: [
          "Light the Jasmine Rose candle in your sacred bathing space, pausing to align your breath with the rising flicker.",
          "Cleanse your skin with the Sandalwood Vetiver soap block under warm flowing water, focusing on the earthy, grounding aroma.",
          "Rejuvenate your breath with the Saffron and Neem toothpaste, noting the spicy marigold aura.",
          "Sit in silent meditation for three minutes, breathing in the lingering sandalwood wood-smoke and floral absolute."
        ],
        recommendedBundle: ["soap", "candle"],
        vedicWisdom: "Ayurveda teaches that self-care is not a vanity, but a daily worship of the temple that houses the soul (snana - the purificatory bath)."
      });
    } else {
      res.status(500).json({
        error: "SERVER_ERROR",
        message: error.message || "Something went wrong in the Scent Alchemist laboratory.",
        title: "The Shanti Sandalwood Snana",
        description: "An ancient dawn bath purification ritual. As the morning light filters through Varanasi's ancient jaali screens, cold-pressed Himalayan Sandalwood and grounding Khus (Vetiver) soothe the skin, while a slow-burning Jasmine candle invokes the festival devotion of a temple courtyard. Ideal for modern restoration.",
        stepByStep: [
          "Light the Jasmine Rose candle in your sacred bathing space, pausing to align your breath with the rising flicker.",
          "Cleanse your skin with the Sandalwood Vetiver soap block under warm flowing water, focusing on the earthy, grounding aroma.",
          "Rejuvenate your breath with the Saffron and Neem toothpaste, noting the spicy marigold aura.",
          "Sit in silent meditation for three minutes, breathing in the lingering sandalwood wood-smoke and floral absolute."
        ],
        recommendedBundle: ["soap", "candle"],
        vedicWisdom: "Ayurveda teaches that self-care is not a vanity, but a daily worship of the temple that houses the soul (snana - the purificatory bath)."
      });
    }
  }
});

// App health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", brand: "Rang & Veda", time: new Date() });
});

async function startServer() {
  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting full-stack server in DEVELOPMENT mode...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Starting full-stack server in PRODUCTION mode...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Express server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
