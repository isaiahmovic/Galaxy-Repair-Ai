export interface DeviceConfig {
  id: string;
  name: string;
  codename: string;
  oneUiVersion: string;
  androidVersion: string;
  batteryCapacity: string;
  ramCapacity: string;
  unlockedStatus: string;
  knoxWarrantyStatus: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "model";
  content: string;
  timestamp: string;
}

export interface DiagnosticIssue {
  id: string;
  title: string;
  severity: "low" | "medium" | "critical" | "resolved";
  description: string;
  fixStatus: "unresolved" | "fixing" | "fixed";
  category: "Battery" | "Performance" | "Knox Security" | "Thermal" | "Partition";
}

export interface SecretCode {
  code: string;
  title: string;
  purpose: string;
  dangerLevel: "safe" | "caution" | "dangerous";
  actions: string[];
}
