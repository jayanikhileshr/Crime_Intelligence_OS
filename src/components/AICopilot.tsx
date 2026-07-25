import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

import {
  Bot,
  User,
  BrainCircuit,
  Sparkles,
  ShieldAlert,
  Wifi,
  WifiOff,
  Send,
  Mic,
  Copy,
  CheckCircle2,
  Download,
  RotateCcw,
  RefreshCw,
  Search,
  MapPinned,
  FileText,
  Database,
  AlertTriangle,
  TrendingUp,
  Activity,
  Clock3,
  ArrowRight,
} from "lucide-react";

import { AIChatMessage } from "../types";

interface AICopilotProps {
  contextCaseId?: string | null;
  onSelectPrompt?: (text: string) => void;
  externalPrompt?: string | null;
}

export default function AICopilot({
  contextCaseId,
  onSelectPrompt,
  externalPrompt,
}: AICopilotProps) {

  const [messages, setMessages] =
    useState<AIChatMessage[]>([
      {
        id: crypto.randomUUID(),
        role: "assistant",
        content:
          "Welcome Commander. CIOS Copilot is online. Ask for crime analytics, suspect intelligence, evidence summaries, hotspot predictions or tactical recommendations.",
        timestamp: new Date().toLocaleTimeString(),
      },
    ]);

  const [input, setInput] = useState("");

  const [loading, setLoading] =
    useState(false);

  const [listening, setListening] =
    useState(false);

  const [online, setOnline] =
    useState(true);

  const [latency, setLatency] =
    useState(46);

  const [confidence, setConfidence] =
    useState(98);

  const [threat, setThreat] =
    useState<
      "LOW" |
      "MEDIUM" |
      "HIGH" |
      "CRITICAL"
    >("LOW");

  const [copied, setCopied] =
    useState<string | null>(null);

  const [recentCommands, setRecentCommands] =
    useState<string[]>([]);

  const [audioBars, setAudioBars] =
    useState([10,12,14,12,10,15,11,13]);

  const bottomRef =
    useRef<HTMLDivElement>(null);

  const quickActions = [

    {
      title:"Crime Pattern Search",
      subtitle:"Find similar M.O.",
      icon:Search,
      prompt:"Find similar modus operandi across all FIRs."
    },

    {
      title:"Evidence Summary",
      subtitle:"Generate briefing",
      icon:FileText,
      prompt:"Summarize all evidence collected."
    },

    {
      title:"Hotspot Prediction",
      subtitle:"AI Forecast",
      icon:MapPinned,
      prompt:"Predict tomorrow's crime hotspots."
    },

    {
      title:"Threat Assessment",
      subtitle:"Risk Analysis",
      icon:ShieldAlert,
      prompt:"Generate overall threat assessment."
    }

  ];

  const suggestionPrompts=[

    "Identify repeat offenders connected through financial transactions.",

    "Prepare interrogation strategy for suspect S-203.",

    "Summarize latest forensic evidence.",

    "Predict patrol deployment for tomorrow.",

    "Generate executive intelligence report."

  ];

  useEffect(()=>{

    bottomRef.current?.scrollIntoView({
      behavior:"smooth"
    });

  },[messages,loading]);

  useEffect(()=>{

    let timer:any;

    if(listening){

      timer=setInterval(()=>{

        setAudioBars(

          Array.from(
            {length:10},
            ()=>Math.floor(Math.random()*38)+10
          )

        );

      },100);

    }else{

      setAudioBars(
        [10,12,14,12,10,15,11,13]
      );

    }

    return ()=>clearInterval(timer);

  },[listening]);
  useEffect(() => {
  if (!externalPrompt) return;

  setInput(externalPrompt);

  sendMessage(externalPrompt);

}, [externalPrompt]);


  const refreshMetrics=()=>{

    setLatency(
      Math.floor(Math.random()*60)+35
    );

    setConfidence(
      Math.floor(Math.random()*5)+95
    );

    const levels=[
      "LOW",
      "MEDIUM",
      "HIGH",
      "CRITICAL"
    ] as const;

    setThreat(
      levels[
        Math.floor(
          Math.random()*levels.length
        )
      ]
    );

  };

  const exportConversation=()=>{

    const txt=messages
      .map(
        m=>`[${m.role}] ${m.timestamp}\n${m.content}`
      )
      .join("\n\n");

    const blob=new Blob(
      [txt],
      {
        type:"text/plain"
      }
    );

    const url=
      URL.createObjectURL(blob);

    const a=
      document.createElement("a");

    a.href=url;

    a.download="cios-chat.txt";

    a.click();

    URL.revokeObjectURL(url);

  };

  const copyMessage=async(
    id:string,
    content:string
  )=>{

    await navigator.clipboard.writeText(
      content
    );

    setCopied(id);

    setTimeout(
      ()=>setCopied(null),
      1800
    );

  };

  const regenerate=()=>{

    const last=[...messages]
      .reverse()
      .find(
        m=>m.role==="user"
      );

    if(!last) return;

    setMessages(
      prev=>prev.slice(0,-1)
    );

    sendMessage(last.content);

  };

  const simulateResponse=(
    query:string
  )=>{

    const q=query.toLowerCase();

    if(q.includes("evidence")){

      return `### Evidence Summary

• Chain of custody verified.

• DNA profile matched.

• Weapon linked with previous FIR.

• Recommend forensic cross validation.`;

    }

    if(q.includes("hotspot")){

      return `### Hotspot Forecast

• North Zone

• Railway Junction

• Market District

Increase patrol density after 19:00 hrs.`;

    }

    if(q.includes("interrogation")){

      return `### Interrogation Strategy

• Separate suspects.

• Present financial records first.

• Introduce CCTV timeline.

• Validate conflicting statements.`;

    }

    return `### Intelligence Report

Pattern analysis indicates coordinated activity involving repeat offenders.

AI recommends surveillance expansion, telecom analysis and financial monitoring.`;

  };

  const sendMessage=async(
    text:string
  )=>{

    if(
      !text.trim() ||
      loading
    ) return;

    const userMessage:AIChatMessage={

      id:crypto.randomUUID(),

      role:"user",

      content:text,

      timestamp:new Date().toLocaleTimeString()

    };

    setMessages(
      prev=>[
        ...prev,
        userMessage
      ]
    );

    setRecentCommands(
      prev=>[
        text,
        ...prev
      ].slice(0,5)
    );

    setInput("");

    setLoading(true);
        try {

      const response = await fetch(
        "/api/ai/chat",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            contextCaseId,
            messages: [
              ...messages,
              userMessage,
            ].map((m) => ({
              role: m.role,
              content: m.content,
            })),
          }),
        }
      );

      const data =
        await response.json();

      if (!response.ok) {
        throw new Error(
          data.error ||
            "Failed"
        );
      }

      refreshMetrics();

      setOnline(true);

      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          role: "assistant",
          content: data.content,
          timestamp:
            new Date().toLocaleTimeString(),
        },
      ]);

    } catch {

      refreshMetrics();

      setOnline(false);

      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          role: "assistant",
          content:
            simulateResponse(text),
          timestamp:
            new Date().toLocaleTimeString(),
        },
      ]);

    } finally {

      setLoading(false);

    }

  };

  const toggleVoice = () => {

    if (listening) {

      setListening(false);

      const samples = [

        "Generate intelligence briefing.",

        "Predict hotspot locations.",

        "Summarize latest FIR.",

        "Prepare interrogation strategy.",

      ];

      setInput(
        samples[
          Math.floor(
            Math.random() *
              samples.length
          )
        ]
      );

      return;

    }

    setListening(true);

  };

  return (

    <div className="flex flex-col h-[calc(100vh-120px)] min-h-0 rounded-3xl overflow-hidden border border-[var(--color-border)] bg-[var(--color-surface)]">

      {/* ===================================================== */}
      {/* HEADER */}
      {/* ===================================================== */}

      <div className="relative overflow-hidden border-b border-[var(--color-border)] bg-gradient-to-r from-[var(--color-accent)]/10 via-transparent to-violet-500/10">

        <div className="absolute inset-0 opacity-30">

          <div className="absolute -top-16 -right-20 w-60 h-60 rounded-full bg-cyan-500/20 blur-3xl"/>

          <div className="absolute -bottom-20 -left-16 w-72 h-72 rounded-full bg-violet-500/10 blur-3xl"/>

        </div>

        <div className="relative p-7">

          <div className="flex flex-col xl:flex-row xl:justify-between gap-8">

            <div className="flex gap-5">

              <motion.div

                animate={{
                  rotate:[0,8,-8,0]
                }}

                transition={{
                  duration:6,
                  repeat:Infinity
                }}

                className="w-16 h-16 rounded-3xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-xl"

              >

                <Bot className="w-8 h-8 text-white"/>

              </motion.div>

              <div>

                <div className="flex items-center gap-3">

                  <h1 className="text-3xl font-bold">

                    AI Investigation Copilot

                  </h1>

                  {online ? (

                    <div className="flex items-center gap-2 rounded-full bg-green-500/15 px-3 py-1">

                      <Wifi className="w-4 h-4 text-green-400"/>

                      <span className="text-xs font-semibold text-green-400">

                        ONLINE

                      </span>

                    </div>

                  ) : (

                    <div className="flex items-center gap-2 rounded-full bg-red-500/15 px-3 py-1">

                      <WifiOff className="w-4 h-4 text-red-400"/>

                      <span className="text-xs font-semibold text-red-400">

                        OFFLINE

                      </span>

                    </div>

                  )}

                </div>

                <p className="mt-2 text-[var(--color-text-tertiary)]">

                  CIOS Neural Engine v5.0 · Tactical Intelligence Assistant

                </p>

                <div className="flex flex-wrap gap-3 mt-5">

                  {suggestionPrompts.map((p)=>(
                    <button

                      key={p}

                      onClick={()=>{
                        setInput(p);
                        onSelectPrompt?.(p);
                      }}

                      className="rounded-full border border-[var(--color-border)] bg-[var(--color-surface-2)] hover:border-cyan-500/40 px-4 py-2 text-xs transition"

                    >

                      {p}

                    </button>
                  ))}

                </div>

              </div>

            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                            {[
                {
                  title: "Latency",
                  value: `${latency} ms`,
                  icon: Activity,
                  color: "text-cyan-400",
                },
                {
                  title: "Confidence",
                  value: `${confidence}%`,
                  icon: BrainCircuit,
                  color: "text-green-400",
                },
                {
                  title: "Threat",
                  value: threat,
                  icon:
                    threat === "LOW"
                      ? CheckCircle2
                      : threat === "MEDIUM"
                      ? AlertTriangle
                      : ShieldAlert,
                  color:
                    threat === "LOW"
                      ? "text-green-400"
                      : threat === "MEDIUM"
                      ? "text-yellow-400"
                      : "text-red-400",
                },
                {
                  title: "Model",
                  value: "v5.0",
                  icon: Sparkles,
                  color: "text-violet-400",
                },
              ].map((item) => {

                const Icon = item.icon;

                return (

                  <motion.div

                    key={item.title}

                    whileHover={{
                      y: -5,
                    }}

                    className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-2)] p-4"

                  >

                    <div className="flex items-center justify-between">

                      <Icon
                        className={`w-5 h-5 ${item.color}`}
                      />

                      <ArrowRight className="w-4 h-4 opacity-30"/>

                    </div>

                    <div className="mt-5">

                      <p className="text-xs uppercase tracking-wider text-[var(--color-text-tertiary)]">

                        {item.title}

                      </p>

                      <h2 className="text-xl font-bold mt-1">

                        {item.value}

                      </h2>

                    </div>

                  </motion.div>

                );

              })}

            </div>

          </div>

        </div>

      </div>

      {/* ===================================================== */}
      {/* ACTIVE CASE */}
      {/* ===================================================== */}

      {contextCaseId && (

        <div className="border-b border-[var(--color-border)] bg-[var(--color-accent)]/5 px-6 py-4">

          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">

            <div className="flex items-center gap-3">

              <ShieldAlert className="w-5 h-5 text-[var(--color-accent)]"/>

              <div>

                <div className="text-xs uppercase tracking-wider text-[var(--color-text-tertiary)]">

                  Active Investigation

                </div>

                <div className="font-semibold mt-1">

                  {contextCaseId}

                </div>

              </div>

            </div>

            <div className="flex items-center gap-4">

              <div>

                <div className="text-xs text-[var(--color-text-tertiary)]">

                  Response Mode

                </div>

                <div className="font-semibold">

                  Tactical Intelligence

                </div>

              </div>

              <div>

                <div className="text-xs text-[var(--color-text-tertiary)]">

                  Status

                </div>

                <div className="font-semibold text-green-400">

                  READY

                </div>

              </div>

            </div>

          </div>

        </div>

      )}

      {/* ===================================================== */}
      {/* QUICK ACTIONS */}
      {/* ===================================================== */}

      {messages.length === 1 && (

        <div className="border-b border-[var(--color-border)] p-6">

          <div className="flex items-center gap-3 mb-5">

            <Sparkles className="w-5 h-5 text-[var(--color-accent)]"/>

            <h2 className="font-semibold">

              AI Quick Actions

            </h2>

          </div>

          <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">

            {quickActions.map((item)=>{

              const Icon=item.icon;

              return(

                <motion.button

                  key={item.title}

                  whileHover={{
                    y:-6,
                    scale:1.02
                  }}

                  whileTap={{
                    scale:0.98
                  }}

                  onClick={()=>{

                    setInput(item.prompt);

                    onSelectPrompt?.(
                      item.prompt
                    );

                  }}

                  className="group rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-2)] p-4 text-left transition min-h-[170px]"

                >

                  <div className="w-12 h-12 rounded-xl bg-cyan-500/10 flex items-center justify-center">

                    <Icon className="w-6 h-6 text-cyan-400"/>

                  </div>

                  <h3 className="mt-4 font-semibold text-sm">

                    {item.title}

                  </h3>

                  <p className="mt-1 text-xs leading-5 text-[var(--color-text-tertiary)]">

                    {item.subtitle}

                  </p>

                  <div className="mt-5 flex items-center gap-2 text-cyan-400 text-sm">

                    Launch

                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition"/>

                  </div>

                </motion.button>

              );

            })}

          </div>

        </div>

      )}

      {/* ===================================================== */}
      {/* CHAT WINDOW */}
      {/* ===================================================== */}

      <div
  className="flex-1 min-h-[400px] overflow-y-auto px-6 py-6 space-y-6 border-2 border-red-500"
>

        <AnimatePresence initial={false}>
                    {messages.map((message) => (

            <motion.div

              key={message.id}

              initial={{
                opacity: 0,
                y: 15,
              }}

              animate={{
                opacity: 1,
                y: 0,
              }}

              exit={{
                opacity: 0,
              }}

              transition={{
                duration: 0.2,
              }}

              className={`flex ${
                message.role === "user"
                  ? "justify-end"
                  : "justify-start"
              }`}

            >

              <div

                className={`max-w-[88%] flex flex-col ${
                  message.role === "user"
                    ? "items-end"
                    : "items-start"
                }`}

              >

                <div className="flex items-center gap-2 mb-2 text-xs text-[var(--color-text-tertiary)]">

                  {message.role === "assistant" ? (

                    <>

                      <Bot className="w-4 h-4 text-cyan-400"/>

                      <span>

                        CIOS Copilot

                      </span>

                    </>

                  ) : (

                    <>

                      <User className="w-4 h-4"/>

                      <span>

                        Commander

                      </span>

                    </>

                  )}

                  <span>•</span>

                  <Clock3 className="w-3 h-3"/>

                  <span>

                    {message.timestamp}

                  </span>

                </div>

                <motion.div

                  whileHover={{
                    scale:1.01
                  }}

                  className={`relative overflow-hidden rounded-3xl px-5 py-4 leading-8 text-[14px]
                  ${
                    message.role==="assistant"

                    ? "border border-[var(--color-border)] bg-[var(--color-surface-2)] rounded-tl-md"

                    : "bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-tr-md"
                  }`}

                >

                  {message.role==="assistant" && (

                    <button

                      onClick={()=>copyMessage(
                        message.id,
                        message.content
                      )}

                      className="absolute top-3 right-3 p-2 rounded-lg hover:bg-white/10 transition"

                    >

                      {copied===message.id

                      ? <CheckCircle2 className="w-4 h-4 text-green-400"/>

                      : <Copy className="w-4 h-4 opacity-60"/>}

                    </button>

                  )}

                  {message.content
                    .split("\n")
                    .map((line,index)=>{

                      if(line.startsWith("###")){

                        return(

                          <h3

                            key={index}

                            className="font-bold text-cyan-400 uppercase tracking-wider text-xs mt-3 mb-3"

                          >

                            {line.replace("###","")}

                          </h3>

                        );

                      }

                      if(
                        line.startsWith("- ") ||
                        line.startsWith("* ")
                      ){

                        return(

                          <div

                            key={index}

                            className="flex gap-3 mb-2"

                          >

                            <Sparkles className="w-4 h-4 mt-1 text-cyan-400"/>

                            <span>

                              {line.substring(2)}

                            </span>

                          </div>

                        );

                      }

                      return(

                        <p
                          key={index}
                          className="mb-2"
                        >

                          {line}

                        </p>

                      );

                    })}

                </motion.div>

              </div>

            </motion.div>

          ))}

          {loading && (

            <motion.div

              initial={{
                opacity:0
              }}

              animate={{
                opacity:1
              }}

              className="flex justify-start"

            >

              <div className="rounded-3xl rounded-tl-md border border-[var(--color-border)] bg-[var(--color-surface-2)] px-6 py-5">

                <div className="flex items-center gap-3 mb-4">

                  <BrainCircuit className="w-5 h-5 text-cyan-400"/>

                  <span className="font-medium text-cyan-400">

                    AI Processing Intelligence

                  </span>

                </div>

                <div className="flex gap-2">

                  {[0,1,2].map((i)=>(

                    <motion.div

                      key={i}

                      animate={{
                        y:[0,-8,0]
                      }}

                      transition={{
                        repeat:Infinity,
                        duration:.7,
                        delay:i*.15
                      }}

                      className="w-3 h-3 rounded-full bg-cyan-400"

                    />

                  ))}

                </div>

              </div>

            </motion.div>

          )}

          <div ref={bottomRef} className="h-4" />

        </AnimatePresence>

      </div>
            {/* ===================================================== */}
      {/* RECENT COMMANDS */}
      {/* ===================================================== */}

      {recentCommands.length > 0 && (

        <div className="px-6 pb-5">

          <div className="flex items-center gap-3 mb-3">

            <Activity className="w-4 h-4 text-cyan-400"/>

            <h3 className="text-xs uppercase tracking-wider font-semibold text-[var(--color-text-tertiary)]">

              Recent Commands

            </h3>

          </div>

          <div className="flex flex-wrap gap-3">

            {recentCommands.map((cmd,index)=>(

              <motion.button

                key={index}

                whileHover={{
                  y:-2
                }}

                whileTap={{
                  scale:.97
                }}

                onClick={()=>setInput(cmd)}

                className="rounded-full border border-[var(--color-border)] bg-[var(--color-surface-2)] px-4 py-2 text-xs hover:border-cyan-500/40 hover:bg-[var(--color-surface)] transition"

              >

                {cmd.length>45
                  ? `${cmd.substring(0,45)}...`
                  : cmd}

              </motion.button>

            ))}

          </div>

        </div>

      )}

      {/* ===================================================== */}
      {/* VOICE MODE */}
      {/* ===================================================== */}

      {listening && (

        <motion.div

          initial={{
            opacity:0,
            y:10
          }}

          animate={{
            opacity:1,
            y:0
          }}

          className="border-y border-[var(--color-border)] bg-cyan-500/5 px-6 py-5"

        >

          <div className="flex items-center justify-between">

            <div className="flex items-center gap-3">

              <motion.span

                animate={{
                  scale:[1,1.4,1]
                }}

                transition={{
                  repeat:Infinity,
                  duration:1
                }}

                className="w-3 h-3 rounded-full bg-cyan-400"

              />

              <div>

                <div className="font-semibold text-cyan-400">

                  Secure Voice Channel Active

                </div>

                <div className="text-xs mt-1 text-[var(--color-text-tertiary)]">

                  Listening for tactical commands...

                </div>

              </div>

            </div>

            <div className="flex items-end gap-1 h-10">

              {audioBars.map((bar,index)=>(

                <motion.div

                  key={index}

                  animate={{
                    height:`${bar}%`
                  }}

                  transition={{
                    duration:.08
                  }}

                  className="w-1.5 rounded-full bg-cyan-400"

                  style={{
                    height:`${bar}%`
                  }}

                />

              ))}

            </div>

          </div>

        </motion.div>

      )}

      {/* ===================================================== */}
      {/* INPUT */}
      {/* ===================================================== */}

      <div className="border-t border-[var(--color-border)] bg-[var(--color-surface)] p-6">

        <div className="flex gap-4 items-end">

          <motion.button

            whileTap={{
              scale:.92
            }}

            onClick={toggleVoice}

            className={`w-14 h-14 rounded-2xl border flex items-center justify-center transition

            ${
              listening

              ? "border-cyan-500 bg-cyan-500/10 text-cyan-400"

              : "border-[var(--color-border)] bg-[var(--color-surface-2)] hover:border-cyan-500/40"
            }`}

          >

            <Mic className="w-6 h-6"/>

          </motion.button>

          <div className="flex-1">

            <textarea

              rows={2}

              value={input}

              disabled={loading||listening}

              onChange={(e)=>
                setInput(e.target.value)
              }

              onKeyDown={(e)=>{

                if(
                  e.key==="Enter" &&
                  !e.shiftKey
                ){

                  e.preventDefault();

                  sendMessage(input);

                }

              }}

              placeholder="Ask the AI Investigation Copilot..."

              className="w-full resize-none rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-2)] px-5 py-4 text-sm outline-none focus:border-cyan-500/50"

            />

          </div>

          <motion.button

            whileTap={{
              scale:.92
            }}

            disabled={
              !input.trim() ||
              loading
            }

            onClick={()=>
              sendMessage(input)
            }

            className="w-14 h-14 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 disabled:opacity-40 text-white flex items-center justify-center"

          >

            <Send className="w-6 h-6"/>

          </motion.button>

        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 mt-5">

          <div className="text-xs text-[var(--color-text-tertiary)]">

            Press <strong>Enter</strong> to send · <strong>Shift + Enter</strong> for newline

          </div>

          <div className="flex items-center gap-3">

            <button

              onClick={exportConversation}

              className="flex items-center gap-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-2)] px-4 py-2 text-sm hover:border-cyan-500/40 transition"

            >

              <Download className="w-4 h-4"/>

              Export

            </button>

            <button

              onClick={regenerate}

              className="flex items-center gap-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-2)] px-4 py-2 text-sm hover:border-cyan-500/40 transition"

            >

              <RotateCcw className="w-4 h-4"/>

              Regenerate

            </button>

            <button

              onClick={()=>
                setMessages(
                  messages.length
                    ? [messages[0]]
                    : []
                )
              }

              className="flex items-center gap-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-2)] px-4 py-2 text-sm hover:border-red-500/40 transition"

            >

              <RefreshCw className="w-4 h-4"/>

              Reset

            </button>

          </div>

        </div>

      </div>

    </div>

  );

}