import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Users,
  Network,
  ShieldAlert,
  ShieldCheck,
  Building2,
  X,
  BrainCircuit,
  Activity,
  Sparkles,
} from "lucide-react";

import { NetworkLink } from "../types";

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

interface HoveredLink {
  source: string;
  target: string;
  relationship: NetworkLink["relationship"];
  strength: number;
}

export default function NetworkGraph({
  onSelectSuspect,
}: NetworkGraphProps) {
  const [nodes, setNodes] = useState<NodeItem[]>([]);
  const [links, setLinks] = useState<NetworkLink[]>([]);

  const [selectedNode, setSelectedNode] =
    useState<NodeItem | null>(null);

  const [hoveredNode, setHoveredNode] =
    useState<NodeItem | null>(null);

  const [hoveredLink, setHoveredLink] =
    useState<HoveredLink | null>(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchGraph() {
      try {
        const res = await fetch("/api/network-graph");
        const data = await res.json();

        if (!res.ok) return;

        const centerX = 300;
        const centerY = 220;

        const formatted = data.nodes.map(
          (node: NodeItem, index: number) => {
            const wanted = node.status === "WANTED";

            const radius = wanted
              ? 70 + (index % 2) * 20
              : 150 + (index % 4) * 18;

            const angle =
              (index / data.nodes.length) *
                Math.PI *
                2 +
              (index % 2 ? 0.4 : 0);

            return {
              ...node,
              x:
                centerX +
                radius * Math.cos(angle),
              y:
                centerY +
                radius * Math.sin(angle),
            };
          }
        );

        setNodes(formatted);
        setLinks(data.links);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    fetchGraph();
  }, []);

  const stats = useMemo(() => {
    const wanted = nodes.filter(
      (n) => n.status === "WANTED"
    ).length;

    const custody = nodes.filter(
      (n) => n.status === "IN_CUSTODY"
    ).length;

    const gangs = new Set(
      nodes
        .filter((n) => n.gang !== "None")
        .map((n) => n.gang)
    ).size;

    return {
      suspects: nodes.length,
      links: links.length,
      wanted,
      custody,
      gangs,
    };
  }, [nodes, links]);

  const connectedNodes = useMemo(() => {
    if (!selectedNode) return new Set<string>();

    const ids = new Set<string>();

    ids.add(selectedNode.id);

    links.forEach((l) => {
      if (l.source === selectedNode.id)
        ids.add(l.target);

      if (l.target === selectedNode.id)
        ids.add(l.source);
    });

    return ids;
  }, [selectedNode, links]);

  const getNodeConfig = (
    status: string,
    gang: string
  ) => {
    if (status === "WANTED")
      return {
        fill: "#F04438",
        glow: "rgba(240,68,56,.35)",
      };

    if (status === "IN_CUSTODY")
      return {
        fill: "#2FB870",
        glow: "rgba(47,184,112,.35)",
      };

    if (gang !== "None")
      return {
        fill: "#F0A93B",
        glow: "rgba(240,169,59,.35)",
      };

    return {
      fill: "#4C8FE8",
      glow: "rgba(76,143,232,.35)",
    };
  };

  const getRelationshipColor = (
  relationship: NetworkLink["relationship"]
) => {
    switch (relationship) {
      case "GANG_MEMBER":
        return "#F0A93B";

      case "ASSOCIATE":
        return "#2563EB";

      case "FAMILY":
        return "#2FB870";

      case "FINANCIAL":
        return "#8B5CF6";

      default:
        return "#F04438";
    }
  };

  const getThreatLevel = (risk: number) => {
    if (risk >= 85)
      return {
        label: "Critical",
        color: "text-red-500",
      };

    if (risk >= 65)
      return {
        label: "High",
        color: "text-orange-500",
      };

    if (risk >= 40)
      return {
        label: "Medium",
        color: "text-yellow-500",
      };

    return {
      label: "Low",
      color: "text-green-500",
    };
  };

  return (
    <div className="panel relative overflow-hidden h-[650px]">

      {/* Header */}

      <div className="flex items-center justify-between mb-5">

        <div>

          <div className="flex items-center gap-2">

            <Network className="w-5 h-5 text-[var(--color-accent)]" />

            <h3 className="font-semibold text-lg">
              Criminal Intelligence Network
            </h3>

          </div>

          <p className="text-sm text-[var(--color-text-tertiary)] mt-1">
            AI-generated relationship graph
            between suspects, gangs and
            criminal associations
          </p>

        </div>

        <div className="flex items-center gap-2 text-xs">

          <div className="px-2 py-1 rounded-lg bg-red-500/10 text-red-500">
            Wanted
          </div>

          <div className="px-2 py-1 rounded-lg bg-green-500/10 text-green-500">
            Custody
          </div>

          <div className="px-2 py-1 rounded-lg bg-yellow-500/10 text-yellow-500">
            Gang
          </div>

          <div className="px-2 py-1 rounded-lg bg-blue-500/10 text-blue-500">
            Normal
          </div>

        </div>

      </div>

      {/* Statistics */}

      <div className="grid grid-cols-5 gap-3 mb-5">
                <div className="panel p-3">
          <div className="flex items-center gap-2 mb-2">
            <Users className="w-4 h-4 text-[var(--color-accent)]" />
            <span className="text-xs text-[var(--color-text-tertiary)]">
              Suspects
            </span>
          </div>

          <div className="text-2xl font-bold">
            {stats.suspects}
          </div>
        </div>

        <div className="panel p-3">
          <div className="flex items-center gap-2 mb-2">
            <Network className="w-4 h-4 text-blue-500" />
            <span className="text-xs text-[var(--color-text-tertiary)]">
              Relationships
            </span>
          </div>

          <div className="text-2xl font-bold">
            {stats.links}
          </div>
        </div>

        <div className="panel p-3">
          <div className="flex items-center gap-2 mb-2">
            <ShieldAlert className="w-4 h-4 text-red-500" />
            <span className="text-xs text-[var(--color-text-tertiary)]">
              Wanted
            </span>
          </div>

          <div className="text-2xl font-bold text-red-500">
            {stats.wanted}
          </div>
        </div>

        <div className="panel p-3">
          <div className="flex items-center gap-2 mb-2">
            <ShieldCheck className="w-4 h-4 text-green-500" />
            <span className="text-xs text-[var(--color-text-tertiary)]">
              In Custody
            </span>
          </div>

          <div className="text-2xl font-bold text-green-500">
            {stats.custody}
          </div>
        </div>

        <div className="panel p-3">
          <div className="flex items-center gap-2 mb-2">
            <Building2 className="w-4 h-4 text-yellow-500" />
            <span className="text-xs text-[var(--color-text-tertiary)]">
              Active Gangs
            </span>
          </div>

          <div className="text-2xl font-bold text-yellow-500">
            {stats.gangs}
          </div>
        </div>

      </div>

      {/* AI Status */}

      <div className="panel mb-5 p-4 flex items-center justify-between">

        <div className="flex items-center gap-3">

          <BrainCircuit className="w-5 h-5 text-[var(--color-accent)]" />

          <div>

            <h4 className="font-semibold text-sm">
              AI Relationship Analysis
            </h4>

            <p className="text-xs text-[var(--color-text-tertiary)]">
              Live criminal association mapping with confidence scoring
            </p>

          </div>

        </div>

        <div className="flex items-center gap-6 text-xs">

          <div className="flex items-center gap-2">

            <Activity className="w-4 h-4 text-green-500" />

            <span>
              Live Analysis
            </span>

          </div>

          <div className="flex items-center gap-2">

            <Sparkles className="w-4 h-4 text-yellow-500" />

            <span>
              AI Confidence 96%
            </span>

          </div>

        </div>

      </div>

      {loading ? (

        <div className="h-[430px] flex items-center justify-center">

          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              repeat: Infinity,
              duration: 1.2,
              ease: "linear",
            }}
            className="w-10 h-10 rounded-full border-4 border-[var(--color-border)] border-t-[var(--color-accent)]"
          />

        </div>

      ) : (

        <div className="relative rounded-2xl border border-[var(--color-border)] overflow-hidden bg-[var(--color-surface)]">

          <svg
            className="w-full h-[430px]"
            viewBox="0 0 600 440"
          >

            <circle
              cx="300"
              cy="220"
              r="75"
              fill="none"
              stroke="rgba(255,255,255,.05)"
              strokeDasharray="5 5"
            />

            <circle
              cx="300"
              cy="220"
              r="150"
              fill="none"
              stroke="rgba(255,255,255,.04)"
              strokeDasharray="4 4"
            />

            <circle
              cx="300"
              cy="220"
              r="220"
              fill="none"
              stroke="rgba(255,255,255,.03)"
              strokeDasharray="3 3"
            />

            {/* Relationship Lines */}

            {links.map((link, index) => {
                            const source = nodes.find(
                (n) => n.id === link.source
              );

              const target = nodes.find(
                (n) => n.id === link.target
              );

              if (!source || !target) return null;

              const highlighted =
                selectedNode
                  ? selectedNode.id === source.id ||
                    selectedNode.id === target.id
                  : hoveredNode
                  ? hoveredNode.id === source.id ||
                    hoveredNode.id === target.id
                  : false;

              const confidence = Math.min(
                99,
                Math.round(link.strength * 18 + 72)
              );

              const mx =
                (source.x! + target.x!) / 2;

              const my =
                (source.y! + target.y!) / 2;

              return (

                <g
                  key={index}
                  onMouseEnter={() =>
                    setHoveredLink({
                      source: link.source,
                      target: link.target,
                      relationship: link.relationship,
                      strength: link.strength,
                    })
                  }
                  onMouseLeave={() =>
                    setHoveredLink(null)
                  }
                >

                  <line
                    x1={source.x}
                    y1={source.y}
                    x2={target.x}
                    y2={target.y}
                    stroke={getRelationshipColor(link.relationship)}
                    strokeWidth={
                      highlighted
                        ? 3
                        : 1.2 + link.strength * 0.4
                    }
                    opacity={
                      selectedNode
                        ? connectedNodes.has(source.id) &&
                          connectedNodes.has(target.id)
                          ? 1
                          : 0.12
                        : highlighted
                        ? 1
                        : 0.35
                    }
                    className="transition-all duration-300"
                  />

                  {(highlighted ||
                    hoveredLink?.source ===
                      link.source) && (

                    <motion.circle
                      r="3"
                      fill="#ffffff"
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
                        duration: 2.4,
                        ease: "linear",
                      }}
                    />

                  )}

                  {hoveredLink?.source ===
                    link.source &&
                    hoveredLink?.target ===
                      link.target && (

                    <g>

                      <rect
                        x={mx - 58}
                        y={my - 30}
                        rx="8"
                        width="116"
                        height="38"
                        fill="rgba(20,20,20,.92)"
                      />

                      <text
                        x={mx}
                        y={my - 15}
                        textAnchor="middle"
                        fill="white"
                        fontSize="10"
                        fontWeight="700"
                      >
                        {link.relationship}
                      </text>

                      <text
                        x={mx}
                        y={my}
                        textAnchor="middle"
                        fill="#9CA3AF"
                        fontSize="9"
                      >
                        Confidence {confidence}%
                      </text>

                    </g>

                  )}

                </g>

              );

            })}

            {/* Nodes */}

            {nodes.map((node) => {

              const config =
                getNodeConfig(
                  node.status,
                  node.gang
                );

              const selected =
                selectedNode?.id === node.id;

              const hovered =
                hoveredNode?.id === node.id;

              const connected =
                connectedNodes.has(node.id);

              const faded =
                selectedNode &&
                !connected;

              return (
                                <g
                  key={node.id}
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
                  className="cursor-pointer"
                  style={{
                    opacity: faded
                      ? 0.18
                      : 1,
                  }}
                >

                  {node.status ===
                    "WANTED" && (

                    <motion.circle
                      cx={node.x}
                      cy={node.y}
                      r="18"
                      fill={config.glow}
                      animate={{
                        scale: [
                          1,
                          1.35,
                          1,
                        ],
                        opacity: [
                          .45,
                          .12,
                          .45,
                        ],
                      }}
                      transition={{
                        repeat:
                          Infinity,
                        duration: 2.2,
                      }}
                    />

                  )}

                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={
                      selected ||
                      hovered
                        ? 16
                        : 12
                    }
                    fill="none"
                    stroke={config.glow}
                    strokeWidth="3"
                  />

                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={
                      selected ||
                      hovered
                        ? 9
                        : 7
                    }
                    fill={config.fill}
                  />

                  <text
                    x={node.x}
                    y={
                      node.y! + 28
                    }
                    textAnchor="middle"
                    fontSize="10"
                    fill="white"
                    fontWeight="600"
                  >
                    {node.name}
                  </text>

                  {(hovered ||
                    selected) && (

                    <g>

                      <rect
                        x={
                          node.x! -
                          55
                        }
                        y={
                          node.y! -
                          58
                        }
                        width="110"
                        height="34"
                        rx="8"
                        fill="rgba(18,18,18,.95)"
                      />

                      <text
                        x={node.x}
                        y={
                          node.y! -
                          42
                        }
                        textAnchor="middle"
                        fill="#fff"
                        fontSize="10"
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
                          29
                        }
                        textAnchor="middle"
                        fill="#9CA3AF"
                        fontSize="9"
                      >
                        Risk{" "}
                        {
                          node.riskScore
                        }
                        %
                      </text>

                    </g>

                  )}

                </g>

              );

            })}

          </svg>

          <AnimatePresence>

            {hoveredLink && (

              <motion.div
                initial={{
                  opacity: 0,
                  y: 10,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                exit={{
                  opacity: 0,
                  y: 10,
                }}
                className="absolute top-4 right-4 panel px-4 py-3 w-60"
              >

                <h4 className="font-semibold text-sm mb-2">
                  Relationship
                </h4>

                <div className="space-y-1 text-xs">

                  <div className="flex justify-between">

                    <span>
                      Type
                    </span>

                    <span className="font-medium">
                      {
                        hoveredLink.relationship
                      }
                    </span>

                  </div>

                  <div className="flex justify-between">

                    <span>
                      Confidence
                    </span>

                    <span className="text-green-500 font-semibold">
                      {Math.min(
                        99,
                        Math.round(
                          hoveredLink.strength*
                            18 +
                            72
                        )
                      )}
                      %
                    </span>

                  </div>

                </div>

              </motion.div>

            )}

          </AnimatePresence>

          <AnimatePresence>

            {selectedNode && (
                            <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 16 }}
                transition={{ duration: 0.25 }}
                className="absolute left-5 right-5 bottom-5 panel p-5 border border-[var(--color-border-strong)] shadow-2xl"
              >

                <div className="flex items-start justify-between gap-5">

                  <div className="flex-1">

                    <div className="flex items-center gap-3 mb-2">

                      <h3 className="text-lg font-semibold">
                        {selectedNode.name}
                      </h3>

                      {selectedNode.alias !== "None" && (
                        <span className="px-2 py-1 rounded-md bg-[var(--color-accent)]/10 text-[var(--color-accent)] text-xs">
                          "{selectedNode.alias}"
                        </span>
                      )}

                      <span
                        className={`px-2 py-1 rounded-md text-xs font-semibold ${
                          selectedNode.status === "WANTED"
                            ? "bg-red-500/10 text-red-500"
                            : "bg-green-500/10 text-green-500"
                        }`}
                      >
                        {selectedNode.status}
                      </span>

                    </div>

                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-4">

                      <div className="rounded-xl border border-[var(--color-border)] p-3">
                        <p className="text-xs text-[var(--color-text-tertiary)]">
                          Risk Score
                        </p>
                        <p className="text-xl font-bold text-red-500 mt-1">
                          {selectedNode.riskScore}%
                        </p>
                      </div>

                      <div className="rounded-xl border border-[var(--color-border)] p-3">
                        <p className="text-xs text-[var(--color-text-tertiary)]">
                          Threat Level
                        </p>
                        <p
                          className={`text-lg font-semibold mt-1 ${
                            getThreatLevel(selectedNode.riskScore).color
                          }`}
                        >
                          {getThreatLevel(selectedNode.riskScore).label}
                        </p>
                      </div>

                      <div className="rounded-xl border border-[var(--color-border)] p-3">
                        <p className="text-xs text-[var(--color-text-tertiary)]">
                          Connections
                        </p>
                        <p className="text-xl font-bold mt-1">
                          {
                            links.filter(
                              (l) =>
                                l.source === selectedNode.id ||
                                l.target === selectedNode.id
                            ).length
                          }
                        </p>
                      </div>

                      <div className="rounded-xl border border-[var(--color-border)] p-3">
                        <p className="text-xs text-[var(--color-text-tertiary)]">
                          Gang
                        </p>
                        <p className="text-sm font-semibold mt-2">
                          {selectedNode.gang}
                        </p>
                      </div>

                    </div>

                    <div className="mt-5 rounded-xl border border-[var(--color-border)] p-4">

                      <div className="flex items-center gap-2 mb-2">

                        <BrainCircuit className="w-4 h-4 text-[var(--color-accent)]" />

                        <span className="font-semibold text-sm">
                          AI Recommendation
                        </span>

                      </div>

                      <p className="text-sm text-[var(--color-text-secondary)] leading-6">

                        {selectedNode.status === "WANTED"
                          ? "Deploy surveillance teams immediately. Monitor all connected associates and financial transactions. AI predicts a high probability of coordinated criminal activity."
                          : "Continue intelligence monitoring. Cross-reference communication records with connected suspects and periodically reassess threat levels."}

                      </p>

                    </div>

                  </div>

                  <div className="flex flex-col gap-2">

                    <button
                      onClick={() =>
                        onSelectSuspect?.(selectedNode.id)
                      }
                      className="px-4 py-2 rounded-lg bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-white text-sm font-medium transition-colors"
                    >
                      Open Dossier
                    </button>

                    <button
                      className="px-4 py-2 rounded-lg border border-[var(--color-border)] hover:bg-white/5 text-sm"
                    >
                      Track Network
                    </button>

                    <button
                      className="px-4 py-2 rounded-lg border border-[var(--color-border)] hover:bg-white/5 text-sm"
                    >
                      Export Report
                    </button>

                    <button
                      onClick={() =>
                        setSelectedNode(null)
                      }
                      className="flex items-center justify-center rounded-lg border border-[var(--color-border)] hover:bg-white/5 py-2"
                    >
                      <X className="w-4 h-4" />
                    </button>

                  </div>

                </div>

              </motion.div>

            )}

          </AnimatePresence>

        </div>

      )}

      <div className="mt-5 flex flex-wrap gap-4 text-xs text-[var(--color-text-tertiary)]">

        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-red-500"></span>
          Wanted Suspect
        </div>

        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-green-500"></span>
          In Custody
        </div>

        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-yellow-500"></span>
          Gang Member
        </div>

        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-blue-500"></span>
          General Suspect
        </div>

      </div>

    </div>

  );

}