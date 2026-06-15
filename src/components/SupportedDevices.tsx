import React from 'react';
import { Smartphone, Laptop, Wind, Refrigerator, Disc, Bike, ArrowRight, Sparkles } from 'lucide-react';
import { DeviceCategory } from '../types';

interface SupportedDevicesProps {
  onSelectCategory: (category: DeviceCategory) => void;
}

export default function SupportedDevices({ onSelectCategory }: SupportedDevicesProps) {
  const devices = [
    {
      id: 'Smartphone' as DeviceCategory,
      icon: Smartphone,
      title: 'Smartphones',
      desc: 'Diagnostics for cracked screens, swollen batteries, speaker static, power cuts, water damage, or motherboard logic loops.',
      accent: 'border-brand-primary/30 hover:border-brand-primary',
      icBg: 'bg-brand-primary/10 text-brand-primary',
      badge: 'Logic & Power'
    },
    {
      id: 'Laptop' as DeviceCategory,
      icon: Laptop,
      title: 'Laptops',
      desc: 'Expert triage for thermal shutdown, fan noise, slow performance, charging port burnout, dried thermal paste, or display flicker.',
      accent: 'border-indigo-300 hover:border-indigo-500',
      icBg: 'bg-indigo-50 text-indigo-600',
      badge: 'Thermal Repastes'
    },
    {
      id: 'Air Conditioner' as DeviceCategory,
      icon: Wind,
      title: 'Air Conditioners',
      desc: 'Find root causes of insufficient cooling, capacitor failures, refrigerant leakages, fan motor sticking, or compressor overload.',
      accent: 'border-brand-accent/40 hover:border-brand-primary',
      icBg: 'bg-brand-accent/15 text-brand-primary',
      badge: 'Cooling & Pressure'
    },
    {
      id: 'Refrigerator' as DeviceCategory,
      icon: Refrigerator,
      title: 'Refrigerators',
      desc: 'Isolate clicking compressor starters, failed defrost coils, gasket seals, icing blockages, or temperature control sensor faults.',
      accent: 'border-emerald-200 hover:border-emerald-500',
      icBg: 'bg-emerald-50 text-emerald-600',
      badge: 'PTC Relays'
    },
    {
      id: 'Washing Machine' as DeviceCategory,
      icon: Disc,
      title: 'Washing Machines',
      desc: 'Trace drum balancing noises, motor coupler breakage, belt friction wear, drainage pump clogging, or control board errors.',
      accent: 'border-pink-200 hover:border-pink-500',
      icBg: 'bg-pink-50 text-pink-600',
      badge: 'Suspension & Pumps'
    },
    {
      id: 'Motorcycle' as DeviceCategory,
      icon: Bike,
      title: 'Motorcycles',
      desc: 'Solve hard staring, dirty spark plug fouling, carburetor jet clogs, idle hiccups, battery charging issues, or engine missfire.',
      accent: 'border-amber-200 hover:border-amber-500',
      icBg: 'bg-amber-50 text-amber-600',
      badge: 'Ignition Sparks'
    }
  ];

  return (
    <section id="supported-devices" className="py-20 bg-white/40 border-y border-brand-secondary/30 relative">
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-brand-secondary/15 rounded-full blur-3xl pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-brand-secondary text-brand-primary text-xs font-mono font-bold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Supported Systems</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-brand-text tracking-tight">
            Comprehensive Repair Intelligence
          </h2>
          <p className="text-md text-brand-text/80 leading-relaxed font-sans">
            AI Mechanic includes pre-audited diagnostic models tailored to structural engineering standards for a range of modern technology categories.
          </p>
        </div>

        {/* Devices Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {devices.map((device) => {
            const Icon = device.icon;
            return (
              <div
                key={device.id}
                id={`device-card-${device.id.toLowerCase().replace(/\s+/g, '-')}`}
                className={`bg-white/90 p-8 rounded-3xl border ${device.accent} shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between group h-full`}
              >
                <div>
                  {/* Icon & Badge row */}
                  <div className="flex items-center justify-between mb-6">
                    <div className={`p-4 rounded-2xl ${device.icBg} transition-transform duration-300 group-hover:scale-110 shadow-sm`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-mono tracking-widest uppercase font-bold text-brand-text/50 border border-brand-secondary/40 px-2 py-1 rounded bg-brand-bg/50">
                      {device.badge}
                    </span>
                  </div>

                  {/* Text Description */}
                  <h3 className="text-xl font-display font-bold text-brand-text mb-3">
                    {device.title}
                  </h3>
                  <p className="text-sm text-brand-text/90 leading-relaxed mb-6">
                    {device.desc}
                  </p>
                </div>

                {/* Diagnose CTA button */}
                <button
                  id={`btn-diagnose-${device.id.toLowerCase().replace(/\s+/g, '-')}`}
                  onClick={() => onSelectCategory(device.id)}
                  className="w-full py-3.5 px-4 rounded-xl font-bold text-sm bg-brand-bg hover:bg-brand-primary hover:text-brand-bg transition-all duration-200 text-brand-primary flex items-center justify-center space-x-2 border border-brand-secondary/30 pointer-events-auto cursor-pointer"
                >
                  <span>Start Diagnosis</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
