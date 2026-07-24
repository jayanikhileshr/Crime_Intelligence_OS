import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Shield,
  LayoutDashboard,
  FileText,
  Users,
  Sparkles,
  Navigation,
  Settings,
  BarChart3,
  Activity,
  ChevronRight,
  Bell,
  Cpu,
  Radio,
  MapPinned,
  Siren,
  UserCircle2
} from "lucide-react";

interface SidebarProps {
  activeTab: string;
  onSelectTab: (tab: string) => void;
}

interface MenuItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  badge?: string;
}

export default function Sidebar({
  activeTab,
  onSelectTab,
}: SidebarProps) {

  const [isExpanded, setIsExpanded] = useState(false);

  const menuItems: MenuItem[] = [
    {
      id: "dashboard",
      label: "Command Center",
      icon: <LayoutDashboard size={18} />,
    },
    {
      id: "firs",
      label: "FIR Registry",
      icon: <FileText size={18} />,
      badge: "12",
    },
    {
      id: "suspects",
      label: "Suspect Dossiers",
      icon: <Users size={18} />,
    },
    {
      id: "ai_modules",
      label: "AI Intelligence",
      icon: <Sparkles size={18} />,
    },
    {
      id: "patrols",
      label: "Patrol Grid",
      icon: <Navigation size={18} />,
    },
    {
      id: "analytics",
      label: "Analytics",
      icon: <BarChart3 size={18} />,
    },
  ];

  return (
    <motion.aside
      initial={false}
      animate={{
        width: isExpanded ? 280 : 78,
      }}
      transition={{
        duration: 0.25,
        ease: "easeInOut",
      }}
      onMouseEnter={() => setIsExpanded(true)}
      onMouseLeave={() => setIsExpanded(false)}
      className="fixed left-0 top-0 z-50 h-screen bg-[#08111f] border-r border-slate-800 flex flex-col shadow-2xl"
    >

      {/* =========================
          HEADER
      ========================== */}

      <div className="border-b border-slate-800 p-5">

        <div className="flex items-center gap-3">

          <div className="relative">

            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center shadow-lg">

              <Shield className="text-white" size={22} />

            </div>

            <span className="absolute -bottom-1 -right-1 w-3 h-3 rounded-full bg-green-500 border-2 border-[#08111f] animate-pulse" />

          </div>

          <AnimatePresence>

            {isExpanded && (

              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0 }}
              >

                <h2 className="text-white font-bold text-sm tracking-wide">

                  Crime Intelligence OS

                </h2>

                <p className="text-slate-400 text-xs">

                  Secure Command Center

                </p>

              </motion.div>

            )}

          </AnimatePresence>

        </div>

      </div>

      {/* =========================
            OFFICER CARD
      ========================== */}

      <AnimatePresence>

        {isExpanded && (

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="px-4 py-4"
          >

            <div className="rounded-2xl bg-slate-900 border border-slate-800 p-4">

              <div className="flex items-center gap-3">

                <UserCircle2
                  className="text-cyan-400"
                  size={40}
                />

                <div>

                  <h3 className="text-white font-semibold text-sm">

                    Officer On Duty

                  </h3>

                  <p className="text-xs text-slate-400">

                    Clearance Level IV

                  </p>

                </div>

              </div>

              <div className="mt-5 space-y-2">

                <div className="flex justify-between text-xs">

                  <span className="text-slate-400">

                    Threat Level

                  </span>

                  <span className="text-red-400 font-semibold">

                    HIGH

                  </span>

                </div>

                <div className="flex justify-between text-xs">

                  <span className="text-slate-400">

                    Active Cases

                  </span>

                  <span className="text-white">

                    148

                  </span>

                </div>

                <div className="flex justify-between text-xs">

                  <span className="text-slate-400">

                    Patrol Units

                  </span>

                  <span className="text-green-400">

                    31

                  </span>

                </div>

              </div>

            </div>

          </motion.div>

        )}

      </AnimatePresence>
            {/* =========================
            NAVIGATION
      ========================== */}

      <nav className="flex-1 px-3 overflow-y-auto">

        <div className="mb-3 px-2">

          {isExpanded && (
            <span className="text-[11px] uppercase tracking-widest text-slate-500">
              Main Navigation
            </span>
          )}

        </div>

        <div className="space-y-2">

          {menuItems.map((item) => {

            const active = activeTab === item.id;

            return (

              <button
                key={item.id}
                onClick={() => onSelectTab(item.id)}
                className={`relative w-full flex items-center rounded-xl transition-all duration-300 group overflow-hidden
                ${
                  active
                    ? "bg-gradient-to-r from-cyan-500/20 to-blue-500/10 border border-cyan-500/30"
                    : "hover:bg-slate-800 border border-transparent"
                }`}
              >

                {/* Active Indicator */}

                {active && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute left-0 top-0 bottom-0 w-1 bg-cyan-400 rounded-r-full"
                  />
                )}

                <div className="flex items-center justify-center w-16 h-14 text-cyan-400">

                  {item.icon}

                </div>

                <AnimatePresence>

                  {isExpanded && (

                    <motion.div
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0 }}
                      className="flex-1 flex items-center justify-between pr-4"
                    >

                      <span
                        className={`text-sm font-medium ${
                          active
                            ? "text-white"
                            : "text-slate-300 group-hover:text-white"
                        }`}
                      >
                        {item.label}
                      </span>

                      <div className="flex items-center gap-2">

                        {item.badge && (

                          <span className="text-[10px] bg-red-500 text-white px-2 py-0.5 rounded-full">

                            {item.badge}

                          </span>

                        )}

                        <ChevronRight
                          size={15}
                          className="text-slate-500 group-hover:text-cyan-400"
                        />

                      </div>

                    </motion.div>

                  )}

                </AnimatePresence>

              </button>

            );

          })}

        </div>

        {/* =========================
                LIVE STATUS
        ========================== */}

        {isExpanded && (

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-8 rounded-2xl bg-slate-900 border border-slate-800 p-4 space-y-4"
          >

            <div className="flex items-center gap-2">

              <Cpu size={18} className="text-cyan-400" />

              <span className="text-sm text-white font-semibold">

                System Status

              </span>

            </div>

            <div className="space-y-3">

              <div className="flex justify-between text-xs">

                <span className="text-slate-400">

                  AI Engine

                </span>

                <span className="text-green-400">

                  ONLINE

                </span>

              </div>

              <div className="flex justify-between text-xs">

                <span className="text-slate-400">

                  Crime Feed

                </span>

                <span className="text-green-400">

                  LIVE

                </span>

              </div>

              <div className="flex justify-between text-xs">

                <span className="text-slate-400">

                  Dispatch

                </span>

                <span className="text-yellow-400">

                  ACTIVE

                </span>

              </div>

              <div className="flex justify-between text-xs">

                <span className="text-slate-400">

                  Alert Level

                </span>

                <span className="text-red-400 font-semibold">

                  HIGH

                </span>

              </div>

            </div>

          </motion.div>

        )}

      </nav>
            {/* =========================
            FOOTER
      ========================== */}

      <div className="border-t border-slate-800 p-3">

        {isExpanded && (

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="rounded-2xl bg-slate-900 border border-slate-800 p-4 mb-3"
          >

            <div className="flex items-center justify-between">

              <div className="flex items-center gap-2">

                <Activity
                  size={16}
                  className="text-green-400"
                />

                <span className="text-sm text-white">

                  System Health

                </span>

              </div>

              <span className="text-xs font-semibold text-green-400">

                98%

              </span>

            </div>

            <div className="mt-3 w-full h-2 rounded-full bg-slate-700 overflow-hidden">

              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "98%" }}
                transition={{ duration: 1 }}
                className="h-full rounded-full bg-gradient-to-r from-green-500 to-cyan-500"
              />

            </div>

            <div className="mt-4 grid grid-cols-2 gap-2">

              <div className="rounded-xl bg-slate-800 p-3">

                <div className="flex items-center gap-2">

                  <Bell
                    size={15}
                    className="text-yellow-400"
                  />

                  <span className="text-xs text-slate-300">

                    Alerts

                  </span>

                </div>

                <p className="text-lg font-bold text-white mt-1">

                  07

                </p>

              </div>

              <div className="rounded-xl bg-slate-800 p-3">

                <div className="flex items-center gap-2">

                  <Siren
                    size={15}
                    className="text-red-400"
                  />

                  <span className="text-xs text-slate-300">

                    Emergencies

                  </span>

                </div>

                <p className="text-lg font-bold text-white mt-1">

                  03

                </p>

              </div>

            </div>

          </motion.div>

        )}

        <button
          className="w-full flex items-center justify-center gap-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-all py-3"
        >

          <Settings size={18} />

          {isExpanded && <span>Settings</span>}

        </button>

      </div>

    </motion.aside>

  );

}