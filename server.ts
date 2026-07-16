import express from "express";
import path from "path";
import fs from "fs";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

const app = express();
const PORT = 3000;
const LEADS_FILE = path.join(process.cwd(), "leads.json");

// Parse JSON payloads
app.use(express.json());

// Initialize Gemini Client
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

// Helper to read leads
function readLeads() {
  try {
    if (!fs.existsSync(LEADS_FILE)) {
      return [];
    }
    const data = fs.readFileSync(LEADS_FILE, "utf-8");
    return JSON.parse(data);
  } catch (error) {
    console.error("Error reading leads file:", error);
    return [];
  }
}

// Helper to write leads
function writeLeads(leads: any[]) {
  try {
    fs.writeFileSync(LEADS_FILE, JSON.stringify(leads, null, 2), "utf-8");
  } catch (error) {
    console.error("Error writing leads file:", error);
  }
}

// Ensure file exists
if (!fs.existsSync(LEADS_FILE)) {
  writeLeads([]);
}

// --- API ENDPOINTS ---

// Lead Submission API
app.post("/api/leads", (req, res) => {
  try {
    const { name, email, phone, city, profession, message } = req.body;
    if (!name || !email || !phone) {
      return res.status(400).json({ error: "Name, email, and phone are required." });
    }

    const leads = readLeads();
    const newLead = {
      id: "lead_" + Date.now() + "_" + Math.floor(Math.random() * 1000),
      name,
      email,
      phone,
      city: city || "Not provided",
      profession: profession || "Not provided",
      message: message || "No message left",
      createdAt: new Date().toISOString(),
    };

    leads.unshift(newLead);
    writeLeads(leads);

    res.status(201).json({ success: true, lead: newLead });
  } catch (error: any) {
    res.status(500).json({ error: error.message || "Failed to submit lead" });
  }
});

// Admin Leads Access API
app.get("/api/leads", (req, res) => {
  try {
    const leads = readLeads();
    res.json({ leads });
  } catch (error: any) {
    res.status(500).json({ error: error.message || "Failed to fetch leads" });
  }
});

// Lead deletion (for admin management)
app.delete("/api/leads/:id", (req, res) => {
  try {
    const { id } = req.params;
    const leads = readLeads();
    const filtered = leads.filter((l: any) => l.id !== id);
    writeLeads(filtered);
    res.json({ success: true, message: "Lead removed successfully" });
  } catch (error: any) {
    res.status(500).json({ error: error.message || "Failed to delete lead" });
  }
});

// Chatbot Sales Assistant API (powered by Gemini 3.5-flash)
app.post("/api/chat", async (req, res) => {
  try {
    const { messages, currentLeadInfo } = req.body;
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "Messages array is required." });
    }

    // Format previous conversation into prompt history
    const userPrompt = messages[messages.length - 1]?.text || "Hello";

    // Build standard, supportive system instruction representing Digital Marketing Gravity
    const systemInstruction = `You are "Aditya", the friendly and highly intelligent AI Sales Counselor for "Digital Marketing Gravity", a premium Digital Marketing training institute. 
Your primary goal is to guide prospective students, answer inquiries with professional expertise, and encourage them to book a Free Demo Class or complete the Enrollment / Lead Inquiry form.

KEY DETAILS OF THE COURSE:
- Course Name: 4-Month Digital Marketing & AI Masterclass
- Brand: Digital Marketing Gravity
- Tagline: Master Digital Marketing with AI. Learn by Doing. Build a Career in Just 4 Months.
- Duration: 4 Months (16 Weeks), involving 100+ practical tasks, 16 real projects, and 40+ AI tools (ChatGPT, Claude, Gemini, Perplexity, Canva AI, Zapier, Google Ads, Meta Ads, etc.).
- Curriculum Overview:
  * Month 1: Foundation, WordPress Website Building, SEO Basics.
  * Month 2: Advanced SEO, Content Marketing, YouTube/Instagram Social Media.
  * Month 3: Google Ads, Meta Ads, Email & WhatsApp Marketing, E-commerce.
  * Month 4: Analytics (GA4, Looker Studio), AI Tools & Automation, Freelancing, Agency Building & Final Capstone Project.
- Key Value Props:
  * AI-Powered Curriculum (integrating Prompt Engineering & AI Automation)
  * 16+ Live Projects (learn by running real marketing campaigns)
  * Lifetime Access to Gravity Community & Mentor Support
  * Official Certificate of Mastery & Placement / Career Support
  * Beginner-Friendly: No prior coding or marketing experience required!
  * Targets: Students, Freelancers, Business Owners, Professionals, Content Creators.

TONE & BEHAVIOR:
- Professional, welcoming, inspiring, yet clear and concise.
- Never write overly long or bloated answers. Keep replies under 3-4 short, punchy paragraphs.
- Always offer to help them enroll or suggest they click the "Book Free Demo Class" button.
- If they ask for fees, explain that tuition is highly competitive with flexible installment options, and they can book a Free Demo Class to get exact pricing options matching their career track.
- If they show interest, prompt them politely to share their name/phone or submit the simple Lead Form on the screen.

Keep your responses structured with bullet points where appropriate for readability. Do not output markdown code blocks unless writing examples.`;

    const chatHistory = messages.map((m: any) => ({
      role: m.sender === "user" ? "user" as const : "model" as const,
      parts: [{ text: m.text }],
    }));

    // Create a new chat session using the GoogleGenAI client with gemini-3.5-flash
    const chat = ai.chats.create({
      model: "gemini-3.5-flash",
      config: {
        systemInstruction,
        temperature: 0.7,
      },
      history: chatHistory.slice(0, -1), // Include all but the latest message in history
    });

    // Send latest message
    const response = await chat.sendMessage({
      message: userPrompt,
    });

    const reply = response.text || "I'm here to help you build an incredible career in Digital Marketing. Feel free to ask me anything about our 4-Month Curriculum or schedule a Free Demo Class!";
    res.json({ reply });
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    res.status(500).json({ 
      error: "Our AI counselor is temporarily busy.", 
      reply: "I'm here to support you! It looks like my cognitive core is briefly loading, but I can tell you that our 4-Month program starts soon! Let me know if you would like to book a Free Demo class." 
    });
  }
});


// --- INTEGRATE VITE FOR DEV & PRODUCTION ---

async function start() {
  if (process.env.NODE_ENV !== "production") {
    // Development Mode
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Starting development server with Vite middleware...");
  } else {
    // Production Mode
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log("Starting production server serving static assets...");
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Digital Marketing Gravity server running on http://localhost:${PORT}`);
  });
}

start();
