import React, { useEffect, useState } from "react";

import {
  BrainCircuit,
  Navigation,
  TrendingUp,
  Search,
  FileText,
  Sparkles,
  Loader2,
} from "lucide-react";

import {
  FIR,
  PoliceStation,
  Evidence,
} from "../types";

export default function AIIntelEngine() {

  const [stations, setStations] = useState<PoliceStation[]>([]);
  const [firs, setFirs] = useState<FIR[]>([]);
  const [evidence, setEvidence] = useState<Evidence[]>([]);

  const [selectedStation, setSelectedStation] = useState("");

  const [patrolLoading, setPatrolLoading] = useState(false);
  const [patrolResult, setPatrolResult] = useState("");

  const [trendLoading, setTrendLoading] = useState(false);
  const [trendResult, setTrendResult] = useState("");

  const [summaryLoading, setSummaryLoading] = useState(false);
  const [summaryResult, setSummaryResult] = useState("");

  const [similarityLoading, setSimilarityLoading] = useState(false);
  const [similarityResult, setSimilarityResult] = useState("");

  const [searchQuery, setSearchQuery] = useState("");
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchResult, setSearchResult] = useState("");

  const [reportType, setReportType] = useState("INTELLIGENCE DOSSIER");
  const [reportEntityId, setReportEntityId] = useState("");

  const [reportLoading, setReportLoading] = useState(false);
  const [reportResult, setReportResult] = useState("");

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {

    try {

      const [
        stationRes,
        firRes,
        evidenceRes,
      ] = await Promise.all([
        fetch("/api/stations"),
        fetch("/api/firs"),
        fetch("/api/evidence"),
      ]);

      const stationData = await stationRes.json();
      const firData = await firRes.json();
      const evidenceData = await evidenceRes.json();

      setStations(stationData);

      setFirs(
        Array.isArray(firData)
          ? firData
          : firData.firs ?? []
      );

      setEvidence(evidenceData);

      if (stationData.length > 0) {
        setSelectedStation(stationData[0].id);
      }

    } catch (error) {
      console.error(error);
    }
  }

  async function generatePatrolRecommendation() {

    setPatrolLoading(true);

    setPatrolResult("");

    try {

      const res = await fetch(
        "/api/ai/patrol-recommend",
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({
            stationId: selectedStation,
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
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({
            city: "Chennai",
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

    if (evidence.length === 0) return;

    setSummaryLoading(true);

    setSummaryResult("");

    try {

      const res = await fetch(
        "/api/ai/summarize-evidence",
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({
            evidenceId: evidence[0].id,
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

    if (firs.length === 0) return;

    setSimilarityLoading(true);

    setSimilarityResult("");

    try {

      const res = await fetch(
        "/api/ai/similarity",
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({
            caseId: firs[0].id,
          }),
        }
      );

      const data = await res.json();

      setSimilarityResult(
        JSON.stringify(data, null, 2)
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
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({
            query: searchQuery,
          }),
        }
      );

      const data = await res.json();

      setSearchResult(
        JSON.stringify(data, null, 2)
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
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({
            type: reportType,
            entityId: reportEntityId,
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
      <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">

        <div className="flex items-center gap-3 border-b px-5 py-4">
          {icon}

          <h2 className="font-semibold text-slate-800">
            {title}
          </h2>
        </div>

        <div className="p-5">
          {children}
        </div>

      </div>
    );
  }

  return (

    <div className="space-y-6">

      <div className="flex items-center gap-3">

        <BrainCircuit
          className="text-indigo-600"
          size={34}
        />

        <div>

          <h1 className="text-3xl font-bold text-slate-800">
            AI Intelligence Center
          </h1>

          <p className="text-slate-500">
            Tactical Intelligence • Predictive Analytics • AI Decision Support
          </p>

        </div>

      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                <Card
          title="AI Patrol Recommendation"
          icon={<Navigation className="text-indigo-600" size={20} />}
        >
          <div className="space-y-4">

            <select
              value={selectedStation}
              onChange={(e) => setSelectedStation(e.target.value)}
              className="w-full rounded-lg border px-3 py-2"
            >
              {stations.map((station) => (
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
              className="rounded-lg bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700"
            >
              {patrolLoading ? (
                <Loader2
                  size={18}
                  className="animate-spin"
                />
              ) : (
                "Generate Recommendation"
              )}
            </button>

            {patrolResult && (
              <pre className="whitespace-pre-wrap rounded-lg bg-slate-50 p-4 text-sm">
                {patrolResult}
              </pre>
            )}

          </div>
        </Card>

        <Card
          title="Crime Trend Analysis"
          icon={<TrendingUp className="text-emerald-600" size={20} />}
        >
          <div className="space-y-4">

            <button
              onClick={generateTrendAnalysis}
              className="rounded-lg bg-emerald-600 px-4 py-2 text-white hover:bg-emerald-700"
            >
              {trendLoading ? (
                <Loader2
                  size={18}
                  className="animate-spin"
                />
              ) : (
                "Analyze Trends"
              )}
            </button>

            {trendResult && (
              <pre className="whitespace-pre-wrap rounded-lg bg-slate-50 p-4 text-sm">
                {trendResult}
              </pre>
            )}

          </div>
        </Card>

        <Card
          title="Evidence Summarizer"
          icon={<Sparkles className="text-amber-500" size={20} />}
        >
          <div className="space-y-4">

            <button
              onClick={summarizeEvidence}
              className="rounded-lg bg-amber-500 px-4 py-2 text-white hover:bg-amber-600"
            >
              {summaryLoading ? (
                <Loader2
                  size={18}
                  className="animate-spin"
                />
              ) : (
                "Summarize Evidence"
              )}
            </button>

            {summaryResult && (
              <pre className="whitespace-pre-wrap rounded-lg bg-slate-50 p-4 text-sm">
                {summaryResult}
              </pre>
            )}

          </div>
        </Card>
                <Card
          title="Case Similarity Analyzer"
          icon={<BrainCircuit className="text-purple-600" size={20} />}
        >
          <div className="space-y-4">

            <button
              onClick={analyzeSimilarity}
              className="rounded-lg bg-purple-600 px-4 py-2 text-white hover:bg-purple-700"
            >
              {similarityLoading ? (
                <Loader2 size={18} className="animate-spin" />
              ) : (
                "Find Similar Cases"
              )}
            </button>

            {similarityResult && (
              <pre className="whitespace-pre-wrap rounded-lg bg-slate-50 p-4 text-sm">
                {similarityResult}
              </pre>
            )}

          </div>
        </Card>

        <Card
          title="Natural Language Search"
          icon={<Search className="text-blue-600" size={20} />}
        >
          <div className="space-y-4">

            <input
              type="text"
              placeholder="Example: Robbery cases near Tambaram"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-lg border px-3 py-2"
            />

            <button
              onClick={runNaturalLanguageSearch}
              className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
            >
              {searchLoading ? (
                <Loader2 size={18} className="animate-spin" />
              ) : (
                "Search"
              )}
            </button>

            {searchResult && (
              <pre className="whitespace-pre-wrap rounded-lg bg-slate-50 p-4 text-sm">
                {searchResult}
              </pre>
            )}

          </div>
        </Card>

        <Card
          title="AI Report Generator"
          icon={<FileText className="text-rose-600" size={20} />}
        >
          <div className="space-y-4">

            <select
              value={reportType}
              onChange={(e) => setReportType(e.target.value)}
              className="w-full rounded-lg border px-3 py-2"
            >
              <option>INTELLIGENCE DOSSIER</option>
              <option>CASE SUMMARY</option>
              <option>SUSPECT PROFILE</option>
              <option>PATROL REPORT</option>
            </select>

            <input
              type="text"
              value={reportEntityId}
              onChange={(e) => setReportEntityId(e.target.value)}
              placeholder="Entity / Case ID"
              className="w-full rounded-lg border px-3 py-2"
            />

            <button
              onClick={generateReport}
              className="rounded-lg bg-rose-600 px-4 py-2 text-white hover:bg-rose-700"
            >
              {reportLoading ? (
                <Loader2 size={18} className="animate-spin" />
              ) : (
                "Generate Report"
              )}
            </button>

            {reportResult && (
              <pre className="whitespace-pre-wrap rounded-lg bg-slate-50 p-4 text-sm">
                {reportResult}
              </pre>
            )}

          </div>
        </Card>

      </div>

    </div>

  );
}