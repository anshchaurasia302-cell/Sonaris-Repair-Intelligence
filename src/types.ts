/**
 * Unified type systems for SONARIS AI Mechanic
 */

export type DeviceCategory = 
  | 'Smartphone' 
  | 'Laptop' 
  | 'Air Conditioner' 
  | 'Refrigerator' 
  | 'Washing Machine' 
  | 'Motorcycle';

export interface DiagnosisMediaItem {
  id: string;
  name: string;
  type: 'photo' | 'video' | 'audio' | 'screenshot';
  dataUrl?: string; // base64 representation if uploaded
}

export interface DiagnosisRequest {
  category: DeviceCategory;
  brand: string;
  model: string;
  description: string;
  media: DiagnosisMediaItem[];
}

export interface DiagnosticsCause {
  name: string;
  percentage: number;
  explanation: string;
}

export interface RepairVsReplaceAnalysis {
  repairScore: number; // 1 to 10 where 10 means highly recommend repair
  replaceScore: number; // 1 to 10 where 10 means highly recommend replace
  actionDecision: 'Repair' | 'Replace' | 'Monitor';
  comparisonExplanation: string;
}

export interface DiagnosisReport {
  id: string;
  category: DeviceCategory;
  brand: string;
  model: string;
  issueDescription: string;
  timestamp: string;
  causes: DiagnosticsCause[];
  minCost: number; // in INR
  maxCost: number; // in INR
  estimatedTime: string; // e.g. "30-60 minutes"
  urgency: 'Repair Immediately' | 'Can Wait' | 'Monitor the Situation';
  technicianQuestions: string[];
  scamWarnings: string[];
  repairVsReplace: RepairVsReplaceAnalysis;
  maintenanceAdvice: string[];
}

export interface CommunityFeedback {
  reportId: string;
  feedbackOption: 'correct' | 'partially_correct' | 'incorrect';
  actualCost?: number;
  finalRepairPerformed?: string;
}
