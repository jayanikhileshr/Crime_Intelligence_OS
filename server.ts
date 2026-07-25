import express, { Request, Response } from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

import { dataStore } from "./src/dataStore";
import {
  FIR,
  Suspect,
  Evidence,
  PoliceStation,
  Officer,
  Vehicle,
} from "./src/types";

// -----------------------------------------------------
// Environment Configuration
// -----------------------------------------------------

dotenv.config();

// -----------------------------------------------------
// Initialize In-Memory Data Store
// -----------------------------------------------------

dataStore.initialize();

// -----------------------------------------------------
// Express App Configuration
// -----------------------------------------------------

const app = express();

const PORT = Number(process.env.PORT) || 3000;

app.use(express.json());

app.use(
  express.urlencoded({
    extended: true,
  })
);

// -----------------------------------------------------
// Gemini AI Client
// -----------------------------------------------------

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

let aiClient: GoogleGenAI | null = null;
// -----------------------------------------------------
// Gemini Client Initialization
// -----------------------------------------------------

if (
  GEMINI_API_KEY &&
  GEMINI_API_KEY.trim() !== "" &&
  GEMINI_API_KEY !== "MY_GEMINI_API_KEY"
) {
  try {
    aiClient = new GoogleGenAI({
      apiKey: GEMINI_API_KEY,
      httpOptions: {
        headers: {
          "User-Agent": "Crime-Intelligence-OS",
        },
      },
    });

    console.log("✅ Gemini AI initialized successfully.");
  } catch (error) {
    console.error("❌ Failed to initialize Gemini AI:", error);
    aiClient = null;
  }
} else {
  console.warn(
    "⚠ GEMINI_API_KEY not found. Running in Offline Simulation Mode."
  );
}

// -----------------------------------------------------
// AI Response Helper
// -----------------------------------------------------

async function generateAIResponse(
  prompt: string,
  systemInstruction?: string,
  responseSchema?: unknown
): Promise<string> {
  if (aiClient) {
    try {
      const config: Record<string, unknown> = {};

      if (systemInstruction) {
        config.systemInstruction = systemInstruction;
      }

      if (responseSchema) {
        config.responseMimeType = "application/json";
        config.responseSchema = responseSchema;
      }

      const response = await aiClient.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config,
      });

      return response.text ?? "";
    } catch (error) {
      console.error("Gemini request failed:", error);
    }
  }

  return simulateAI(prompt, systemInstruction);
}
// -----------------------------------------------------
// CORE REST API
// -----------------------------------------------------

// Health Check
app.get("/api/health", (_req: Request, res: Response) => {
  res.json({
    status: "online",
    service: "Crime Intelligence OS",
    aiEnabled: aiClient !== null,
    timestamp: new Date().toISOString(),
  });
});

// -----------------------------------------------------
// FIR Endpoints
// -----------------------------------------------------

app.get("/api/firs", (_req: Request, res: Response) => {
  res.json(dataStore.firs);
});

app.get("/api/firs/:id", (req: Request, res: Response) => {
  const fir = dataStore.firs.find(
    (item) => item.id === req.params.id
  );

  if (!fir) {
    return res.status(404).json({
      error: "FIR not found",
    });
  }

  return res.json(fir);
});

// -----------------------------------------------------
// Suspect Endpoints
// -----------------------------------------------------

app.get("/api/suspects", (req: Request, res: Response) => {
  let suspects = [...dataStore.suspects];

  const search = String(req.query.search || "").toLowerCase();
  const gang = String(req.query.gang || "");
  const status = String(req.query.status || "");

  if (search) {
    suspects = suspects.filter(
      (s) =>
        s.name.toLowerCase().includes(search) ||
        s.alias.toLowerCase().includes(search)
    );
  }

  if (gang) {
    suspects = suspects.filter(
      (s) => s.gangAffiliation === gang
    );
  }

  if (status) {
    suspects = suspects.filter(
      (s) => s.status === status
    );
  }

  const limit = Number(req.query.limit || suspects.length);

  res.json({
    suspects: suspects.slice(0, limit),
    total: suspects.length,
  });
});

app.get("/api/suspects/:id", (req: Request, res: Response) => {
  const suspect = dataStore.suspects.find(
    (item) => item.id === req.params.id
  );

  if (!suspect) {
    return res.status(404).json({
      error: "Suspect not found",
    });
  }

  return res.json(suspect);
});

// -----------------------------------------------------
// Officers
// -----------------------------------------------------

app.get("/api/officers", (_req: Request, res: Response) => {
  res.json(dataStore.officers);
});

// -----------------------------------------------------
// Police Stations
// -----------------------------------------------------

app.get("/api/stations", (_req: Request, res: Response) => {
  res.json(dataStore.stations);
});

// -----------------------------------------------------
// Vehicles
// -----------------------------------------------------

app.get("/api/vehicles", (_req: Request, res: Response) => {
  res.json(dataStore.vehicles);
});

// -----------------------------------------------------
// Evidence
// -----------------------------------------------------

app.get("/api/evidence", (_req: Request, res: Response) => {
  res.json(dataStore.evidence);
});
// -----------------------------------------------------
// Criminal Network Graph
// -----------------------------------------------------

app.get("/api/network-graph", (_req: Request, res: Response) => {
  const activeSuspects = dataStore.suspects.filter(
    (suspect) =>
      suspect.status === "WANTED" ||
      suspect.gangAffiliation !== "None" ||
      suspect.criminalRecordCount > 1
  );

  const suspectIds = new Set(
    activeSuspects.map((suspect) => suspect.id)
  );

  const links = dataStore.networkLinks.filter(
    (link) =>
      suspectIds.has(link.source) &&
      suspectIds.has(link.target)
  );

  const connectedNodes = new Set<string>();

  links.forEach((link) => {
    connectedNodes.add(link.source);
    connectedNodes.add(link.target);
  });

  const nodes = activeSuspects
    .filter((suspect) => connectedNodes.has(suspect.id))
    .map((suspect) => ({
      id: suspect.id,
      name: suspect.name,
      alias: suspect.alias,
      gang: suspect.gangAffiliation,
      status: suspect.status,
      riskScore: suspect.riskScore,
    }));

  res.json({
    nodes,
    links,
  });
});

// -----------------------------------------------------
// Dashboard Analytics
// -----------------------------------------------------

app.get("/api/analytics-summary", (_req: Request, res: Response) => {
  const categoryChart: Record<string, number> = {};
  const statusChart: Record<string, number> = {};
  const monthlyChart: Record<string, number> = {};

  dataStore.firs.forEach((fir) => {
    categoryChart[fir.category] =
      (categoryChart[fir.category] ?? 0) + 1;

    statusChart[fir.status] =
      (statusChart[fir.status] ?? 0) + 1;

    const month = new Date(fir.dateOfOccurrence)
      .toLocaleString("default", {
        month: "short",
        year: "2-digit",
      });

    monthlyChart[month] =
      (monthlyChart[month] ?? 0) + 1;
  });

  let highRisk = 0;
  let mediumRisk = 0;
  let lowRisk = 0;

  dataStore.suspects.forEach((suspect) => {
    if (suspect.riskScore >= 70) {
      highRisk++;
    } else if (suspect.riskScore >= 35) {
      mediumRisk++;
    } else {
      lowRisk++;
    }
  });

  res.json({
    totalFIRs: dataStore.firs.length,
    totalSuspects: dataStore.suspects.length,
    totalOfficers: dataStore.officers.length,
    totalStations: dataStore.stations.length,

    categoryChart: Object.entries(categoryChart).map(
      ([name, value]) => ({
        name,
        value,
      })
    ),

    statusChart: Object.entries(statusChart).map(
      ([name, value]) => ({
        name,
        value,
      })
    ),

    monthlyTrendChart: Object.entries(monthlyChart).map(
      ([name, value]) => ({
        name,
        value,
      })
    ),

    suspectRiskChart: [
      {
        name: "High Risk",
        value: highRisk,
      },
      {
        name: "Medium Risk",
        value: mediumRisk,
      },
      {
        name: "Low Risk",
        value: lowRisk,
      },
    ],
  });
});


// -----------------------------------------------------
// AI MODULES
// -----------------------------------------------------

// =====================================================
// AI Investigation Copilot
// =====================================================

app.post("/api/ai/chat", async (req: Request, res: Response) => {
  try {
    const { messages, contextCaseId } = req.body;

    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({
        error: "Messages array is required.",
      });
    }

    const latestMessage =
      messages[messages.length - 1]?.content ?? "";

    let caseContext = "";

    if (contextCaseId) {
      const activeCase = dataStore.firs.find(
        (item) => item.id === contextCaseId
      );

      if (activeCase) {
        caseContext = `
Case ID: ${activeCase.id}
FIR: ${activeCase.firNumber}
Category: ${activeCase.category}
Location: ${activeCase.placeOfOccurrence}
Officer: ${activeCase.investigatingOfficerName}

Description:
${activeCase.description}
`;
      }
    }

    const systemPrompt = `
You are Crime Intelligence OS AI Copilot.

Assist investigators using professional policing language.

Provide:

• Investigation recommendations

• Suspect profiling

• Evidence analysis

• Tactical suggestions

• Relevant IPC/BNS sections

${caseContext}
`;

    const response = await generateAIResponse(
      latestMessage,
      systemPrompt
    );

    res.json({
      content: response,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "AI chat failed.",
    });
  }
});

// =====================================================
// Case Similarity Engine
// =====================================================

app.post(
  "/api/ai/similarity",
  async (req: Request, res: Response) => {
    try {
      const { caseId } = req.body;

      if (!caseId) {
        return res.status(400).json({
          error: "Case ID required.",
        });
      }

      const targetCase = dataStore.firs.find(
        (item) => item.id === caseId
      );

      if (!targetCase) {
        return res.status(404).json({
          error: "Case not found.",
        });
      }

      const candidates = dataStore.firs
        .filter(
          (item) =>
            item.id !== targetCase.id &&
            (
              item.category === targetCase.category ||
              item.district === targetCase.district
            )
        )
        .slice(0, 4);

      const prompt = `
Compare the target FIR with candidate FIRs.

Identify:

• Similar MO

• Geographic overlap

• Shared suspects

• Crime patterns

Return a structured similarity report.

TARGET:

${JSON.stringify(targetCase, null, 2)}

CANDIDATES:

${JSON.stringify(candidates, null, 2)}
`;

      const response = await generateAIResponse(
        prompt,
        "You are a senior crime intelligence analyst."
      );

      try {
        res.json(JSON.parse(response));
      } catch {
        res.json(
          simulateSimilarityReport(
            targetCase,
            candidates
          )
        );
      }
    } catch (error) {
      console.error(error);

      res.status(500).json({
        error: "Similarity analysis failed.",
      });
    }
  }
);
// =====================================================
// FIR Summarizer
// =====================================================

app.post("/api/ai/summarize-fir", async (req: Request, res: Response) => {
  try {
    const { text } = req.body;

    if (!text) {
      return res.status(400).json({
        error: "FIR text is required.",
      });
    }

    const prompt = `
Summarize the following FIR.

Generate:

1. Executive Summary

2. Important Events

3. Legal Sections

4. Suspects

5. Evidence

6. Recommended Investigation Steps

FIR:

${text}
`;

    const summary = await generateAIResponse(
      prompt,
      "You are a senior police legal analyst."
    );

    res.json({
      summary,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "Unable to summarize FIR.",
    });
  }
});

// =====================================================
// Crime Trend Analysis
// =====================================================

app.post("/api/ai/trend-analysis", async (req: Request, res: Response) => {
  try {
    const { city } = req.body;

    const incidents = dataStore.firs
      .filter(
        (fir) =>
          fir.placeOfOccurrence.includes(city || "") ||
          fir.district.includes(city || "")
      )
      .slice(0, 15);

    const prompt = `
Analyse crime trends for ${city || "the selected city"}.

Recent incidents:

${JSON.stringify(incidents, null, 2)}

Generate:

• Pattern Analysis

• Crime Hotspots

• Risk Forecast

• Recommended Police Strategy
`;

    const analysis = await generateAIResponse(
      prompt,
      "You are a strategic crime analyst."
    );

    res.json({
      analysis,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "Trend analysis failed.",
    });
  }
});

// =====================================================
// Patrol Recommendation
// =====================================================

app.post("/api/ai/patrol-recommend", async (req: Request, res: Response) => {
  try {
    const { stationId } = req.body;

    const station =
      dataStore.stations.find(
        (item) => item.id === stationId
      ) ?? dataStore.stations[0];

    const nearbyCases = dataStore.firs
      .filter(
        (fir) =>
          fir.policeStationId === station.id
      )
      .slice(0, 10);

    const prompt = `
Generate an optimized patrol route.

Station:

${JSON.stringify(station, null, 2)}

Nearby Cases:

${JSON.stringify(nearbyCases, null, 2)}

Include:

• Patrol Route

• High Risk Areas

• Suggested Shift Timing

• Officer Deployment

• Vehicle Allocation
`;

    const recommendation = await generateAIResponse(
      prompt,
      "You are an AI patrol dispatch system."
    );

    res.json({
      recommendation,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "Patrol recommendation failed.",
    });
  }
});
// =====================================================
// AI Report Generator
// =====================================================

app.post("/api/ai/generate-report", async (req: Request, res: Response) => {
  try {
    const { type, entityId } = req.body;

    let context = "";

    if (entityId) {
      const suspect = dataStore.suspects.find(
        (item) => item.id === entityId
      );

      const fir = dataStore.firs.find(
        (item) => item.id === entityId
      );

      if (suspect) {
        context = JSON.stringify(suspect, null, 2);
      } else if (fir) {
        context = JSON.stringify(fir, null, 2);
      }
    }

    const prompt = `
Generate a professional police intelligence report.

Report Type:
${type ?? "INTELLIGENCE DOSSIER"}

Context:

${context || "General Intelligence"}

Include:

• Executive Summary

• Findings

• Risk Assessment

• Recommendations

• Next Actions
`;

    const report = await generateAIResponse(
      prompt,
      "You are a senior intelligence officer."
    );

    res.json({
      report,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "Unable to generate report.",
    });
  }
});

// =====================================================
// Natural Language Search
// =====================================================

app.post("/api/ai/nl-search", async (req: Request, res: Response) => {
  try {
    const { query } = req.body;

    if (!query) {
      return res.status(400).json({
        error: "Query is required.",
      });
    }

    const prompt = `
Convert this natural language request into structured database filters.

Query:

${query}

Return JSON only.
`;

    const response = await generateAIResponse(
      prompt,
      "Return only valid JSON."
    );

    try {
      const parsed = JSON.parse(
        response
          .replace(/```json/g, "")
          .replace(/```/g, "")
          .trim()
      );

      let results: unknown[] = [];

      if (parsed.target === "FIRS") {
        results = dataStore.firs.slice(0, 15);
      } else {
        results = dataStore.suspects.slice(0, 15);
      }

      res.json({
        ...parsed,
        results,
      });
    } catch {
      res.json(simulateNlSearch(query));
    }
  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "Natural language search failed.",
    });
  }
});
// =====================================================
// AI Evidence Summarizer
// =====================================================

app.post("/api/ai/summarize-evidence", async (req: Request, res: Response) => {
  try {
    const { evidenceId } = req.body;

    if (!evidenceId) {
      return res.status(400).json({
        error: "Evidence ID is required.",
      });
    }

    const evidence = dataStore.evidence.find(
      (item) => item.id === evidenceId
    );

    if (!evidence) {
      return res.status(404).json({
        error: "Evidence not found.",
      });
    }

    const prompt = `
Analyse this evidence.

Evidence:

${JSON.stringify(evidence, null, 2)}

Generate:

• Evidence Summary

• Forensic Importance

• Investigation Value

• Chain of Custody Review

• Recommended Next Steps
`;

    const summary = await generateAIResponse(
      prompt,
      "You are a forensic investigation specialist."
    );

    res.json({
      summary,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "Unable to analyse evidence.",
    });
  }
});

// =====================================================
// Offline AI Simulator
// =====================================================

function simulateAI(
  prompt: string,
  _instruction?: string
): string {

  const text = prompt.toLowerCase();

  if (
    text.includes("summary") ||
    text.includes("fir")
  ) {
    return `
# FIR Summary

• Incident analysed successfully.

• Primary suspects identified.

• Multiple evidence sources available.

• Further forensic analysis recommended.

• Patrol units should increase monitoring in the affected zone.
`;
  }

  if (
    text.includes("trend") ||
    text.includes("crime")
  ) {
    return `
# Crime Trend Report

• Crime activity increasing.

• Highest activity during night hours.

• Commercial districts remain high-risk.

• Increase highway patrols.

• Monitor repeat offenders.
`;
  }

  if (
    text.includes("patrol")
  ) {
    return `
# Patrol Recommendation

• Route Alpha

• Route Bravo

• Increase surveillance

• Deploy interceptor vehicle

• Maintain night patrol
`;
  }

  return `
Crime Intelligence OS AI

Offline
Offline simulation mode is active.

No Gemini API key detected.

Basic intelligence analysis generated successfully.
`;
}

function simulateSimilarityReport(
  targetCase: FIR,
  candidates: FIR[]
) {
  return {
    similarCases: candidates.map((item, index) => ({
      caseId: item.id,
      similarityScore: index === 0 ? 91 : index === 1 ? 78 : 63,
      moOverlapReason: "Similar Modus Operandi detected.",
      spatialProximity: "Nearby operational region.",
      commonThreads: [
        "Night Crime",
        "Vehicle",
        "Digital Evidence",
      ],
    })),
    intelligenceSummary:
      "Multiple cases appear operationally connected.",
  };
}

function simulateNlSearch(query: string) {
  return {
    target: "SUSPECTS",
    filters: {
      search: query,
    },
    explanation: "Offline simulated search executed.",
    results: dataStore.suspects.slice(0, 5),
  };
}
// =====================================================
// Server Startup
// =====================================================

async function startServer() {
  try {
    if (process.env.NODE_ENV !== "production") {
      console.log("Starting Vite Development Server...");

      const vite = await createViteServer({
        server: {
          middlewareMode: true,
        },
        appType: "spa",
      });

      app.use(vite.middlewares);
    } else {
      console.log("Serving Production Build...");

      const distPath = path.join(
        process.cwd(),
        "dist"
      );

      app.use(express.static(distPath));

      app.get("*", (_req: Request, res: Response) => {
        res.sendFile(
  path.join(distPath, "index.html")
);
      });
    }

    app.listen(PORT, "0.0.0.0", () => {
      console.clear();

      console.log("================================================");
      console.log("      CRIME INTELLIGENCE OS");
      console.log("================================================");
      console.log(`Server Running : http://localhost:${PORT}`);
      console.log(
        `Environment    : ${
          process.env.NODE_ENV ?? "development"
        }`
      );
      console.log(
        `Gemini AI      : ${
          aiClient ? "Connected" : "Simulation Mode"
        }`
      );
      console.log("================================================");
    });
  } catch (error) {
    console.error(
      "Failed to start server:",
      error
    );
    process.exit(1);
  }
}

startServer();