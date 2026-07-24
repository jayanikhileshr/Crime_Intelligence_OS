import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ShieldAlert, Radio, AlertTriangle, Eye, Compass, ShieldCheck,
  MapPin, Clock, Sparkles, LogOut, ChevronRight, User, Loader2
} from "lucide-react";
import Sidebar from "./components/Sidebar";
import TacticalMap from "./components/TacticalMap";
import AICopilot from "./components/AICopilot";
import IntelligenceFeed from "./components/IntelligenceFeed";
import NetworkGraph from "./components/NetworkGraph";
import CaseTimeline from "./components/CaseTimeline";
import FIRRegistry from "./components/FIRRegistry";
import SuspectDossier from "./components/SuspectDossier";
import AIIntelEngine from "./components/AIIntelEngine";
import AnalyticsPanel from "./components/AnalyticsPanel";
import { PoliceStation, FIR, IntelligenceAlert } from "./types";

export default function App() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [stations, setStations] = useState<PoliceStation[]>([]);
  const [alerts, setAlerts] = useState<IntelligenceAlert[]>([]);
  const [activeCase, setActiveCase] = useState<FIR | null>(null);
  const [loading, setLoading] = useState(true);
  const [copilotPrompt, setCopilotPrompt] = useState<string | null>(null);
  const [selectedSuspectId, setSelectedSuspectId] = useState<string | null>(null);

  // Time metrics
  const [currentTime, setCurrentTime] = useState(new Date().toLocaleTimeString());
  const [currentDate, setCurrentDate] = useState(new Date().toLocaleDateString("en-US", { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }));

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date().toLocaleTimeString());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    async function loadAppCore() {
      try {
        const [stRes, alRes] = await Promise.all([
          fetch("/api/stations"),
          fetch("/api/alerts")
        ]);
        const stationsData = await stRes.json();
        const alertsData = await alRes.json();

        setStations(stationsData);
        setAlerts(alertsData);
      } catch (err) {
        console.error("Failed to load core telemetry:", err);
      } finally {
        setLoading(false);
      }
    }
    loadAppCore();
  }, []);

  const handleSelectTab = (tab: string) => {
    setActiveTab(tab);
    // Reset selected suspect ID if navigating away from suspect dossiers
    if (tab !== "suspects") {
      setSelectedSuspectId(null);
    }
  };

  const handleAlertAction = (alert: IntelligenceAlert) => {
    // Dynamically interact with alerts: e.g. open Copilot with alert query
    setCopilotPrompt(`Analyze this alert signal: "${alert.title} - ${alert.description}"`);
  };

  const handleSelectSuspect = (suspectId: string) => {
    setSelectedSuspectId(suspectId);
    setActiveTab("suspects");
  };

  if (loading) {
    return (
      <div className="w-screen h-screen bg-[var(--color-canvas)] flex flex-col items-center justify-center text-[var(--color-text-secondary)] gap-3">
        <Loader2 className="w-6 h-6 animate-spin text-[var(--color-accent)]" />
        <span className="text-xs tracking-wide">Loading Crime Intelligence OS…</span>
      </div>
    );
  }

  const dashboardCards = [
    { label: "Cognizable threats detected", val: "3 incidents", desc: "Flagged cyber breaches in NCR region", tone: "danger" },
    { label: "High-risk clusters active", val: "Sector-4 Outer", desc: "Correlations trace back to active gangs", tone: "warning" },
    { label: "AI dispatch route target", val: "Route Alpha-X", desc: "Squad cars synchronized dynamically", tone: "info" },
    { label: "Geofence alert matrix", val: "Wanted trigger", desc: "SUS-310 registered cell activity", tone: "accent" }
  ];

  const toneStyles: Record<string, string> = {
    danger: "text-[var(--color-danger)]",
    warning: "text-[var(--color-warning)]",
    info: "text-[var(--color-info)]",
    accent: "text-[var(--color-accent)]"
  };

  return (
    <div className="min-h-screen bg-[var(--color-canvas)] text-[var(--color-text-primary)] flex select-none font-sans overflow-x-hidden">
      {/* 1. Expandable Left Sidebar */}
      <Sidebar activeTab={activeTab} onSelectTab={handleSelectTab} />

      {/* Main Framework Layout (Shifted left for collapsed sidebar) */}
      <div className="flex-1 pl-16 flex flex-col xl:flex-row min-w-0">

        {/* Core Main View Container */}
        <main className="flex-1 p-6 md:p-8 space-y-8 min-w-0 overflow-y-auto max-h-screen">

          {/* TOP NAVBAR */}
          <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-6 border-b border-[var(--color-border)] text-left">
            <div>
              <div className="flex items-center gap-2">
                <span className="label-eyebrow">Tactical Operations OS</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-success)]" />
              </div>
              <h1 className="text-2xl font-semibold tracking-tight mt-1 text-[var(--color-text-primary)]">
                Good morning, Officer
              </h1>
              <p className="text-sm text-[var(--color-text-secondary)] mt-0.5">Secure terminal logged: Bangalore Tactical Headquarters.</p>
            </div>

            {/* Time card */}
            <div className="flex items-center gap-3 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl px-4 py-2.5">
              <Clock className="w-4 h-4 text-[var(--color-accent)]" />
              <div className="text-left leading-none">
                <span className="text-sm font-semibold text-[var(--color-text-primary)] block">{currentTime}</span>
                <span className="text-[11px] text-[var(--color-text-tertiary)] block mt-1">{currentDate}</span>
              </div>
            </div>
          </header>

          {/* ACTIVE CONTENT VIEW SWITCHER */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.15 }}
              className="space-y-8"
            >
              {/* TAB 1: MAIN OPERATIONS CENTER */}
              {activeTab === "dashboard" && (
                <>
                  {/* Today's summary cards */}
                  <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-left">
                    {dashboardCards.map((card, idx) => (
                      <div key={idx} className="panel p-5 transition-colors duration-150 hover:border-[var(--color-border-strong)]">
                        <span className="label-eyebrow block">{card.label}</span>
                        <h3 className={`text-base font-semibold tracking-tight mt-2 ${toneStyles[card.tone]}`}>{card.val}</h3>
                        <p className="text-[12.5px] text-[var(--color-text-secondary)] mt-1">{card.desc}</p>
                      </div>
                    ))}
                  </section>

                  {/* Interactive Map */}
                  <section className="space-y-3">
                    <div className="flex justify-between items-center text-left">
                      <div>
                        <h3 className="text-sm font-semibold text-[var(--color-text-primary)]">Tactical secure map</h3>
                        <p className="text-[12.5px] text-[var(--color-text-tertiary)]">Intelligence map vector dispatch</p>
                      </div>
                    </div>
                    <TacticalMap
                      stations={stations}
                      activeCase={activeCase}
                      onSelectStation={(st) => setCopilotPrompt(`Analyze patrol routing and squad structures for: ${st.name}`)}
                    />
                  </section>

                  {/* Intelligence Alerts Feed */}
                  <section className="panel p-6">
                    <IntelligenceFeed alerts={alerts} onAction={handleAlertAction} />
                  </section>

                  {/* Timeline & Network Charts */}
                  <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <CaseTimeline activeCase={activeCase} />
                    <NetworkGraph onSelectSuspect={handleSelectSuspect} />
                  </section>
                </>
              )}

              {/* TAB 2: CASES REGISTER */}
              {activeTab === "firs" && (
                <FIRRegistry onCaseSelected={(fir) => {
                  setActiveCase(fir);
                  setCopilotPrompt(`Analyze specific case files under FIR: ${fir.firNumber}`);
                }} />
              )}

              {/* TAB 3: SUSPECT DOSSIERS */}
              {activeTab === "suspects" && (
                <SuspectDossier onSelectSuspectId={selectedSuspectId} />
              )}

              {/* TAB 4: INTEL ENGINE */}
              {activeTab === "ai_modules" && (
                <AIIntelEngine />
              )}

              {/* TAB 5: PATROL ROADS GRID */}
              {activeTab === "patrols" && (
                <div className="panel p-6 md:p-8 text-left space-y-6">
                  <div>
                    <h2 className="text-lg font-semibold tracking-tight text-[var(--color-text-primary)] flex items-center gap-2">
                      <Compass className="w-5 h-5 text-[var(--color-accent)]" />
                      Dynamic squad patrol maps
                    </h2>
                    <p className="text-[12.5px] text-[var(--color-text-tertiary)] mt-0.5">Predictive police checkpoint system</p>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="bg-[var(--color-surface-2)] border border-[var(--color-border)] rounded-xl p-5 space-y-3">
                      <span className="label-eyebrow block">Secure geofencing alerts</span>
                      <div className="p-3 bg-[var(--color-danger-soft)] border border-[var(--color-danger)]/20 rounded-lg space-y-1">
                        <span className="text-[11px] font-semibold text-[var(--color-danger)]">ANPR trigger #44</span>
                        <p className="text-[12.5px] text-[var(--color-text-secondary)]">Wanted vehicle spotted crossing Gwalior Sector-2 Highway Checkpoint at 05:22 AM.</p>
                      </div>
                      <div className="p-3 bg-[var(--color-warning-soft)] border border-[var(--color-warning)]/20 rounded-lg space-y-1">
                        <span className="text-[11px] font-semibold text-[var(--color-warning)]">Cell tower geofence</span>
                        <p className="text-[12.5px] text-[var(--color-text-secondary)]">Suspect Bunty entered restricted sector 4 geofence perimeter. Alert dispatched to cruiser car 12.</p>
                      </div>
                    </div>

                    <div className="bg-[var(--color-surface-2)] border border-[var(--color-border)] rounded-xl p-5 lg:col-span-2 space-y-4">
                      <div className="flex justify-between items-center border-b border-[var(--color-border)] pb-3">
                        <span className="label-eyebrow">Dynamic fleet router</span>
                        <span className="text-[11px] font-medium text-[var(--color-success)] bg-[var(--color-success-soft)] px-2 py-0.5 rounded-full">
                          Auto active
                        </span>
                      </div>
                      <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
                        CIOS automated fleet manager uses AI patterns to dynamically calculate patrol pathways based on localized probability indexes.
                      </p>
                      <button
                        onClick={() => handleSelectTab("ai_modules")}
                        className="px-4 py-2 bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-white font-medium text-sm rounded-lg transition-colors duration-150 cursor-pointer inline-flex items-center gap-1.5"
                      >
                        Launch patrol matrix <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 6: ANALYTICS */}
              {activeTab === "analytics" && (
                <AnalyticsPanel />
              )}

            </motion.div>
          </AnimatePresence>

          {/* Footer */}
          <footer className="pt-8 border-t border-[var(--color-border)] flex flex-col sm:flex-row justify-between items-center gap-2 text-[var(--color-text-tertiary)] text-[11px]">
            <span>© 2026 Crime Intelligence Command. All rights reserved.</span>
            <span>Secure system node: restricted source · Data Level 4 · NOFORN</span>
          </footer>
        </main>

        {/* 2. Persistent Right Side AI Copilot */}
        <aside className="w-full xl:w-[400px] border-l border-[var(--color-border)] p-6 flex flex-col shrink-0">
          <div className="sticky top-6 h-[calc(100vh-48px)] flex flex-col">
            <AICopilot
              contextCaseId={activeCase?.id}
              onSelectPrompt={(p) => setCopilotPrompt(p)}
            />
          </div>
        </aside>

      </div>
    </div>
  );
}
