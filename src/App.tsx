import React, { useState } from "react";
import { 
  ShieldAlert, 
  Terminal, 
  Settings, 
  Smartphone, 
  Activity, 
  AlertTriangle, 
  Plus, 
  HelpCircle, 
  ExternalLink,
  Cpu,
  Info
} from "lucide-react";
import { DeviceConfig, SecretCode } from "./types";
import AIPanel from "./components/AIPanel";
import DiagnosticSuite from "./components/DiagnosticSuite";
import ADBGenerator from "./components/ADBGenerator";

const DEVICES: DeviceConfig[] = [
  {
    id: "s24_ultra",
    name: "Galaxy S24 Ultra",
    codename: "SM-S928B",
    oneUiVersion: "6.1 (Android 14)",
    androidVersion: "14",
    batteryCapacity: "5000 mAh",
    ramCapacity: "12GB",
    unlockedStatus: "Locked (Secured)",
    knoxWarrantyStatus: "0x0 (Valid)",
  },
  {
    id: "z_fold6",
    name: "Galaxy Z Fold 6",
    codename: "SM-F956Q",
    oneUiVersion: "6.1.1 (Android 14)",
    androidVersion: "14",
    batteryCapacity: "4400 mAh",
    ramCapacity: "12GB",
    unlockedStatus: "Unlocked (Secure)",
    knoxWarrantyStatus: "0x0 (Valid)",
  },
  {
    id: "s23_ultra",
    name: "Galaxy S23 Ultra",
    codename: "SM-S918B",
    oneUiVersion: "6.0 (Android 14)",
    androidVersion: "14",
    batteryCapacity: "5000 mAh",
    ramCapacity: "12GB",
    unlockedStatus: "Locked (Secured)",
    knoxWarrantyStatus: "0x1 (Voided)",
  },
  {
    id: "a55_5g",
    name: "Galaxy A55 5G",
    codename: "SM-A556B",
    oneUiVersion: "6.1 (Android 14)",
    androidVersion: "14",
    batteryCapacity: "5000 mAh",
    ramCapacity: "8GB",
    unlockedStatus: "Locked (Secured)",
    knoxWarrantyStatus: "0x0 (Enforced)",
  },
];

const SECRET_CODES: SecretCode[] = [
  {
    code: "*#9900#",
    title: "SysDump Mode",
    purpose: "Access kernel debug logs, flush dumpstate logs, toggle low battery dump log, analyze CPU thermals.",
    dangerLevel: "caution",
    actions: ["Run Dumpstate/logcat", "Delete dumpstate", "Low Battery Dump ON"],
  },
  {
    code: "*#0228#",
    title: "Battery Status",
    purpose: "Check real-time fuel gauge, view precise ADC values, calibrate voltage metrics, read raw battery temperature values.",
    dangerLevel: "caution",
    actions: ["Quick Start (Calibrate)", "Read raw temperature"],
  },
  {
    code: "*#0*#",
    title: "In-hand HW Testing",
    purpose: "Interactive full hardware panel tests: screen pixels colors, sub-cameras, vibration actuators, sensors directly.",
    dangerLevel: "safe",
    actions: ["Test RGB pixels", "Vibrator diagnostics", "Touch sensor screen grid"],
  },
  {
    code: "*#9090#",
    title: "Service Mode Settings",
    purpose: "Advanced diagnostic config, changing serial communication port speed levels (UART speeds). Use only on PC connection.",
    dangerLevel: "dangerous",
    actions: ["RAMDUMP config", "UART serial rate alter"],
  },
];

export default function App() {
  const [selectedDevice, setSelectedDevice] = useState<DeviceConfig>(DEVICES[0]);
  const [activeTab, setActiveTab] = useState<"ai_panel" | "diagnostics" | "adb_forge">("ai_panel");
  const [selectedCode, setSelectedCode] = useState<SecretCode | null>(null);

  return (
    <div className="min-h-screen bg-[#060911] text-gray-100 font-sans selection:bg-cyan-500/30 selection:text-cyan-300" id="android-hacker-root">
      
      {/* Visual background atmospheric glowing accents */}
      <div className="absolute top-0 left-1/4 w-[400px] h-[400px] bg-cyan-900/10 blur-[130px] rounded-full pointer-events-none"></div>
      <div className="absolute right-10 top-20 w-[300px] h-[300px] bg-indigo-950/25 blur-[100px] rounded-full pointer-events-none"></div>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto p-4 md:p-6 lg:p-8 space-y-6 relative">
        
        {/* Top bar with brand & Knox indicators */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-800 pb-5" id="app-header">
          <div className="flex items-center gap-3">
            <div className="bg-cyan-950/50 border border-cyan-800/40 p-2.5 rounded-2xl flex items-center justify-center text-cyan-400">
              <Terminal className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg md:text-xl font-bold tracking-tight text-white font-sans">
                  SAMSUNG GALAXY SYSTEM REPAIRER
                </h1>
                <span className="text-[9px] bg-red-950/45 text-red-400 border border-red-900/40 px-1.5 py-0.2 rounded font-mono font-bold tracking-wider">
                  White-Hat AI Build
                </span>
              </div>
              <p className="text-xs text-gray-400 font-mono mt-0.5">
                Targeting Knox Secured firmware kernels • Safe diagnostics toolkit
              </p>
            </div>
          </div>

          {/* Quick Target Device selector & Global status */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 bg-[#0a0f18] border border-gray-800 rounded-xl px-3 py-1.5">
              <Smartphone className="w-4 h-4 text-cyan-400 shrink-0" />
              <div className="flex flex-col leading-none">
                <span className="text-[10px] text-gray-500 font-mono">TARGET DEVICE:</span>
                <select
                  value={selectedDevice.id}
                  onChange={(e) => {
                    const dev = DEVICES.find((d) => d.id === e.target.value);
                    if (dev) setSelectedDevice(dev);
                  }}
                  className="bg-transparent text-xs font-semibold text-gray-200 border-none outline-none cursor-pointer pr-1 focus:text-cyan-400"
                >
                  {DEVICES.map((d) => (
                    <option key={d.id} value={d.id} className="bg-[#0c121e] text-gray-300">
                      {d.name} ({d.codename})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex items-center gap-2 bg-[#0a0f18] border border-indigo-950/50 rounded-xl px-3 py-1.5 shrink-0 select-none">
              <div className="relative">
                <span className="absolute inline-flex h-2 w-2 rounded-full bg-emerald-400 animate-ping"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-[9px] font-mono text-gray-500 uppercase">KNOX OS REPAIR</span>
                <span className="text-[11px] font-mono font-bold text-emerald-400">ACTIVE COMM</span>
              </div>
            </div>
          </div>
        </header>

        {/* Outer Grid for Workspace and Dialer cheat sheet */}
        <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
          
          {/* Main Workspace Column */}
          <div className="xl:col-span-3 space-y-6">
            
            {/* Nav tabs for workspace layout */}
            <div className="flex bg-[#0a0f18] border border-gray-800 p-1 rounded-xl w-fit" id="workspace-tabs-group">
              <button
                onClick={() => setActiveTab("ai_panel")}
                className={`px-4 py-2 rounded-lg font-semibold text-xs transition-all uppercase tracking-wider flex items-center gap-1.5 font-mono select-none ${
                  activeTab === "ai_panel"
                    ? "bg-cyan-950/50 border border-cyan-800/40 text-cyan-400"
                    : "text-gray-400 hover:text-gray-200"
                }`}
              >
                <Terminal className="w-4 h-4" />
                AI White-Hat Terminal
              </button>
              <button
                onClick={() => setActiveTab("diagnostics")}
                className={`px-4 py-2 rounded-lg font-semibold text-xs transition-all uppercase tracking-wider flex items-center gap-1.5 font-mono select-none ${
                  activeTab === "diagnostics"
                    ? "bg-cyan-950/50 border border-cyan-800/40 text-cyan-400"
                    : "text-gray-400 hover:text-gray-200"
                }`}
              >
                <Activity className="w-4 h-4" />
                Diagnostics Panel
              </button>
              <button
                onClick={() => setActiveTab("adb_forge")}
                className={`px-4 py-2 rounded-lg font-semibold text-xs transition-all uppercase tracking-wider flex items-center gap-1.5 font-mono select-none ${
                  activeTab === "adb_forge"
                    ? "bg-cyan-950/50 border border-cyan-800/40 text-cyan-400"
                    : "text-gray-400 hover:text-gray-200"
                }`}
              >
                <Settings className="w-4 h-4" />
                ADB Command Forge
              </button>
            </div>

            {/* Render selected workspace module */}
            <div className="transition-all duration-300">
              {activeTab === "ai_panel" && (
                <AIPanel selectedDevice={selectedDevice} oneUiVersion={selectedDevice.oneUiVersion} />
              )}
              {activeTab === "diagnostics" && (
                <DiagnosticSuite selectedDevice={selectedDevice} oneUiVersion={selectedDevice.oneUiVersion} />
              )}
              {activeTab === "adb_forge" && (
                <ADBGenerator />
              )}
            </div>
          </div>

          {/* Right sidebar containing: Dialer cheatsheet & warnings */}
          <div className="space-y-6">
            
            {/* Dialer secret values cheatsheet */}
            <div className="bg-[#0a0f18] border border-gray-800 rounded-2xl p-5" id="dialer-cheatsheet-widget">
              <div className="flex items-center gap-2 mb-3.5 pb-2 border-b border-gray-900">
                <Cpu className="text-cyan-400 w-4 h-4" />
                <span className="font-mono text-xs uppercase font-bold text-gray-300 tracking-wider">
                  Galaxy Hardware Secret Dialers
                </span>
              </div>
              <p className="text-[11px] text-gray-400 mb-4 leading-relaxed">
                Samsung packages secure internal testing applications inside special telephone dial codes. Open standard One UI Phone Dialer and insert:
              </p>

              <div className="space-y-3">
                {SECRET_CODES.map((sec) => (
                  <div
                    key={sec.code}
                    onClick={() => setSelectedCode(sec)}
                    className="p-3 bg-[#0d1421] hover:bg-[#111a2b] border border-gray-850/80 rounded-xl cursor-pointer transition-all duration-150"
                  >
                    <div className="flex items-center justify-between">
                      <code className="text-cyan-400 font-bold select-all text-xs tracking-wider">
                        {sec.code}
                      </code>
                      <span className={`text-[8px] uppercase font-bold px-1.5 py-0.2 rounded border ${
                        sec.dangerLevel === "dangerous"
                          ? "bg-red-950/40 text-red-400 border-red-900/40"
                          : sec.dangerLevel === "caution"
                          ? "bg-amber-950/40 text-amber-400 border-amber-900/40"
                          : "bg-emerald-950/40 text-emerald-400 border-emerald-900/40"
                      }`}>
                        {sec.dangerLevel}
                      </span>
                    </div>
                    <div className="mt-1">
                      <span className="text-[11px] font-semibold text-gray-200">
                        {sec.title}
                      </span>
                      <p className="text-[10px] text-gray-400 line-clamp-2 mt-0.5">
                        {sec.purpose}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Info Drawer regarding Odin/Download mode */}
            <div className="bg-[#0a0f18] border border-gray-800 rounded-2xl p-5 space-y-4">
              <div className="flex items-center gap-2 pb-2 border-b border-gray-900">
                <ShieldAlert className="text-amber-500 w-4 h-4" />
                <span className="font-mono text-xs uppercase font-bold text-gray-300 tracking-wider">
                  Rescue & Partition Recovery
                </span>
              </div>

              <div className="space-y-3.5 text-xs text-gray-300 leading-relaxed">
                <div className="flex items-start gap-2 text-[11px]">
                  <span className="bg-[#111927] text-cyan-400 font-mono font-bold px-2 py-0.5 rounded border border-gray-800">1</span>
                  <p>
                    <strong>Recovery Partition / Cache clean</strong>: Turn off device. Connect to laptop using original USB. Hold Volume Up + Power simultaneously until the bootloader transitions to recovery mode. Clean core cache.
                  </p>
                </div>
                <div className="flex items-start gap-2 text-[11px]">
                  <span className="bg-[#111927] text-cyan-400 font-mono font-bold px-2 py-0.5 rounded border border-gray-800">2</span>
                  <p>
                    <strong>Odin Download Mode</strong>: Crucial if updating firmware using official Binary TAR archives. Turn off phone. Hold Volume Down + Volume Up simultaneously while inserting USB connected to PC. Click Volume Up to confirm flag.
                  </p>
                </div>
                <div className="flex items-start gap-2 text-[11px]">
                  <span className="bg-[#111927] text-cyan-400 font-mono font-bold px-2 py-0.5 rounded border border-gray-800">3</span>
                  <p>
                    <strong>Knox OTP e-fuse warning</strong>: Any attempt to patch firmware using non-signed boot loader images instantly trips physical fuse state (0x0 to 0x1), preventing future use of Samsung Pay / folder encryption forever.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Modal display for dialed actions detail */}
        {selectedCode && (
          <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <div className="bg-[#0d1421] border border-gray-800 rounded-2xl p-6 max-w-md w-full space-y-4 shadow-2xl animate-in fade-in duration-200">
              <div className="flex items-center justify-between border-b border-gray-800 pb-2">
                <span className="font-semibold text-sm text-gray-200 font-sans">
                  Dialer Code Engineering Briefing
                </span>
                <button
                  onClick={() => setSelectedCode(null)}
                  className="text-gray-500 hover:text-gray-300 text-sm font-mono"
                >
                  [CLOSE]
                </button>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <span className="text-lg font-mono font-bold text-cyan-400 bg-cyan-950/40 border border-cyan-800/40 px-3 py-1 rounded">
                    {selectedCode.code}
                  </span>
                  <div>
                    <span className="font-semibold text-sm text-white">{selectedCode.title}</span>
                    <span className={`block font-mono text-[9px] uppercase font-bold w-fit mt-0.5 ${
                      selectedCode.dangerLevel === "dangerous" ? "text-red-400" : "text-amber-400"
                    }`}>
                      Security Level: {selectedCode.dangerLevel}
                    </span>
                  </div>
                </div>

                <p className="text-xs text-gray-300 leading-relaxed">
                  {selectedCode.purpose}
                </p>

                <div className="space-y-2 pt-2">
                  <span className="font-bold text-[10px] text-gray-500 font-mono uppercase block">
                    Available Diagnostic Actions
                  </span>
                  <div className="space-y-1.5">
                    {selectedCode.actions.map((act, index) => (
                      <div key={index} className="flex items-center gap-2 bg-gray-950 border border-gray-850 px-2.5 py-2 rounded text-xs font-mono text-cyan-300">
                        <span className="text-gray-600 font-bold">•</span>
                        {act}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <button
                onClick={() => setSelectedCode(null)}
                className="w-full bg-[#111927] hover:bg-gray-800 text-gray-300 text-xs font-semibold uppercase py-2.5 px-4 rounded-xl border border-gray-800"
              >
                Close Safe View
              </button>
            </div>
          </div>
        )}

        {/* Humorous and scientific technical footer */}
        <footer className="text-center font-mono py-6 border-t border-gray-900 border-dashed text-[10px] text-gray-600" id="app-footer-credit">
          <p>AUTHORIZED SEC_ALARM RECOVERY TOOLKIT • METADATA INDEX CODE v4.11</p>
          <p className="opacity-70 mt-1">Please use all scripts responsibly. Ensure target systems are certified personal diagnostics equipment before triggering ADB debugging scripts.</p>
        </footer>

      </div>
    </div>
  );
}
