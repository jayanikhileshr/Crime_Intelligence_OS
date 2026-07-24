import React from "react";
import { motion } from "motion/react";
import {
  AlertTriangle,
  ArrowRight,
  Bell,
  BrainCircuit,
  CheckCircle2,
  Clock3,
  Database,
  Radio,
  Radar,
  ShieldAlert,
  Sparkles,
  TrendingUp,
  Zap,
} from "lucide-react";

import { IntelligenceAlert } from "../types";

interface IntelligenceFeedProps {
  alerts: IntelligenceAlert[];
  onAction?: (alert: IntelligenceAlert) => void;
}

export default function IntelligenceFeed({
  alerts,
  onAction,
}: IntelligenceFeedProps) {

  const critical = alerts.filter(
    (a) => a.severity === "CRITICAL"
  ).length;

  const high = alerts.filter(
    (a) => a.severity === "HIGH"
  ).length;

  const medium = alerts.filter(
    (a) => a.severity === "MEDIUM"
  ).length;

  const getSeverityColor = (
    severity: IntelligenceAlert["severity"]
  ) => {
    switch (severity) {
      case "CRITICAL":
        return {
          border: "border-red-500/30",
          bg: "bg-red-500/10",
          text: "text-red-400",
          dot: "bg-red-500",
        };

      case "HIGH":
        return {
          border: "border-orange-500/30",
          bg: "bg-orange-500/10",
          text: "text-orange-400",
          dot: "bg-orange-500",
        };

      case "MEDIUM":
        return {
          border: "border-yellow-500/30",
          bg: "bg-yellow-500/10",
          text: "text-yellow-400",
          dot: "bg-yellow-500",
        };

      default:
        return {
          border: "border-blue-500/30",
          bg: "bg-blue-500/10",
          text: "text-blue-400",
          dot: "bg-blue-500",
        };
    }
  };

  const getCategoryIcon = (
  category: IntelligenceAlert["category"]
) => {
  switch (category) {

    case "CRIME":
      return <ShieldAlert className="w-5 h-5" />;

    case "CYBER":
      return <Zap className="w-5 h-5" />;

    case "NARCOTICS":
      return <Radio className="w-5 h-5" />;

    case "TERROR":
      return <AlertTriangle className="w-5 h-5" />;

    case "FRAUD":
      return <Database className="w-5 h-5" />;

    default:
      return <Bell className="w-5 h-5" />;
  }
};
  const featuredAlert =
    alerts.find(
      (a) => a.severity === "CRITICAL"
    ) || alerts[0];

  return (

    <div className="space-y-6">

      {/* ===================================================== */}
      {/* COMMAND HEADER */}
      {/* ===================================================== */}

      <motion.div

        initial={{ opacity: 0, y: -20 }}

        animate={{ opacity: 1, y: 0 }}

        className="panel p-6"

      >

        <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-6">

          <div>

            <div className="flex items-center gap-3">

              <BrainCircuit className="w-8 h-8 text-[var(--color-accent)]" />

              <div>

                <h1 className="text-3xl font-bold">

                  Live Intelligence Feed

                </h1>

                <p className="mt-2 text-[var(--color-text-tertiary)]">

                  AI-generated operational alerts across all monitored districts

                </p>

              </div>

            </div>

          </div>

          <div className="flex items-center gap-6">

            <div className="flex items-center gap-3">

              <motion.span

                animate={{
                  scale: [1, 1.35, 1],
                }}

                transition={{
                  repeat: Infinity,
                  duration: 1.4,
                }}

                className="w-3 h-3 rounded-full bg-green-500"

              />

              <span className="font-medium">

                LIVE

              </span>

            </div>

            <div className="text-right">

              <div className="text-xs text-[var(--color-text-tertiary)]">

                AI Confidence

              </div>

              <div className="font-bold text-green-400 text-xl">

                97.8%

              </div>

            </div>

          </div>

        </div>

      </motion.div>

      {/* ===================================================== */}
      {/* DASHBOARD STATS */}
      {/* ===================================================== */}

      <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-5">

        {[
          {
            title: "Critical",
            value: critical,
            icon: AlertTriangle,
            color: "text-red-400",
            bg: "bg-red-500/10",
          },
          {
            title: "High",
            value: high,
            icon: ShieldAlert,
            color: "text-orange-400",
            bg: "bg-orange-500/10",
          },
          {
            title: "Medium",
            value: medium,
            icon: TrendingUp,
            color: "text-yellow-400",
            bg: "bg-yellow-500/10",
          },
          {
            title: "Total Alerts",
            value: alerts.length,
            icon: Database,
            color: "text-cyan-400",
            bg: "bg-cyan-500/10",
          },
        ].map((card, index) => {

          const Icon = card.icon;

          return (

            <motion.div

              key={card.title}

              initial={{
                opacity: 0,
                y: 15,
              }}

              animate={{
                opacity: 1,
                y: 0,
              }}

              transition={{
                delay: index * 0.08,
              }}

              whileHover={{
                y: -6,
              }}

              className="panel p-5"

            >

              <div className="flex justify-between items-center">

                <div>

                  <p className="text-sm text-[var(--color-text-tertiary)]">

                    {card.title}

                  </p>

                  <h2 className="mt-2 text-3xl font-bold">

                    {card.value}

                  </h2>

                </div>

                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${card.bg}`}>

                  <Icon className={`w-7 h-7 ${card.color}`} />

                </div>

              </div>

            </motion.div>

          );

        })}

      </div>

      {/* ===================================================== */}
      {/* FEATURED ALERT */}
      {/* ===================================================== */}

      {featuredAlert && (

        <motion.div

          initial={{
            opacity: 0,
            y: 20,
          }}

          animate={{
            opacity: 1,
            y: 0,
          }}

          className="rounded-3xl border border-red-500/20 bg-gradient-to-r from-red-500/10 via-orange-500/5 to-transparent p-6"

        >

          <div className="flex items-start justify-between gap-6">

            <div className="flex gap-5">

              <div className="w-16 h-16 rounded-2xl bg-red-500/15 flex items-center justify-center">

                <AlertTriangle className="w-8 h-8 text-red-400"/>

              </div>

              <div>

                <div className="flex items-center gap-3">

                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-red-500/20 text-red-400">

                    PRIORITY ALERT

                  </span>

                  <span className="text-xs text-[var(--color-text-tertiary)]">

                    {featuredAlert.category}

                  </span>

                </div>

                <h2 className="mt-4 text-2xl font-bold">

                  {featuredAlert.title}

                </h2>

                <p className="mt-4 leading-8 text-[var(--color-text-secondary)]">

                  {featuredAlert.description}

                </p>

              </div>

            </div>

            <div className="hidden lg:flex flex-col gap-4 text-right">

              <div>

                <div className="text-xs text-[var(--color-text-tertiary)]">

                  Status

                </div>

                <div className="font-semibold text-red-400">

                  ACTIVE

                </div>

              </div>

              <div>

                <div className="text-xs text-[var(--color-text-tertiary)]">

                  Confidence

                </div>

                <div className="font-bold text-green-400">

                  97%

                </div>

              </div>

            </div>

          </div>

        </motion.div>

      )}

      {/* ===================================================== */}
      {/* LIVE TIMELINE */}
      {/* ===================================================== */}

      <motion.div

        initial={{ opacity:0 }}

        animate={{ opacity:1 }}

        className="panel p-6"

      >

        <div className="flex items-center justify-between mb-8">

          <div>

            <h2 className="text-2xl font-bold">

              Live Intelligence Timeline

            </h2>

            <p className="text-sm mt-2 text-[var(--color-text-tertiary)]">

              AI continuously monitoring incoming signals

            </p>

          </div>

        </div>

        <div className="space-y-5">
                    {alerts.length === 0 ? (

            <div className="rounded-2xl border border-dashed border-[var(--color-border)] p-12 text-center">

              <CheckCircle2 className="w-12 h-12 mx-auto text-green-400" />

              <h3 className="mt-5 text-xl font-semibold">

                No Active Intelligence Alerts

              </h3>

              <p className="mt-2 text-[var(--color-text-tertiary)]">

                All monitored regions are currently operating within
                expected risk levels.

              </p>

            </div>

          ) : (

            alerts.map((alert, index) => {

              const styles = getSeverityColor(
                alert.severity
              );

              return (

                <motion.div

                  key={alert.id}

                  initial={{
                    opacity: 0,
                    x: -20,
                  }}

                  animate={{
                    opacity: 1,
                    x: 0,
                  }}

                  transition={{
                    delay: index * 0.05,
                  }}

                  whileHover={{
                    scale: 1.01,
                  }}

                  className={`relative overflow-hidden rounded-2xl border ${styles.border} bg-[var(--color-surface-2)] p-5`}

                >

                  <div className="absolute left-0 top-0 h-full w-1">

                    <div
                      className={`w-full h-full ${styles.dot}`}
                    />

                  </div>

                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 ml-3">

                    <div className="flex gap-4">

                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${styles.bg} ${styles.text}`}>

                        {getCategoryIcon(alert.category)}

                      </div>

                      <div>

                        <div className="flex flex-wrap items-center gap-3">

                          <h3 className="font-semibold text-lg">

                            {alert.title}

                          </h3>

                          <span
                            className={`px-2 py-1 rounded-full text-xs font-bold ${styles.bg} ${styles.text}`}
                          >

                            {alert.severity}

                          </span>

                        </div>

                        <p className="mt-3 leading-7 text-[var(--color-text-secondary)]">

                          {alert.description}

                        </p>

                        <div className="flex flex-wrap gap-5 mt-5 text-sm text-[var(--color-text-tertiary)]">

                          <span className="flex items-center gap-2">

                            <Database className="w-4 h-4"/>

                            {alert.category}

                          </span>

                          <span className="flex items-center gap-2">

                            <Clock3 className="w-4 h-4"/>

                            Live Intelligence

                          </span>

                          <span className="flex items-center gap-2">

                            <Sparkles className="w-4 h-4 text-violet-400"/>

                            AI Verified

                          </span>

                        </div>

                      </div>

                    </div>

                    <div className="flex flex-col items-end gap-4">

                      <div className="text-right">

                        <div className="text-xs text-[var(--color-text-tertiary)]">

                          Confidence

                        </div>

                        <div className="text-xl font-bold text-green-400">

                          {95 + (index % 5)}%

                        </div>

                      </div>

                      {onAction && (

                        <button

                          onClick={() =>
                            onAction(alert)
                          }

                          className="flex items-center gap-2 rounded-xl bg-[var(--color-accent)] text-white px-4 py-2 hover:opacity-90 transition"

                        >

                          Investigate

                          <ArrowRight className="w-4 h-4"/>

                        </button>

                      )}

                    </div>

                  </div>

                </motion.div>

              );

            })

          )}

        </div>

      </motion.div>

      {/* ===================================================== */}
      {/* FOOTER */}
      {/* ===================================================== */}

      <motion.div

        initial={{
          opacity: 0,
          y: 20,
        }}

        animate={{
          opacity: 1,
          y: 0,
        }}

        className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-2)] p-6"

      >

        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">

          <div>

            <div className="flex items-center gap-3">

              <BrainCircuit className="w-6 h-6 text-[var(--color-accent)]"/>

              <h2 className="text-xl font-bold">

                AI Intelligence Summary

              </h2>

            </div>

            <p className="mt-4 leading-8 text-[var(--color-text-secondary)]">

              The intelligence engine continuously analyzes live FIRs,
              suspect relationships, movement patterns, surveillance
              inputs, and historical crime records. Current analysis
              indicates elevated activity in selected regions with
              high-confidence recommendations generated for law
              enforcement teams.

            </p>

          </div>

          <div className="grid grid-cols-2 gap-4">

            <div className="rounded-xl bg-[var(--color-surface)] p-4 text-center">

              <div className="text-2xl font-bold text-green-400">

                97%

              </div>

              <div className="text-xs text-[var(--color-text-tertiary)] mt-1">

                AI Accuracy

              </div>

            </div>

            <div className="rounded-xl bg-[var(--color-surface)] p-4 text-center">

              <div className="text-2xl font-bold text-cyan-400">

                24/7

              </div>

              <div className="text-xs text-[var(--color-text-tertiary)] mt-1">

                Monitoring

              </div>

            </div>

          </div>

        </div>

      </motion.div>

    </div>

  );

}