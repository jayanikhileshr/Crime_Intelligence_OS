import React, { useEffect, useMemo, useState } from "react";
import { dataStore } from "../dataStore";
import { AnimatePresence, motion } from "motion/react";

import {
  Search,
  ShieldAlert,
  Users,
  AlertTriangle,
  Activity,
  BrainCircuit,
  Loader2,
  User,
  Phone,
  Home,
  MapPin,
  Sparkles,
  Calendar,
  FileText,
} from "lucide-react";

import { Suspect } from "../types";

interface Props {
  onSelectSuspectId?: string | null;
}

export default function SuspectDossier({
  onSelectSuspectId,
}: Props) {

  const [suspects, setSuspects] = useState<Suspect[]>([]);
  const [selected, setSelected] = useState<Suspect | null>(null);

  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [gang, setGang] = useState("");

  const [report, setReport] = useState("");
  const [generating, setGenerating] = useState(false);

  useEffect(() => {
    fetchSuspects();
  }, [status, gang]);

  useEffect(() => {
    if (onSelectSuspectId) {
      loadSingle(onSelectSuspectId);
    }
  }, [onSelectSuspectId]);

 async function fetchSuspects() {
  setLoading(true);

  let list = [...dataStore.suspects];

  if (search.trim()) {
    const q = search.toLowerCase();

    list = list.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.alias.toLowerCase().includes(q)
    );
  }

  if (status) {
    list = list.filter((s) => s.status === status);
  }

  if (gang) {
    list = list.filter((s) =>
      (s.gangAffiliation ?? "")
        .toLowerCase()
        .includes(gang.toLowerCase())
    );
  }

  setSuspects(list);

  if (!selected && list.length > 0) {
    setSelected(list[0]);
  }

  setLoading(false);
}

  async function loadSingle(id: string) {

  const suspect = dataStore.getSuspect(id);

  if (suspect) {
    setSelected(suspect);
    setReport("");
  }

}

  async function generateReport() {

  if (!selected) return;

  setGenerating(true);

  await new Promise((r) => setTimeout(r, 800));

  setReport(`
AI CRIMINAL DOSSIER

Name: ${selected.name}
Alias: ${selected.alias}
Status: ${selected.status}

Risk Score: ${selected.riskScore}%

Gang: ${selected.gangAffiliation || "None"}

Criminal Records:
${selected.criminalRecordCount}

Recommendation:
Maintain continuous surveillance and monitor communications, financial activity, and known associates.
`);

  setGenerating(false);

}

  function statusColor(status: Suspect["status"]) {
    switch (status) {
      case "WANTED":
        return "bg-red-500/10 text-red-400 border-red-500/20";

      case "IN_CUSTODY":
        return "bg-green-500/10 text-green-400 border-green-500/20";

      case "UNDER_SURVEILLANCE":
        return "bg-yellow-500/10 text-yellow-400 border-yellow-500/20";

      case "ACTIVE":
        return "bg-blue-500/10 text-blue-400 border-blue-500/20";

      case "RELEASED":
        return "bg-gray-500/10 text-gray-300 border-gray-500/20";

      default:
        return "bg-white/5";
    }
  }

  function threat(score: number) {
    if (score >= 80) return "Critical";
    if (score >= 60) return "High";
    if (score >= 40) return "Medium";
    return "Low";
  }

  function riskColor(score: number) {
    if (score >= 80) return "text-red-400";
    if (score >= 60) return "text-orange-400";
    if (score >= 40) return "text-yellow-400";
    return "text-green-400";
  }

  const stats = useMemo(() => ({
    total: suspects.length,

    wanted: suspects.filter(
      s => s.status === "WANTED"
    ).length,

    surveillance: suspects.filter(
      s => s.status === "UNDER_SURVEILLANCE"
    ).length,

    avgRisk:
      suspects.length === 0
        ? 0
        : Math.round(
            suspects.reduce(
              (a, b) => a + b.riskScore,
              0
            ) / suspects.length
          ),
  }), [suspects]);

  return (

<div className="space-y-6">
  {/* ================= HEADER ================= */}

<div className="flex flex-col lg:flex-row justify-between gap-6">

  <div className="flex items-center gap-4">

    <div className="w-14 h-14 rounded-2xl bg-[var(--color-accent-soft)] flex items-center justify-center">

      <ShieldAlert className="w-7 h-7 text-[var(--color-accent)]"/>

    </div>

    <div>

      <h1 className="text-3xl font-bold">

        Criminal Intelligence Dossier

      </h1>

      <p className="text-sm text-[var(--color-text-tertiary)] mt-1">

        AI-powered suspect profiling & criminal intelligence

      </p>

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

          onChange={(e)=>setSearch(e.target.value)}

          onKeyDown={(e)=>{

            if(e.key==="Enter"){

              fetchSuspects();

            }

          }}

          placeholder="Search suspect..."

          className="w-full pl-10 pr-4 py-3 rounded-xl bg-[var(--color-surface-2)] border border-[var(--color-border)] outline-none"

        />

      </div>

      <button

        onClick={fetchSuspects}

        className="mt-3 w-full rounded-xl bg-[var(--color-accent)] py-3 text-white font-medium"

      >

        Search

      </button>

      <select

        value={status}

        onChange={(e)=>setStatus(e.target.value)}

        className="w-full mt-4 rounded-xl bg-[var(--color-surface-2)] border border-[var(--color-border)] p-3"

      >

        <option value="">All Status</option>

        <option value="ACTIVE">Active</option>

        <option value="WANTED">Wanted</option>

        <option value="IN_CUSTODY">In Custody</option>

        <option value="UNDER_SURVEILLANCE">Under Surveillance</option>

        <option value="RELEASED">Released</option>

      </select>

      <input

        value={gang}

        onChange={(e)=>setGang(e.target.value)}

        placeholder="Filter by gang"

        className="w-full mt-3 rounded-xl bg-[var(--color-surface-2)] border border-[var(--color-border)] p-3"

      />

    </div>

    <div className="panel p-3 max-h-[720px] overflow-y-auto">

      {loading ? (

        <div className="py-20 text-center">

          <Loader2 className="w-8 h-8 animate-spin mx-auto text-[var(--color-accent)]"/>

          <p className="mt-4 text-sm">

            Loading suspects...

          </p>

        </div>

      ) : suspects.length===0 ? (

        <div className="py-20 text-center">

          <User className="w-12 h-12 mx-auto opacity-40"/>

          <p className="mt-4">

            No suspects found.

          </p>

        </div>

      ) : (

        suspects.map((suspect)=>(

          <motion.div

            key={suspect.id}

            whileHover={{scale:1.02}}

            whileTap={{scale:.98}}

            onClick={()=>{

              setSelected(suspect);

              setReport("");

            }}

            className={`mb-3 rounded-xl border cursor-pointer p-4 transition-all ${
              selected?.id===suspect.id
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

                className={`px-2 py-1 rounded-full border text-[10px] ${statusColor(suspect.status)}`}

              >

                {suspect.status.replace("_"," ")}

              </span>

            </div>

            <div className="mt-4">

              <div className="flex justify-between text-xs mb-2">

                <span>

                  Threat Level

                </span>

                <span className={riskColor(suspect.riskScore)}>

                  {threat(suspect.riskScore)}

                </span>

              </div>

              <div className="h-2 rounded-full bg-white/10 overflow-hidden">

                <motion.div

                  initial={{width:0}}

                  animate={{

                    width:`${suspect.riskScore}%`

                  }}

                  transition={{duration:.8}}

                  className="h-full bg-gradient-to-r from-green-500 via-yellow-400 to-red-500"

                />

              </div>

            </div>

          </motion.div>

        ))

      )}

    </div>

  </div>

  {/* ================= RIGHT PANEL ================= */}

  <div className="xl:col-span-2">

    <AnimatePresence mode="wait">

      {selected && (

        <motion.div

          key={selected.id}

          initial={{opacity:0,y:10}}

          animate={{opacity:1,y:0}}

          exit={{opacity:0}}

          className="space-y-6"

        >
          {/* ================= PROFILE ================= */}

<div className="panel p-6">

<div className="grid lg:grid-cols-3 gap-8">

{/* LEFT */}

<div className="flex flex-col items-center">

<div className="relative">

<svg width="180" height="180" className="-rotate-90">

<circle

cx="90"

cy="90"

r="74"

fill="none"

stroke="rgba(255,255,255,.08)"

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

initial={{strokeDashoffset:465}}

animate={{

strokeDashoffset:

465-(465*selected.riskScore)/100

}}

transition={{duration:1}}

/>

</svg>

<div className="absolute inset-0 flex flex-col items-center justify-center">

<User className="w-10 h-10 text-[var(--color-accent)]"/>

<p className={`text-3xl font-bold ${riskColor(selected.riskScore)}`}>

{selected.riskScore}%

</p>

<p className="text-xs">

{threat(selected.riskScore)}

</p>

</div>

</div>

<div className="mt-8 w-36 h-36 rounded-2xl overflow-hidden border border-[var(--color-border)] bg-[var(--color-surface-2)] flex items-center justify-center">

{selected.photoUrl ? (

<img

src={selected.photoUrl}

alt={selected.name}

className="w-full h-full object-cover"

/>

):(

<User className="w-14 h-14 text-[var(--color-text-tertiary)]"/>

)}

</div>

</div>

{/* RIGHT */}

<div className="lg:col-span-2">

<div className="flex justify-between flex-wrap gap-4">

<div>

<h2 className="text-3xl font-bold">

{selected.name}

</h2>

<p className="text-lg text-[var(--color-accent)] mt-2">

{selected.alias==="None"

? "No Known Alias"

: `"${selected.alias}"`}

</p>

</div>

<span

className={`px-4 py-2 rounded-full border h-fit ${statusColor(selected.status)}`}

>

{selected.status.replaceAll("_"," ")}

</span>

</div>

<div className="grid md:grid-cols-2 gap-4 mt-8">

<div className="panel p-4">

<p className="text-xs text-[var(--color-text-tertiary)]">

Gender

</p>

<p className="mt-2 font-semibold">

{selected.gender}

</p>

</div>

<div className="panel p-4">

<p className="text-xs text-[var(--color-text-tertiary)]">

Age

</p>

<p className="mt-2 font-semibold">

{selected.age} Years

</p>

</div>

<div className="panel p-4">

<p className="text-xs text-[var(--color-text-tertiary)]">

Gang

</p>

<p className="mt-2 font-semibold">

{selected.gangAffiliation || "None"}

</p>

</div>

<div className="panel p-4">

<p className="text-xs text-[var(--color-text-tertiary)]">

Criminal Records

</p>

<p className="mt-2 font-semibold">

{selected.criminalRecordCount}

</p>

</div>

<div className="panel p-4 md:col-span-2">

<div className="flex items-center gap-2 mb-2">

<Home className="w-4 h-4 text-blue-400"/>

<span className="font-medium">

Address

</span>

</div>

<p className="leading-7">

{selected.address}

</p>

</div>

<div className="panel p-4">

<div className="flex items-center gap-2 mb-2">

<MapPin className="w-4 h-4 text-red-400"/>

<span>

District

</span>

</div>

<p>

{selected.district}

</p>

</div>

<div className="panel p-4">

<p className="text-xs text-[var(--color-text-tertiary)]">

Last Known Location

</p>

<p className="mt-2">

{selected.lastKnownLatitude.toFixed(4)}

<br/>

{selected.lastKnownLongitude.toFixed(4)}

</p>

</div>

<div className="panel p-4 md:col-span-2">

<p className="text-xs text-[var(--color-text-tertiary)]">

Identifying Marks

</p>

<p className="mt-2 leading-7">

{selected.identifyingMarks}

</p>

</div>

</div>

</div>

</div>

</div>

{/* ================= PHONE NUMBERS ================= */}

<div className="panel p-6">

<div className="flex items-center gap-2 mb-5">

<Phone className="w-5 h-5 text-green-400"/>

<h3 className="font-semibold">

Monitored Phone Numbers

</h3>

</div>

{selected.phoneNumbers.length>0 ? (

<div className="space-y-3">

{selected.phoneNumbers.map((phone,index)=>(

<div

key={index}

className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-2)] px-4 py-3"

>

{phone}

</div>

))}

</div>

):(

<p className="text-sm text-[var(--color-text-tertiary)]">

No phone numbers available.

</p>

)}

</div>

{/* ================= LINKED CASES ================= */}

<div className="panel p-6">

<div className="flex items-center gap-2 mb-5">

<FileText className="w-5 h-5 text-blue-400"/>

<h3 className="font-semibold">

Linked Criminal Cases

</h3>

</div>

{selected.linkedCaseIds.length>0 ? (

<div className="grid md:grid-cols-2 gap-4">

{selected.linkedCaseIds.map((caseId,index)=>(

<div

key={index}

className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-2)] p-4"

>

<p className="text-xs text-[var(--color-text-tertiary)]">

Case ID

</p>

<p className="mt-2 font-semibold">

{caseId}

</p>

</div>

))}

</div>

):(

<div className="py-10 text-center text-[var(--color-text-tertiary)]">

No linked cases available.

</div>

)}

</div>
{/* ================= AI DOSSIER ================= */}

<div className="panel p-6">

<div className="flex justify-between items-center mb-5">

<div className="flex items-center gap-2">

<Sparkles className="w-5 h-5 text-[var(--color-accent)]"/>

<h3 className="font-semibold">

AI Intelligence Report

</h3>

</div>

<button

onClick={generateReport}

disabled={generating}

className="px-5 py-2 rounded-xl bg-[var(--color-accent)] text-white font-medium disabled:opacity-60 flex items-center gap-2"

>

{generating ? (

<>

<Loader2 className="w-4 h-4 animate-spin"/>

Generating...

</>

) : (

<>

<BrainCircuit className="w-4 h-4"/>

Generate Report

</>

)}

</button>

</div>

<div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-2)] p-5 min-h-[180px]">

{generating ? (

<div className="flex flex-col items-center justify-center py-10">

<Loader2 className="w-8 h-8 animate-spin text-[var(--color-accent)]"/>

<p className="mt-4 text-sm text-[var(--color-text-tertiary)]">

Generating intelligence report...

</p>

</div>

) : report ? (

<pre className="whitespace-pre-wrap leading-7 font-sans">

{report}

</pre>

) : (

<p className="text-[var(--color-text-tertiary)]">

Click <strong>Generate Report</strong> to create an AI-powered criminal intelligence dossier.

</p>

)}

</div>

</div>

{/* ================= NOTES ================= */}

<div className="panel p-6">

<div className="flex items-center gap-2 mb-4">

<Calendar className="w-5 h-5 text-orange-400"/>

<h3 className="font-semibold">

Officer Notes

</h3>

</div>

<div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-2)] p-5">

{selected.notes ? (

<p className="leading-7 whitespace-pre-wrap">

{selected.notes}

</p>

) : (

<p className="text-[var(--color-text-tertiary)]">

No investigation notes available.

</p>

)}

</div>

</div>

</motion.div>

)}

</AnimatePresence>

</div>

</div>

</div>


);

}