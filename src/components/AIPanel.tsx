import React, { useState, useRef, useEffect } from "react";
import { Terminal, Send, ShieldAlert, Cpu, Sparkles, AlertTriangle, Play, HelpCircle, FileCode } from "lucide-react";
import { ChatMessage, DeviceConfig } from "../types";

interface AIPanelProps {
  selectedDevice: DeviceConfig;
  oneUiVersion: string;
}

export default function AIPanel({ selectedDevice, oneUiVersion }: AIPanelProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "init",
      role: "model",
      content: `### [KNOX SECURITY EXECUTIVE CORE CONNECTED]
Authorized White-Hat Console linked to **Samsung Galaxy ${selectedDevice.name}** (Code: \`${selectedDevice.codename}\`).
Operating System: **One UI ${oneUiVersion}** (Android ${selectedDevice.androidVersion})

I am your **AI Android Kernel & Hacker system**. I can:
- Construct safe target **ADB scripts** to clear bloating applications (Bixby, GOS tracker).
- Analyze **Logcat snippets** or diagnostic logs you input.
- Diagnose boot loops, security gaps, and heat throttling problems.
- Provide instructions for Samsung secret partition menus / hardware dialers.

Activate a rapid diagnostic shortcut below or speak to the terminal with any system payload.`,
      timestamp: new Date().toLocaleTimeString(),
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [logSnippet, setLogSnippet] = useState("");
  const [showLogPrompt, setShowLogPrompt] = useState(false);
  
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const triggerHackerAI = async (customIssue: string, extraMotive?: string) => {
    if (loading) return;
    setLoading(true);

    const userMsgId = Date.now().toString();
    const newUserMessage: ChatMessage = {
      id: userMsgId,
      role: "user",
      content: customIssue,
      timestamp: new Date().toLocaleTimeString(),
    };

    setMessages((prev) => [...prev, newUserMessage]);
    setInput("");

    const payload = {
      device: selectedDevice.name + " (" + selectedDevice.codename + ")",
      version: `One UI ${oneUiVersion} / Android ${selectedDevice.androidVersion}`,
      logs: logSnippet || null,
      currentIssue: customIssue,
      promptType: extraMotive || null,
      conversationHistory: messages
        .filter((m) => m.id !== "init")
        .map((m) => ({
          role: m.role,
          content: m.content,
        })),
    };

    try {
      const response = await fetch("/api/hacker-ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error("Diagnostic response failed.");
      }

      const data = await response.json();
      
      const machineMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: "model",
        content: data.text,
        timestamp: new Date().toLocaleTimeString(),
      };

      setMessages((prev) => [...prev, machineMessage]);
    } catch (err: any) {
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 2).toString(),
          role: "model",
          content: `### ❌ CONNECTION FAILED: TERMINAL OFFLINE\n\nFailed to establish contact with Gemini Android Subsystem. Reason: ${err.message || 'Timeout'}. Please check if your API key is validated under **Settings > Secrets** or verify the system is compiling successfully.`,
          timestamp: new Date().toLocaleTimeString(),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    triggerHackerAI(input);
  };

  const presetQueries = [
    {
      label: "Samsung ADB Debloader",
      prompt: "Show me package names and ADB commands to securely debloat my Samsung device without triggering system warnings.",
      motive: "debloat",
      icon: FileCode,
      color: "border-cyan-500/30 text-cyan-400 hover:bg-cyan-950/20 hover:border-cyan-500",
    },
    {
      label: "Check Knox Warranty e-fuse",
      prompt: "Explain how to check Knox warranty bits, explain if custom rooting will permanently trip the e-fuse, and how standard users check security status.",
      motive: "knox-status",
      icon: ShieldAlert,
      color: "border-emerald-500/30 text-emerald-400 hover:bg-emerald-950/20 hover:border-emerald-500",
    },
    {
      label: "Calibrate Galaxy Battery (*#0228#)",
      prompt: "How do I perform a low-battery calibration in One UI? Clarify the SysDump status or the secret *#0228# command to adjust my fuel gauge.",
      motive: "calibrate-battery",
      icon: Cpu,
      color: "border-amber-500/30 text-amber-400 hover:bg-amber-950/20 hover:border-amber-500",
    },
    {
      label: "Samsung Specific Secret Codes",
      prompt: "List the essential Samsung service menu codes (like *#0*#, *#9900#) and how we can use them to wipe cached system logs.",
      motive: "secret-codes",
      icon: Sparkles,
      color: "border-indigo-500/30 text-indigo-400 hover:bg-indigo-950/20 hover:border-indigo-500",
    },
  ];

  return (
    <div className="flex flex-col h-full bg-[#0a0f18] border border-gray-800 rounded-2xl overflow-hidden terminal-card" id="ai-hacker-workspace">
      {/* Panel Header */}
      <div className="flex items-center justify-between bg-[#111927] border-b border-gray-800 px-5 py-3">
        <div className="flex items-center gap-3">
          <div className="relative">
            <span className="absolute inline-flex h-3 w-3 rounded-full bg-cyan-400 animate-ping"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-cyan-500"></span>
          </div>
          <div className="flex items-center gap-2">
            <Terminal className="text-cyan-400 w-5 h-5" />
            <span className="font-mono text-xs font-semibold tracking-wider text-gray-200 uppercase">
              White-Hat AI Terminal
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-mono text-[10px] bg-cyan-950/40 text-cyan-400 px-2 py-0.5 border border-cyan-800/40 rounded">
            SYS_MODE: ETHICAL_HACKER
          </span>
          <span className="font-mono text-[10px] bg-gray-900 border border-gray-800 text-gray-400 px-2.5 py-0.5 rounded">
            UTC: Active
          </span>
        </div>
      </div>

      {/* Messaging Stream */}
      <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4 font-mono text-sm leading-relaxed text-gray-300">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex flex-col ${
              msg.role === "user" ? "items-end" : "items-start"
            }`}
          >
            <div className="flex items-center gap-2 mb-1 text-[11px] text-gray-500">
              <span className="font-semibold text-xs">
                {msg.role === "user" ? "USER@KNOX" : "AI_SYSTEM_CORE"}
              </span>
              <span>•</span>
              <span>{msg.timestamp}</span>
            </div>
            <div
              className={`max-w-[90%] rounded-xl px-4 py-3.5 border text-xs whitespace-pre-wrap ${
                msg.role === "user"
                  ? "bg-slate-900 text-cyan-300 border-cyan-800/40"
                  : "bg-gray-950/80 text-gray-300 border-slate-800/50"
              }`}
            >
              {/* Parse rudimentary markdown headers, lists and codeblocks for a sleek terminal styling */}
              {msg.content.split("\n").map((line, idx) => {
                if (line.startsWith("### ")) {
                  return (
                    <h3 key={idx} className="text-cyan-400 font-bold text-sm tracking-wide mt-3 mb-1.5 uppercase border-b border-cyan-950/40 pb-1 flex items-center gap-2">
                      <Sparkles className="w-3.5 h-3.5 text-cyan-400 inline" /> {line.replace("### ", "")}
                    </h3>
                  );
                }
                if (line.startsWith("#### ")) {
                  return <h4 key={idx} className="text-gray-200 font-bold mt-2.5 mb-1">{line.replace("#### ", "")}</h4>;
                }
                if (line.startsWith("- ")) {
                  return (
                    <div key={idx} className="pl-3.5 relative py-0.5 text-gray-300">
                      <span className="absolute left-0 text-cyan-500">•</span>
                      {line.replace("- ", "")}
                    </div>
                  );
                }
                // Wrap code block outputs in customized dark background styling
                if (line.startsWith("`") || line.includes("adb shell")) {
                  return (
                    <code key={idx} className="block bg-slate-950 border border-gray-800/80 px-2.5 py-2 my-1 rounded text-red-400 text-[11px] font-mono select-all overflow-x-auto">
                      {line.replace(/`/g, "")}
                    </code>
                  );
                }
                return <p key={idx} className={`${line.trim() === "" ? "h-2" : "mb-1"}`}>{line}</p>;
              })}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex flex-col items-start">
            <div className="flex items-center gap-2 mb-1 text-[11px] text-gray-500">
              <span className="font-semibold text-xs text-cyan-400 animate-pulse">BOOTING AI CORE ANALYSIS</span>
              <span>•</span>
              <span className="animate-spin">⏳</span>
            </div>
            <div className="bg-gray-950 border border-cyan-800/20 rounded-xl px-4 py-3 text-xs flex flex-col gap-1.5 w-full">
              <div className="flex items-center gap-2.5 text-cyan-300">
                <div className="animate-pulse bg-cyan-500 w-2 h-2 rounded-full"></div>
                <span className="font-mono text-[11px]">Connecting system API tunnels...</span>
              </div>
              <div className="h-1 bg-gray-900 border border-gray-800 rounded-full overflow-hidden">
                <div className="status-bar bg-cyan-500 h-full w-2/5 animate-pulse rounded"></div>
              </div>
              <p className="text-[10px] text-gray-500 italic">"Analyzing Samsung partition structure logs & caching files..."</p>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Custom Log Injector Toggle */}
      {showLogPrompt && (
        <div className="bg-[#0e1624] border-t border-gray-800 px-5 py-3 space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs text-amber-400 flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 text-amber-500" />
              Shared Logcat / SysDump Log Buffer
            </span>
            <button
              onClick={() => {
                setLogSnippet("");
                setShowLogPrompt(false);
              }}
              className="text-[10px] bg-red-950/30 text-red-400 border border-red-900/40 px-2 py-0.5 rounded hover:bg-red-900/30"
            >
              Clear Buffer Target
            </button>
          </div>
          <textarea
            value={logSnippet}
            onChange={(e) => setLogSnippet(e.target.value)}
            placeholder="Paste logcat output, SysDump text, or diagnostic stack traces here... This gives the AI Hacker precise debugging parameters."
            className="w-full h-20 bg-gray-950 border border-gray-800 rounded px-2.5 py-1.5 font-mono text-[11px] text-cyan-300 focus:outline-none focus:border-cyan-500"
          />
        </div>
      )}

      {/* Panel Presets */}
      <div className="px-5 py-3 border-t border-gray-800 bg-[#0c121e]">
        <div className="flex items-center gap-1.5 px-1 py-1 text-[10px] uppercase font-bold text-gray-500 tracking-wider">
          <Sparkles className="w-3 h-3 text-cyan-400" /> Quick Commands Subsystem
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-1">
          {presetQueries.map((query, index) => {
            const Icon = query.icon;
            return (
              <button
                key={index}
                onClick={() => triggerHackerAI(query.prompt, query.motive)}
                disabled={loading}
                className={`flex flex-col items-start p-2.5 border text-left rounded-xl transition-all duration-200 ${query.color} disabled:opacity-50 group`}
              >
                <div className="flex items-center gap-1.5 mb-1">
                  <Icon className="w-3.5 h-3.5 group-hover:scale-110 transition-transform" />
                  <span className="font-semibold text-[10px] tracking-wide uppercase">
                    {query.label}
                  </span>
                </div>
                <span className="text-[9px] text-gray-400 line-clamp-2 select-none">
                  {query.prompt}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Input Form */}
      <form onSubmit={handleSend} className="bg-[#111927] border-t border-gray-800 px-5 py-3 flex gap-2">
        <button
          type="button"
          onClick={() => setShowLogPrompt(!showLogPrompt)}
          className={`px-3 py-1 bg-gray-900 hover:bg-gray-800 text-[10px] border rounded font-semibold font-mono flex items-center gap-1 transition-all ${
            logSnippet.length > 0 
              ? "border-amber-500 text-amber-400 bg-amber-950/10" 
              : "border-gray-800 text-gray-300"
          }`}
        >
          <HelpCircle className="w-3.5 h-3.5" />
          {logSnippet.length > 0 ? "Log Loaded" : "+ Logcat Logs"}
        </button>

        <div className="relative flex-1">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={loading}
            placeholder={
              loading 
                ? "Connecting core payload, please stand by..." 
                : "Enter custom diagnostic question, ADB action request or repair steps..."
            }
            className="w-full bg-gray-950 border border-gray-800 rounded-lg px-4 py-2 text-xs font-mono text-cyan-300 focus:outline-none focus:border-cyan-500 placeholder-gray-500"
          />
          <span className="absolute right-3 top-2.5 text-[9px] font-mono text-gray-500 select-none">
            ADB://
          </span>
        </div>

        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="bg-cyan-600 hover:bg-cyan-500 text-white font-semibold font-mono px-4 py-1.5 rounded-lg flex items-center gap-1.5 text-xs border border-cyan-500/20 active:scale-95 transition-all select-none disabled:opacity-40"
        >
          <Send className="w-3.5 h-3.5" /> Execute
        </button>
      </form>
    </div>
  );
}
