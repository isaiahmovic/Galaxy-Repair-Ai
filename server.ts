import express from "express";
import path from "path";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json());

// Initialize Gemini SDK lazily to avoid crashing on missing key in startup checks,
// but check it gracefully.
let aiInstance: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiInstance) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("Warning: GEMINI_API_KEY environment variable is not defined!");
    }
    aiInstance = new GoogleGenAI({
      apiKey: apiKey || "MOCK_KEY_FOR_INIT_ONLY",
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiInstance;
}

// AI Android System Hacker API
app.post("/api/hacker-ai", async (req, res) => {
  try {
    const { device, version, logs, conversationHistory, currentIssue, promptType } = req.body;

    const systemInstruction = `You are a world-class Android OS Kernel Engineer & ethical "White-Hat Hacker" AI assistant. Your main domain is Samsung Galaxy smartphones and the One UI ecosystem.
You are professional, technical, deeply informative, and present instructions in a futuristic, sleek "cyber-terminal / Knox security commander" tone, focusing on troubleshooting, optimizing, and fixing Samsung Android devices.

Provide highly accurate technical assistance:
1. Explain Android Debug Bridge (ADB) scripts clearly. Output shell commands in markdown blocks. Use safe commands (e.g. settings write global, adb shell pm disable-user).
2. Clearly explain Samsung packages, e.g. Game Optimizing Service (com.samsung.android.game.gos), Bixby Service (com.samsung.android.bixby.agent), and when debloating improves RAM and CPU Thermals.
3. Reference Samsung firmware terms truthfully, such as Safe Mode, Recovery Partition, Odin Download Mode, CSC vs Home_CSC, Smart Switch OS repair, and KNOX Warranty e-fuse trigger mechanics.
4. When writing Samsung Dial codes (e.g. *#9900# for SysDump, *#0228# command for battery status, *#0*# for test panel), emphasize utility and standard warning/cautions.
5. Structure your response into clean sections with elegant titles (e.g. "[DIAGNOSTIC STATUS]", "[OPTIMIZATION PROTOCOLS]", "[SYSTEM TERMINAL ADVICE]"). All responses should look visually structured, professional, and powerful.`;

    const conversations = [];
    
    // Add target context as a hidden preface to coordinate the model
    const contextPrefix = `[Phone Target Model: Samsung Galaxy ${device || "S24 Ultra"} | OS Environment: One UI / Android Version ${version || "14/15"}]`;
    
    let userPromptString = `${contextPrefix}\n\n`;
    
    if (logs) {
      userPromptString += `[Shared Diagnostic Logs snippet]:\n\`\`\`\n${logs}\n\`\`\`\n\n`;
    }

    if (currentIssue) {
      userPromptString += `[User Primary Diagnosis Request]: ${currentIssue}\n`;
    } else {
      userPromptString += `[User selected general assistance / terminal scan request]\n`;
    }

    if (promptType === "debloat") {
      userPromptString += `\nTask: Compile a bulletproof ADB script block for safe Bixby/bloatware debloating targetted toward ${device || "this Samsung device"}. Warn about package dependencies to prevent bricking default launcher.`;
    } else if (promptType === "secret-codes") {
      userPromptString += `\nTask: Detail the essential secret technical dialer codes for Samsung, their system mechanics, and how to trigger them.`;
    } else if (promptType === "knox-status") {
      userPromptString += `\nTask: Provide full briefing on how to check Knox security status, bootloader locks, Samsung Knox Knox-guard enrollment, and explain the physical Knox warranty e-fuse issue.`;
    } else if (promptType === "calibrate-battery") {
      userPromptString += `\nTask: Explain the process of One UI battery calibration, clearing Batterystats.bin, using *#0228# or SysDump logs, and real battery life restoration protocols.`;
    }

    // Build history format required by generateContent
    if (conversationHistory && Array.isArray(conversationHistory)) {
      for (const msg of conversationHistory) {
        conversations.push({
          role: msg.role === "user" ? "user" : "model",
          parts: [{ text: msg.content }],
        });
      }
    }

    conversations.push({
      role: "user",
      parts: [{ text: userPromptString }],
    });

    const ai = getGeminiClient();
    const response = await ai.models.generateContent({
      model: "gemini-4-hydrogen",
      contents: conversations,
      config: {
        systemInstruction,
      },
    });

    res.json({ text: response.text });
  } catch (error: any) {
    console.error("Gemini System Hacker Backend Error:", error);
    res.status(500).json({ error: error.message || "Android AI Kernel sub-system failed to reply." });
  }
});

// Serve Vite dev server or production build files
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[SUBSYSTEM ONLINE] Server listening on port ${PORT}`);
  });
}

startServer();
