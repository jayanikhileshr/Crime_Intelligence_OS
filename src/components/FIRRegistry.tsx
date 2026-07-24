import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Shield,
  Search,
  Sparkles,
  Filter,
  FileText,
  AlertTriangle,
  RefreshCw,
  MapPin,
  User,
  Calendar,
  ChevronRight,
  Brain,
  Layers,
  Printer,
  Download,
  X,
  Database,
  Activity,
  ShieldAlert,
  BarChart3,
  Eye,
  ArrowUpRight,
} from "lucide-react";

import { FIR } from "../types";

interface FIRRegistryProps {
  onCaseSelected?: (fir: FIR) => void;
}

interface DashboardCard {
  title: string;
  value: number;
  icon: React.ElementType;
  color: string;
  bg: string;
}

export default function FIRRegistry({
  onCaseSelected,
}: FIRRegistryProps) {

  /* =======================================================
      CORE STATE
  ======================================================= */

  const [loading, setLoading] = useState(true);

  const [firs, setFirs] = useState<FIR[]>([]);

  const [selectedCase, setSelectedCase] =
    useState<FIR | null>(null);

  /* =======================================================
      SEARCH
  ======================================================= */

  const [search, setSearch] = useState("");

  const [nlSearch, setNlSearch] = useState("");

  const [nlExplanation, setNlExplanation] =
    useState("");

  const [isNlSearching, setIsNlSearching] =
    useState(false);

  /* =======================================================
      FILTERS
  ======================================================= */

  const [category, setCategory] = useState("");

  const [status, setStatus] = useState("");

  const [severity, setSeverity] = useState("");

  /* =======================================================
      AI
  ======================================================= */

  const [aiSummary, setAiSummary] =
    useState("");

  const [isSummarizing, setIsSummarizing] =
    useState(false);

  const [similarityData, setSimilarityData] =
    useState<any>(null);

  const [isCheckingSimilarity, setIsCheckingSimilarity] =
    useState(false);

  /* =======================================================
      LOAD DATA
  ======================================================= */

  useEffect(() => {
    loadCases();
  }, [category, status, severity]);

  /* =======================================================
      FETCH FIRS
  ======================================================= */

  async function loadCases(customSearch = "") {

    setLoading(true);

    setNlExplanation("");

    try {

      let url = "/api/firs?limit=50";

      if (customSearch) {
        url += `&search=${encodeURIComponent(customSearch)}`;
      } else if (search) {
        url += `&search=${encodeURIComponent(search)}`;
      }

      if (category) {
        url += `&category=${category}`;
      }

      if (status) {
        url += `&status=${status}`;
      }

      if (severity) {
        url += `&severity=${severity}`;
      }

      const response = await fetch(url);

      const data = await response.json();

      if (response.ok) {
        setFirs(data.firs || []);
      }

    } catch (error) {

      console.error(error);

    } finally {

      setLoading(false);

    }

  }

  /* =======================================================
      NATURAL LANGUAGE SEARCH
  ======================================================= */

  async function runNaturalSearch() {

    if (!nlSearch.trim()) return;

    setLoading(true);

    setIsNlSearching(true);

    try {

      const response = await fetch(
        "/api/ai/nl-search",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            query: nlSearch,
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {

        setFirs(data.results || []);

        setNlExplanation(
          data.explanation || ""
        );

      }

    } catch (error) {

      console.error(error);

    } finally {

      setLoading(false);

      setIsNlSearching(false);

    }

  }

  /* =======================================================
      AI SUMMARY
  ======================================================= */

  async function summarizeCase(fir: FIR) {

    setIsSummarizing(true);

    setAiSummary("");

    try {

      const response = await fetch(
        "/api/ai/summarize-fir",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            text: fir.description,
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {

        setAiSummary(
          data.summary || ""
        );

      }

    } catch {

      setAiSummary(
        "Unable to generate AI summary."
      );

    } finally {

      setIsSummarizing(false);

    }

  }

  /* =======================================================
      SIMILARITY ENGINE
  ======================================================= */

  async function runSimilarity(
    fir: FIR
  ) {

    setSimilarityData(null);

    setIsCheckingSimilarity(true);

    try {

      const response = await fetch(
        "/api/ai/similarity",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            caseId: fir.id,
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {

        setSimilarityData(data);

      }

    } catch (err) {

      console.error(err);

    } finally {

      setIsCheckingSimilarity(false);

    }

  }

  /* =======================================================
      SELECT CASE
  ======================================================= */

  function openCase(fir: FIR) {

    setSelectedCase(fir);

    setAiSummary("");

    setSimilarityData(null);

    onCaseSelected?.(fir);

  }

  /* =======================================================
      DASHBOARD CARDS
  ======================================================= */

  const dashboardCards: DashboardCard[] = useMemo(
    () => [

      {
        title: "Total FIRs",

        value: firs.length,

        icon: Database,

        color: "text-cyan-400",

        bg: "bg-cyan-500/10",
      },

      {
        title: "Critical",

        value: firs.filter(
          x => x.severity === "CRITICAL"
        ).length,

        icon: AlertTriangle,

        color: "text-red-400",

        bg: "bg-red-500/10",
      },

      {
        title: "Investigation",

        value: firs.filter(
          x => x.status === "UNDER_INVESTIGATION"
        ).length,

        icon: Activity,

        color: "text-orange-400",

        bg: "bg-orange-500/10",
      },

      {
        title: "AI Matches",

        value:
          similarityData?.similarCases?.length || 0,

        icon: Brain,

        color: "text-violet-400",

        bg: "bg-violet-500/10",
      },

    ],

    [firs, similarityData]

  );

  /* =======================================================
      BADGES
  ======================================================= */

  function severityColor(
    severity: string
  ) {

    switch (severity) {

      case "CRITICAL":

        return "bg-red-500/15 text-red-400";

      case "HIGH":

        return "bg-orange-500/15 text-orange-400";

      case "MEDIUM":

        return "bg-cyan-500/15 text-cyan-400";

      default:

        return "bg-white/5 text-gray-400";

    }

  }

  /* =======================================================
      JSX STARTS IN PART 2
  ======================================================= */

  return (
    <div className="min-h-screen space-y-6 text-[var(--color-text-primary)]">

  {/* ========================================================= */}
  {/* COMMAND CENTER */}
  {/* ========================================================= */}

  <motion.div
    initial={{ opacity: 0, y: -25 }}
    animate={{ opacity: 1, y: 0 }}
    className="panel overflow-hidden relative p-8"
  >

    <div className="absolute inset-0 opacity-20 bg-gradient-to-r from-cyan-500/10 via-transparent to-violet-500/10" />

    <div className="relative flex flex-col xl:flex-row xl:items-center xl:justify-between gap-8">

      <div className="flex items-center gap-5">

        <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-2xl">

          <Shield className="w-10 h-10 text-white" />

        </div>

        <div>

          <div className="flex items-center gap-3">

            <h1 className="text-4xl font-bold tracking-tight">

              FIR Intelligence Registry

            </h1>

            <motion.div
              animate={{
                scale: [1, 1.35, 1]
              }}
              transition={{
                repeat: Infinity,
                duration: 2
              }}
              className="w-3 h-3 rounded-full bg-green-500"
            />

          </div>

          <p className="mt-3 text-[15px] text-[var(--color-text-secondary)] max-w-3xl leading-relaxed">

            National Criminal Intelligence Platform for AI-assisted FIR
            analysis, investigation support and cross-case correlation.

          </p>

          <div className="flex flex-wrap gap-2 mt-5">

            <span className="px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 text-xs">

              AI Powered

            </span>

            <span className="px-3 py-1 rounded-full bg-violet-500/10 text-violet-400 text-xs">

              Real-time Search

            </span>

            <span className="px-3 py-1 rounded-full bg-green-500/10 text-green-400 text-xs">

              Secure Database

            </span>

          </div>

        </div>

      </div>

      <div className="grid grid-cols-2 gap-4">

        <div className="panel p-5 text-center">

          <div className="text-3xl font-bold text-cyan-400">

            {firs.length}

          </div>

          <div className="text-xs mt-2 text-[var(--color-text-tertiary)]">

            Active FIRs

          </div>

        </div>

        <div className="panel p-5 text-center">

          <div className="text-3xl font-bold text-green-400">

            LIVE

          </div>

          <div className="text-xs mt-2 text-[var(--color-text-tertiary)]">

            Sync Status

          </div>

        </div>

      </div>

    </div>

  </motion.div>

  {/* ========================================================= */}
  {/* KPI SECTION */}
  {/* ========================================================= */}

  <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-5">

    {dashboardCards.map((card, index) => {

      const Icon = card.icon;

      return (

        <motion.div
          key={card.title}
          initial={{
            opacity: 0,
            y: 25
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            delay: index * 0.08
          }}
          whileHover={{
            y: -6,
            scale: 1.02
          }}
          className="panel p-5 relative overflow-hidden"
        >

          <div className="absolute right-0 top-0 h-28 w-28 rounded-full bg-white/[0.03] blur-3xl" />

          <div className="relative flex justify-between items-center">

            <div>

              <p className="text-sm text-[var(--color-text-tertiary)]">

                {card.title}

              </p>

              <h2 className="text-4xl font-bold mt-3">

                {card.value}

              </h2>

            </div>

            <div
              className={`w-16 h-16 rounded-2xl flex items-center justify-center ${card.bg}`}
            >

              <Icon
                className={`w-8 h-8 ${card.color}`}
              />

            </div>

          </div>

        </motion.div>

      );

    })}

  </div>

  {/* ========================================================= */}
  {/* AI SEARCH + FILTERS */}
  {/* ========================================================= */}

  <div className="grid xl:grid-cols-4 gap-6">

    <div className="xl:col-span-1 space-y-5">

      <div className="panel p-5">

        <div className="flex items-center gap-2 mb-5">

          <Sparkles className="w-5 h-5 text-cyan-400" />

          <h3 className="font-semibold">

            AI Search

          </h3>

        </div>

        <textarea

          value={nlSearch}

          onChange={(e) =>
            setNlSearch(e.target.value)
          }

          placeholder="Find cyber crimes involving multiple suspects..."

          className="w-full h-36 resize-none rounded-xl bg-[var(--color-surface-2)] border border-[var(--color-border)] p-4 outline-none"

        />

        <button

          onClick={runNaturalSearch}

          disabled={isNlSearching}

          className="w-full mt-4 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 transition font-semibold"

        >

          {isNlSearching
            ? "Searching..."
            : "Run AI Search"}

        </button>

        {nlExplanation && (

          <motion.div

            initial={{
              opacity: 0
            }}

            animate={{
              opacity: 1
            }}

            className="mt-4 rounded-xl bg-cyan-500/10 border border-cyan-500/20 p-4"

          >

            <p className="text-xs text-cyan-300">

              {nlExplanation}

            </p>

          </motion.div>

        )}

      </div>

      <div className="panel p-5">

        <div className="flex items-center gap-2 mb-5">

          <Filter className="w-4 h-4" />

          <h3 className="font-semibold">

            Filters

          </h3>

        </div>

        <div className="space-y-4">

          <input

            value={search}

            onChange={(e) => {

              setSearch(e.target.value);

              loadCases(e.target.value);

            }}

            placeholder="Search FIR..."

            className="w-full rounded-xl bg-[var(--color-surface-2)] border border-[var(--color-border)] px-4 py-3"

          />

          <select

            value={category}

            onChange={(e) =>
              setCategory(e.target.value)
            }

            className="w-full rounded-xl bg-[var(--color-surface-2)] border border-[var(--color-border)] px-4 py-3"

          >

            <option value="">All Categories</option>

            <option value="HOMICIDE">Homicide</option>

            <option value="CYBER_CRIME">Cyber Crime</option>

            <option value="THEFT">Theft</option>

            <option value="FRAUD">Fraud</option>

            <option value="NARCOTICS">Narcotics</option>

          </select>

          <select

            value={severity}

            onChange={(e) =>
              setSeverity(e.target.value)
            }

            className="w-full rounded-xl bg-[var(--color-surface-2)] border border-[var(--color-border)] px-4 py-3"

          >

            <option value="">All Severity</option>

            <option value="LOW">Low</option>

            <option value="MEDIUM">Medium</option>

            <option value="HIGH">High</option>

            <option value="CRITICAL">Critical</option>

          </select>

          <button

            onClick={() => {

              setSearch("");

              setCategory("");

              setStatus("");

              setSeverity("");

              setNlSearch("");

              loadCases();

            }}

            className="w-full rounded-xl bg-white/5 py-3 hover:bg-white/10"

          >

            Reset Filters

          </button>

        </div>

      </div>

    </div>

    {/* PART 3 STARTS HERE */}

    <div className="xl:col-span-3">
            <div className="panel overflow-hidden">

        {/* ========================================================= */}
        {/* TABLE HEADER */}
        {/* ========================================================= */}

        <div className="flex items-center justify-between px-6 py-5 border-b border-[var(--color-border)]">

          <div>

            <h2 className="text-xl font-semibold">

              FIR Database

            </h2>

            <p className="text-sm text-[var(--color-text-tertiary)] mt-1">

              AI indexed criminal records

            </p>

          </div>

          <div className="flex items-center gap-3">

            <button className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 flex items-center gap-2">

              <Download className="w-4 h-4"/>

              Export

            </button>

            <button className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 flex items-center gap-2 font-medium">

              <RefreshCw className="w-4 h-4"/>

              Refresh

            </button>

          </div>

        </div>

        {/* ========================================================= */}
        {/* COLUMN HEADERS */}
        {/* ========================================================= */}

        <div className="grid grid-cols-12 gap-4 px-6 py-3 text-xs uppercase tracking-wider text-[var(--color-text-tertiary)] border-b border-[var(--color-border)] bg-white/[0.02]">

          <div className="col-span-2">

            FIR

          </div>

          <div className="col-span-2">

            Category

          </div>

          <div className="col-span-2">

            Location

          </div>

          <div className="col-span-2">

            Officer

          </div>

          <div className="col-span-1">

            Severity

          </div>

          <div className="col-span-2">

            Status

          </div>

          <div className="col-span-1 text-right">

            View

          </div>

        </div>

        {/* ========================================================= */}
        {/* TABLE BODY */}
        {/* ========================================================= */}

        <div className="max-h-[700px] overflow-y-auto">

          {loading ? (

            <div className="py-32 flex flex-col items-center">

              <RefreshCw className="w-10 h-10 animate-spin text-cyan-400"/>

              <p className="mt-5 text-sm text-[var(--color-text-tertiary)]">

                Loading Intelligence Records...

              </p>

            </div>

          ) : firs.length === 0 ? (

            <div className="py-32 text-center">

              <Database className="mx-auto w-14 h-14 text-gray-500"/>

              <h3 className="mt-5 text-lg font-semibold">

                No Records Found

              </h3>

              <p className="text-sm mt-2 text-[var(--color-text-tertiary)]">

                Try changing your filters or AI search.

              </p>

            </div>

          ) : (

            firs.map((fir,index)=>(

              <motion.div

                key={fir.id}

                initial={{
                  opacity:0,
                  y:15
                }}

                animate={{
                  opacity:1,
                  y:0
                }}

                transition={{
                  delay:index*0.03
                }}

                whileHover={{
                  backgroundColor:"rgba(255,255,255,.03)"
                }}

                onClick={()=>openCase(fir)}

                className={`grid grid-cols-12 gap-4 px-6 py-5 cursor-pointer border-b border-[var(--color-border)] transition-all ${
                  selectedCase?.id===fir.id
                    ? "bg-cyan-500/10"
                    : ""
                }`}

              >

                {/* FIR */}

                <div className="col-span-2">

                  <div className="font-semibold text-cyan-400">

                    {fir.firNumber}

                  </div>

                  <div className="text-xs mt-2 text-[var(--color-text-tertiary)]">

                    {new Date(
                      fir.dateOfOccurrence
                    ).toLocaleDateString()}

                  </div>

                </div>

                {/* CATEGORY */}

                <div className="col-span-2 flex items-center">

                  <span className="px-3 py-1 rounded-full bg-violet-500/10 text-violet-300 text-xs">

                    {fir.category.replaceAll("_"," ")}

                  </span>

                </div>

                {/* LOCATION */}

                <div className="col-span-2 flex items-center gap-2">

                  <MapPin className="w-4 h-4 text-cyan-400"/>

                  <span className="truncate">

                    {fir.district}

                  </span>

                </div>

                {/* OFFICER */}

                <div className="col-span-2 flex items-center gap-2">

                  <User className="w-4 h-4 text-orange-400"/>

                  <span className="truncate">

                    {fir.investigatingOfficerName}

                  </span>

                </div>

                {/* SEVERITY */}

                <div className="col-span-1 flex items-center">

                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${severityColor(
                      fir.severity
                    )}`}
                  >

                    {fir.severity}

                  </span>

                </div>

                {/* STATUS */}

                <div className="col-span-2 flex items-center">

                  <span className="text-sm">

                    {fir.status.replaceAll("_"," ")}

                  </span>

                </div>

                {/* BUTTON */}

                <div className="col-span-1 flex justify-end">

                  <motion.button

                    whileHover={{
                      scale:1.08
                    }}

                    whileTap={{
                      scale:.95
                    }}

                    className="w-10 h-10 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 flex items-center justify-center"

                  >

                    <Eye className="w-4 h-4 text-cyan-400"/>

                  </motion.button>

                </div>

              </motion.div>

            ))

          )}

        </div>

      </div>

    </div>

  </div>

  {/* ========================================================= */}
  {/* CASE DETAILS DRAWER STARTS IN PART 4 */}
  {/* ========================================================= */}

  <AnimatePresence>

    {selectedCase && (
      <motion.div
  initial={{ opacity: 0, y: 30 }}
  animate={{ opacity: 1, y: 0 }}
  exit={{ opacity: 0, y: 30 }}
  transition={{ duration: 0.25 }}
  className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-6"
>
  <motion.div
    initial={{ scale: 0.96 }}
    animate={{ scale: 1 }}
    exit={{ scale: 0.96 }}
    className="panel w-full max-w-7xl max-h-[92vh] overflow-hidden"
  >

    {/* ===================================================== */}
    {/* HEADER */}
    {/* ===================================================== */}

    <div className="flex justify-between items-center p-7 border-b border-[var(--color-border)]">

      <div className="flex items-center gap-5">

        <div className="w-16 h-16 rounded-2xl bg-cyan-500/10 flex items-center justify-center">

          <FileText className="w-8 h-8 text-cyan-400"/>

        </div>

        <div>

          <h2 className="text-2xl font-bold">

            {selectedCase.firNumber}

          </h2>

          <div className="flex items-center gap-3 mt-2">

            <span
              className={`px-3 py-1 rounded-full text-xs ${severityColor(
                selectedCase.severity
              )}`}
            >
              {selectedCase.severity}
            </span>

            <span className="text-sm text-[var(--color-text-tertiary)]">

              {selectedCase.category.replaceAll("_"," ")}

            </span>

          </div>

        </div>

      </div>

      <div className="flex items-center gap-3">

        <button
          onClick={()=>window.print()}
          className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 flex items-center gap-2"
        >
          <Printer className="w-4 h-4"/>

          Print

        </button>

        <button
          className="w-11 h-11 rounded-xl bg-red-500/10 hover:bg-red-500/20 flex items-center justify-center"
          onClick={()=>setSelectedCase(null)}
        >

          <X className="w-5 h-5 text-red-400"/>

        </button>

      </div>

    </div>

    {/* ===================================================== */}
    {/* CONTENT */}
    {/* ===================================================== */}

    <div className="grid lg:grid-cols-3 gap-6 p-7 overflow-y-auto max-h-[80vh]">

      {/* ===================================================== */}
      {/* LEFT */}
      {/* ===================================================== */}

      <div className="lg:col-span-2 space-y-6">

        <div className="panel p-6">

          <h3 className="font-semibold text-lg mb-5">

            Incident Details

          </h3>

          <div className="grid md:grid-cols-2 gap-5">

            <div>

              <p className="text-xs text-[var(--color-text-tertiary)]">

                District

              </p>

              <p className="mt-2 font-medium">

                {selectedCase.district}

              </p>

            </div>

            <div>

              <p className="text-xs text-[var(--color-text-tertiary)]">

                Officer

              </p>

              <p className="mt-2 font-medium">

                {selectedCase.investigatingOfficerName}

              </p>

            </div>

            <div>

              <p className="text-xs text-[var(--color-text-tertiary)]">

                Date

              </p>

              <p className="mt-2 font-medium">

                {new Date(
                  selectedCase.dateOfOccurrence
                ).toLocaleDateString()}

              </p>

            </div>

            <div>

              <p className="text-xs text-[var(--color-text-tertiary)]">

                Status

              </p>

              <p className="mt-2 font-medium">

                {selectedCase.status.replaceAll("_"," ")}

              </p>

            </div>

          </div>

        </div>

        <div className="panel p-6">

          <h3 className="font-semibold text-lg mb-5">

            FIR Narrative

          </h3>

          <p className="leading-8 text-[var(--color-text-secondary)]">

            {selectedCase.description}

          </p>

        </div>

        <div className="panel p-6">

          <h3 className="font-semibold text-lg mb-5">

            IPC Sections

          </h3>

          <div className="flex flex-wrap gap-2">

            {selectedCase.sections.map((section)=>(
              <span
                key={section}
                className="px-3 py-2 rounded-xl bg-cyan-500/10 text-cyan-300 text-sm"
              >
                {section}
              </span>
            ))}

          </div>

        </div>

      </div>

      {/* ===================================================== */}
      {/* RIGHT */}
      {/* ===================================================== */}

      <div className="space-y-6">

        <div className="panel p-6">

          <div className="flex justify-between items-center mb-5">

            <h3 className="font-semibold">

              AI Summary

            </h3>

            <button
              onClick={()=>summarizeCase(selectedCase)}
              className="px-3 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400"
            >
              Generate
            </button>

          </div>

          {isSummarizing ? (

            <div className="py-10 text-center">

              <RefreshCw className="animate-spin mx-auto"/>

            </div>

          ) : (

            <div className="rounded-xl bg-black/20 p-4 text-sm leading-7 min-h-[180px]">

              {aiSummary || "Generate an AI summary."}

            </div>

          )}

        </div>

        <div className="panel p-6">

          <div className="flex justify-between items-center mb-5">

            <h3 className="font-semibold">

              Similar Cases

            </h3>

            <button
              onClick={()=>runSimilarity(selectedCase)}
              className="px-3 py-2 rounded-lg bg-violet-500 hover:bg-violet-400"
            >
              Scan
            </button>

          </div>
                    {isCheckingSimilarity ? (

            <div className="py-10 text-center">

              <RefreshCw className="w-8 h-8 animate-spin mx-auto text-violet-400" />

              <p className="mt-4 text-sm text-[var(--color-text-tertiary)]">

                AI is comparing crime patterns...

              </p>

            </div>

          ) : similarityData ? (

            <div className="space-y-4 max-h-[320px] overflow-y-auto pr-2">

              <div className="rounded-xl bg-violet-500/10 border border-violet-500/20 p-4">

                <p className="text-sm leading-7">

                  {similarityData.intelligenceSummary}

                </p>

              </div>

              {similarityData.similarCases?.map(
                (match: any, index: number) => (

                  <motion.div
                    key={index}
                    initial={{
                      opacity: 0,
                      x: 15
                    }}
                    animate={{
                      opacity: 1,
                      x: 0
                    }}
                    className="rounded-xl border border-[var(--color-border)] bg-white/[0.03] p-4"
                  >

                    <div className="flex justify-between items-center mb-3">

                      <span className="font-semibold text-cyan-400">

                        {match.caseId}

                      </span>

                      <span className="px-3 py-1 rounded-full bg-red-500/10 text-red-400 text-xs font-semibold">

                        {match.similarityScore}%

                      </span>

                    </div>

                    <p className="text-sm text-[var(--color-text-secondary)] leading-6">

                      {match.moOverlapReason}

                    </p>

                    <div className="flex flex-wrap gap-2 mt-4">

                      {match.commonThreads?.map(
                        (thread: string) => (

                          <span
                            key={thread}
                            className="px-2 py-1 rounded-lg bg-cyan-500/10 text-cyan-300 text-xs"
                          >

                            {thread}

                          </span>

                        )
                      )}

                    </div>

                  </motion.div>

                )
              )}

            </div>

          ) : (

            <div className="rounded-xl border border-dashed border-[var(--color-border)] p-10 text-center">

              <Layers className="mx-auto w-10 h-10 text-violet-400" />

              <p className="mt-5 text-sm text-[var(--color-text-tertiary)]">

                Run the similarity engine to discover linked FIRs.

              </p>

            </div>

          )}

        </div>

        <div className="panel p-6">

          <h3 className="font-semibold mb-5">

            Quick Statistics

          </h3>

          <div className="space-y-4">

            <div className="flex justify-between">

              <span className="text-[var(--color-text-tertiary)]">

                Accused

              </span>

              <span className="font-semibold">

                {selectedCase.accusedNames.length}

              </span>

            </div>

            <div className="flex justify-between">

              <span className="text-[var(--color-text-tertiary)]">

                IPC Sections

              </span>

              <span className="font-semibold">

                {selectedCase.sections.length}

              </span>

            </div>

            <div className="flex justify-between">

              <span className="text-[var(--color-text-tertiary)]">

                Severity

              </span>

              <span
                className={`font-semibold ${severityColor(
                  selectedCase.severity
                )}`}
              >

                {selectedCase.severity}

              </span>

            </div>

          </div>

        </div>

        </div>

      </div>

    </motion.div>   

  </motion.div>     

    )}

  </AnimatePresence>

</div>

);

}