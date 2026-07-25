import React, {
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import {
  motion,
  AnimatePresence,
} from "motion/react";

import {
  Users,
  Network,
  Search,
  Filter,
  BrainCircuit,
  ShieldAlert,
  ShieldCheck,
  Building2,
  Sparkles,
  Activity,
  Target,
  Eye,
  Download,
  RefreshCw,
  X,
  ZoomIn,
  ZoomOut,
  LocateFixed,
  Radar,
  Info,
  ArrowRight,
} from "lucide-react";

import { NetworkLink } from "../types";

/* ------------------------------------------------ */
/* TYPES */
/* ------------------------------------------------ */

interface NodeItem {
  id: string;
  name: string;
  alias: string;
  gang: string;
  status: string;
  riskScore: number;
  x?: number;
  y?: number;
}

interface NetworkGraphProps {
  onSelectSuspect?: (id: string) => void;
}

type FilterType =
  | "ALL"
  | "WANTED"
  | "GANG"
  | "FINANCIAL"
  | "FAMILY"
  | "ASSOCIATE";

interface HoveredLink {
  source: string;
  target: string;
  relationship: NetworkLink["relationship"];
  strength: number;
}

/* ------------------------------------------------ */
/* COMPONENT */
/* ------------------------------------------------ */

export default function NetworkGraph({
  onSelectSuspect,
}: NetworkGraphProps) {

  const svgRef = useRef<SVGSVGElement>(null);

  const [nodes, setNodes] =
    useState<NodeItem[]>([]);

  const [links, setLinks] =
    useState<NetworkLink[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [selectedNode, setSelectedNode] =
    useState<NodeItem | null>(null);

  const [hoveredNode, setHoveredNode] =
    useState<NodeItem | null>(null);

  const [hoveredLink, setHoveredLink] =
    useState<HoveredLink | null>(null);

  const [search, setSearch] =
    useState("");

  const [filter, setFilter] =
    useState<FilterType>("ALL");

  const [zoom, setZoom] =
    useState(1);

  const [offset, setOffset] =
    useState({
      x: 0,
      y: 0,
    });

  const [showLegend, setShowLegend] =
    useState(true);

  const [showInsights, setShowInsights] =
    useState(true);

/* ------------------------------------------------ */
/* FETCH */
/* ------------------------------------------------ */

  useEffect(() => {

    async function fetchGraph() {

      try {

        const res =
          await fetch("/api/network-graph");

        const data =
          await res.json();

        if (!res.ok) return;

        const cx = 350;
        const cy = 240;

        const formatted =
          data.nodes.map(
            (
              node: NodeItem,
              index: number
            ) => {

              const wanted =
                node.status ===
                "WANTED";

              const radius =
                wanted
                  ? 80 +
                    (index % 2) * 20
                  : 170 +
                    (index % 5) * 25;

              const angle =
                (index /
                  data.nodes.length) *
                Math.PI *
                2;

              return {

                ...node,

                x:
                  cx +
                  radius *
                    Math.cos(angle),

                y:
                  cy +
                  radius *
                    Math.sin(angle),

              };

            }
          );

        setNodes(formatted);

        setLinks(data.links);

      } catch (e) {

        console.error(e);

      } finally {

        setLoading(false);

      }

    }

    fetchGraph();

  }, []);

/* ------------------------------------------------ */
/* SEARCH */
/* ------------------------------------------------ */

const visibleNodes =
  useMemo(() => {

    return nodes.filter((n) => {

      const matchesSearch =
        n.name
          .toLowerCase()
          .includes(
            search.toLowerCase()
          ) ||

        n.alias
          .toLowerCase()
          .includes(
            search.toLowerCase()
          );

      switch (filter) {

        case "WANTED":
          return (
            matchesSearch &&
            n.status === "WANTED"
          );

        case "GANG":
          return (
            matchesSearch &&
            n.gang !== "None"
          );

        default:
          return matchesSearch;

      }

    });

  }, [
    nodes,
    search,
    filter,
  ]);

/* ------------------------------------------------ */
/* AI INSIGHTS */
/* ------------------------------------------------ */

const insights =
  useMemo(() => {

    const wanted =
      nodes.filter(
        n =>
          n.status ===
          "WANTED"
      ).length;

    const gangs =
      new Set(
        nodes
          .filter(
            n =>
              n.gang !==
              "None"
          )
          .map(
            n => n.gang
          )
      ).size;

    const averageRisk =
      nodes.length
        ? Math.round(
            nodes.reduce(
              (a, b) =>
                a +
                b.riskScore,
              0
            ) /
              nodes.length
          )
        : 0;

    const strongest =
      [...nodes].sort(
        (
          a,
          b
        ) =>
          b.riskScore -
          a.riskScore
      )[0];

    return {

      suspects:
        nodes.length,

      relationships:
        links.length,

      wanted,

      gangs,

      averageRisk,

      strongest,

    };

  }, [
    nodes,
    links,
  ]);

/* ------------------------------------------------ */
/* CONNECTED */
/* ------------------------------------------------ */

const connected =
  useMemo(() => {

    if (!selectedNode)
      return new Set<
        string
      >();

    const ids =
      new Set<
        string
      >();

    ids.add(
      selectedNode.id
    );

    links.forEach(l => {

      if (
        l.source ===
        selectedNode.id
      )
        ids.add(
          l.target
        );

      if (
        l.target ===
        selectedNode.id
      )
        ids.add(
          l.source
        );

    });

    return ids;

  }, [
    selectedNode,
    links,
  ]);

/* ------------------------------------------------ */
/* COLORS */
/* ------------------------------------------------ */

function nodeColor(
  node: NodeItem
) {

  if (
    node.status ===
    "WANTED"
  )
    return "#EF4444";

  if (
    node.status ===
    "IN_CUSTODY"
  )
    return "#22C55E";

  if (
    node.gang !==
    "None"
  )
    return "#F59E0B";

  return "#3B82F6";

}

function relationColor(
  relation:
    NetworkLink["relationship"]
) {

  switch (
    relation
  ) {

    case "GANG_MEMBER":
      return "#F59E0B";

    case "FAMILY":
      return "#22C55E";

    case "FINANCIAL":
      return "#8B5CF6";

    case "ASSOCIATE":
      return "#3B82F6";

    default:
      return "#EF4444";

  }

}
/* ------------------------------------------------ */
/* HEADER */
/* ------------------------------------------------ */

return (
  <div className="panel relative overflow-hidden p-6">

    {/* Background Glow */}

    <div className="absolute inset-0 pointer-events-none">
      <div className="absolute -top-24 -left-20 w-72 h-72 rounded-full bg-cyan-500/10 blur-3xl" />
      <div className="absolute bottom-0 right-0 w-72 h-72 rounded-full bg-blue-500/10 blur-3xl" />
    </div>

    <div className="relative z-10">

      {/* Top Header */}

      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">

        <div>

          <div className="flex items-center gap-3">

            <motion.div
              animate={{
                rotate: [0, 360],
              }}
              transition={{
                repeat: Infinity,
                duration: 20,
                ease: "linear",
              }}
            >
              <Radar className="w-7 h-7 text-cyan-400" />
            </motion.div>

            <div>

              <h2 className="text-2xl font-bold">
                Criminal Intelligence Network
              </h2>

              <p className="text-sm text-[var(--color-text-tertiary)] mt-1">
                AI-powered relationship mapping between suspects,
                gangs, financial links and criminal associations.
              </p>

            </div>

          </div>

        </div>

        {/* Right Buttons */}

        <div className="flex flex-wrap gap-3">

          <button
            onClick={() =>
              setZoom(z => Math.min(z + .1, 2))
            }
            className="px-4 py-2 rounded-xl border border-[var(--color-border)] hover:bg-white/5 transition"
          >
            <ZoomIn className="w-4 h-4" />
          </button>

          <button
            onClick={() =>
              setZoom(z => Math.max(.6, z - .1))
            }
            className="px-4 py-2 rounded-xl border border-[var(--color-border)] hover:bg-white/5 transition"
          >
            <ZoomOut className="w-4 h-4" />
          </button>

          <button
            onClick={() =>
              setOffset({
                x: 0,
                y: 0,
              })
            }
            className="px-4 py-2 rounded-xl border border-[var(--color-border)] hover:bg-white/5 transition"
          >
            <LocateFixed className="w-4 h-4" />
          </button>

          <button
            className="px-4 py-2 rounded-xl border border-[var(--color-border)] hover:bg-white/5 transition"
          >
            <RefreshCw className="w-4 h-4" />
          </button>

          <button
            className="px-5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-600 text-white flex items-center gap-2 transition"
          >
            <Download className="w-4 h-4" />
            Export
          </button>

        </div>

      </div>

      {/* Search */}

      <div className="mt-8 flex flex-col lg:flex-row gap-4">

        <div className="relative flex-1">

          <Search className="absolute left-4 top-3.5 w-5 h-5 text-gray-400" />

          <input
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            placeholder="Search suspect, alias or gang..."
            className="w-full pl-12 pr-4 py-3 rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)] outline-none focus:border-cyan-500"
          />

        </div>

        <button
          className="px-5 py-3 rounded-2xl border border-[var(--color-border)] flex items-center gap-2 hover:bg-white/5"
        >
          <Filter className="w-4 h-4" />
          Advanced Filters
        </button>

      </div>

      {/* Filter Chips */}

      <div className="flex flex-wrap gap-3 mt-6">

        {[
          "ALL",
          "WANTED",
          "GANG",
          "FINANCIAL",
          "FAMILY",
          "ASSOCIATE",
        ].map((item) => (

          <button
            key={item}
            onClick={() =>
              setFilter(item as FilterType)
            }
            className={`px-4 py-2 rounded-full text-sm transition
            ${
              filter === item
                ? "bg-cyan-500 text-white"
                : "border border-[var(--color-border)] hover:bg-white/5"
            }`}
          >
            {item}
          </button>

        ))}

      </div>

      {/* KPI Cards */}

      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mt-8">

        <div className="panel p-4">

          <Users className="w-6 h-6 text-cyan-400 mb-3" />

          <p className="text-sm text-[var(--color-text-tertiary)]">
            Suspects
          </p>

          <h2 className="text-3xl font-bold mt-1">
            {insights.suspects}
          </h2>

        </div>

        <div className="panel p-4">

          <Network className="w-6 h-6 text-blue-400 mb-3" />

          <p className="text-sm text-[var(--color-text-tertiary)]">
            Relationships
          </p>

          <h2 className="text-3xl font-bold mt-1">
            {insights.relationships}
          </h2>

        </div>

        <div className="panel p-4">

          <ShieldAlert className="w-6 h-6 text-red-500 mb-3" />

          <p className="text-sm text-[var(--color-text-tertiary)]">
            Wanted
          </p>

          <h2 className="text-3xl font-bold text-red-500 mt-1">
            {insights.wanted}
          </h2>

        </div>

        <div className="panel p-4">

          <Building2 className="w-6 h-6 text-yellow-400 mb-3" />

          <p className="text-sm text-[var(--color-text-tertiary)]">
            Active Gangs
          </p>

          <h2 className="text-3xl font-bold text-yellow-400 mt-1">
            {insights.gangs}
          </h2>

        </div>

        <div className="panel p-4">

          <Activity className="w-6 h-6 text-green-400 mb-3" />

          <p className="text-sm text-[var(--color-text-tertiary)]">
            Average Risk
          </p>

          <h2 className="text-3xl font-bold text-green-400 mt-1">
            {insights.averageRisk}%
          </h2>

        </div>

      </div>

      {/* AI Insights */}

      <div className="grid lg:grid-cols-3 gap-5 mt-8">

        <div className="lg:col-span-2 panel p-5">

          <div className="flex items-center gap-2 mb-4">

            <BrainCircuit className="w-5 h-5 text-cyan-400" />

            <h3 className="font-semibold">
              AI Intelligence Summary
            </h3>

          </div>

          <p className="text-sm leading-7 text-[var(--color-text-secondary)]">

            The AI engine continuously analyses criminal
            relationships, financial transactions, telecom
            metadata and gang affiliations. Current analysis
            indicates
            <span className="font-semibold text-cyan-400">
              {" "}
              {insights.relationships}
            </span>{" "}
            verified relationships across
            <span className="font-semibold text-yellow-400">
              {" "}
              {insights.gangs}
            </span>{" "}
            organized criminal groups.

          </p>

        </div>

        <div className="panel p-5">

          <div className="flex items-center gap-2 mb-4">

            <Target className="w-5 h-5 text-red-400" />

            <h3 className="font-semibold">
              Highest Threat
            </h3>

          </div>

          {insights.strongest && (

            <>

              <div className="text-xl font-bold">
                {insights.strongest.name}
              </div>

              <div className="mt-2 text-red-400 text-3xl font-bold">
                {insights.strongest.riskScore}%
              </div>

              <div className="mt-4 flex items-center gap-2 text-sm text-[var(--color-text-secondary)]">

                <Eye className="w-4 h-4" />

                Continuous surveillance recommended

              </div>

            </>

          )}

        </div>

      </div>
            {/* ===================================================== */}
      {/* NETWORK GRAPH */}
      {/* ===================================================== */}

      <div className="mt-8 relative rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] overflow-hidden">

        <div className="absolute top-5 left-5 z-20 flex gap-2">

          <button
            onClick={() => setShowLegend(!showLegend)}
            className="px-4 py-2 rounded-xl border border-[var(--color-border)] bg-black/20 backdrop-blur hover:bg-white/5 transition"
          >
            <Info className="w-4 h-4" />
          </button>

          <button
            onClick={() => setShowInsights(!showInsights)}
            className="px-4 py-2 rounded-xl border border-[var(--color-border)] bg-black/20 backdrop-blur hover:bg-white/5 transition"
          >
            <BrainCircuit className="w-4 h-4" />
          </button>

        </div>

        {/* Legend */}

        <AnimatePresence>

          {showLegend && (

            <motion.div
              initial={{ opacity: 0, x: -25 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -25 }}
              className="absolute left-5 bottom-5 z-20 panel p-4 w-56"
            >

              <h4 className="font-semibold mb-3">
                Relationship Legend
              </h4>

              <div className="space-y-2 text-sm">

                <div className="flex items-center gap-3">
                  <span className="w-3 h-3 rounded-full bg-yellow-500"></span>
                  Gang Member
                </div>

                <div className="flex items-center gap-3">
                  <span className="w-3 h-3 rounded-full bg-blue-500"></span>
                  Associate
                </div>

                <div className="flex items-center gap-3">
                  <span className="w-3 h-3 rounded-full bg-green-500"></span>
                  Family
                </div>

                <div className="flex items-center gap-3">
                  <span className="w-3 h-3 rounded-full bg-purple-500"></span>
                  Financial
                </div>

                <div className="flex items-center gap-3">
                  <span className="w-3 h-3 rounded-full bg-red-500"></span>
                  Criminal Link
                </div>

              </div>

            </motion.div>

          )}

        </AnimatePresence>

        {/* AI Panel */}

        <AnimatePresence>

          {showInsights && (

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 30 }}
              className="absolute right-5 top-5 z-20 panel p-5 w-72"
            >

              <div className="flex items-center gap-2 mb-4">

                <Sparkles className="w-5 h-5 text-cyan-400" />

                <h3 className="font-semibold">
                  AI Insights
                </h3>

              </div>

              <div className="space-y-4 text-sm">

                <div className="flex justify-between">
                  <span>Highest Risk</span>
                  <span className="text-red-500 font-semibold">
                    {insights.strongest?.name}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span>Average Risk</span>
                  <span>{insights.averageRisk}%</span>
                </div>

                <div className="flex justify-between">
                  <span>Wanted</span>
                  <span>{insights.wanted}</span>
                </div>

                <div className="flex justify-between">
                  <span>Gang Count</span>
                  <span>{insights.gangs}</span>
                </div>

              </div>

              <div className="mt-5 rounded-xl bg-cyan-500/10 border border-cyan-500/20 p-4">

                <div className="flex items-center gap-2 mb-2">

                  <BrainCircuit className="w-4 h-4 text-cyan-400" />

                  <span className="font-semibold">
                    AI Prediction
                  </span>

                </div>

                <p className="text-xs leading-6 text-[var(--color-text-secondary)]">

                  AI has detected multiple hidden criminal
                  associations across active gang members.
                  Recommend immediate surveillance on the
                  highlighted suspects.

                </p>

              </div>

            </motion.div>

          )}

        </AnimatePresence>

        <svg
          ref={svgRef}
          viewBox="0 0 700 480"
          className="w-full h-[700px] cursor-grab"
        >

          <g
            transform={`translate(${offset.x},${offset.y}) scale(${zoom})`}
          >

            <defs>

              <filter id="glow">

                <feGaussianBlur
                  stdDeviation="5"
                  result="coloredBlur"
                />

                <feMerge>

                  <feMergeNode in="coloredBlur" />

                  <feMergeNode in="SourceGraphic" />

                </feMerge>

              </filter>

              <linearGradient
                id="lineGradient"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >

                <stop
                  offset="0%"
                  stopColor="#06B6D4"
                />

                <stop
                  offset="100%"
                  stopColor="#3B82F6"
                />

              </linearGradient>

            </defs>

            {/* Radar Rings */}

            {[90, 170, 250].map((r) => (

              <circle
                key={r}
                cx="350"
                cy="240"
                r={r}
                fill="none"
                stroke="rgba(255,255,255,.05)"
                strokeDasharray="5 5"
              />

            ))}

            {/* Center */}

            <motion.circle
              cx="350"
              cy="240"
              r="18"
              fill="#06B6D4"
              animate={{
                scale: [1, 1.25, 1],
              }}
              transition={{
                repeat: Infinity,
                duration: 2,
              }}
            />

            <text
              x="350"
              y="275"
              textAnchor="middle"
              fontSize="11"
              fill="white"
              fontWeight="700"
            >
              AI CORE
            </text>

            {/* Relationship Lines */}

            {links.map((link, index) => {

              const source =
                visibleNodes.find(
                  n => n.id === link.source
                );

              const target =
                visibleNodes.find(
                  n => n.id === link.target
                );

              if (!source || !target)
                return null;

              const highlighted =
                connected.has(source.id) &&
                connected.has(target.id);

              return (

                <g key={index}>

                  <motion.line
                    x1={source.x}
                    y1={source.y}
                    x2={target.x}
                    y2={target.y}
                    stroke={relationColor(link.relationship)}
                    strokeWidth={
                      highlighted
                        ? 3.5
                        : 1.8
                    }
                    opacity={
                      selectedNode
                        ? highlighted
                          ? 1
                          : .08
                        : .45
                    }
                  />

                  <motion.circle
                    r="3"
                    fill="#fff"
                    filter="url(#glow)"
                    animate={{
                      cx: [
                        source.x!,
                        target.x!,
                      ],
                      cy: [
                        source.y!,
                        target.y!,
                      ],
                    }}
                    transition={{
                      repeat: Infinity,
                      duration:
                        2 +
                        Math.random(),
                      ease: "linear",
                    }}
                  />

                </g>

              );

            })}
                        {/* ========================= */}
            {/* NODES */}
            {/* ========================= */}

            {visibleNodes.map((node) => {

              const selected =
                selectedNode?.id === node.id;

              const hovered =
                hoveredNode?.id === node.id;

              const faded =
                selectedNode &&
                !connected.has(node.id);

              const color =
                nodeColor(node);

              return (

                <g
                  key={node.id}
                  className="cursor-pointer"
                  style={{
                    opacity: faded
                      ? .15
                      : 1,
                  }}
                  onMouseEnter={() =>
                    setHoveredNode(node)
                  }
                  onMouseLeave={() =>
                    setHoveredNode(null)
                  }
                  onClick={() => {

                    setSelectedNode(
                      selected
                        ? null
                        : node
                    );

                    onSelectSuspect?.(
                      node.id
                    );

                  }}
                >

                  {/* Outer Pulse */}

                  {(hovered ||
                    selected ||
                    node.status ===
                      "WANTED") && (

                    <motion.circle

                      cx={node.x}

                      cy={node.y}

                      r="18"

                      fill={color}

                      opacity=".15"

                      animate={{
                        scale: [
                          1,
                          1.45,
                          1,
                        ],
                        opacity: [
                          .25,
                          .05,
                          .25,
                        ],
                      }}

                      transition={{
                        repeat:
                          Infinity,
                        duration: 2,
                      }}

                    />

                  )}

                  {/* Glow */}

                  <circle

                    cx={node.x}

                    cy={node.y}

                    r={
                      hovered ||
                      selected
                        ? 16
                        : 13
                    }

                    fill="none"

                    stroke={color}

                    strokeWidth="3"

                    filter="url(#glow)"

                  />

                  {/* Node */}

                  <motion.circle

                    cx={node.x}

                    cy={node.y}

                    r={
                      hovered ||
                      selected
                        ? 9
                        : 7
                    }

                    fill={color}

                    whileHover={{
                      scale: 1.3,
                    }}

                  />

                  {/* Name */}

                  <text

                    x={node.x}

                    y={
                      node.y! +
                      28
                    }

                    textAnchor="middle"

                    fill="white"

                    fontSize="10"

                    fontWeight="600"

                  >

                    {node.name}

                  </text>

                  {/* Floating Card */}

                  {(hovered ||
                    selected) && (

                    <g>

                      <rect

                        x={
                          node.x! -
                          70
                        }

                        y={
                          node.y! -
                          80
                        }

                        width="140"

                        height="58"

                        rx="10"

                        fill="rgba(15,15,15,.95)"

                      />

                      <text

                        x={node.x}

                        y={
                          node.y! -
                          60
                        }

                        textAnchor="middle"

                        fill="#fff"

                        fontSize="11"

                        fontWeight="700"

                      >

                        {node.alias !==
                        "None"
                          ? node.alias
                          : node.name}

                      </text>

                      <text

                        x={node.x}

                        y={
                          node.y! -
                          43
                        }

                        textAnchor="middle"

                        fill="#9CA3AF"

                        fontSize="9"

                      >

                        Risk Score :
                        {" "}
                        {node.riskScore}%

                      </text>

                      <text

                        x={node.x}

                        y={
                          node.y! -
                          27
                        }

                        textAnchor="middle"

                        fill={color}

                        fontSize="9"

                      >

                        {node.status}

                      </text>

                    </g>

                  )}

                </g>

              );

            })}

          </g>

        </svg>

        {/* Bottom Live Status */}

        <div className="absolute bottom-5 right-5 panel px-5 py-3 flex items-center gap-4">

          <motion.div
            animate={{
              opacity: [
                .3,
                1,
                .3,
              ],
            }}
            transition={{
              repeat:
                Infinity,
              duration: 1.5,
            }}
            className="w-3 h-3 rounded-full bg-green-500"
          />

          <span className="text-sm">

            AI Engine Monitoring
            {" "}
            {visibleNodes.length}
            {" "}
            suspects

          </span>

        </div>

      </div>

      {/* ===================================================== */}
      {/* SELECTED SUSPECT PANEL */}
      {/* ===================================================== */}
            <AnimatePresence>

        {selectedNode && (

          <motion.div
            initial={{
              opacity: 0,
              y: 40,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              y: 40,
            }}
            transition={{
              duration: .25,
            }}
            className="mt-8 panel border border-[var(--color-border)] p-6 rounded-3xl"
          >

            <div className="flex flex-col xl:flex-row gap-8">

              {/* Left */}

              <div className="flex-1">

                <div className="flex items-center gap-4">

                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold text-white"
                    style={{
                      background: nodeColor(selectedNode),
                    }}
                  >
                    {selectedNode.name.charAt(0)}
                  </div>

                  <div>

                    <div className="flex items-center gap-3">

                      <h2 className="text-2xl font-bold">
                        {selectedNode.name}
                      </h2>

                      {selectedNode.alias !==
                        "None" && (

                        <span className="px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 text-xs">

                          "{selectedNode.alias}"

                        </span>

                      )}

                    </div>

                    <p className="text-sm text-[var(--color-text-tertiary)] mt-2">

                      Criminal Intelligence Profile

                    </p>

                  </div>

                </div>

                {/* Stats */}

                <div className="grid md:grid-cols-4 gap-4 mt-8">

                  <div className="panel p-4">

                    <p className="text-xs text-[var(--color-text-tertiary)]">

                      Risk Score

                    </p>

                    <h2 className="text-3xl font-bold text-red-500 mt-2">

                      {selectedNode.riskScore}%

                    </h2>

                  </div>

                  <div className="panel p-4">

                    <p className="text-xs text-[var(--color-text-tertiary)]">

                      Connections

                    </p>

                    <h2 className="text-3xl font-bold mt-2">

                      {

                        links.filter(

                          l =>

                            l.source ===

                              selectedNode.id ||

                            l.target ===

                              selectedNode.id

                        ).length

                      }

                    </h2>

                  </div>

                  <div className="panel p-4">

                    <p className="text-xs text-[var(--color-text-tertiary)]">

                      Status

                    </p>

                    <h2
                      className="text-lg font-bold mt-3"
                      style={{
                        color:
                          nodeColor(selectedNode),
                      }}
                    >
                      {selectedNode.status}
                    </h2>

                  </div>

                  <div className="panel p-4">

                    <p className="text-xs text-[var(--color-text-tertiary)]">

                      Gang

                    </p>

                    <h2 className="text-lg font-bold mt-3">

                      {selectedNode.gang}

                    </h2>

                  </div>

                </div>

                {/* AI Recommendation */}

                <div className="panel mt-8 p-5">

                  <div className="flex items-center gap-3 mb-4">

                    <BrainCircuit className="w-5 h-5 text-cyan-400" />

                    <h3 className="font-semibold">

                      AI Recommendation

                    </h3>

                  </div>

                  <p className="text-sm leading-7 text-[var(--color-text-secondary)]">

                    {selectedNode.status ===
                    "WANTED"
                      ? "High-priority surveillance recommended. Monitor financial transactions, mobile communications, and known associates. Deploy field intelligence units immediately. AI predicts an elevated probability of coordinated criminal movement within the next 48 hours."
                      : "Continue passive intelligence collection. Reassess communication metadata periodically and monitor linked associates for emerging criminal activity."}

                  </p>

                </div>

              </div>

              {/* Right */}

              <div className="w-full xl:w-80">

                <div className="panel p-5">

                  <h3 className="font-semibold mb-5">

                    Quick Actions

                  </h3>

                  <div className="space-y-3">

                    <button
                      onClick={() =>
                        onSelectSuspect?.(
                          selectedNode.id
                        )
                      }
                      className="w-full py-3 rounded-xl bg-cyan-500 hover:bg-cyan-600 transition text-white flex items-center justify-center gap-2"
                    >
                      <ArrowRight className="w-4 h-4" />
                      Open Full Dossier
                    </button>

                    <button
                      className="w-full py-3 rounded-xl border border-[var(--color-border)] hover:bg-white/5"
                    >
                      Track Suspect
                    </button>

                    <button
                      className="w-full py-3 rounded-xl border border-[var(--color-border)] hover:bg-white/5"
                    >
                      View Crime History
                    </button>

                    <button
                      className="w-full py-3 rounded-xl border border-[var(--color-border)] hover:bg-white/5"
                    >
                      Export Intelligence
                    </button>

                    <button
                      onClick={() =>
                        setSelectedNode(null)
                      }
                      className="w-full py-3 rounded-xl border border-red-500/30 hover:bg-red-500/10 text-red-400 flex items-center justify-center gap-2"
                    >
                      <X className="w-4 h-4" />
                      Close
                    </button>

                  </div>

                </div>

                <div className="panel mt-5 p-5">

                  <div className="flex items-center gap-2 mb-4">

                    <Activity className="w-5 h-5 text-green-400" />

                    <h3 className="font-semibold">

                      Live AI Status

                    </h3>

                  </div>

                  <div className="space-y-4 text-sm">

                    <div className="flex justify-between">
                      <span>Face Match</span>
                      <span className="text-green-400">
                        98%
                      </span>
                    </div>

                    <div className="flex justify-between">
                      <span>Financial Pattern</span>
                      <span className="text-yellow-400">
                        91%
                      </span>
                    </div>

                    <div className="flex justify-between">
                      <span>Location Prediction</span>
                      <span className="text-cyan-400">
                        94%
                      </span>
                    </div>

                    <div className="flex justify-between">
                      <span>Threat Index</span>
                      <span className="text-red-500">
                        HIGH
                      </span>
                    </div>

                  </div>

                </div>

              </div>

            </div>

          </motion.div>

        )}

      </AnimatePresence>

    </div>

  </div>

);
}