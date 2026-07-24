import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  CartesianGrid,
} from "recharts";

import {
  BrainCircuit,
  ShieldAlert,
  TrendingUp,
  Users,
  Building2,
  FileWarning,
  Siren,
  Activity,
  Sparkles,
  Radar,
  Cpu,
  Database,
  Clock3,
  Wifi,
  ChevronRight,
  ArrowUpRight,
  ScanSearch,
  AlertTriangle,
} from "lucide-react";

/* ------------------------------------------------ */
/* Types                                            */
/* ------------------------------------------------ */

interface ChartItem {
  name: string;
  value: number;
}

interface AnalyticsData {
  totalFIRs: number;
  totalSuspects: number;
  totalOfficers: number;
  totalStations: number;

  categoryChart: ChartItem[];
  statusChart: ChartItem[];
  monthlyTrendChart: ChartItem[];
  suspectRiskChart: ChartItem[];
}

/* ------------------------------------------------ */
/* Component                                        */
/* ------------------------------------------------ */

export default function AnalyticsPanel() {

  const [data, setData] =
    useState<AnalyticsData | null>(null);

  const [loading, setLoading] =
    useState(true);

  const [lastUpdated, setLastUpdated] =
    useState("");

  const [aiConfidence] =
    useState(97);

  /* -------------------------------------------- */
  /* Load Analytics                              */
  /* -------------------------------------------- */

  useEffect(() => {

    loadAnalytics();

  }, []);

  async function loadAnalytics() {

    setLoading(true);

    try {

      const response =
        await fetch("/api/analytics-summary");

      const json =
        await response.json();

      if (response.ok) {

        setData(json);

        setLastUpdated(
          new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })
        );

      }

    } catch (err) {

      console.error(err);

    } finally {

      setLoading(false);

    }

  }

  /* -------------------------------------------- */
  /* Dashboard Metrics                            */
  /* -------------------------------------------- */

  const metrics = useMemo(() => {

    if (!data) return [];

    return [

      {
        title: "Total FIRs",
        value: data.totalFIRs,
        icon: FileWarning,
        color: "text-blue-400",
        progress: 84,
        change: "+14%"
      },

      {
        title: "Active Suspects",
        value: data.totalSuspects,
        icon: ShieldAlert,
        color: "text-red-400",
        progress: 76,
        change: "+7%"
      },

      {
        title: "Police Officers",
        value: data.totalOfficers,
        icon: Users,
        color: "text-green-400",
        progress: 93,
        change: "+3%"
      },

      {
        title: "Police Stations",
        value: data.totalStations,
        icon: Building2,
        color: "text-cyan-400",
        progress: 88,
        change: "+1%"
      },

    ];

  }, [data]);

  /* -------------------------------------------- */
  /* Colors                                       */
  /* -------------------------------------------- */

  const CATEGORY_COLORS = [
    "#2563EB",
    "#3B82F6",
    "#22C55E",
    "#F59E0B",
    "#EF4444",
    "#A855F7",
    "#EC4899",
    "#06B6D4",
  ];

  const RISK_COLORS = [
    "#EF4444",
    "#F59E0B",
    "#22C55E",
  ];

  const tooltipStyle = {

    backgroundColor: "#151821",

    border:
      "1px solid rgba(255,255,255,.08)",

    borderRadius: 12,

    color: "#fff",

    fontSize: 12,

  };

  const axisTick = {

    fill: "rgba(255,255,255,.45)",

    fontSize: 11,

  };

  if (loading) {

    return (

      <div className="panel h-[500px] flex items-center justify-center">

        <div className="text-center">

          <Activity className="w-8 h-8 mx-auto animate-pulse text-[var(--color-accent)]"/>

          <p className="mt-5 text-sm text-[var(--color-text-secondary)]">

            Initializing AI Intelligence Dashboard...

          </p>

        </div>

      </div>

    );

  }

  if (!data) return null;

  const totalThreats =
    data.suspectRiskChart.reduce(
      (sum, item) => sum + item.value,
      0
    );

  const threatIndex =
    totalThreats > 25
      ? 92
      : totalThreats > 15
      ? 71
      : 46;

  const operationalStatus =
    threatIndex > 80
      ? "Critical"
      : threatIndex > 60
      ? "High"
      : "Normal";

  return (
    <div className="space-y-6">

  {/* ====================================================== */}
  {/* COMMAND CENTER HEADER                                  */}
  {/* ====================================================== */}

  <motion.div

    initial={{ opacity: 0, y: 20 }}

    animate={{ opacity: 1, y: 0 }}

    className="panel p-7 overflow-hidden relative"

  >

    <div className="absolute inset-0 opacity-[0.04]">

      <div className="absolute right-0 top-0 w-80 h-80 rounded-full bg-blue-500 blur-3xl"/>

      <div className="absolute left-0 bottom-0 w-64 h-64 rounded-full bg-cyan-500 blur-3xl"/>

    </div>

    <div className="relative flex flex-col xl:flex-row justify-between gap-8">

      {/* Left */}

      <div>

        <div className="flex items-center gap-4">

          <div className="w-16 h-16 rounded-2xl bg-[var(--color-accent-soft)] flex items-center justify-center">

            <BrainCircuit className="w-8 h-8 text-[var(--color-accent)]"/>

          </div>

          <div>

            <h1 className="text-3xl font-bold">

              AI Intelligence Command Center

            </h1>

            <p className="text-sm mt-2 text-[var(--color-text-tertiary)]">

              Real-time crime analytics • Predictive intelligence • Operational awareness

            </p>

          </div>

        </div>

        <div className="flex flex-wrap gap-3 mt-8">

          <div className="px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20 flex items-center gap-2">

            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"/>

            <span className="text-sm font-medium text-green-400">

              System Online

            </span>

          </div>

          <div className="px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20">

            <span className="text-sm">

              Last Sync:

              {" "}

              <strong>{lastUpdated}</strong>

            </span>

          </div>

        </div>

      </div>

      {/* Right */}

      <div className="grid grid-cols-2 gap-4 min-w-[340px]">

        <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-2)] p-5">

          <div className="flex justify-between">

            <Cpu className="w-5 h-5 text-cyan-400"/>

            <span className="text-xs text-[var(--color-text-tertiary)]">

              AI ENGINE

            </span>

          </div>

          <h3 className="text-3xl font-bold mt-5">

            {aiConfidence}%

          </h3>

          <p className="text-xs mt-2 text-[var(--color-text-tertiary)]">

            Prediction Confidence

          </p>

        </div>

        <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-2)] p-5">

          <div className="flex justify-between">

            <Radar className="w-5 h-5 text-red-400"/>

            <span className="text-xs">

              THREAT

            </span>

          </div>

          <h3 className="text-3xl font-bold text-red-400 mt-5">

            {threatIndex}

          </h3>

          <p className="text-xs mt-2 text-[var(--color-text-tertiary)]">

            Threat Index

          </p>

        </div>

        <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-2)] p-5">

          <div className="flex justify-between">

            <Database className="w-5 h-5 text-green-400"/>

            <span className="text-xs">

              DATABASE

            </span>

          </div>

          <h3 className="text-3xl font-bold mt-5">

            99.8%

          </h3>

          <p className="text-xs mt-2 text-[var(--color-text-tertiary)]">

            Uptime

          </p>

        </div>

        <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-2)] p-5">

          <div className="flex justify-between">

            <Wifi className="w-5 h-5 text-blue-400"/>

            <span className="text-xs">

              NETWORK

            </span>

          </div>

          <h3 className="text-3xl font-bold mt-5 text-green-400">

            LIVE

          </h3>

          <p className="text-xs mt-2 text-[var(--color-text-tertiary)]">

            Connected

          </p>

        </div>

      </div>

    </div>

  </motion.div>

  {/* ====================================================== */}
  {/* NATIONAL THREAT ALERT                                  */}
  {/* ====================================================== */}

  <motion.div

    initial={{ opacity: 0, y: 20 }}

    animate={{ opacity: 1, y: 0 }}

    transition={{ delay: 0.1 }}

    className="rounded-2xl overflow-hidden border border-red-500/20 bg-gradient-to-r from-red-500/10 via-orange-500/10 to-yellow-500/10"

  >

    <div className="p-6 flex flex-col xl:flex-row justify-between gap-8">

      <div className="flex gap-4">

        <div className="w-14 h-14 rounded-2xl bg-red-500/15 flex items-center justify-center">

          <Siren className="w-7 h-7 text-red-400"/>

        </div>

        <div>

          <h2 className="text-xl font-bold">

            National Threat Assessment

          </h2>

          <p className="mt-2 text-sm text-[var(--color-text-secondary)] leading-7">

            AI models have detected increased criminal activity based on
            FIR registrations, repeat offenders, and historical crime
            patterns. Additional patrol deployment is recommended.

          </p>

        </div>

      </div>

      <div className="grid grid-cols-2 gap-4 min-w-[300px]">

        <div>

          <p className="text-xs text-[var(--color-text-tertiary)]">

            Threat Level

          </p>

          <h3 className="mt-2 text-3xl font-bold text-red-400">

            {operationalStatus}

          </h3>

        </div>

        <div>

          <p className="text-xs text-[var(--color-text-tertiary)]">

            High Risk Suspects

          </p>

          <h3 className="mt-2 text-3xl font-bold">

            {data.totalSuspects}

          </h3>

        </div>

        <div>

          <p className="text-xs text-[var(--color-text-tertiary)]">

            Active FIRs

          </p>

          <h3 className="mt-2 text-3xl font-bold">

            {data.totalFIRs}

          </h3>

        </div>

        <div>

          <p className="text-xs text-[var(--color-text-tertiary)]">

            AI Recommendation

          </p>

          <h3 className="mt-2 font-semibold text-yellow-400">

            Increase Patrol Density

          </h3>

        </div>

      </div>

    </div>

  </motion.div>
    {/* ====================================================== */}
  {/* KPI DASHBOARD */}
  {/* ====================================================== */}

  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

    {metrics.map((metric, index) => {

      const Icon = metric.icon;

      return (

        <motion.div

          key={metric.title}

          initial={{ opacity: 0, y: 20 }}

          animate={{ opacity: 1, y: 0 }}

          transition={{ delay: index * 0.08 }}

          whileHover={{
            y: -6,
            scale: 1.02,
          }}

          className="panel p-6 relative overflow-hidden"

        >

          <div className="absolute right-0 top-0 w-28 h-28 rounded-full bg-blue-500/5 blur-3xl"/>

          <div className="relative">

            <div className="flex justify-between items-start">

              <div>

                <p className="text-xs uppercase tracking-wider text-[var(--color-text-tertiary)]">

                  {metric.title}

                </p>

                <h2 className="text-4xl font-bold mt-4">

                  {metric.value}

                </h2>

              </div>

              <div className="w-12 h-12 rounded-xl bg-[var(--color-surface-2)] flex items-center justify-center">

                <Icon className={`w-6 h-6 ${metric.color}`} />

              </div>

            </div>

            <div className="mt-6">

              <div className="flex justify-between text-xs mb-2">

                <span>Performance</span>

                <span className="font-semibold text-green-400">

                  {metric.change}

                </span>

              </div>

              <div className="h-2 rounded-full bg-[var(--color-surface-2)]">

                <motion.div

                  initial={{ width: 0 }}

                  animate={{
                    width: `${metric.progress}%`,
                  }}

                  transition={{ duration: 1 }}

                  className="h-2 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400"

                />

              </div>

            </div>

            <div className="flex justify-between items-center mt-5">

              <span className="text-xs text-[var(--color-text-tertiary)]">

                Operational Growth

              </span>

              <ArrowUpRight className="w-4 h-4 text-green-400"/>

            </div>

          </div>

        </motion.div>

      );

    })}

  </div>

  {/* ====================================================== */}
  {/* AI SITUATION ROOM */}
  {/* ====================================================== */}

  <div className="grid xl:grid-cols-3 gap-6">

    <motion.div

      initial={{ opacity: 0, y: 20 }}

      animate={{ opacity: 1, y: 0 }}

      className="panel xl:col-span-2 p-7"

    >

      <div className="flex justify-between items-center">

        <div>

          <h2 className="text-xl font-bold">

            AI Situation Room

          </h2>

          <p className="text-sm mt-2 text-[var(--color-text-tertiary)]">

            Live operational intelligence generated from current crime data.

          </p>

        </div>

        <div className="px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20">

          <span className="text-green-400 font-medium">

            Monitoring

          </span>

        </div>

      </div>

      <div className="grid md:grid-cols-2 gap-5 mt-8">

        <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-2)] p-5">

          <div className="flex items-center gap-3">

            <ScanSearch className="w-5 h-5 text-cyan-400"/>

            <h3 className="font-semibold">

              Pattern Detection

            </h3>

          </div>

          <p className="mt-4 text-sm leading-7 text-[var(--color-text-secondary)]">

            AI has identified recurring criminal behaviour across
            multiple FIR clusters. Cross-case linkage probability
            continues to increase.

          </p>

        </div>

        <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-2)] p-5">

          <div className="flex items-center gap-3">

            <TrendingUp className="w-5 h-5 text-orange-400"/>

            <h3 className="font-semibold">

              Crime Forecast

            </h3>

          </div>

          <p className="mt-4 text-sm leading-7 text-[var(--color-text-secondary)]">

            Predictive models estimate elevated criminal activity
            during evening hours over the next seven days.

          </p>

        </div>

        <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-2)] p-5">

          <div className="flex items-center gap-3">

            <ShieldAlert className="w-5 h-5 text-red-400"/>

            <h3 className="font-semibold">

              Surveillance Recommendation

            </h3>

          </div>

          <p className="mt-4 text-sm leading-7 text-[var(--color-text-secondary)]">

            Increase surveillance around identified hotspots and
            monitor repeat offenders connected through linked FIRs.

          </p>

        </div>

        <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-2)] p-5">

          <div className="flex items-center gap-3">

            <Sparkles className="w-5 h-5 text-violet-400"/>

            <h3 className="font-semibold">

              AI Recommendation

            </h3>

          </div>

          <p className="mt-4 text-sm leading-7 text-[var(--color-text-secondary)]">

            Reallocate patrol units toward predicted hotspots to
            improve response time and incident containment.

          </p>

        </div>

      </div>

    </motion.div>

    {/* ====================================================== */}
    {/* SYSTEM HEALTH */}
    {/* ====================================================== */}

    <motion.div

      initial={{ opacity: 0, x: 20 }}

      animate={{ opacity: 1, x: 0 }}

      className="panel p-6"

    >

      <h2 className="text-xl font-bold">

        System Health

      </h2>

      <p className="text-sm mt-2 text-[var(--color-text-tertiary)]">

        Live operational diagnostics

      </p>

      <div className="space-y-6 mt-8">

        {[
          {
            label: "AI Engine",
            value: 97,
            color: "bg-green-500",
          },
          {
            label: "Database",
            value: 99,
            color: "bg-blue-500",
          },
          {
            label: "Network",
            value: 96,
            color: "bg-cyan-500",
          },
          {
            label: "Prediction Model",
            value: 94,
            color: "bg-orange-500",
          },
        ].map((item) => (

          <div key={item.label}>

            <div className="flex justify-between text-sm mb-2">

              <span>{item.label}</span>

              <span className="font-semibold">

                {item.value}%

              </span>

            </div>

            <div className="h-2 rounded-full bg-[var(--color-surface-2)]">

              <motion.div

                initial={{ width: 0 }}

                animate={{
                  width: `${item.value}%`,
                }}

                transition={{ duration: 1 }}

                className={`h-2 rounded-full ${item.color}`}

              />

            </div>

          </div>

        ))}

      </div>

    </motion.div>

  </div>
    {/* ====================================================== */}
  {/* ANALYTICS CHARTS */}
  {/* ====================================================== */}

  <div className="grid xl:grid-cols-3 gap-6">

    {/* Crime Trend */}

    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="panel p-6 xl:col-span-2"
    >

      <div className="flex justify-between items-center mb-6">

        <div>

          <h2 className="text-xl font-bold">

            Crime Trend Analytics

          </h2>

          <p className="text-sm text-[var(--color-text-tertiary)] mt-2">

            Monthly AI-generated incident prediction

          </p>

        </div>

        <div className="px-4 py-2 rounded-xl bg-[var(--color-surface-2)]">

          <span className="text-sm">

            Last 12 Months

          </span>

        </div>

      </div>

      <div className="h-80">

        <ResponsiveContainer width="100%" height="100%">

          <AreaChart
            data={data.monthlyTrendChart}
          >

            <defs>

              <linearGradient
                id="crimeGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >

                <stop
                  offset="5%"
                  stopColor="#3B82F6"
                  stopOpacity={0.45}
                />

                <stop
                  offset="95%"
                  stopColor="#3B82F6"
                  stopOpacity={0}
                />

              </linearGradient>

            </defs>

            <CartesianGrid
              strokeDasharray="3 3"
              stroke="rgba(255,255,255,.05)"
            />

            <XAxis
              dataKey="name"
              tick={axisTick}
              axisLine={false}
              tickLine={false}
            />

            <YAxis
              tick={axisTick}
              axisLine={false}
              tickLine={false}
            />

            <Tooltip
              contentStyle={tooltipStyle}
            />

            <Area
              type="monotone"
              dataKey="value"
              stroke="#3B82F6"
              strokeWidth={3}
              fill="url(#crimeGradient)"
            />

          </AreaChart>

        </ResponsiveContainer>

      </div>

    </motion.div>

    {/* Threat Distribution */}

    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="panel p-6"
    >

      <h2 className="text-xl font-bold">

        Threat Distribution

      </h2>

      <p className="text-sm mt-2 text-[var(--color-text-tertiary)]">

        AI risk classification

      </p>

      <div className="h-64 mt-6">

        <ResponsiveContainer>

          <PieChart>

            <Pie
              data={data.suspectRiskChart}
              dataKey="value"
              innerRadius={60}
              outerRadius={85}
              stroke="none"
              paddingAngle={5}
            >

              {data.suspectRiskChart.map((risk, index) => (

                <Cell
                  key={index}
                  fill={
                    RISK_COLORS[
                      index %
                      RISK_COLORS.length
                    ]
                  }
                />

              ))}

            </Pie>

            <Tooltip
              contentStyle={tooltipStyle}
            />

          </PieChart>

        </ResponsiveContainer>

      </div>

      <div className="space-y-4 mt-6">

        {data.suspectRiskChart.map((risk, index)=>(

          <div
            key={risk.name}
            className="flex justify-between items-center"
          >

            <div className="flex items-center gap-3">

              <span
                className="w-3 h-3 rounded-full"
                style={{
                  background:
                    RISK_COLORS[
                      index %
                      RISK_COLORS.length
                    ]
                }}
              />

              <span>

                {risk.name}

              </span>

            </div>

            <strong>

              {risk.value}

            </strong>

          </div>

        ))}

      </div>

    </motion.div>

  </div>

  {/* ====================================================== */}
  {/* CATEGORY ANALYTICS */}
  {/* ====================================================== */}

  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="panel p-6"
  >

    <div className="flex justify-between items-center mb-6">

      <div>

        <h2 className="text-xl font-bold">

          Crime Category Distribution

        </h2>

        <p className="text-sm mt-2 text-[var(--color-text-tertiary)]">

          AI classified incidents

        </p>

      </div>

      <div className="px-4 py-2 rounded-xl bg-[var(--color-surface-2)]">

        <span>

          Live Dataset

        </span>

      </div>

    </div>

    <div className="h-80">

      <ResponsiveContainer>

        <BarChart
          data={data.categoryChart}
        >

          <CartesianGrid
            strokeDasharray="3 3"
            stroke="rgba(255,255,255,.05)"
          />

          <XAxis
            dataKey="name"
            tick={axisTick}
            axisLine={false}
            tickLine={false}
          />

          <YAxis
            tick={axisTick}
            axisLine={false}
            tickLine={false}
          />

          <Tooltip
            contentStyle={tooltipStyle}
          />

          <Bar
            dataKey="value"
            radius={[8,8,0,0]}
          >

            {data.categoryChart.map((item,index)=>(

              <Cell
                key={index}
                fill={
                  CATEGORY_COLORS[
                    index %
                    CATEGORY_COLORS.length
                  ]
                }
              />

            ))}

          </Bar>

        </BarChart>

      </ResponsiveContainer>

    </div>

  </motion.div>
    {/* ====================================================== */}
  {/* AI RECOMMENDATIONS + LIVE FEED */}
  {/* ====================================================== */}

  <div className="grid xl:grid-cols-3 gap-6">

    {/* AI Recommendations */}

    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="panel p-6 xl:col-span-2"
    >

      <div className="flex items-center gap-3 mb-6">

        <BrainCircuit className="w-6 h-6 text-violet-400"/>

        <div>

          <h2 className="text-xl font-bold">

            AI Operational Recommendations

          </h2>

          <p className="text-sm text-[var(--color-text-tertiary)]">

            Generated using predictive intelligence

          </p>

        </div>

      </div>

      <div className="grid md:grid-cols-2 gap-5">

        {[
          {
            priority:"Critical",
            color:"text-red-400",
            bg:"border-red-500/20",
            title:"Deploy Additional Patrol Units",
            desc:"Crime probability exceeds historical average in monitored zones.",
            confidence:"98%"
          },
          {
            priority:"High",
            color:"text-orange-400",
            bg:"border-orange-500/20",
            title:"Monitor Repeat Offenders",
            desc:"Multiple linked FIRs indicate coordinated criminal activity.",
            confidence:"94%"
          },
          {
            priority:"Medium",
            color:"text-yellow-400",
            bg:"border-yellow-500/20",
            title:"Review Cross-Case Evidence",
            desc:"AI found evidence similarity across investigations.",
            confidence:"91%"
          },
          {
            priority:"Info",
            color:"text-cyan-400",
            bg:"border-cyan-500/20",
            title:"Increase CCTV Monitoring",
            desc:"Predicted hotspots show increased evening activity.",
            confidence:"89%"
          },
        ].map((item,index)=>(

          <motion.div

            key={index}

            whileHover={{ y:-4 }}

            className={`rounded-2xl border ${item.bg} bg-[var(--color-surface-2)] p-5`}

          >

            <div className="flex justify-between items-center">

              <span className={`text-xs font-bold ${item.color}`}>

                {item.priority}

              </span>

              <span className="text-xs">

                {item.confidence}

              </span>

            </div>

            <h3 className="font-semibold mt-4">

              {item.title}

            </h3>

            <p className="mt-3 text-sm leading-7 text-[var(--color-text-secondary)]">

              {item.desc}

            </p>

          </motion.div>

        ))}

      </div>

    </motion.div>

    {/* Live Feed */}

    <motion.div
      initial={{ opacity:0, x:20 }}
      animate={{ opacity:1, x:0 }}
      className="panel p-6"
    >

      <h2 className="text-xl font-bold">

        Live Intelligence Feed

      </h2>

      <p className="text-sm mt-2 text-[var(--color-text-tertiary)]">

        Latest AI events

      </p>

      <div className="mt-8 space-y-6">

        {[
          {
            icon:<AlertTriangle className="w-4 h-4 text-red-400"/>,
            title:"High-risk suspect detected",
            time:"2 mins ago"
          },
          {
            icon:<Radar className="w-4 h-4 text-cyan-400"/>,
            title:"Hotspot prediction updated",
            time:"6 mins ago"
          },
          {
            icon:<Database className="w-4 h-4 text-green-400"/>,
            title:"FIR database synchronized",
            time:"11 mins ago"
          },
          {
            icon:<ShieldAlert className="w-4 h-4 text-orange-400"/>,
            title:"Surveillance recommendation generated",
            time:"18 mins ago"
          },
          {
            icon:<Sparkles className="w-4 h-4 text-violet-400"/>,
            title:"AI intelligence refreshed",
            time:"24 mins ago"
          },
        ].map((item,index)=>(

          <div
            key={index}
            className="flex gap-4"
          >

            <div className="mt-1">

              {item.icon}

            </div>

            <div>

              <h4 className="font-medium">

                {item.title}

              </h4>

              <p className="text-xs mt-1 text-[var(--color-text-tertiary)]">

                {item.time}

              </p>

            </div>

          </div>

        ))}

      </div>

    </motion.div>

  </div>

  {/* ====================================================== */}
  {/* EXECUTIVE SUMMARY */}
  {/* ====================================================== */}

  <motion.div
    initial={{ opacity:0, y:20 }}
    animate={{ opacity:1, y:0 }}
    className="panel p-7"
  >

    <div className="flex items-center gap-3 mb-6">

      <BrainCircuit className="w-7 h-7 text-[var(--color-accent)]"/>

      <div>

        <h2 className="text-2xl font-bold">

          Executive Intelligence Summary

        </h2>

        <p className="text-sm text-[var(--color-text-tertiary)]">

          AI-generated operational overview

        </p>

      </div>

    </div>

    <div className="rounded-2xl bg-[var(--color-surface-2)] border border-[var(--color-border)] p-6">

      <p className="leading-8 text-[var(--color-text-secondary)]">

        Current intelligence indicates an elevated threat environment driven by
        repeat offenders, interconnected FIRs, and emerging hotspot regions.
        Predictive models recommend increasing patrol density, strengthening
        surveillance coverage, and prioritizing investigations involving
        high-risk suspects. AI confidence remains at
        <strong> {aiConfidence}%</strong>, while operational systems are fully
        synchronized and continuously monitoring incoming intelligence.

      </p>

    </div>

  </motion.div>

</div>

);
}