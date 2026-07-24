import React from "react";
import { motion } from "motion/react";
import { ShieldCheck, FileText, Fingerprint, Calendar, User, Search, MapPin, Scale } from "lucide-react";
import { FIR } from "../types";

interface CaseTimelineProps {
  activeCase?: FIR | null;
}

export default function CaseTimeline({ activeCase }: CaseTimelineProps) {
  // If no case is selected, display generic high-impact timeline for NCR
  const timelineSteps = activeCase ? [
    {
      title: "FIR incident registered",
      desc: `First Information Report filed by complainant. Lodged securely at ${activeCase.policeStationName}.`,
      date: new Date(activeCase.dateOfReporting).toLocaleDateString(),
      time: new Date(activeCase.dateOfReporting).toLocaleTimeString(),
      icon: <FileText className="w-4 h-4" />,
      tone: "info"
    },
    {
      title: "Investigating officer assigned",
      desc: `Officer ${activeCase.investigatingOfficerName} assigned as primary investigator under direct commissioner supervision.`,
      date: new Date(new Date(activeCase.dateOfReporting).getTime() + 2 * 3600000).toLocaleDateString(),
      time: new Date(new Date(activeCase.dateOfReporting).getTime() + 2 * 3600000).toLocaleTimeString(),
      icon: <User className="w-4 h-4" />,
      tone: "accent"
    },
    {
      title: "Forensics & signal analysis",
      desc: "Lifting latent prints at scene of crime. Mobile coordinate check initiated for active suspect IMSIs during window.",
      date: new Date(new Date(activeCase.dateOfOccurrence).getTime() + 12 * 3600000).toLocaleDateString(),
      time: new Date(new Date(activeCase.dateOfOccurrence).getTime() + 12 * 3600000).toLocaleTimeString(),
      icon: <Fingerprint className="w-4 h-4" />,
      tone: "warning"
    },
    {
      title: activeCase.status === "INVESTIGATION" ? "Active surveillance & investigation" : "Court proceedings / charge sheet filed",
      desc: activeCase.status === "INVESTIGATION"
        ? "Active interrogation sweeps on local gang cells. Financial asset audits currently in progress."
        : `Official charge sheet submitted to Magistrate court under relevant provisions (${activeCase.sections.join(", ")}).`,
      date: new Date(Date.now() - 2 * 24 * 3600 * 1000).toLocaleDateString(),
      time: "10:30 AM",
      icon: <Scale className="w-4 h-4" />,
      tone: activeCase.status === "INVESTIGATION" ? "danger" : "success"
    }
  ] : [
    {
      title: "Intelligence grid bootstrapped",
      desc: "CIOS core systems activated. Port-binding mapped to live telemetry networks.",
      date: "08/07/2026",
      time: "06:00 AM",
      icon: <ShieldCheck className="w-4 h-4" />,
      tone: "success"
    },
    {
      title: "ANPR speed radar lock",
      desc: "Automatic Number Plate Recognition system synced with outer Delhi and Mumbai checking posts.",
      date: "08/07/2026",
      time: "08:15 AM",
      icon: <MapPin className="w-4 h-4" />,
      tone: "info"
    },
    {
      title: "Interstate patrol redirects",
      desc: "Predictive model suggests high-risk probability sectors; 3 active patrol squads routed dynamically.",
      date: "08/07/2026",
      time: "11:45 AM",
      icon: <Search className="w-4 h-4" />,
      tone: "accent"
    }
  ];

  const toneClasses: Record<string, string> = {
    info: "text-[var(--color-info)] bg-[var(--color-info-soft)] border-[var(--color-info)]/20",
    accent: "text-[var(--color-accent)] bg-[var(--color-accent-soft)] border-[var(--color-accent-border)]",
    warning: "text-[var(--color-warning)] bg-[var(--color-warning-soft)] border-[var(--color-warning)]/20",
    danger: "text-[var(--color-danger)] bg-[var(--color-danger-soft)] border-[var(--color-danger)]/20",
    success: "text-[var(--color-success)] bg-[var(--color-success-soft)] border-[var(--color-success)]/20"
  };

  return (
    <div className="panel p-6 text-left">
      <div className="mb-6">
        <h4 className="text-sm font-semibold text-[var(--color-text-primary)]">
          {activeCase ? `Case timeline: ${activeCase.firNumber}` : "Tactical system chronology"}
        </h4>
        <p className="text-[12.5px] text-[var(--color-text-tertiary)] mt-0.5">Audited investigation steps</p>
      </div>

      <div className="relative pl-6 border-l border-[var(--color-border)] space-y-6">
        {timelineSteps.map((step, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.05, duration: 0.15 }}
            className="relative"
          >
            <div className={`absolute -left-[35px] top-0 w-7 h-7 rounded-full border flex items-center justify-center ${toneClasses[step.tone]}`}>
              {step.icon}
            </div>

            <div className="space-y-1 bg-[var(--color-surface-2)] border border-[var(--color-border)] rounded-xl p-4">
              <div className="flex justify-between items-center flex-wrap gap-2">
                <span className="text-[13px] font-semibold text-[var(--color-text-primary)]">{step.title}</span>
                <div className="flex items-center gap-1.5 text-[11px] text-[var(--color-text-tertiary)]">
                  <Calendar className="w-3 h-3" />
                  <span>{step.date}</span>
                  <span>·</span>
                  <span>{step.time}</span>
                </div>
              </div>
              <p className="text-[12.5px] text-[var(--color-text-secondary)] leading-relaxed">{step.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
