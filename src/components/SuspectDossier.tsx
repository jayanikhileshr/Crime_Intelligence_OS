import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Users,
  Search,
  ShieldAlert,
  Sparkles,
  User,
  Phone,
  Home,
  MapPin,
  Loader2,
  AlertTriangle,
  Activity,
  BrainCircuit,
  Calendar,
  FileText,
  ChevronRight,
} from "lucide-react";

import { Suspect } from "../types";

interface SuspectDossierProps {
  onSelectSuspectId?: string | null;
}

export default function SuspectDossier({
  onSelectSuspectId,
}: SuspectDossierProps) {
  /* ----------------------- State ----------------------- */

  const [suspects, setSuspects] = useState<Suspect[]>([]);
  const [selectedSuspect, setSelectedSuspect] =
    useState<Suspect | null>(null);

  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [gang, setGang] = useState("");
  const [status, setStatus] = useState("");

  const [aiDossier, setAiDossier] = useState("");
  const [isGeneratingDossier, setIsGeneratingDossier] =
    useState(false);

  /* ----------------------- Load Data ----------------------- */

  useEffect(() => {
    fetchSuspects();
  }, [gang, status]);

  useEffect(() => {
    if (onSelectSuspectId) {
      loadSingleSuspect(onSelectSuspectId);
    }
  }, [onSelectSuspectId]);

  /* ----------------------- API ----------------------- */

  async function fetchSuspects() {
    setLoading(true);

    try {
      let url = "/api/suspects?limit=30";

      if (search.trim()) {
        url += `&search=${encodeURIComponent(search)}`;
      }

      if (gang) {
        url += `&gang=${encodeURIComponent(gang)}`;
      }

      if (status) {
        url += `&status=${encodeURIComponent(status)}`;
      }

      const response = await fetch(url);
      const data = await response.json();

      if (response.ok) {
        setSuspects(data.suspects);

        if (!selectedSuspect && data.suspects.length > 0) {
          setSelectedSuspect(data.suspects[0]);
        }
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  async function loadSingleSuspect(id: string) {
    try {
      const response = await fetch(`/api/suspects/${id}`);
      const data = await response.json();

      if (response.ok) {
        setSelectedSuspect(data);
        setAiDossier("");
      }
    } catch (error) {
      console.error(error);
    }
  }

  async function generateDossier(suspect: Suspect) {
    setIsGeneratingDossier(true);
    setAiDossier("");

    try {
      const response = await fetch("/api/ai/generate-report", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          type: "DOSSIER",
          entityId: suspect.id,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setAiDossier(data.report);
      }
    } catch {
      setAiDossier("Unable to generate AI dossier.");
    } finally {
      setIsGeneratingDossier(false);
    }
  }

  /* ----------------------- Helpers ----------------------- */

  const statusStyle = (status: Suspect["status"]) => {
    switch (status) {
      case "WANTED":
        return "bg-red-500/10 text-red-400 border-red-500/20";

      case "IN_CUSTODY":
        return "bg-green-500/10 text-green-400 border-green-500/20";

      case "UNDER_SURVEILLANCE":
        return "bg-yellow-500/10 text-yellow-400 border-yellow-500/20";

      case "RELEASED":
        return "bg-blue-500/10 text-blue-400 border-blue-500/20";

      default:
        return "bg-white/5 text-gray-300 border-white/10";
    }
  };

  const riskColor = (risk: number) => {
    if (risk >= 80) return "text-red-400";
    if (risk >= 60) return "text-orange-400";
    if (risk >= 40) return "text-yellow-400";
    return "text-green-400";
  };

  const threatLevel = (risk: number) => {
    if (risk >= 80) return "Critical";
    if (risk >= 60) return "High";
    if (risk >= 40) return "Medium";
    return "Low";
  };

  const stats = useMemo(() => {
    return {
      total: suspects.length,

      wanted: suspects.filter(
        (s) => s.status === "WANTED"
      ).length,

      surveillance: suspects.filter(
        (s) => s.status === "UNDER_SURVEILLANCE"
      ).length,

      avgRisk:
        suspects.length > 0
          ? Math.round(
              suspects.reduce(
                (sum, s) => sum + s.riskScore,
                0
              ) / suspects.length
            )
          : 0,
    };
  }, [suspects]);

  /* ----------------------- UI ----------------------- */

  return (
    <div className="space-y-6 text-[var(--color-text-primary)]">

  {/* ================= HEADER ================= */}

  <div className="flex flex-col lg:flex-row justify-between gap-6">

    <div>

      <div className="flex items-center gap-4">

        <div className="w-14 h-14 rounded-2xl bg-[var(--color-accent-soft)] flex items-center justify-center">

          <ShieldAlert className="w-7 h-7 text-[var(--color-accent)]"/>

        </div>

        <div>

          <h1 className="text-3xl font-bold tracking-tight">

            Criminal Intelligence Dossier

          </h1>

          <p className="text-sm text-[var(--color-text-tertiary)] mt-1">

            AI-powered suspect intelligence & behavioural profiling

          </p>

        </div>

      </div>

    </div>

    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

      <div className="panel p-4 text-center">

        <Users className="w-6 h-6 mx-auto mb-2 text-blue-400"/>

        <p className="text-3xl font-bold">

          {stats.total}

        </p>

        <p className="text-xs text-[var(--color-text-tertiary)]">

          Registry

        </p>

      </div>

      <div className="panel p-4 text-center">

        <AlertTriangle className="w-6 h-6 mx-auto mb-2 text-red-400"/>

        <p className="text-3xl font-bold text-red-400">

          {stats.wanted}

        </p>

        <p className="text-xs text-[var(--color-text-tertiary)]">

          Wanted

        </p>

      </div>

      <div className="panel p-4 text-center">

        <Activity className="w-6 h-6 mx-auto mb-2 text-yellow-400"/>

        <p className="text-3xl font-bold text-yellow-400">

          {stats.surveillance}

        </p>

        <p className="text-xs text-[var(--color-text-tertiary)]">

          Surveillance

        </p>

      </div>

      <div className="panel p-4 text-center">

        <BrainCircuit className="w-6 h-6 mx-auto mb-2 text-green-400"/>

        <p className="text-3xl font-bold text-green-400">

          {stats.avgRisk}%

        </p>

        <p className="text-xs text-[var(--color-text-tertiary)]">

          Avg Risk

        </p>

      </div>

    </div>

  </div>

  {/* ================= MAIN GRID ================= */}

  <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

    {/* ================= LEFT PANEL ================= */}

    <div className="space-y-5">

      <div className="panel p-5">

        <h3 className="font-semibold flex items-center gap-2 mb-4">

          <Search className="w-4 h-4 text-[var(--color-accent)]"/>

          Suspect Registry

        </h3>

        <div className="relative">

          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--color-text-tertiary)]"/>

          <input

            value={search}

            onChange={(e)=>{

              setSearch(e.target.value);

              fetchSuspects();

            }}

            placeholder="Search suspect..."

            className="w-full pl-10 pr-4 py-3 rounded-xl bg-[var(--color-surface-2)] border border-[var(--color-border)] outline-none"

          />

        </div>

        <select

          value={gang}

          onChange={(e)=>setGang(e.target.value)}

          className="w-full mt-4 rounded-xl bg-[var(--color-surface-2)] border border-[var(--color-border)] p-3"

        >

          <option value="">All Gangs</option>

          <option value="D-Company">

            D-Company

          </option>

          <option value="Neeraj Bawana Gang">

            Neeraj Bawana Gang

          </option>

          <option value="Lawrence Bishnoi Crime Syndicate">

            Lawrence Bishnoi Crime Syndicate

          </option>

        </select>

        <select

          value={status}

          onChange={(e)=>setStatus(e.target.value)}

          className="w-full mt-3 rounded-xl bg-[var(--color-surface-2)] border border-[var(--color-border)] p-3"

        >

          <option value="">All Status</option>

          <option value="ACTIVE">Active</option>

          <option value="WANTED">Wanted</option>

          <option value="IN_CUSTODY">In Custody</option>

          <option value="UNDER_SURVEILLANCE">

            Under Surveillance

          </option>

          <option value="RELEASED">

            Released

          </option>

        </select>

      </div>

      <div className="panel p-3 max-h-[700px] overflow-y-auto">

        {loading ? (

          <div className="py-20 text-center">

            <Loader2 className="w-8 h-8 animate-spin mx-auto text-[var(--color-accent)]"/>

            <p className="mt-4 text-sm text-[var(--color-text-tertiary)]">

              Loading suspects...

            </p>

          </div>

        ) : (

          suspects.map((suspect)=>(

            <motion.div

              key={suspect.id}

              whileHover={{scale:1.02}}

              whileTap={{scale:0.98}}

              onClick={()=>{

                setSelectedSuspect(suspect);

                setAiDossier("");

              }}

              className={`mb-3 rounded-xl border cursor-pointer p-4 transition-all ${
                selectedSuspect?.id===suspect.id
                  ? "border-[var(--color-accent)] bg-[var(--color-accent-soft)]"
                  : "border-[var(--color-border)] bg-[var(--color-surface-2)]"
              }`}

            >

              <div className="flex justify-between">

                <div>

                  <h4 className="font-semibold">

                    {suspect.name}

                  </h4>

                  <p className="text-xs text-[var(--color-text-tertiary)] mt-1">

                    {suspect.alias==="None"

                      ? "No Alias"

                      : suspect.alias}

                  </p>

                </div>

                <span

                  className={`px-2 py-1 rounded-full border text-[10px] ${statusStyle(suspect.status)}`}

                >

                  {suspect.status.replace("_"," ")}

                </span>

              </div>

              <div className="mt-4 flex justify-between">

                <span className="text-xs text-[var(--color-text-tertiary)]">

                  Threat Level

                </span>

                <span className={`font-semibold ${riskColor(suspect.riskScore)}`}>

                  {threatLevel(suspect.riskScore)}

                </span>

              </div>

            </motion.div>

          ))

        )}

      </div>

    </div>

    {/* ================= RIGHT PANEL ================= */}

    <div className="xl:col-span-2">

      <AnimatePresence mode="wait">

        {selectedSuspect && (

          <motion.div

            key={selectedSuspect.id}

            initial={{opacity:0,y:10}}

            animate={{opacity:1,y:0}}

            exit={{opacity:0}}

            transition={{duration:0.25}}

            className="space-y-6"
          >
            {/* ================= PROFILE ================= */}

<div className="panel p-6">

  <div className="grid lg:grid-cols-3 gap-8">

    {/* Avatar */}

    <div className="flex flex-col items-center">

      <div className="relative">

        <svg width="180" height="180" className="-rotate-90">

          <circle
            cx="90"
            cy="90"
            r="74"
            fill="none"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="12"
          />

          <motion.circle
            cx="90"
            cy="90"
            r="74"
            fill="none"
            stroke="#3B82F6"
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={465}
            initial={{ strokeDashoffset: 465 }}
            animate={{
              strokeDashoffset:
                465 -
                (465 * selectedSuspect.riskScore) / 100,
            }}
            transition={{ duration: 1 }}
          />

        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center">

          <User className="w-10 h-10 text-[var(--color-accent)]" />

          <span
            className={`text-3xl font-bold ${riskColor(
              selectedSuspect.riskScore
            )}`}
          >
            {selectedSuspect.riskScore}%
          </span>

          <span className="text-xs text-[var(--color-text-tertiary)]">
            {threatLevel(selectedSuspect.riskScore)}
          </span>

        </div>

      </div>

      <div className="mt-6 w-32 h-32 rounded-2xl overflow-hidden border border-[var(--color-border)] bg-[var(--color-surface-2)] flex items-center justify-center">

        {selectedSuspect.photoUrl ? (

          <img
            src={selectedSuspect.photoUrl}
            alt={selectedSuspect.name}
            className="w-full h-full object-cover"
          />

        ) : (

          <User className="w-14 h-14 text-[var(--color-text-tertiary)]"/>

        )}

      </div>

    </div>

    {/* Details */}

    <div className="lg:col-span-2">

      <div className="flex justify-between flex-wrap gap-4">

        <div>

          <h2 className="text-3xl font-bold">

            {selectedSuspect.name}

          </h2>

          <p className="text-lg text-[var(--color-accent)] mt-1">

            {selectedSuspect.alias === "None"
              ? "No Known Alias"
              : `"${selectedSuspect.alias}"`}

          </p>

        </div>

        <span
          className={`px-4 py-2 rounded-full border ${statusStyle(
            selectedSuspect.status
          )}`}
        >
          {selectedSuspect.status.replace("_", " ")}
        </span>

      </div>

      <div className="grid md:grid-cols-2 gap-4 mt-8">

        <div className="panel p-4">

          <p className="text-xs text-[var(--color-text-tertiary)]">

            Gender

          </p>

          <p className="font-semibold mt-2">

            {selectedSuspect.gender}

          </p>

        </div>

        <div className="panel p-4">

          <p className="text-xs text-[var(--color-text-tertiary)]">

            Age

          </p>

          <p className="font-semibold mt-2">

            {selectedSuspect.age} Years

          </p>

        </div>

        <div className="panel p-4">

          <p className="text-xs text-[var(--color-text-tertiary)]">

            Gang

          </p>

          <p className="font-semibold mt-2">

            {selectedSuspect.gangAffiliation}

          </p>

        </div>

        <div className="panel p-4">

          <p className="text-xs text-[var(--color-text-tertiary)]">

            Criminal Records

          </p>

          <p className="font-semibold mt-2">

            {selectedSuspect.criminalRecordCount}

          </p>

        </div>

      </div>

      <div className="grid md:grid-cols-2 gap-4 mt-5">

        <div className="panel p-4">

          <div className="flex items-center gap-2 mb-2">

            <Home className="w-4 h-4 text-blue-400"/>

            <span className="font-medium">

              Address

            </span>

          </div>

          <p className="text-sm text-[var(--color-text-secondary)] leading-6">

            {selectedSuspect.address}

          </p>

        </div>

        <div className="panel p-4">

          <div className="flex items-center gap-2 mb-2">

            <MapPin className="w-4 h-4 text-red-400"/>

            <span className="font-medium">

              District

            </span>

          </div>

          <p>

            {selectedSuspect.district}

          </p>

          <div className="mt-4 text-xs text-[var(--color-text-tertiary)]">

            Lat:
            {" "}
            {selectedSuspect.lastKnownLatitude.toFixed(4)}

            <br/>

            Lon:
            {" "}
            {selectedSuspect.lastKnownLongitude.toFixed(4)}

          </div>

        </div>

      </div>

    </div>

  </div>

</div>
{/* ================= CONTACT & INTELLIGENCE ================= */}

<div className="grid lg:grid-cols-2 gap-6">

  {/* Phone Numbers */}

  <div className="panel p-5">

    <div className="flex items-center gap-2 mb-5">

      <Phone className="w-5 h-5 text-green-400"/>

      <h3 className="font-semibold">

        Monitored Phone Numbers

      </h3>

    </div>

    {selectedSuspect.phoneNumbers.length > 0 ? (

      <div className="space-y-3">

        {selectedSuspect.phoneNumbers.map((phone,index)=>(

          <div

            key={index}

            className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-2)] px-4 py-3"

          >

            {phone}

          </div>

        ))}

      </div>

    ) : (

      <p className="text-sm text-[var(--color-text-tertiary)]">

        No monitored phone numbers.

      </p>

    )}

  </div>

  {/* Intelligence */}

  <div className="panel p-5">

    <div className="flex items-center gap-2 mb-5">

      <BrainCircuit className="w-5 h-5 text-violet-400"/>

      <h3 className="font-semibold">

        Intelligence Assessment

      </h3>

    </div>

    <div className="space-y-4">

      <div>

        <div className="flex justify-between mb-2">

          <span className="text-sm">

            Threat Index

          </span>

          <span className={`font-semibold ${riskColor(selectedSuspect.riskScore)}`}>

            {selectedSuspect.riskScore}%

          </span>

        </div>

        <div className="h-2 rounded-full bg-white/5 overflow-hidden">

          <motion.div

            initial={{width:0}}

            animate={{

              width:`${selectedSuspect.riskScore}%`

            }}

            transition={{duration:1}}

            className="h-full bg-gradient-to-r from-red-500 via-orange-400 to-yellow-400"

          />

        </div>

      </div>

      <div>

        <div className="flex justify-between mb-2">

          <span className="text-sm">

            Criminal Activity

          </span>

          <span className="font-semibold">

            {selectedSuspect.criminalRecordCount} Cases

          </span>

        </div>

      </div>

      <div>

        <div className="flex justify-between mb-2">

          <span className="text-sm">

            Status

          </span>

          <span className={`font-semibold ${riskColor(selectedSuspect.riskScore)}`}>

            {threatLevel(selectedSuspect.riskScore)}

          </span>

        </div>

      </div>

    </div>

  </div>

</div>

{/* ================= IDENTIFICATION ================= */}

<div className="grid md:grid-cols-3 gap-5">

  <div className="panel p-5">

    <p className="text-xs text-[var(--color-text-tertiary)]">

      Suspect ID

    </p>

    <p className="mt-2 text-lg font-bold">

      {selectedSuspect.id}

    </p>

  </div>

  <div className="panel p-5">

    <p className="text-xs text-[var(--color-text-tertiary)]">

      Linked Cases

    </p>

    <p className="mt-2 text-lg font-bold">

      {selectedSuspect.linkedCaseIds.length}

    </p>

  </div>

  <div className="panel p-5">

    <p className="text-xs text-[var(--color-text-tertiary)]">

      Identifying Marks

    </p>

    <p className="mt-2 leading-6">

      {selectedSuspect.identifyingMarks}

    </p>

  </div>

</div>

{/* ================= LINKED CASES ================= */}

<div className="panel p-6">

  <div className="flex items-center gap-2 mb-5">

    <FileText className="w-5 h-5 text-blue-400"/>

    <h3 className="font-semibold">

      Linked Criminal Cases

    </h3>

  </div>

  {selectedSuspect.linkedCaseIds.length>0 ? (

    <div className="grid md:grid-cols-2 gap-4">

      {selectedSuspect.linkedCaseIds.map((caseId,index)=>(

        <motion.div

          key={index}

          whileHover={{scale:1.02}}

          className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-2)] p-4"

        >

          <div className="flex justify-between items-center">

            <div>

              <p className="text-xs text-[var(--color-text-tertiary)]">

                Case File

              </p>

              <h4 className="font-semibold mt-1">

                {caseId}

              </h4>

            </div>

            <ChevronRight className="w-5 h-5 text-[var(--color-text-tertiary)]"/>

          </div>

        </motion.div>

      ))}

    </div>

  ):(

    <div className="py-10 text-center text-[var(--color-text-tertiary)]">

      No linked case records available.

    </div>

  )}

</div>
{/* ================= AI DOSSIER ================= */}

<div className="panel p-6">

  <div className="flex flex-col lg:flex-row justify-between lg:items-center gap-4 mb-6">

    <div>

      <div className="flex items-center gap-2">

        <Sparkles className="w-5 h-5 text-violet-400"/>

        <h3 className="text-xl font-semibold">

          AI Criminal Dossier

        </h3>

      </div>

      <p className="text-sm text-[var(--color-text-tertiary)] mt-2">

        Generate an AI-powered intelligence summary for this suspect.

      </p>

    </div>

    <button

      onClick={() => generateDossier(selectedSuspect)}

      disabled={isGeneratingDossier}

      className="px-5 py-3 rounded-xl bg-[var(--color-accent)] text-white font-medium hover:opacity-90 disabled:opacity-50 transition"

    >

      {isGeneratingDossier ? (

        <span className="flex items-center gap-2">

          <Loader2 className="w-4 h-4 animate-spin"/>

          Generating...

        </span>

      ) : (

        <span className="flex items-center gap-2">

          <Sparkles className="w-4 h-4"/>

          Generate Report

        </span>

      )}

    </button>

  </div>

  <AnimatePresence mode="wait">

    {aiDossier ? (

      <motion.div

        key="report"

        initial={{ opacity: 0, y: 10 }}

        animate={{ opacity: 1, y: 0 }}

        exit={{ opacity: 0 }}

        className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-2)] p-6 whitespace-pre-wrap leading-8"

      >

        {aiDossier}

      </motion.div>

    ) : (

      <motion.div

        key="empty"

        initial={{ opacity: 0 }}

        animate={{ opacity: 1 }}

        className="rounded-2xl border border-dashed border-[var(--color-border)] py-16 text-center"

      >

        <BrainCircuit className="w-14 h-14 mx-auto text-violet-400 mb-4"/>

        <h4 className="text-lg font-semibold">

          AI Report Not Generated

        </h4>

        <p className="mt-2 text-[var(--color-text-tertiary)]">

          Press <strong>Generate Report</strong> to create a complete criminal intelligence dossier.

        </p>

      </motion.div>

    )}

  </AnimatePresence>

</div>

{/* ================= NOTES ================= */}

{selectedSuspect.notes && (

  <div className="panel p-6">

    <div className="flex items-center gap-2 mb-4">

      <Calendar className="w-5 h-5 text-orange-400"/>

      <h3 className="font-semibold">

        Investigation Notes

      </h3>

    </div>

    <p className="leading-8 whitespace-pre-wrap text-[var(--color-text-secondary)]">

      {selectedSuspect.notes}

    </p>

  </div>

)}

          </motion.div>

        )}

      </AnimatePresence>

    </div>

  </div>

</div>

  );

}