import React, { useEffect, useMemo, useState } from "react";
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
  Siren,
  UserCircle2,
  Clock3,
  CalendarDays,
  Radio,
  Database,
  Radar,
  ShieldCheck,
  Server,
  AlertTriangle,
  Globe,
} from "lucide-react";

interface SidebarProps {
  activeTab: string;
  onSelectTab: (tab: string) => void;
  onExpandChange?: (expanded: boolean) => void;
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
  onExpandChange,
}: SidebarProps) {

  const [expanded,setExpanded]=useState(false);

  const [time,setTime]=useState(new Date());

  useEffect(()=>{

    const timer=setInterval(()=>{
      setTime(new Date());
    },1000);

    return ()=>clearInterval(timer);

  },[]);

  const menuItems:MenuItem[]=useMemo(()=>[

    {
      id:"dashboard",
      label:"Command Center",
      icon:<LayoutDashboard size={19}/>
    },

    {
      id:"firs",
      label:"FIR Registry",
      icon:<FileText size={19}/>,
      badge:"128"
    },

    {
      id:"suspects",
      label:"Suspect Dossiers",
      icon:<Users size={19}/>,
      badge:"46"
    },

    {
      id:"ai_modules",
      label:"AI Intelligence",
      icon:<Sparkles size={19}/>
    },

    {
      id:"patrols",
      label:"Patrol Grid",
      icon:<Navigation size={19}/>
    },

    {
      id:"analytics",
      label:"Analytics",
      icon:<BarChart3 size={19}/>
    }

  ],[]);

  return(

<motion.aside

initial={false}

animate={{
  width:expanded?295:82
}}

transition={{
  type:"spring",
  stiffness:260,
  damping:26
}}

onMouseEnter={() => {
  setExpanded(true);
  onExpandChange?.(true);
}}

onMouseLeave={() => {
  setExpanded(false);
  onExpandChange?.(false);
}}

className="fixed left-0 top-0 z-50 h-screen bg-gradient-to-b from-[#08111f] via-[#0c1728] to-[#08111f] border-r border-cyan-500/10 shadow-[0_0_50px_rgba(0,0,0,.55)] overflow-hidden flex flex-col"

>

<div className="absolute inset-0 pointer-events-none">

<div className="absolute -top-16 left-0 w-56 h-56 rounded-full bg-cyan-500/10 blur-3xl"/>

<div className="absolute bottom-0 right-0 w-48 h-48 rounded-full bg-blue-500/10 blur-3xl"/>

</div>

{/* ================================================= */}

<div className="relative border-b border-white/5 px-5 py-5">

<div className="flex items-center gap-4">

<div className="relative">

<motion.div

animate={{
rotate:360
}}

transition={{
repeat:Infinity,
duration:18,
ease:"linear"
}}

className="w-13 h-13 rounded-2xl bg-gradient-to-br from-cyan-500 via-blue-500 to-indigo-600 flex items-center justify-center shadow-2xl"

>

<Shield className="text-white" size={24}/>

</motion.div>

<motion.span

animate={{
scale:[1,1.3,1]
}}

transition={{
repeat:Infinity,
duration:2
}}

className="absolute -right-1 -bottom-1 w-3 h-3 rounded-full bg-green-400 border-2 border-[#08111f]"

/>

</div>

<AnimatePresence>

{expanded&&(

<motion.div

initial={{
opacity:0,
x:-15
}}

animate={{
opacity:1,
x:0
}}

exit={{
opacity:0
}}

>

<h2 className="font-bold text-white text-[15px] tracking-wide">

Crime Intelligence OS

</h2>

<p className="text-xs text-slate-400 mt-1">

National Intelligence Grid

</p>

</motion.div>

)}

</AnimatePresence>

</div>

<AnimatePresence>

{expanded&&(

<motion.div

initial={{
opacity:0,
height:0
}}

animate={{
opacity:1,
height:"auto"
}}

exit={{
opacity:0,
height:0
}}

className="mt-5 rounded-2xl border border-cyan-500/10 bg-cyan-500/5 p-4"

>

<div className="flex items-center justify-between">

<div className="flex items-center gap-2">

<Clock3 className="w-4 h-4 text-cyan-400"/>

<span className="text-xs text-slate-400">

Live Time

</span>

</div>

<span className="font-semibold text-white text-sm">

{time.toLocaleTimeString()}

</span>

</div>

<div className="mt-3 flex items-center justify-between">

<div className="flex items-center gap-2">

<CalendarDays className="w-4 h-4 text-cyan-400"/>

<span className="text-xs text-slate-400">

Date

</span>

</div>

<span className="text-xs text-white">

{time.toLocaleDateString()}

</span>

</div>

</motion.div>

)}

</AnimatePresence>

</div>

{/* ================================================= */}

<AnimatePresence>

{expanded&&(

<motion.div

initial={{
opacity:0
}}

animate={{
opacity:1
}}

className="px-4 py-4"

>

<div className="panel p-5">

<div className="flex items-center gap-4">

<UserCircle2

size={48}

className="text-cyan-400"

/>

<div>

<h3 className="font-semibold text-white">

Officer On Duty

</h3>

<p className="text-xs text-slate-400">

National Control Room

</p>

</div>

</div>

<div className="mt-5 space-y-3">

<div className="flex justify-between text-sm">

<span className="text-slate-400">

Threat Level

</span>

<span className="font-bold text-red-400">

HIGH

</span>

</div>

<div className="flex justify-between text-sm">

<span className="text-slate-400">

Clearance

</span>

<span className="text-cyan-400">

LEVEL IV

</span>

</div>

<div className="flex justify-between text-sm">

<span className="text-slate-400">

Network

</span>

<span className="text-green-400">

ONLINE

</span>

</div>

</div>

</div>

</motion.div>

)}

</AnimatePresence>

<nav className="flex-1 px-3 overflow-y-auto">

{expanded&&(

<p className="text-[11px] uppercase tracking-[.25em] text-slate-500 px-2 mb-3">

Navigation

</p>

)}

<div className="space-y-2">

{menuItems.map(item=>{

const active=activeTab===item.id;

return(

<motion.button

key={item.id}

whileHover={{
x:4
}}

whileTap={{
scale:.98
}}

onClick={()=>onSelectTab(item.id)}

className={`relative w-full overflow-hidden rounded-2xl flex items-center transition-all duration-300 ${
active
?"bg-gradient-to-r from-cyan-500/20 to-blue-500/10 border border-cyan-400/30 shadow-[0_0_25px_rgba(6,182,212,.15)]"
:"border border-transparent hover:bg-white/5"
}`}

>

{active&&(

<motion.div

layoutId="active-sidebar"

className="absolute left-0 top-0 bottom-0 w-1 rounded-r-full bg-cyan-400"

/>

)}

<div className="w-16 h-14 flex items-center justify-center text-cyan-400">

{item.icon}

</div>
<AnimatePresence>

{expanded&&(

<motion.div

initial={{
opacity:0,
x:-8
}}

animate={{
opacity:1,
x:0
}}

exit={{
opacity:0
}}

className="flex-1 pr-4 flex items-center justify-between"

>

<div>

<div className={`text-sm font-semibold ${
active
?"text-white"
:"text-slate-300 group-hover:text-white"
}`}>

{item.label}

</div>

{active&&(

<div className="text-[11px] text-cyan-400 mt-1">

Active Module

</div>

)}

</div>

<div className="flex items-center gap-2">

{item.badge&&(

<span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-red-500 text-white">

{item.badge}

</span>

)}

<ChevronRight

size={15}

className={`transition ${
active
?"text-cyan-400"
:"text-slate-500"
}`}

/>

</div>

</motion.div>

)}

</AnimatePresence>

</motion.button>

);

})}

</div>

{/* ======================================= */}

<AnimatePresence>

{expanded&&(

<motion.div

initial={{
opacity:0,
y:20
}}

animate={{
opacity:1,
y:0
}}

className="mt-8 space-y-5"

>

<div className="panel p-5">

<div className="flex items-center gap-2 mb-5">

<Cpu className="w-5 h-5 text-cyan-400"/>

<h3 className="font-semibold text-white">

AI Core

</h3>

</div>

<div className="space-y-4">

<div className="flex justify-between text-sm">

<span className="text-slate-400">

Inference Engine

</span>

<div className="flex items-center gap-2">

<span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"/>

<span className="text-green-400">

ONLINE

</span>

</div>

</div>

<div className="flex justify-between text-sm">

<span className="text-slate-400">

Prediction Model

</span>

<span className="text-cyan-400">

ACTIVE

</span>

</div>

<div className="flex justify-between text-sm">

<span className="text-slate-400">

Knowledge Graph

</span>

<span className="text-green-400">

SYNCED

</span>

</div>

<div className="flex justify-between text-sm">

<span className="text-slate-400">

Database

</span>

<span className="text-green-400">

CONNECTED

</span>

</div>

</div>

</div>

{/* ======================================= */}

<div className="panel p-5">

<div className="flex items-center gap-2 mb-5">

<Radar className="text-cyan-400 w-5 h-5"/>

<h3 className="font-semibold text-white">

Today's Summary

</h3>

</div>

<div className="space-y-4">

<div className="flex justify-between">

<span className="text-slate-400 text-sm">

New FIRs

</span>

<span className="font-bold text-cyan-400">

27

</span>

</div>

<div className="flex justify-between">

<span className="text-slate-400 text-sm">

Active Patrols

</span>

<span className="font-bold text-green-400">

31

</span>

</div>

<div className="flex justify-between">

<span className="text-slate-400 text-sm">

Critical Alerts

</span>

<span className="font-bold text-red-400">

05

</span>

</div>

<div className="flex justify-between">

<span className="text-slate-400 text-sm">

AI Confidence

</span>

<span className="font-bold text-cyan-400">

98%

</span>

</div>

</div>

</div>

{/* ======================================= */}

<div className="panel p-5">

<div className="flex items-center gap-2 mb-5">

<Database className="text-cyan-400 w-5 h-5"/>

<h3 className="font-semibold text-white">

Live Services

</h3>

</div>

<div className="space-y-3">

{[
"Crime Feed",
"Network Graph",
"Evidence DB",
"AI Copilot",
"Analytics Engine",
"Dispatch"
].map(service=>(

<div

key={service}

className="flex justify-between items-center"

>

<span className="text-sm text-slate-300">

{service}

</span>

<div className="flex items-center gap-2">

<span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"/>

<span className="text-xs text-green-400">

LIVE

</span>

</div>

</div>

))}

</div>

</div>

</motion.div>

)}

</AnimatePresence>

</nav>
{/* ====================================================== */}
{/* FOOTER */}
{/* ====================================================== */}

<div className="border-t border-white/5 p-3">

  <AnimatePresence>

    {expanded && (

      <motion.div

        initial={{
          opacity:0,
          y:15
        }}

        animate={{
          opacity:1,
          y:0
        }}

        exit={{
          opacity:0
        }}

        className="space-y-4"

      >

        {/* ============================== */}
        {/* SYSTEM HEALTH */}
        {/* ============================== */}

        <div className="panel p-4">

          <div className="flex justify-between items-center">

            <div className="flex items-center gap-2">

              <ShieldCheck
                size={18}
                className="text-green-400"
              />

              <span className="text-sm font-semibold text-white">

                System Health

              </span>

            </div>

            <span className="text-green-400 font-bold">

              98%

            </span>

          </div>

          <div className="mt-4 h-2 rounded-full overflow-hidden bg-slate-800">

            <motion.div

              initial={{
                width:0
              }}

              animate={{
                width:"98%"
              }}

              transition={{
                duration:1.2
              }}

              className="h-full rounded-full bg-gradient-to-r from-green-500 via-cyan-400 to-blue-500"

            />

          </div>

          <div className="grid grid-cols-2 gap-3 mt-5">

            <div className="rounded-xl bg-slate-900 border border-white/5 p-3">

              <div className="flex items-center gap-2">

                <Bell
                  size={15}
                  className="text-yellow-400"
                />

                <span className="text-xs text-slate-400">

                  Alerts

                </span>

              </div>

              <p className="mt-2 text-2xl font-bold text-white">

                07

              </p>

            </div>

            <div className="rounded-xl bg-slate-900 border border-white/5 p-3">

              <div className="flex items-center gap-2">

                <Siren
                  size={15}
                  className="text-red-400"
                />

                <span className="text-xs text-slate-400">

                  Emergency

                </span>

              </div>

              <p className="mt-2 text-2xl font-bold text-white">

                03

              </p>

            </div>

          </div>

        </div>

        {/* ============================== */}
        {/* SERVER STATUS */}
        {/* ============================== */}

        <div className="panel p-4">

          <div className="flex items-center gap-2 mb-4">

            <Server
              size={18}
              className="text-cyan-400"
            />

            <span className="font-semibold text-white">

              Infrastructure

            </span>

          </div>

          <div className="space-y-3">

            {[
              "Authentication",
              "Realtime Sync",
              "Analytics",
              "AI Cluster"
            ].map(item=>(

              <div

                key={item}

                className="flex justify-between items-center"

              >

                <span className="text-sm text-slate-400">

                  {item}

                </span>

                <div className="flex items-center gap-2">

                  <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"/>

                  <span className="text-xs text-green-400">

                    OK

                  </span>

                </div>

              </div>

            ))}

          </div>

        </div>

        {/* ============================== */}
        {/* BUILD INFO */}
        {/* ============================== */}

        <div className="panel p-4">

          <div className="flex items-center gap-2 mb-4">

            <Globe
              size={18}
              className="text-cyan-400"
            />

            <span className="font-semibold text-white">

              Build Information

            </span>

          </div>

          <div className="space-y-3 text-sm">

            <div className="flex justify-between">

              <span className="text-slate-400">

                Version

              </span>

              <span className="text-white">

                v2.0.1

              </span>

            </div>

            <div className="flex justify-between">

              <span className="text-slate-400">

                Region

              </span>

              <span className="text-white">

                India South

              </span>

            </div>

            <div className="flex justify-between">

              <span className="text-slate-400">

                Security

              </span>

              <span className="text-green-400">

                VERIFIED

              </span>

            </div>

          </div>

        </div>

      </motion.div>

    )}

  </AnimatePresence>

  <button

    className="mt-4 w-full rounded-2xl bg-slate-800 hover:bg-slate-700 transition-all py-3 flex items-center justify-center gap-3 text-slate-300 hover:text-white"

  >

    <Settings size={18}/>

    {expanded && (

      <span className="font-medium">

        Settings

      </span>

    )}

  </button>

  {expanded && (

    <div className="mt-4 text-center">

      <div className="text-[11px] text-slate-500">

        Crime Intelligence OS

      </div>

      <div className="text-[10px] text-slate-600 mt-1">

        National Secure Intelligence Platform

      </div>

    </div>

  )}

</div>

</motion.aside>

);

}