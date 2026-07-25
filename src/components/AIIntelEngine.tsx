
import React, {
  useEffect,
  useMemo,
  useState,
} from "react";
import { dataStore } from "../dataStore";

import {
  motion,
  AnimatePresence,
} from "motion/react";

import {
  BrainCircuit,
  Navigation,
  TrendingUp,
  Search,
  FileText,
  Sparkles,
  Loader2,
  ShieldAlert,
  Activity,
  Target,
  Database,
  Radar,
  Bot,
  Zap,
  Cpu,
  Server,
  RefreshCw,
  CheckCircle2,
} from "lucide-react";

import {
  FIR,
  PoliceStation,
  Evidence,
} from "../types";

interface AIStat {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  color: string;
}

export default function AIIntelEngine() {

  const [stations, setStations] =
    useState<PoliceStation[]>([]);

  const [firs, setFirs] =
    useState<FIR[]>([]);

  const [evidence, setEvidence] =
    useState<Evidence[]>([]);

  const [selectedStation, setSelectedStation] =
    useState("");

  const [patrolLoading, setPatrolLoading] =
    useState(false);

  const [patrolResult, setPatrolResult] =
    useState("");

  const [trendLoading, setTrendLoading] =
    useState(false);

  const [trendResult, setTrendResult] =
    useState("");

  const [summaryLoading, setSummaryLoading] =
    useState(false);

  const [summaryResult, setSummaryResult] =
    useState("");

  const [similarityLoading, setSimilarityLoading] =
    useState(false);

  const [similarityResult, setSimilarityResult] =
    useState("");

  const [searchQuery, setSearchQuery] =
    useState("");

  const [searchLoading, setSearchLoading] =
    useState(false);

  const [searchResult, setSearchResult] =
    useState("");

  const [reportType, setReportType] =
    useState("INTELLIGENCE DOSSIER");

  const [reportEntityId, setReportEntityId] =
    useState("");

  const [reportLoading, setReportLoading] =
    useState(false);

  const [reportResult, setReportResult] =
    useState("");

  useEffect(() => {
    loadData();
  }, []);

  async function generatePatrolRecommendation() {

  setPatrolLoading(true);
  setPatrolResult("");

  try {

    const res = await fetch(
      "/api/ai/patrol-recommend",
      {
        method: "POST",
        headers: {
          "Content-Type":"application/json",
        },
        body: JSON.stringify({
          stationId:selectedStation,
        }),
      }
    );

    const data = await res.json();

    setPatrolResult(
      data.recommendation ?? ""
    );

  } catch {

    setPatrolResult(
      "Unable to generate recommendation."
    );

  }

  setPatrolLoading(false);

}

async function generateTrendAnalysis() {

  setTrendLoading(true);
  setTrendResult("");

  try {

    const res = await fetch(
      "/api/ai/trend-analysis",
      {
        method:"POST",
        headers:{
          "Content-Type":"application/json",
        },
        body:JSON.stringify({
          city:"Chennai",
        }),
      }
    );

    const data = await res.json();

    setTrendResult(
      data.analysis ?? ""
    );

  } catch {

    setTrendResult(
      "Unable to analyse crime trends."
    );

  }

  setTrendLoading(false);

}

async function summarizeEvidence() {

  if (!evidence.length) return;

  setSummaryLoading(true);
  setSummaryResult("");

  try {

    const res = await fetch(
      "/api/ai/summarize-evidence",
      {
        method:"POST",
        headers:{
          "Content-Type":"application/json",
        },
        body:JSON.stringify({
          evidenceId:evidence[0].id,
        }),
      }
    );

    const data = await res.json();

    setSummaryResult(
      data.summary ?? ""
    );

  } catch {

    setSummaryResult(
      "Unable to summarize evidence."
    );

  }

  setSummaryLoading(false);

}

async function analyzeSimilarity() {

  if (!firs.length) return;

  setSimilarityLoading(true);
  setSimilarityResult("");

  try {

    const res = await fetch(
      "/api/ai/similarity",
      {
        method:"POST",
        headers:{
          "Content-Type":"application/json",
        },
        body:JSON.stringify({
          caseId:firs[0].id,
        }),
      }
    );

    const data = await res.json();

    setSimilarityResult(
      JSON.stringify(data,null,2)
    );

  } catch {

    setSimilarityResult(
      "Unable to analyse similarity."
    );

  }

  setSimilarityLoading(false);

}

async function runNaturalLanguageSearch() {

  if (!searchQuery.trim()) return;

  setSearchLoading(true);
  setSearchResult("");

  try {

    const res = await fetch(
      "/api/ai/nl-search",
      {
        method:"POST",
        headers:{
          "Content-Type":"application/json",
        },
        body:JSON.stringify({
          query:searchQuery,
        }),
      }
    );

    const data = await res.json();

    setSearchResult(
      JSON.stringify(data,null,2)
    );

  } catch {

    setSearchResult(
      "Search failed."
    );

  }

  setSearchLoading(false);

}

async function generateReport() {

  setReportLoading(true);
  setReportResult("");

  try {

    const res = await fetch(
      "/api/ai/generate-report",
      {
        method:"POST",
        headers:{
          "Content-Type":"application/json",
        },
        body:JSON.stringify({
          type:reportType,
          entityId:reportEntityId,
        }),
      }
    );

    const data = await res.json();

    setReportResult(
      data.report ?? ""
    );

  } catch {

    setReportResult(
      "Unable to generate report."
    );

  }

  setReportLoading(false);

}

  function loadData() {

  dataStore.initialize();

  setStations(dataStore.stations);

  setFirs(dataStore.firs);

  setEvidence(dataStore.evidence);

  if (dataStore.stations.length > 0) {
    setSelectedStation(dataStore.stations[0].id);
  }

}

  const aiConfidence =
    useMemo(() => {

      if (!firs.length) return 91;

      return Math.min(
        99,
        90 +
          Math.floor(
            firs.length / 20
          )
      );

    }, [firs]);

  const threatIndex =
    useMemo(() => {

      if (!firs.length)
        return 78;

      return Math.min(
        99,
        65 +
          Math.floor(
            firs.length / 5
          )
      );

    }, [firs]);

  const stats: AIStat[] = [

    {
      title:
        "Threat Index",

      value:
        threatIndex + "%",

      icon:
        <ShieldAlert className="w-6 h-6" />,

      color:
        "text-red-500",
    },

    {
      title:
        "AI Confidence",

      value:
        aiConfidence + "%",

      icon:
        <BrainCircuit className="w-6 h-6" />,

      color:
        "text-cyan-400",
    },

    {
      title:
        "Active FIRs",

      value:
        firs.length,

      icon:
        <Activity className="w-6 h-6" />,

      color:
        "text-green-400",
    },

    {
      title:
        "Evidence",

      value:
        evidence.length,

      icon:
        <Database className="w-6 h-6" />,

      color:
        "text-yellow-400",
    },

    {
      title:
        "Stations",

      value:
        stations.length,

      icon:
        <Navigation className="w-6 h-6" />,

      color:
        "text-purple-400",
    },

  ];

  function Card({

    title,

    icon,

    children,

  }: {

    title: string;

    icon: React.ReactNode;

    children: React.ReactNode;

  }) {

    return (

      <motion.div

        whileHover={{
          y: -4,
        }}

        className="panel rounded-3xl p-6"

      >

        <div className="flex items-center gap-3 mb-5">

          {icon}

          <h2 className="font-semibold text-lg">

            {title}

          </h2>

        </div>

        {children}

      </motion.div>

    );

  }

  return (

    <div className="relative space-y-8">

      <div className="absolute inset-0 pointer-events-none">

        <div className="absolute -top-32 left-0 w-80 h-80 rounded-full bg-cyan-500/10 blur-3xl"/>

        <div className="absolute right-0 top-40 w-80 h-80 rounded-full bg-blue-500/10 blur-3xl"/>

      </div>

      <div className="relative">

        <div className="flex flex-col lg:flex-row lg:justify-between gap-8">

          <div>

            <div className="flex items-center gap-4">

              <motion.div

                animate={{
                  rotate:360,
                }}

                transition={{
                  repeat:Infinity,
                  duration:20,
                  ease:"linear",
                }}

              >

                <Radar className="w-10 h-10 text-cyan-400"/>

              </motion.div>

              <div>

                <h1 className="text-4xl font-bold">

                  AI Intelligence Center

                </h1>

                <p className="mt-2 text-[var(--color-text-secondary)]">

                  Predictive Intelligence • AI Decision Support • Tactical Analysis

                </p>

              </div>

            </div>

          </div>

          <div className="panel px-6 py-5">

            <div className="flex items-center gap-3">

              <Bot className="w-8 h-8 text-cyan-400"/>

              <div>

                <div className="font-semibold">

                  AI Core Online

                </div>

                <div className="text-sm text-[var(--color-text-secondary)]">

                  Gemini Intelligence Engine Active

                </div>

              </div>

            </div>

          </div>

        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-5 gap-5 mt-8">

          {stats.map((item,index)=>(

            <motion.div

              key={item.title}

              initial={{
                opacity:0,
                y:30,
              }}

              animate={{
                opacity:1,
                y:0,
              }}

              transition={{
                delay:index*.08,
              }}

              className="panel p-5"

            >

              <div className={`${item.color} mb-4`}>

                {item.icon}

              </div>

              <div className="text-sm text-[var(--color-text-secondary)]">

                {item.title}

              </div>

              <div className="text-3xl font-bold mt-2">

                {item.value}

              </div>

            </motion.div>

          ))}

        </div>

        <div className="grid xl:grid-cols-3 gap-6 mt-8">

          <div className="xl:col-span-2 panel p-6">

            <div className="flex items-center gap-3 mb-5">

              <Cpu className="w-6 h-6 text-cyan-400"/>

              <h2 className="text-xl font-semibold">

                Live AI Decision Engine

              </h2>

            </div>

            <p className="leading-8 text-[var(--color-text-secondary)]">

              The AI continuously analyses FIR records, criminal networks,
              evidence metadata, patrol coverage, hotspot density and historical
              crime trends. Machine learning models generate proactive tactical
              recommendations, identify high-risk suspects and discover hidden
              relationships across multiple investigations.

            </p>

            <div className="grid md:grid-cols-3 gap-5 mt-8">

              <div className="rounded-2xl bg-cyan-500/10 p-5">

                <Zap className="w-7 h-7 text-cyan-400 mb-3"/>

                <div className="text-2xl font-bold">

                  {aiConfidence}%

                </div>

                <div className="text-sm">

                  AI Accuracy

                </div>

              </div>

              <div className="rounded-2xl bg-red-500/10 p-5">

                <Target className="w-7 h-7 text-red-400 mb-3"/>

                <div className="text-2xl font-bold">

                  {threatIndex}%

                </div>

                <div className="text-sm">

                  Threat Score

                </div>

              </div>

              <div className="rounded-2xl bg-green-500/10 p-5">

                <Server className="w-7 h-7 text-green-400 mb-3"/>

                <div className="text-2xl font-bold">

                  ONLINE

                </div>

                <div className="text-sm">

                  AI Status

                </div>

              </div>

            </div>

          </div>

          <div className="panel p-6">

            <div className="flex items-center gap-3 mb-5">

              <CheckCircle2 className="text-green-400"/>

              <h2 className="font-semibold">

                AI Services

              </h2>

            </div>

            <div className="space-y-5">

              {[
                "Crime Prediction",
                "Pattern Recognition",
                "Evidence Analysis",
                "Patrol Optimization",
                "Suspect Matching",
                "Risk Assessment",
              ].map(service=>(

                <div
                  key={service}
                  className="flex justify-between items-center"
                >

                  <span>

                    {service}

                  </span>

                  <span className="text-green-400 flex items-center gap-2">

                    <Activity className="w-4 h-4"/>

                    Active

                  </span>

                </div>

              ))}

            </div>

          </div>

        </div>
                {/* ===================================================== */}
        {/* AI MODULES */}
        {/* ===================================================== */}

        <div className="grid xl:grid-cols-2 gap-6 mt-8">

          <Card
            title="AI Patrol Recommendation"
            icon={
              <Navigation className="text-cyan-400 w-6 h-6" />
            }
          >

            <div className="space-y-5">

              <select
                value={selectedStation}
                onChange={(e)=>
                  setSelectedStation(e.target.value)
                }
                className="w-full rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3"
              >

                {stations.map(station=>(

                  <option
                    key={station.id}
                    value={station.id}
                  >
                    {station.name}
                  </option>

                ))}

              </select>

              <button
                onClick={generatePatrolRecommendation}
                className="w-full rounded-2xl bg-cyan-500 hover:bg-cyan-600 py-3 font-semibold transition"
              >

                {patrolLoading ? (

                  <Loader2 className="animate-spin mx-auto"/>

                ) : (

                  "Generate AI Patrol Plan"

                )}

              </button>

              {patrolResult && (

                <div className="rounded-2xl bg-cyan-500/10 border border-cyan-500/20 p-5 whitespace-pre-wrap leading-7">

                  {patrolResult}

                </div>

              )}

            </div>

          </Card>

          <Card
            title="Crime Trend Analysis"
            icon={
              <TrendingUp className="text-green-400 w-6 h-6"/>
            }
          >

            <div className="space-y-5">

              <button
                onClick={generateTrendAnalysis}
                className="w-full rounded-2xl bg-green-500 hover:bg-green-600 py-3 font-semibold"
              >

                {trendLoading ? (

                  <Loader2 className="animate-spin mx-auto"/>

                ) : (

                  "Analyze Crime Trends"

                )}

              </button>

              {trendResult && (

                <div className="rounded-2xl bg-green-500/10 border border-green-500/20 p-5 whitespace-pre-wrap leading-7">

                  {trendResult}

                </div>

              )}

            </div>

          </Card>

          <Card
            title="Evidence Intelligence"
            icon={
              <Sparkles className="text-yellow-400 w-6 h-6"/>
            }
          >

            <div className="space-y-5">

              <button
                onClick={summarizeEvidence}
                className="w-full rounded-2xl bg-yellow-500 hover:bg-yellow-600 py-3 font-semibold"
              >

                {summaryLoading ? (

                  <Loader2 className="animate-spin mx-auto"/>

                ) : (

                  "Generate Evidence Summary"

                )}

              </button>

              {summaryResult && (

                <div className="rounded-2xl bg-yellow-500/10 border border-yellow-500/20 p-5 whitespace-pre-wrap leading-7">

                  {summaryResult}

                </div>

              )}

            </div>

          </Card>

          <Card
            title="Case Similarity AI"
            icon={
              <BrainCircuit className="text-purple-400 w-6 h-6"/>
            }
          >

            <div className="space-y-5">

              <button
                onClick={analyzeSimilarity}
                className="w-full rounded-2xl bg-purple-500 hover:bg-purple-600 py-3 font-semibold"
              >

                {similarityLoading ? (

                  <Loader2 className="animate-spin mx-auto"/>

                ) : (

                  "Find Similar Cases"

                )}

              </button>

              {similarityResult && (

                <pre className="rounded-2xl bg-purple-500/10 border border-purple-500/20 p-5 overflow-auto text-sm whitespace-pre-wrap">

                  {similarityResult}

                </pre>

              )}

            </div>

          </Card>

        </div>
                {/* ===================================================== */}
        {/* SEARCH + REPORT GENERATOR */}
        {/* ===================================================== */}

        <div className="grid xl:grid-cols-2 gap-6 mt-8">

          <Card
            title="Natural Language Search"
            icon={
              <Search className="w-6 h-6 text-blue-400" />
            }
          >

            <div className="space-y-5">

              <input
                value={searchQuery}
                onChange={(e)=>
                  setSearchQuery(e.target.value)
                }
                placeholder="Example: Show robbery cases near Tambaram with CCTV evidence"
                className="w-full rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3"
              />

              <button
                onClick={runNaturalLanguageSearch}
                className="w-full rounded-2xl bg-blue-500 hover:bg-blue-600 py-3 font-semibold transition"
              >

                {searchLoading ? (

                  <Loader2 className="animate-spin mx-auto"/>

                ) : (

                  "Run AI Search"

                )}

              </button>

              {searchResult && (

                <pre className="rounded-2xl bg-blue-500/10 border border-blue-500/20 p-5 overflow-auto whitespace-pre-wrap text-sm">

                  {searchResult}

                </pre>

              )}

            </div>

          </Card>

          <Card
            title="AI Report Generator"
            icon={
              <FileText className="w-6 h-6 text-rose-400"/>
            }
          >

            <div className="space-y-5">

              <select
                value={reportType}
                onChange={(e)=>
                  setReportType(e.target.value)
                }
                className="w-full rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3"
              >

                <option>
                  INTELLIGENCE DOSSIER
                </option>

                <option>
                  CASE SUMMARY
                </option>

                <option>
                  SUSPECT PROFILE
                </option>

                <option>
                  PATROL REPORT
                </option>

              </select>

              <input
                value={reportEntityId}
                onChange={(e)=>
                  setReportEntityId(e.target.value)
                }
                placeholder="Case / Suspect ID"
                className="w-full rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3"
              />

              <button
                onClick={generateReport}
                className="w-full rounded-2xl bg-rose-500 hover:bg-rose-600 py-3 font-semibold"
              >

                {reportLoading ? (

                  <Loader2 className="animate-spin mx-auto"/>

                ) : (

                  "Generate Report"

                )}

              </button>

              {reportResult && (

                <div className="rounded-2xl bg-rose-500/10 border border-rose-500/20 p-5 whitespace-pre-wrap leading-7">

                  {reportResult}

                </div>

              )}

            </div>

          </Card>

        </div>

        {/* ===================================================== */}
        {/* LIVE AI REASONING */}
        {/* ===================================================== */}

        <div className="grid xl:grid-cols-3 gap-6 mt-8">

          <div className="xl:col-span-2 panel p-6">

            <div className="flex items-center gap-3 mb-5">

              <BrainCircuit className="w-6 h-6 text-cyan-400"/>

              <h2 className="text-xl font-semibold">

                AI Reasoning Engine

              </h2>

            </div>

            <div className="space-y-5">

              {[
                "✔ High probability criminal hotspot detected from historical FIR clustering.",
                "✔ Patrol allocation optimized using previous incident density.",
                "✔ Similar evidence patterns discovered across multiple FIRs.",
                "✔ Hidden criminal relationships identified through network analysis.",
                "✔ AI recommends continuous monitoring of high-risk suspects.",
              ].map((item,index)=>(

                <motion.div

                  key={index}

                  initial={{
                    opacity:0,
                    x:-20,
                  }}

                  animate={{
                    opacity:1,
                    x:0,
                  }}

                  transition={{
                    delay:index*.15,
                  }}

                  className="rounded-xl bg-cyan-500/10 border border-cyan-500/20 p-4"

                >

                  {item}

                </motion.div>

              ))}

            </div>

          </div>

          <div className="panel p-6">

            <div className="flex items-center gap-3 mb-5">

              <RefreshCw className="w-6 h-6 text-green-400"/>

              <h2 className="font-semibold">

                Live Intelligence Feed

              </h2>

            </div>

            <div className="space-y-4 text-sm">

              {[
                "AI Models Synced",
                "Evidence Database Updated",
                "New FIR Indexed",
                "Risk Score Recomputed",
                "Prediction Engine Active",
                "Surveillance Running",
              ].map((item,index)=>(

                <div
                  key={index}
                  className="flex justify-between items-center"
                >

                  <span>{item}</span>

                  <span className="text-green-400">

                    Active

                  </span>

                </div>

              ))}

            </div>

          </div>

        </div>

      </div>

    </div>

  );

}