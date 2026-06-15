import React from 'react';
import { Check, X, ShieldAlert, BadgeCheck, HelpCircle, Sparkles, AlertTriangle } from 'lucide-react';

export default function Comparison() {
  const comparisonData = [
    {
      feature: "Personalized Diagnosis",
      google: "No (gives millions of general results)",
      youtube: "No (have to search and match video symptoms)",
      forums: "Slow (must wait days for user replies)",
      local: "Vague (often diagnostic with bias)",
      sonar: "Instant (maps model specs dynamically)",
      sonarAdv: true
    },
    {
      feature: "Up-to-date Cost Estimation (INR)",
      google: "No (vague outdated international prices)",
      youtube: "Rarely (seldom relates to localized parts)",
      forums: "Inconsistent (sporadic regional mentions)",
      local: "Subjective (highly dependent on upsell pressure)",
      sonar: "Accurate (regionalized component ranges)",
      sonarAdv: true
    },
    {
      feature: "Scam & Upsell Overcharge Awareness",
      google: "None",
      youtube: "None (only general repair steps shown)",
      forums: "Rare (users focus strictly on self-fixes)",
      local: "Highly unlikely (incentive to charge more)",
      sonar: "Yes (local service catalog scam lists provided)",
      sonarAdv: true
    },
    {
      feature: "Linguistic Confidence Scores",
      google: "None",
      youtube: "None (rely entirely on subscriber counts)",
      forums: "None (upvotes only verify general threads)",
      local: "None (based on mechanic word alone)",
      sonar: "Yes (Bayesian confidence models output)",
      sonarAdv: true
    },
    {
      feature: "Preventive Care Guidelines",
      google: "No (must crawl through dozens of blogs)",
      youtube: "Rarely (videos are short and task-specific)",
      forums: "Partial (scattered throughout user warnings)",
      local: "Rarely (benefits from recurring failures)",
      sonar: "Yes (custom rules written to context)",
      sonarAdv: true
    }
  ];

  return (
    <section id="comparison" className="py-20 bg-brand-bg/40 border-y border-brand-secondary/35 relative">
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-brand-accent/20 rounded-full blur-3xl pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-brand-secondary text-brand-primary text-xs font-mono font-bold uppercase tracking-widest">
            <BadgeCheck className="w-3.5 h-3.5" />
            <span>Telemetry Comparison</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-brand-text tracking-tight">
            Why Use AI Mechanic?
          </h2>
          <p className="text-md text-brand-text/80 leading-relaxed font-sans">
            How SONARIS's repair intelligence compares with mainstream internet diagnostic methodologies and service shop environments.
          </p>
        </div>

        {/* Comparison Table */}
        <div className="bg-white/95 rounded-3xl border border-brand-secondary/45 shadow-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              
              {/* Header row */}
              <thead>
                <tr className="bg-brand-bg/60 border-b border-brand-secondary/40 text-xs sm:text-sm font-mono tracking-wider font-bold uppercase text-brand-text">
                  <th className="py-6 px-6 font-display font-bold text-sm text-brand-primary">Evaluation Matrix</th>
                  <th className="py-6 px-4">Google Search</th>
                  <th className="py-6 px-4">YouTube Tutorials</th>
                  <th className="py-6 px-4">Repair Forums</th>
                  <th className="py-6 px-4">Local Shop Techs</th>
                  <th className="py-6 px-6 bg-brand-primary/10 text-brand-primary border-l border-brand-primary/20 flex-nowrap shrink-0">
                    <div className="flex items-center space-x-1.5 justify-center">
                      <Sparkles className="w-4 h-4 text-brand-primary" />
                      <span>AI Mechanic</span>
                    </div>
                  </th>
                </tr>
              </thead>

              {/* Body Rows */}
              <tbody className="divide-y divide-brand-secondary/20 text-xs sm:text-xs">
                {comparisonData.map((row, index) => (
                  <tr key={index} className="hover:bg-brand-bg/25 transition-all">
                    
                    {/* Feature Label */}
                    <td className="py-5 px-6 font-display font-bold text-brand-text text-sm max-w-[170px] sm:max-w-none">
                      {row.feature}
                    </td>
                    
                    {/* Google */}
                    <td className="py-5 px-4 text-brand-text/80 font-medium">
                      <div className="flex items-center space-x-1.5">
                        <X className="w-4 h-4 text-red-500 shrink-0" />
                        <span>{row.google}</span>
                      </div>
                    </td>
                    
                    {/* YouTube */}
                    <td className="py-5 px-4 text-brand-text/80 font-medium">
                      <div className="flex items-center space-x-1.5">
                        <X className="w-4 h-4 text-red-500 shrink-0" />
                        <span>{row.youtube}</span>
                      </div>
                    </td>
                    
                    {/* Forums */}
                    <td className="py-5 px-4 text-brand-text/80 font-medium">
                      <div className="flex items-center space-x-1.5">
                        <AlertTriangle className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                        <span>{row.forums}</span>
                      </div>
                    </td>
                    
                    {/* Local Techs */}
                    <td className="py-5 px-4 text-brand-text/80 font-medium">
                      <div className="flex items-center space-x-1.5">
                        <ShieldAlert className="w-3.5 h-3.5 text-red-500 shrink-0" />
                        <span>{row.local}</span>
                      </div>
                    </td>
                    
                    {/* Sonaris AI Mechanic */}
                    <td className="py-5 px-6 text-brand-primary font-bold bg-brand-primary/5 border-l border-brand-primary/10 text-center text-[12px] uppercase tracking-wide">
                      <div className="flex items-center space-x-1.5 justify-center">
                        <Check className="w-5 h-5 text-emerald-600 shrink-0" />
                        <span>{row.sonar}</span>
                      </div>
                    </td>

                  </tr>
                ))}
              </tbody>

            </table>
          </div>

          {/* Quick Summary Banner below table */}
          <div className="p-4 bg-brand-primary text-brand-bg text-center text-xs font-mono tracking-wider font-semibold uppercase">
            Zip2 Level Speed • OpenAI & Gemini Integration-ready • Pre-Audited Safety
          </div>
        </div>

      </div>
    </section>
  );
}
