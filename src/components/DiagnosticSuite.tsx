import React, { useState, useEffect } from "react";
import { Cpu, RotateCcw, ShieldAlert, Thermometer, BatteryCharging, CheckCircle, RefreshCw, Smartphone, Play, Zap } from "lucide-react";
import { DeviceConfig, DiagnosticIssue } from "../types";

interface DiagnosticSuiteProps {
  selectedDevice: DeviceConfig;
  oneUiVersion: string;
}

export default function DiagnosticSuite({ selectedDevice, oneUiVersion }: DiagnosticSuiteProps) {
  const [issues, setIssues] = useState<DiagnosticIssue[]>([
    {
      id: "i1",
      title: "Logcat Caching & Cache Partition Overload",
      severity: "medium",
      description: "Galaxy cache partition is bloated with lingering logs and setup wizard leftovers. May trigger micro-stutters during app transitions.",
      fixStatus: "unresolved",
      category: "Partition",
    },
    {
      id: "i2",
      title: "Battery Fuel-Gauge Misalignment",
      severity: "low",
      description: "One UI battery fuel-gauge reports 4% drift compared to physical state, triggering rapid battery drop from 15% to 0%.",
      fixStatus: "unresolved",
      category: "Battery",
    },
    {
      id: "i3",
      title: "Game Optimizing Service Thermal Throttle",
      severity: "medium",
      description: "GOS tracker throttling frequencies abnormally early. Target safe threshold is currently lower than default operating limits.",
      fixStatus: "unresolved",
      category: "Thermal",
    },
    {
      id: "i4",
      title: "Samsung Knox Guard Warranty Bit Status",
      severity: "resolved",
      description: "e-fuse Knox status is safely un-tripped (0x0). Official OTA security certificates are securely fully valid and signed.",
      fixStatus: "fixed",
      category: "Knox Security",
    },
  ]);

  const [scanning, setScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [fixingId, setFixingId] = useState<string | null>(null);
  const [fixingProgress, setFixingProgress] = useState(0);
  const [terminalLogs, setTerminalLogs] = useState<string[]>([]);
  
  // Simulated changing thermals
  const [thermalTemp, setThermalTemp] = useState(38.4);
  const [ramUsage, setRamUsage] = useState(86.5);

  useEffect(() => {
    const interval = setInterval(() => {
      // Oscillate small values to mimic real system readings
      setThermalTemp((prev) => parseFloat((prev + (Math.random() * 0.4 - 0.2)).toFixed(1)));
      setRamUsage((prev) => {
        const next = prev + (Math.random() * 0.8 - 0.4);
        return parseFloat(Math.max(30, Math.min(98, next)).toFixed(1));
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const runSystemScan = () => {
    if (scanning || fixingId) return;
    setScanning(true);
    setScanProgress(0);
    setTerminalLogs(["ADB DEVICE COMMENCES ACTIVE DIAGNOSTIC TUNNEL...", "Scanning /system_root/ partition...", "Checking partition metadata & superblock sectors...", "Testing Knox state fuses directly..."]);

    const logsArray = [
      "Accessing Dalvik VM cache caches...",
      "Reading GOS dynamic throttle thresholds...",
      "Validating physical fuel gauge battery current levels...",
      "Securing safety net response checksum...",
      "SUCCESS: Diagnostics scan completed. Found 3 items requesting system repair.",
    ];

    const timer = setInterval(() => {
      setScanProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setScanning(false);
          return 100;
        }
        
        // Feed log lines periodically
        const logIndex = Math.floor((prev / 100) * logsArray.length);
        if (logsArray[logIndex] && !terminalLogs.includes(logsArray[logIndex])) {
          setTerminalLogs((prevLogs) => [...prevLogs, logsArray[logIndex]]);
        }

        return prev + 10;
      });
    }, 150);
  };

  const executeSystemRepair = (issueId: string, category: string) => {
    if (fixingId || scanning) return;
    setFixingId(issueId);
    setFixingProgress(0);

    let specificLogs: string[] = [];
    if (category === "Partition") {
      specificLogs = [
        "Rebooting Samsung Galaxy to Android System Recovery panel...",
        "Executing: Wiping Cache Partition...",
        "Formatting cache partition data directories (/cache)...",
        "Clearing /storage/emulated/0/logcat_logs cached records...",
        "Syncing file-systems successfully.",
        "SUCCESS: Cache cleared safely. Recovery kernel complete.",
      ];
    } else if (category === "Battery") {
      specificLogs = [
        "Invoking battery calibration socket interface...",
        "Sending system signal: BATTERYSTAT_RESET_FLAG...",
        "Resetting thermal battery fuel counter state variables...",
        "Re-indexing local hardware battery life levels...",
        "SUCCESS: Battery state calibrated (0% offset resolved).",
      ];
    } else if (category === "Thermal") {
      specificLogs = [
        "Connecting: Game Optimizing Service debugger endpoint...",
        "Adjusting One UI background frame limits to optimal 120Hz...",
        "Disabling lingering thermal monitoring locks under com.samsung.android.game.gos...",
        "SUCCESS: CPU throttling thresholds modified and optimized.",
      ];
    }

    setTerminalLogs(["INITIATING REPAIR SUBSYSTEM PARALLEL ROUTINE...", ...specificLogs]);

    const timer = setInterval(() => {
      setFixingProgress((p) => {
        if (p >= 100) {
          clearInterval(timer);
          setIssues((prev) =>
            prev.map((issue) =>
              issue.id === issueId
                ? { ...issue, fixStatus: "fixed", severity: "resolved" }
                : issue
            )
          );
          setFixingId(null);
          return 100;
        }
        return p + 20;
      });
    }, 300);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="diagnostic-dashboard-panel">
      {/* Target Spec Widget */}
      <div className="lg:col-span-5 bg-[#0a0f18] border border-gray-800 rounded-2xl p-5 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Smartphone className="text-cyan-400 w-5 h-5 animate-pulse" />
            <span className="font-mono text-xs uppercase font-bold text-gray-400 tracking-wider">
              Galaxy Device Profile
            </span>
          </div>

          <div className="space-y-3.5">
            <div className="flex justify-between items-center text-xs pb-2 border-b border-gray-900">
              <span className="text-gray-500 font-mono">MODEL NAME</span>
              <span className="text-gray-200 font-semibold font-sans uppercase">
                {selectedDevice.name}
              </span>
            </div>
            <div className="flex justify-between items-center text-xs pb-2 border-b border-gray-900">
              <span className="text-gray-500 font-mono">CODENAME DEVICE</span>
              <span className="text-gray-400 font-mono">
                {selectedDevice.codename}
              </span>
            </div>
            <div className="flex justify-between items-center text-xs pb-2 border-b border-gray-900">
              <span className="text-gray-500 font-mono">ONE UI BUILD</span>
              <span className="text-cyan-400 font-semibold font-mono">
                {oneUiVersion}
              </span>
            </div>
            <div className="flex justify-between items-center text-xs pb-2 border-b border-gray-900">
              <span className="text-gray-500 font-mono">ANDROID LAYER</span>
              <span className="text-gray-300 font-medium">
                Android {selectedDevice.androidVersion}
              </span>
            </div>
            <div className="flex justify-between items-center text-xs pb-2 border-b border-gray-900">
              <span className="text-gray-500 font-mono">PHYSICAL RAM</span>
              <span className="text-gray-300 font-sans">{selectedDevice.ramCapacity} RAM</span>
            </div>
            <div className="flex justify-between items-center text-xs pb-2 border-b border-gray-900">
              <span className="text-gray-500 font-mono">KNOX WARRANTY</span>
              <span className={`font-mono font-semibold px-2 py-0.5 rounded text-[10px] ${
                selectedDevice.knoxWarrantyStatus.includes("Voided")
                  ? "bg-red-950/45 text-red-400 border border-red-900/40"
                  : "bg-emerald-950/45 text-emerald-400 border border-emerald-900/40"
              }`}>
                {selectedDevice.knoxWarrantyStatus}
              </span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-gray-500 font-mono">KNOX OS SEAL</span>
              <span className={`font-mono text-[10px] uppercase font-bold ${
                selectedDevice.unlockedStatus.includes("Unlocked")
                  ? "text-amber-400"
                  : "text-emerald-400"
              }`}>
                {selectedDevice.unlockedStatus}
              </span>
            </div>
          </div>
        </div>

        {/* Dynamic Live Status Cards */}
        <div className="grid grid-cols-2 gap-3 mt-6">
          <div className="p-3 bg-gray-950 border border-gray-800 rounded-xl relative overflow-hidden">
            <div className="flex items-center gap-1 text-gray-500 text-[10px] font-mono mb-1.5">
              <Thermometer className="w-3.5 h-3.5 text-orange-400" />
              THERMALS CORES
            </div>
            <div className="font-mono text-lg font-bold text-orange-400">
              {thermalTemp}°C
            </div>
            <span className="text-[9px] text-gray-500 block">
              {thermalTemp > 41 ? "Throttling Warning Trigger" : "Standard Operating Temp"}
            </span>
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-900">
              <div 
                className="h-full bg-orange-500 transition-all duration-300" 
                style={{ width: `${Math.min(100, (thermalTemp / 60) * 100)}%` }}
              ></div>
            </div>
          </div>

          <div className="p-3 bg-gray-950 border border-gray-800 rounded-xl relative overflow-hidden">
            <div className="flex items-center gap-1 text-gray-500 text-[10px] font-mono mb-1.5">
              <Cpu className="w-3.5 h-3.5 text-cyan-400" />
              RAM BURDEN
            </div>
            <div className="font-mono text-lg font-bold text-cyan-400">
              {ramUsage}%
            </div>
            <span className="text-[9px] text-gray-500 block">
              {ramUsage > 80 ? "Optimizing purge suggested" : "Memory safe limits"}
            </span>
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-900">
              <div 
                className="h-full bg-cyan-500 transition-all duration-300" 
                style={{ width: `${ramUsage}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Initiate Diagnostics Tunnel button */}
        <button
          onClick={runSystemScan}
          disabled={scanning || fixingId !== null}
          className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-semibold font-mono text-xs uppercase py-3 px-4 rounded-xl mt-5 group transition-all duration-200 shadow-lg shadow-cyan-950/20 active:scale-95 disabled:opacity-40 flex items-center justify-center gap-2 select-none"
        >
          {scanning ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin text-white" />
              STRIKING SYSTEMS IN {scanProgress}%...
            </>
          ) : (
            <>
              <Play className="w-4 h-4 text-white group-hover:scale-110 transition-transform" />
              Scan Systems & Core Partitions
            </>
          )}
        </button>
      </div>

      {/* Target Issues & Realtime terminal outputs */}
      <div className="lg:col-span-7 flex flex-col justify-between space-y-4">
        {/* Core Partition issues */}
        <div className="bg-[#0a0f18] border border-gray-800 rounded-2xl p-5 flex-1">
          <div className="flex items-center justify-between mb-4">
            <span className="font-mono text-xs uppercase font-bold text-gray-400 tracking-wider">
              Diagnostic Issue Indicators ({issues.filter(i => i.fixStatus !== "fixed").length})
            </span>
            <span className="text-[10px] font-mono text-gray-500 bg-gray-950 px-2 py-0.5 rounded border border-gray-850">
              One UI Calibration Suite
            </span>
          </div>

          <div className="space-y-3">
            {issues.map((issue) => (
              <div
                key={issue.id}
                className="p-3.5 bg-gray-950/90 border border-gray-800/80 rounded-xl flex items-start justify-between gap-4 transition-all hover:border-gray-700/60"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className={`text-[9px] font-bold uppercase py-0.5 px-2 rounded-full border ${
                      issue.severity === "critical"
                        ? "bg-red-950/40 text-red-400 border-red-900/40"
                        : issue.severity === "medium"
                        ? "bg-amber-950/40 text-amber-400 border-amber-900/40"
                        : issue.severity === "resolved"
                        ? "bg-emerald-950/40 text-emerald-400 border-emerald-900/40"
                        : "bg-slate-900 text-slate-300 border-slate-700/60"
                    }`}>
                      {issue.severity}
                    </span>
                    <span className="font-semibold text-xs text-gray-200 font-sans">
                      {issue.title}
                    </span>
                  </div>
                  <p className="text-[11px] text-gray-400 font-sans pl-1">
                    {issue.description}
                  </p>
                </div>

                <div>
                  {issue.fixStatus === "unresolved" ? (
                    <button
                      onClick={() => executeSystemRepair(issue.id, issue.category)}
                      disabled={fixingId !== null || scanning}
                      className="bg-cyan-950/50 hover:bg-cyan-900 text-cyan-400 border border-cyan-800/50 text-[10px] font-mono font-bold uppercase rounded-lg px-2.5 py-1.5 transition-all select-none disabled:opacity-40"
                    >
                      <Zap className="w-3.5 h-3.5 inline mr-1" />
                      Repair
                    </button>
                  ) : issue.fixStatus === "fixing" && fixingId === issue.id ? (
                    <div className="text-[11px] font-mono text-cyan-400 flex items-center gap-1.5">
                      <RefreshCw className="w-3 h-3 animate-spin" />
                      {fixingProgress}%
                    </div>
                  ) : (
                    <div className="text-[11px] font-mono text-emerald-400 flex items-center gap-1">
                      <CheckCircle className="w-4 h-4 text-emerald-400" />
                      Optimized
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Live Sub-terminal console outputs */}
        <div className="bg-[#090b11] border border-gray-800 rounded-2xl p-4 h-40 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[10px] font-mono text-gray-500 border-b border-gray-900 pb-1.5 mb-1.5">
            <span>CONSOLE REPAIR SUB-STREAM TRACE (ACTIVE ADB LOGS)</span>
            <span className="text-cyan-500 animate-pulse">● PORT_3000_ALIVE</span>
          </div>
          
          <div className="flex-1 overflow-y-auto font-mono text-[10px] text-emerald-400/90 space-y-1.5 custom-scrollbar pr-2 select-all h-full">
            {terminalLogs.length === 0 ? (
              <p className="text-gray-500 italic text-center py-6">"Idle. Awaiting diagnosis scan or task initiation repair cycle..."</p>
            ) : (
              terminalLogs.map((log, idx) => (
                <p key={idx} className="leading-relaxed">
                  <span className="text-gray-600 mr-2">[{idx + 1}]</span>
                  {log}
                </p>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
