import React from 'react';
import { PenTool, Cpu, Compass, FileCheck, HelpCircle, ArrowDown } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      num: "01",
      icon: PenTool,
      title: "Describe the Problem",
      desc: "Specify your categorical device, brand, model, and outline symptoms in conversational natural language. You can also upload photos or audios of strange sounds.",
      accent: "text-brand-primary bg-brand-primary/10 border-brand-primary/20",
    },
    {
      num: "02",
      icon: Cpu,
      title: "AI Analyzes Symptoms",
      desc: "SONARIS's neural parser maps thermodynamic, mechanical and electronic indicators against structured hardware failure models and localized recall boards.",
      accent: "text-indigo-600 bg-indigo-50 border-indigo-100",
    },
    {
      num: "03",
      icon: Compass,
      title: "Receive Expert Insights",
      desc: "Get an interactive telemetry report card itemizing components likelihoods, repair budgets (INR), repair score recommendations, and helpful questions to drill technicians.",
      accent: "text-brand-accent bg-brand-accent/15 border-brand-accent/25",
    },
    {
      num: "04",
      icon: FileCheck,
      title: "Repair with Confidence",
      desc: "Understand exactly what physical repairs are necessary before dealing with service shops. Guard yourself from expensive upsells, scams and unwanted parts replacements.",
      accent: "text-emerald-600 bg-emerald-50 border-emerald-100",
    }
  ];

  return (
    <section id="how-it-works" className="py-20 relative">
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-brand-secondary/15 rounded-full blur-3xl pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-brand-secondary text-brand-primary text-xs font-mono font-bold uppercase tracking-widest">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Workflow Spectrum</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-brand-text tracking-tight">
            How AI Mechanic Protects You
          </h2>
          <p className="text-md text-brand-text/85 leading-relaxed font-sans">
            A seamless, transparent diagnostic sequence that takes less than two minutes from analysis to confidence.
          </p>
        </div>

        {/* Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          
          {/* Timeline connecting line behind cards */}
          <div className="hidden lg:block absolute top-[44%] left-1/12 right-1/12 h-0.5 bg-gradient-to-r from-brand-primary/20 via-brand-secondary/40 to-brand-accent/20 -z-10" />

          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div 
                key={idx}
                className="bg-white/80 border border-brand-secondary/35 p-6 rounded-3xl shadow-sm hover:shadow-md hover:scale-[1.02] transition-all relative flex flex-col items-center text-center group h-full justify-between"
              >
                {/* Step indicator number */}
                <span className="absolute top-4 right-5 font-mono text-4xl font-bold opacity-10 group-hover:opacity-20 transition-opacity">
                  {step.num}
                </span>

                <div className="space-y-4 items-center flex flex-col">
                  {/* Floating Icon frame */}
                  <div className={`p-4 rounded-2xl border ${step.accent} shadow-sm group-hover:scale-110 transition-all duration-300`}>
                    <Icon className="w-6 h-6" />
                  </div>

                  <h3 className="text-lg font-display font-bold text-brand-text">
                    {step.title}
                  </h3>
                  <p className="text-xs text-brand-text/90 leading-relaxed font-sans">
                    {step.desc}
                  </p>
                </div>

                <div className="hidden md:block lg:hidden mt-4">
                  {idx < 3 && <ArrowDown className="w-5 h-5 text-brand-secondary/70 animate-bounce" />}
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
