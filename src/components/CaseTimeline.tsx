import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

import {
  ShieldCheck,
  FileText,
  Fingerprint,
  Calendar,
  User,
  Search,
  MapPin,
  Scale,
  BrainCircuit,
  Activity,
  Clock3,
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  BadgeCheck,
  Sparkles,
  Target,
  CheckCircle2,
  Radar
} from "lucide-react";

import { FIR } from "../types";

interface CaseTimelineProps {
  activeCase?: FIR | null;
}

interface TimelineEvent {
  id: number;
  title: string;
  description: string;
  date: string;
  time: string;
  icon: React.ReactNode;
  tone: "info" | "warning" | "danger" | "success" | "accent";
  status: string;
  confidence: number;
  officer: string;
  location: string;
  evidence: string[];
}

export default function CaseTimeline({
  activeCase,
}: CaseTimelineProps) {

  const [expanded, setExpanded] = useState<number | null>(0);

  const investigationProgress = useMemo(() => {

    if (!activeCase) return 72;

    switch (activeCase.status) {
      case "OPEN":
        return 15;

      case "UNDER_INVESTIGATION":
        return 58;


      case "CLOSED":
        return 100;

      default:
        return 45;
    }

  }, [activeCase]);

  const aiConfidence = activeCase
    ? 92
    : 96;

  const threatLevel = activeCase
    ? "HIGH"
    : "MODERATE";

  const priorityColor =
    threatLevel === "HIGH"
      ? "bg-red-500/15 text-red-400 border-red-500/30"
      : "bg-yellow-500/15 text-yellow-300 border-yellow-500/30";

  const toneClasses: Record<string, string> = {

    info:
      "text-blue-300 bg-blue-500/10 border-blue-500/30",

    warning:
      "text-yellow-300 bg-yellow-500/10 border-yellow-500/30",

    danger:
      "text-red-400 bg-red-500/10 border-red-500/30",

    success:
      "text-green-400 bg-green-500/10 border-green-500/30",

    accent:
      "text-cyan-300 bg-cyan-500/10 border-cyan-500/30",
  };

  const timelineEvents: TimelineEvent[] = activeCase
    ? [
        {
          id: 1,
          title: "FIR Registered",
          description: `FIR ${activeCase.firNumber} successfully registered in ${activeCase.policeStationId}.`,
          date: new Date(
            activeCase.dateOfOccurrence
          ).toLocaleDateString(),

          time: new Date(
            activeCase.dateOfOccurrence
          ).toLocaleTimeString(),

          icon: <FileText size={18} />,

          tone: "info",

          status: "Completed",

          confidence: 100,

          officer:
            activeCase.investigatingOfficerName,

          location:
            activeCase.policeStationId,

          evidence: [
            "Complainant Statement",
            "FIR Copy",
            "Initial Witness Log",
          ],
        },

        {
          id: 2,
          title: "Evidence Collection",

          description:
            "Digital evidence, fingerprints and CCTV footage processed using forensic pipeline.",

          date: new Date(
            new Date(
              activeCase.dateOfOccurrence
            ).getTime() + 3 * 3600000
          ).toLocaleDateString(),

          time: "11:30 AM",

          icon: <Fingerprint size={18} />,

          tone: "warning",

          status: "Completed",

          confidence: 93,

          officer:
            activeCase.investigatingOfficerName,

          location:
            "Crime Scene",

          evidence: [
            "Latent Fingerprints",
            "CCTV Footage",
            "Mobile Tower Dump",
            "DNA Samples",
          ],
        },

        {
          id: 3,

          title: "AI Investigation",

          description:
            "Crime Intelligence OS correlated historical FIRs, suspect records and telecom metadata.",

          date: new Date().toLocaleDateString(),

          time: "02:40 PM",

          icon: <BrainCircuit size={18} />,

          tone: "accent",

          status:
            activeCase.status ===
            "UNDER_INVESTIGATION"
              ? "Running"
              : "Completed",

          confidence: aiConfidence,

          officer: "CIOS AI Engine",

          location:
            "National Crime Analytics Center",

          evidence: [
            "Face Match",
            "Vehicle Correlation",
            "Financial Pattern",
            "Call Graph Analysis",
          ],
        },

        {
          id: 4,

          title:
            activeCase.status ===
            "UNDER_INVESTIGATION"
              ? "Active Investigation"
              : "Charge Sheet Filed",

          description:
            activeCase.status ===
            "UNDER_INVESTIGATION"
              ? "Investigation team actively pursuing leads across multiple districts."
              : "Charge sheet submitted before Magistrate Court.",

          date: new Date().toLocaleDateString(),

          time: "04:10 PM",

          icon: <Scale size={18} />,

          tone:
            activeCase.status ===
            "UNDER_INVESTIGATION"
              ? "danger"
              : "success",

          status:
            activeCase.status ===
            "UNDER_INVESTIGATION"
              ? "Running"
              : "Completed",

          confidence: 98,

          officer:
            activeCase.investigatingOfficerName,

          location:
            "District Court",

          evidence: [
            "Witness Statements",
            "Forensic Report",
            "Charge Sheet",
          ],
        },
      ]
    : [];
    return (
  <div className="panel p-6 space-y-6">

    {/* Header */}
    <div className="flex items-center justify-between flex-wrap gap-4">

      <div>
        <h2 className="text-xl font-bold text-[var(--color-text-primary)] flex items-center gap-2">
          <Radar className="w-5 h-5 text-cyan-400" />
          Tactical Investigation Timeline
        </h2>

        <p className="text-sm text-[var(--color-text-tertiary)] mt-1">
          {activeCase
            ? `Case ${activeCase.firNumber}`
            : "National Crime Intelligence Dashboard"}
        </p>
      </div>

      <div
        className={`px-4 py-2 rounded-xl border font-semibold ${priorityColor}`}
      >
        Threat Level : {threatLevel}
      </div>

    </div>

    {/* AI Summary */}

    <motion.div

      initial={{ opacity: 0, y: 10 }}

      animate={{ opacity: 1, y: 0 }}

      className="rounded-2xl border border-cyan-500/20 bg-cyan-500/5 p-5"

    >

      <div className="flex items-center gap-3 mb-3">

        <BrainCircuit className="text-cyan-400" />

        <h3 className="font-semibold text-lg">
          AI Investigation Summary
        </h3>

      </div>

      <p className="text-sm leading-7 text-[var(--color-text-secondary)]">

        {activeCase
          ? `CIOS analysed historical FIR records, criminal network relationships, telecom metadata, CCTV evidence and forensic reports. AI predicts a ${aiConfidence}% likelihood that the current suspect network is connected to previous criminal activities.`
          : `Crime Intelligence OS is actively analysing live criminal intelligence feeds, interstate movement, telecom metadata, ANPR cameras and predictive policing signals.`}

      </p>

    </motion.div>

    {/* Metrics */}

    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">

      <div className="rounded-xl border border-[var(--color-border)] p-4">

        <div className="flex items-center gap-2 mb-2">

          <Activity className="text-green-400" />

          <span className="text-sm">
            Investigation
          </span>

        </div>

        <div className="text-3xl font-bold">
          {investigationProgress}%
        </div>

      </div>

      <div className="rounded-xl border border-[var(--color-border)] p-4">

        <div className="flex items-center gap-2 mb-2">

          <BrainCircuit className="text-cyan-400" />

          <span className="text-sm">
            AI Confidence
          </span>

        </div>

        <div className="text-3xl font-bold">
          {aiConfidence}%
        </div>

      </div>

      <div className="rounded-xl border border-[var(--color-border)] p-4">

        <div className="flex items-center gap-2 mb-2">

          <Target className="text-orange-400" />

          <span className="text-sm">
            Active Leads
          </span>

        </div>

        <div className="text-3xl font-bold">
          12
        </div>

      </div>

      <div className="rounded-xl border border-[var(--color-border)] p-4">

        <div className="flex items-center gap-2 mb-2">

          <ShieldCheck className="text-purple-400" />

          <span className="text-sm">
            Evidence
          </span>

        </div>

        <div className="text-3xl font-bold">
          27
        </div>

      </div>

    </div>

    {/* Progress */}

    <div className="rounded-xl border border-[var(--color-border)] p-5">

      <div className="flex justify-between mb-3">

        <span className="font-medium">
          Investigation Progress
        </span>

        <span>
          {investigationProgress}%
        </span>

      </div>

      <div className="h-3 rounded-full bg-[var(--color-surface-2)] overflow-hidden">

        <motion.div

          initial={{ width: 0 }}

          animate={{
            width: `${investigationProgress}%`,
          }}

          transition={{
            duration: 1,
          }}

          className="h-full rounded-full bg-gradient-to-r from-cyan-500 via-blue-500 to-green-500"

        />

      </div>

    </div>

    {/* Timeline */}

    <div className="relative border-l border-[var(--color-border)] ml-4 pl-8 space-y-6">

      {timelineEvents.map((event) => (

        <motion.div

          key={event.id}

          initial={{
            opacity: 0,
            x: -20,
          }}

          animate={{
            opacity: 1,
            x: 0,
          }}

          className="relative"

        >

          <div
            className={`absolute -left-12 top-1 w-8 h-8 rounded-full flex items-center justify-center border ${toneClasses[event.tone]}`}
          >
            {event.icon}
          </div>

          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-2)] overflow-hidden">

            <button

              onClick={() =>
                setExpanded(
                  expanded === event.id
                    ? null
                    : event.id
                )
              }

              className="w-full p-5 text-left flex justify-between items-center"

            >

              <div>

                <div className="flex items-center gap-3 mb-2">

                  <h3 className="font-semibold text-lg">

                    {event.title}

                  </h3>

                  <span
                    className={`px-2 py-1 rounded-full text-xs border ${toneClasses[event.tone]}`}
                  >
                    {event.status}
                  </span>

                </div>

                <div className="text-sm text-[var(--color-text-tertiary)] flex items-center gap-2">

                  <Calendar size={14} />

                  {event.date}

                  •

                  {event.time}

                </div>

              </div>

              {expanded === event.id ? (
                <ChevronUp />
              ) : (
                <ChevronDown />
              )}

            </button>

            <AnimatePresence>

              {expanded === event.id && (

                <motion.div

                  initial={{
                    height: 0,
                    opacity: 0,
                  }}

                  animate={{
                    height: "auto",
                    opacity: 1,
                  }}

                  exit={{
                    height: 0,
                    opacity: 0,
                  }}

                  className="overflow-hidden border-t border-[var(--color-border)]"
                >
                                    <div className="p-5 space-y-5">

                    <p className="text-sm leading-7 text-[var(--color-text-secondary)]">
                      {event.description}
                    </p>

                    <div className="grid md:grid-cols-2 gap-5">

                      <div className="rounded-xl border border-[var(--color-border)] p-4">

                        <div className="flex items-center gap-2 mb-3">
                          <User size={16} />
                          <span className="font-semibold">
                            Investigating Officer
                          </span>
                        </div>

                        <div className="text-sm">
                          {event.officer}
                        </div>

                      </div>

                      <div className="rounded-xl border border-[var(--color-border)] p-4">

                        <div className="flex items-center gap-2 mb-3">
                          <MapPin size={16} />
                          <span className="font-semibold">
                            Investigation Location
                          </span>
                        </div>

                        <div className="text-sm">
                          {event.location}
                        </div>

                      </div>

                    </div>

                    <div className="rounded-xl border border-[var(--color-border)] p-4">

                      <div className="flex items-center justify-between mb-3">

                        <div className="flex items-center gap-2">
                          <BrainCircuit
                            size={16}
                            className="text-cyan-400"
                          />
                          <span className="font-semibold">
                            AI Confidence
                          </span>
                        </div>

                        <span className="font-bold text-cyan-400">
                          {event.confidence}%
                        </span>

                      </div>

                      <div className="h-2 rounded-full bg-[var(--color-surface)] overflow-hidden">

                        <motion.div
                          initial={{ width: 0 }}
                          animate={{
                            width: `${event.confidence}%`,
                          }}
                          transition={{ duration: 1 }}
                          className="h-full bg-gradient-to-r from-cyan-500 to-green-500 rounded-full"
                        />

                      </div>

                    </div>

                    <div className="rounded-xl border border-[var(--color-border)] p-4">

                      <div className="flex items-center gap-2 mb-4">

                        <Fingerprint
                          size={16}
                          className="text-orange-400"
                        />

                        <span className="font-semibold">
                          Evidence Collected
                        </span>

                      </div>

                      <div className="grid md:grid-cols-2 gap-3">

                        {event.evidence.map((item, index) => (

                          <div
                            key={index}
                            className="flex items-center gap-2 rounded-lg border border-[var(--color-border)] p-3"
                          >

                            <CheckCircle2
                              size={16}
                              className="text-green-400"
                            />

                            <span className="text-sm">
                              {item}
                            </span>

                          </div>

                        ))}

                      </div>

                    </div>

                    <div className="grid md:grid-cols-3 gap-4">

                      <div className="rounded-xl border border-[var(--color-border)] p-4">

                        <div className="flex items-center gap-2 mb-2">
                          <Clock3
                            size={15}
                            className="text-yellow-400"
                          />
                          <span className="text-sm">
                            Elapsed Time
                          </span>
                        </div>

                        <div className="text-2xl font-bold">
                          {event.id * 6} hrs
                        </div>

                      </div>

                      <div className="rounded-xl border border-[var(--color-border)] p-4">

                        <div className="flex items-center gap-2 mb-2">
                          <Sparkles
                            size={15}
                            className="text-cyan-400"
                          />
                          <span className="text-sm">
                            AI Matches
                          </span>
                        </div>

                        <div className="text-2xl font-bold">
                          {event.id * 8}
                        </div>

                      </div>

                      <div className="rounded-xl border border-[var(--color-border)] p-4">

                        <div className="flex items-center gap-2 mb-2">
                          <AlertTriangle
                            size={15}
                            className="text-red-400"
                          />
                          <span className="text-sm">
                            Risk Level
                          </span>
                        </div>

                        <div className="text-2xl font-bold text-red-400">
                          HIGH
                        </div>

                      </div>

                    </div>

                  </div>

                </motion.div>

              )}

            </AnimatePresence>

          </div>

        </motion.div>

      ))}

    </div>

  </div>

);
}