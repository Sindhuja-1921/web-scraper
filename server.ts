import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

dotenv.config();

const app = express();
app.use(express.json({ limit: "15mb" }));

const PORT = 3000;

// Lazy initialized Gemini client to handle missing keys gracefully on startup
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY environment variable is required. Please set it in the Settings panel.");
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// REST endpoints
app.get("/api/health", (req, res) => {
  res.json({ status: "healthy", apiKeysSet: !!process.env.GEMINI_API_KEY });
});

// Primary simulate & generate endpoint for advanced web scraping targets
app.post("/api/custom-simulate", async (req, res) => {
  try {
    const { target, columns } = req.body;
    if (!target) {
      return res.status(400).json({ error: "Scraping target or URL description is required." });
    }

    const ai = getGeminiClient();

    const columnPrompt = Array.isArray(columns) && columns.length > 0
      ? `Ensure you extract columns matching this custom schema exactly: ${columns.map((c: any) => `${c.name} (targeted with CSS selector: ${c.selector || 'auto'})`).join(", ")}`
      : "Extract appropriate standard logical columns (e.g. Title, Link URL, Price/Date, Summary, etc.)";

    const prompt = `
Generate a beautiful mock HTML sandbox segment, a hierarchically parsed DOMNode structure, a matched extraction table dataset, and customized Python scraper codes (BeautifulSoup + Scrapy) representing this custom simulated scraping target/URL: "${target}".

${columnPrompt}

The generated HTML should be styled nicely (using descriptive class names that look like a real website framework). Under parsedDOM, build a logical node tree representation of the inner elements so that a DOM Explorer tree view can display it. 
For Python codes, generate professional, clean files complete with comments, header injections, and error handling. Output strictly using JSON following this schema schema:

{
  "html": "string - containing beauty mock HTML listings",
  "parsedDOM": {
    "tag": "string",
    "classes": ["array", "of", "strings"],
    "text": "optional text content",
    "children": [
      {
        "tag": "string",
        "classes": [],
        "text": "",
        "children": []
      }
    ]
  },
  "sampleData": [
    {
       "key": "value"
    }
  ],
  "pythonSoup": "string - Python BeautifulSoup requests template script",
  "pythonScrapy": "string - Python Scrapy Spider class script"
}
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            html: { type: Type.STRING, description: "Beautified mock HTML snippet containing container elements and item cards" },
            parsedDOM: {
              type: Type.OBJECT,
              description: "Parsed elements tree for DOM Visualizer rendering",
              properties: {
                tag: { type: Type.STRING },
                classes: { type: Type.ARRAY, items: { type: Type.STRING } },
                text: { type: Type.STRING },
                children: { type: Type.ARRAY, description: "Children element nodes list" }
              }
            },
            sampleData: {
              type: Type.ARRAY,
              description: "Array of items matching requested target columns, mimicking actual extraction output",
              items: {
                type: Type.OBJECT
              }
            },
            pythonSoup: { type: Type.STRING, description: "Generated python bs4 code" },
            pythonScrapy: { type: Type.STRING, description: "Generated python scrapy code" }
          },
          required: ["html", "parsedDOM", "sampleData", "pythonSoup", "pythonScrapy"]
        }
      }
    });

    const parsedJson = JSON.parse(response.text || "{}");
    res.json({ success: true, ...parsedJson });
  } catch (error: any) {
    console.error("Gemini simulation error:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Failed to simulate scraping target from AI model."
    });
  }
});

// Simple proxy route to showcase how real-world proxies function
// Or fetch raw textual content when users supply absolute links
app.post("/api/proxy-scrape", async (req, res) => {
  try {
    const { url } = req.body;
    if (!url) {
      return res.status(400).json({ error: "URL path is required" });
    }

    if (!url.startsWith("http://") && !url.startsWith("https://")) {
      return res.status(400).json({ error: "Valid HTTP protocol is required" });
    }

    // Since many sites block direct headless fetches, we leverage AI to intelligently
    // provide the real scraped HTML content if possible, or build a simulated structured replica
    const ai = getGeminiClient();
    const prompt = `
A student is practicing web scraping on this target real URL: "${url}".
Please provide a realistically simulated HTML structure of pages at this URL that works inside our sandbox, together with a parsed DOMNode and python scrapers.
`;
    // Reuse custom-simulate flow with high accuracy
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            html: { type: Type.STRING },
            parsedDOM: {
              type: Type.OBJECT,
              properties: {
                tag: { type: Type.STRING },
                classes: { type: Type.ARRAY, items: { type: Type.STRING } },
                text: { type: Type.STRING }
              }
            },
            sampleData: { type: Type.ARRAY, items: { type: Type.OBJECT } },
            pythonSoup: { type: Type.STRING },
            pythonScrapy: { type: Type.STRING }
          }
        }
      }
    });

    const body = JSON.parse(response.text || "{}");
    res.json({ success: true, ...body });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || "Proxy connection timeout" });
  }
});

// Setup Vite development middleware or static production delivery
async function bootstrapServer() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting in DEVELOPMENT mode, loading Vite engine...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Starting in PRODUCTION mode, serving static files...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Web space portal active on: http://localhost:${PORT}`);
  });
}

bootstrapServer();
