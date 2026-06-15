import React, { useState, useEffect } from 'react';
import { ShieldAlert, Cpu, Database, Brain, Sparkles, Activity } from 'lucide-react';

export default function LoadingAnalysis() {
  const [percent, setPercent] = useState(0);
  const [statusIdx, setStatusIdx] = useState(0);

  const statuses = [
    "Establishing secure pipe to SONARIS Spectral Analysis Network...",
    "Querying 14,000+ active device recall sheets and firmware bulletins...",
    "Cross-referencing natural language description against neural models...",
    "Analyzing uploaded files for localized visual and structural context...",
    "Evaluating component hardware prices across active Indian supply corridors...",
    "Calculating physical repair feasibility scores and replacement ratings...",
    "Synthesizing scam warnings and drafting expert technician query bulletproofs...",
    "Finalizing diagnosis report card..."
  ];

  useEffect(() => {
    // Progress incrementer
    const timer = setInterval(() => {
      setPercent((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        return prev + 1;
      });
    }, 55);

    // Swap status labels
    const statusTimer = setInterval(() => {
      setStatusIdx((prev) => (prev < statuses.length - 1 ? prev + 1 : prev));
    }, 800);

    return () => {
      clearInterval(timer);
      clearInterval(statusTimer);
    };
  }, []);

  return (
    <div id="loading-analysis-screen" className="max-w-3xl mx-auto rounded-3xl bg-brand-bg/80 border border-brand-secondary p-8 sm:p-14 text-center space-y-8 relative overflow-hidden backdrop-blur-md">
      
      {/* Wave animation simulation background */}
      <div className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center">
        <div className="w-80 h-80 rounded-full border border-brand-primary/10 animate-ping absolute" />
        <div className="w-120 h-120 rounded-full border border-brand-primary/5 animate-pulse absolute" />
      </div>

      <div className="relative z-10 space-y-8">
        
        {/* Hologram loading scanner */}
        <div className="flex justify-center">
          <div className="relative">
            {/* Pulsing ring outer */}
            <div className="absolute inset-0 rounded-full border-4 border-brand-accent/40 animate-ping" />
            <div className="relative p-7 rounded-full bg-brand-primary text-brand-bg border-4 border-white shadow-xl shadow-brand-primary/20 animate-bounce">
              <Cpu className="w-10 h-10 animate-spin" />
            </div>
            
            {/* Live scanning overlay */}
            <div className="absolute -top-2 -right-2 p-1.5 rounded-lg bg-brand-accent text-brand-primary border border-white flex items-center space-x-1 shadow">
              <Activity className="w-3 h-3 animate-pulse" />
              <span className="text-[9px] font-mono font-bold uppercase">LIVE SCAN</span>
            </div>
          </div>
        </div>

        {/* Text descriptions */}
        <div className="space-y-3 max-w-lg mx-auto">
          <h3 className="text-2xl font-display font-bold text-brand-text">
            Analyzing thousands of similar repair cases...
          </h3>
          <p className="text-sm text-brand-primary font-mono h-12 flex items-center justify-center leading-relaxed">
            {statuses[statusIdx]}
          </p>
        </div>

        {/* Dynamic progress bar and counts */}
        <div className="max-w-md mx-auto space-y-2">
          <div className="flex justify-between items-center text-xs font-mono text-brand-text/75 font-semibold">
            <span className="uppercase tracking-widest flex items-center gap-1.5">
              <Database className="w-3.5 h-3.5 text-brand-primary" />
              Telemetry Indexing
            </span>
            <span>{percent}% Completing</span>
          </div>
          <div className="w-full h-3 bg-white rounded-full border border-brand-secondary/40 overflow-hidden p-0.5 shadow-inner">
            <div 
              className="h-full bg-gradient-to-r from-brand-primary to-brand-accent rounded-full transition-all duration-300"
              style={{ width: `${percent}%` }}
            />
          </div>
        </div>

        {/* Visual trust signals list */}
        <div className="grid grid-cols-3 gap-4 pt-4 border-t border-brand-secondary/40 max-w-lg mx-auto">
          <div className="text-center">
            <span className="block font-mono text-lg font-bold text-brand-primary">14k+</span>
            <span className="text-[10px] font-semibold text-brand-text/75 uppercase tracking-wider block mt-0.5">Known Symptoms</span>
          </div>
          <div className="text-center border-x border-brand-secondary/40">
            <span className="block font-mono text-lg font-bold text-brand-primary">0.02s</span>
            <span className="text-[10px] font-semibold text-brand-text/75 uppercase tracking-wider block mt-0.5">Scantime Latency</span>
          </div>
          <div className="text-center">
            <span className="block font-mono text-lg font-bold text-brand-primary">256-Bit</span>
            <span className="text-[10px] font-semibold text-brand-text/75 uppercase tracking-wider block mt-0.5">Secure Tunnel API</span>
          </div>
        </div>

      </div>
    </div>
  );
}
