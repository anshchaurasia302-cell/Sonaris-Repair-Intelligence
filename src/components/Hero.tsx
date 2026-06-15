import React from 'react';
import { Play, Sparkles, Smartphone, Laptop, Wind, Refrigerator, Disc, Bike, ShieldCheck, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

interface HeroProps {
  onStartDiagnosis: () => void;
  onHowItWorksClick: () => void;
}

export default function Hero({ onStartDiagnosis, onHowItWorksClick }: HeroProps) {
  const previewDevices = [
    { icon: Smartphone, label: "Smartphone", status: "Neural Profiling Active", color: "text-brand-primary", bg: "bg-brand-primary/10" },
    { icon: Laptop, label: "Laptop", status: "Thermal Bus Tracking", color: "text-indigo-600", bg: "bg-indigo-50 leading-none" },
    { icon: Wind, label: "Air Conditioner", status: "Pressure Line Analyser", color: "text-brand-accent", bg: "bg-brand-accent/15" },
    { icon: Refrigerator, label: "Refrigerator", status: "Capacitor Starter Logic", color: "text-emerald-600", bg: "bg-emerald-50" },
    { icon: Disc, label: "Washing Machine", status: "Coupler Suspension Map", color: "text-pink-600", bg: "bg-pink-50" },
    { icon: Bike, label: "Motorcycle", status: "Carbon Ignition Feed", color: "text-amber-600", bg: "bg-amber-50" },
  ];

  return (
    <section id="home" className="relative pt-6 pb-20 md:pb-28 overflow-hidden">
      
      {/* Background ambient lighting/bubbles */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-secondary/30 rounded-full blur-3xl -z-10 pointer-events-none" />
      <div className="absolute bottom-12 right-1/4 w-96 h-96 bg-brand-accent/25 rounded-full blur-3xl -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text details */}
          <div className="lg:col-span-6 space-y-8 text-center lg:text-left">
            
            {/* Tagline pill */}
            <div className="inline-flex items-center space-x-2 bg-white/70 px-4 py-1.5 rounded-full border border-brand-secondary/40 shadow-sm">
              <span className="flex h-2 w-2 rounded-full bg-brand-primary animate-pulse" />
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-brand-primary">
                Spectral Acoustic Signal Network
              </span>
              <Sparkles className="w-3.5 h-3.5 text-brand-accent" />
            </div>

            {/* Main Headline */}
            <h1 className="text-5xl sm:text-6xl font-display font-bold text-brand-text leading-tight tracking-tight">
              Stop Guessing.<br />
              <span className="text-brand-primary relative bg-gradient-to-r from-brand-primary to-brand-primary/80 bg-clip-text">
                Start Knowing.
              </span>
            </h1>

            {/* Subheadline description */}
            <p className="text-lg md:text-xl text-brand-text/90 max-w-xl mx-auto lg:mx-0 leading-relaxed font-sans">
              AI Mechanic analyzes your device problems and gives you an expert second opinion before you spend money on repairs.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button
                id="btn-hero-diagnose"
                onClick={onStartDiagnosis}
                className="w-full sm:w-auto px-8 py-4 text-base font-bold text-white rounded-2xl bg-brand-primary shadow-lg shadow-brand-primary/30 hover:bg-brand-primary/95 hover:scale-[1.02] transform transition-all cursor-pointer inline-flex items-center justify-center space-x-2"
              >
                <span>Diagnose My Device</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <button
                id="btn-hero-how-it-works"
                onClick={onHowItWorksClick}
                className="w-full sm:w-auto px-8 py-4 text-base font-bold rounded-2xl bg-white border border-brand-secondary text-brand-text shadow-sm hover:bg-brand-bg transition-all cursor-pointer inline-flex items-center justify-center space-x-2"
              >
                <Play className="w-4 h-4 text-brand-primary fill-brand-primary/10" />
                <span>How It Works</span>
              </button>
            </div>

            {/* Built Trust signals */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-6 border-t border-brand-secondary/35 text-xs text-brand-text/80">
              <div className="flex items-center space-x-2 font-mono">
                <ShieldCheck className="w-4 h-4 text-brand-primary" />
                <span>Saves ₹3,800+ Average / Repair</span>
              </div>
              <div className="flex items-center space-x-2 font-mono">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full" />
                <span>94.8% Audited Diagnostics Accuracy</span>
              </div>
              <div className="flex items-center space-x-2 font-mono">
                <span>Free Plan Powered by Gemini 3.5</span>
              </div>
            </div>

          </div>

          {/* Right Bento / Floating Device Simulator */}
          <div id="device-schematics-grid" className="lg:col-span-6 relative">
            
            {/* Outer halo */}
            <div className="absolute inset-0 bg-gradient-to-tr from-brand-secondary/20 to-brand-accent/20 rounded-3xl blur-2xl -z-10" />
            
            {/* The main grid showcase representing the devices */}
            <div className="glass-panel p-6 sm:p-8 rounded-3xl shadow-xl shadow-brand-text/5 border border-white/60">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/40">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full bg-rose-400" />
                  <div className="w-3 h-3 rounded-full bg-amber-400" />
                  <div className="w-3 h-3 rounded-full bg-green-400" />
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-brand-text/50 ml-2">
                    SONARIS Core Engine v2.0
                  </span>
                </div>
                <div className="px-2.5 py-1 rounded bg-brand-primary/15 text-[10px] font-mono text-brand-primary font-bold">
                  ACTIVE WAVEFRONTS
                </div>
              </div>

              {/* Grid of devices */}
              <div className="grid grid-cols-2 gap-4">
                {previewDevices.map((device, index) => {
                  const Icon = device.icon;
                  return (
                    <div
                      key={index}
                      className="group relative p-4 rounded-2xl bg-white/60 border border-white/40 hover:bg-white hover:shadow-md hover:scale-[1.03] transition-all duration-300"
                    >
                      <div className="flex items-start justify-between">
                        <div className={`p-3 rounded-xl ${device.bg} ${device.color} shadow-sm group-hover:scale-110 transition-transform`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="block h-2 w-2 rounded-full bg-brand-accent group-hover:animate-ping" />
                      </div>

                      <h3 className="mt-3.5 font-display font-bold text-sm text-brand-text">
                        {device.label}
                      </h3>
                      
                      <div className="mt-1 flex items-center justify-between">
                        <span className="text-[10px] font-mono text-brand-text/70">
                          {device.status}
                        </span>
                      </div>
                      
                      {/* Simulating voltage waveforms */}
                      <div className="mt-2 h-1 w-full bg-brand-bg rounded overflow-hidden relative">
                        <div 
                          className="h-full bg-brand-primary/60 transition-all duration-500 group-hover:w-full"
                          style={{ width: `${30 + (index * 12)}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Action Prompt Overlay */}
              <div className="mt-6 bg-brand-secondary/40 border border-brand-primary/20 p-4 rounded-xl flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-mono font-bold text-brand-primary uppercase tracking-wider">
                    Ready to Scan?
                  </h4>
                  <p className="text-xs text-brand-text/90 mt-0.5">
                    Select your device below to begin acoustic/visual diagnostic.
                  </p>
                </div>
                <button
                  onClick={onStartDiagnosis}
                  className="px-4 py-2 text-xs font-bold rounded-lg bg-brand-primary text-brand-bg hover:bg-brand-primary/95 transition-all cursor-pointer"
                >
                  Start Scan
                </button>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
