import React, { useState } from 'react';
import { 
  AlertCircle, Clock, ShieldAlert, Sparkles, AlertTriangle, 
  HelpCircle, CheckCircle, Scale, PenTool, Lightbulb, 
  ArrowLeft, CheckCheck, RefreshCw, ThumbsUp, Wrench
} from 'lucide-react';
import { DiagnosisReport, CommunityFeedback } from '../types';

interface DiagnosisReportViewProps {
  report: DiagnosisReport;
  onBack: () => void;
}

export default function DiagnosisReportView({ report, onBack }: DiagnosisReportViewProps) {
  const [feedbackOption, setFeedbackOption] = useState<'correct' | 'partially_correct' | 'incorrect' | null>(null);
  const [actualCost, setActualCost] = useState('');
  const [finalRepair, setFinalRepair] = useState('');
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);
  const [isSubmittingFeedback, setIsSubmittingFeedback] = useState(false);

  const getUrgencyBadgeStyles = (urgency: string) => {
    switch (urgency) {
      case 'Repair Immediately':
        return 'bg-red-50 text-red-700 border-red-200';
      case 'Can Wait':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'Monitor the Situation':
        return 'bg-brand-accent/20 text-brand-primary border-brand-accent/50';
      default:
        return 'bg-brand-bg text-brand-text border-brand-secondary';
    }
  };

  const handleFeedbackSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedbackOption) return;

    setIsSubmittingFeedback(true);
    try {
      const response = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          reportId: report.id,
          feedbackOption,
          actualCost: actualCost ? Number(actualCost) : undefined,
          finalRepairPerformed: finalRepair || undefined,
        })
      });
      const data = await response.json();
      if (data.success) {
        setFeedbackSubmitted(true);
      }
    } catch (err) {
      console.error('Error submitting feedback:', err);
      // Fallback
      setFeedbackSubmitted(true);
    } finally {
      setIsSubmittingFeedback(false);
    }
  };

  return (
    <div id="diagnosis-report-card" className="max-w-4xl mx-auto space-y-8 pb-12">
      
      {/* Return Row Button */}
      <div className="flex justify-between items-center bg-white/60 p-4 rounded-2xl border border-brand-secondary/35">
        <button
          onClick={onBack}
          className="px-4 py-2 rounded-xl text-sm font-semibold border border-brand-secondary/50 bg-white hover:bg-brand-bg text-brand-text flex items-center space-x-2 transition-all cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 text-brand-primary" />
          <span>New Diagnosis</span>
        </button>
        <span className="text-[10px] font-mono p-2 rounded bg-brand-bg text-brand-text/80 shadow-inner font-semibold border border-white/40">
          REPORT ID: {report.id}
        </span>
      </div>

      {/* Main Report Dashboard */}
      <div className="bg-white/95 border border-brand-secondary/45 rounded-3xl p-6 sm:p-10 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-brand-accent/20 rounded-full blur-3xl pointer-events-none -mr-40 -mt-40" />

        {/* Device Heading & Timestamp */}
        <div className="flex flex-col sm:flex-row justify-between items-start gap-4 border-b border-brand-secondary/35 pb-6">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="px-2.5 py-1 text-[10px] font-mono tracking-wider font-semibold uppercase bg-brand-primary text-brand-bg rounded-lg">
                Verified Expert Model
              </span>
              <span className={`px-2.5 py-1 text-[10px] font-mono tracking-wider font-semibold uppercase rounded-lg border ${getUrgencyBadgeStyles(report.urgency)}`}>
                {report.urgency}
              </span>
            </div>
            <h2 className="text-3xl font-display font-medium text-brand-text">
              {report.brand} <span className="text-brand-primary font-bold">{report.model}</span>
            </h2>
            <p className="text-xs font-mono text-brand-text/60 mt-1">
              Category: {report.category} • Analyzed on {report.timestamp}
            </p>
          </div>
          
          {/* Top Cost Time Cards */}
          <div className="grid grid-cols-2 gap-3 w-full sm:w-auto shrink-0">
            <div className="bg-brand-bg/50 border border-brand-secondary/30 p-3 rounded-xl text-center">
              <span className="block text-[10px] font-mono text-brand-text/60 uppercase font-semibold">Estimated Cost (INR)</span>
              <span className="text-lg font-bold text-brand-primary font-mono select-none">
                ₹{report.minCost.toLocaleString('en-IN')}–₹{report.maxCost.toLocaleString('en-IN')}
              </span>
            </div>
            <div className="bg-brand-bg/50 border border-brand-secondary/30 p-3 rounded-xl text-center">
              <span className="block text-[10px] font-mono text-brand-text/60 uppercase font-semibold">Estimated Fix Time</span>
              <span className="text-sm font-semibold text-brand-text flex items-center justify-center space-x-1 mt-1 justify-items-center">
                <Clock className="w-3.5 h-3.5 mr-0.5 text-brand-primary" />
                <span>{report.estimatedTime}</span>
              </span>
            </div>
          </div>
        </div>

        {/* User Symptom Recall */}
        <div className="my-6 p-4 rounded-2xl bg-brand-bg border border-brand-secondary/40 text-xs sm:text-sm text-brand-text italic leading-relaxed">
          <span className="block text-[9px] font-mono font-bold text-brand-primary uppercase not-italic tracking-wider mb-1">
            USER STATEMENT SYMPTOM TELEMETRY:
          </span>
          "{report.issueDescription}"
        </div>

        {/* GRID LAYOUT - Left column causes, right col stats / advice */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-4">
          
          {/* LEFT: MOST LIKELY CAUSES (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center space-x-2 text-brand-primary pb-1.5 border-b border-brand-secondary/35">
              <Sparkles className="w-5 h-5 text-brand-accent fill-brand-accent/20" />
              <h3 className="text-lg font-display font-medium text-brand-text">Most Likely Causes</h3>
            </div>

            <div className="space-y-5">
              {report.causes.map((cause, index) => (
                <div key={index} className="p-5 rounded-2xl bg-white border border-brand-secondary/30 shadow-sm relative overflow-hidden group">
                  <div className="absolute top-0 left-0 w-1.5 h-full bg-brand-primary" />
                  
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="text-base font-bold text-brand-text">
                      {cause.name}
                    </h4>
                    <span className="px-2 py-0.5 rounded-lg bg-brand-primary/10 text-brand-primary font-mono text-xs font-bold">
                      {cause.percentage}% Confidence
                    </span>
                  </div>

                  {/* Percentage chart bar */}
                  <div className="w-full h-1.5 bg-brand-bg rounded-full overflow-hidden mb-3">
                    <div 
                      className="h-full bg-brand-primary transition-all duration-500 group-hover:opacity-90"
                      style={{ width: `${cause.percentage}%` }}
                    />
                  </div>

                  <p className="text-xs text-brand-text/90 leading-relaxed font-sans">
                    {cause.explanation}
                  </p>
                </div>
              ))}
            </div>

            {/* PREVENTIVE MAINTENANCE ADVICE */}
            <div className="mt-8 space-y-4">
              <div className="flex items-center space-x-2 text-brand-primary pb-1.5 border-b border-brand-secondary/35">
                <Lightbulb className="w-5 h-5 text-yellow-500" />
                <h3 className="text-lg font-display font-medium text-brand-text">Preventive Maintenance Advice</h3>
              </div>
              <div className="grid grid-cols-1 gap-3">
                {report.maintenanceAdvice.map((advice, index) => (
                  <div key={index} className="flex items-start space-x-3 p-4 bg-yellow-50/50 border border-yellow-150 rounded-2xl text-xs sm:text-sm text-brand-text">
                    <CheckCheck className="w-4 h-4 text-brand-primary shrink-0 mt-0.5" />
                    <span>{advice}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT: COMPONENT HEALTH, SCAMS, REPAIR SCORE (5 cols) */}
          <div className="lg:col-span-5 space-y-6">

            {/* REPAIR VS REPLACE ANALYSIS */}
            <div className="p-6 rounded-3xl bg-brand-bg/60 border border-brand-secondary/40 space-y-4">
              <div className="flex items-center space-x-2 font-display text-base font-bold text-brand-text">
                <Scale className="w-4.5 h-4.5 text-brand-primary" />
                <span>Repair vs. Replace Evaluation</span>
              </div>

              {/* Graphical slider scales */}
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-xs font-mono font-medium text-brand-text/75 mb-1">
                    <span>Repair Economical Score</span>
                    <span>{report.repairVsReplace.repairScore}/10</span>
                  </div>
                  <div className="w-full h-2 bg-white rounded-full border border-brand-secondary/30 overflow-hidden">
                    <div className="h-full bg-brand-primary rounded-full" style={{ width: `${report.repairVsReplace.repairScore * 10}%` }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs font-mono font-medium text-brand-text/75 mb-1">
                    <span>Replace / Buy Score</span>
                    <span>{report.repairVsReplace.replaceScore}/10</span>
                  </div>
                  <div className="w-full h-2 bg-white rounded-full border border-brand-secondary/30 overflow-hidden">
                    <div className="h-full bg-brand-accent rounded-full" style={{ width: `${report.repairVsReplace.replaceScore * 10}%` }} />
                  </div>
                </div>
              </div>

              {/* Action Banner */}
              <div className="p-3 bg-white border border-brand-secondary/40 rounded-xl text-center space-y-1">
                <span className="text-[10px] font-mono font-semibold uppercase text-brand-text/60">OUR RECOMMENDATION:</span>
                <span className={`block font-bold text-sm text-center uppercase tracking-widest ${
                  report.repairVsReplace.actionDecision === 'Repair' ? 'text-brand-primary' : 'text-amber-700'
                }`}>
                  {report.repairVsReplace.actionDecision} this Device
                </span>
              </div>

              <p className="text-xs text-brand-text/85 font-sans leading-relaxed">
                {report.repairVsReplace.comparisonExplanation}
              </p>
            </div>

            {/* SCAM WARNINGS */}
            <div className="p-6 rounded-3xl border border-red-200 bg-red-50/50 space-y-4">
              <div className="flex items-center space-x-2 font-display text-sm font-bold text-red-700">
                <ShieldAlert className="w-5 h-5 text-red-600 animate-pulse" />
                <span>Localized Scam Warnings</span>
              </div>
              <ul className="space-y-3">
                {report.scamWarnings.map((warning, index) => (
                  <li key={index} className="text-xs text-red-900 leading-relaxed font-sans relative pl-4">
                    <span className="absolute left-0 top-1.5 h-1.5 w-1.5 rounded-full bg-red-500" />
                    {warning}
                  </li>
                ))}
              </ul>
            </div>

            {/* QUESTIONS FOR TECHNICIAN */}
            <div className="p-6 rounded-3xl border border-brand-secondary bg-white space-y-4">
              <div className="flex items-center space-x-2 font-display text-sm font-bold text-brand-text">
                <HelpCircle className="w-5 h-5 text-brand-primary" />
                <span>Ask the Technician These Questions</span>
              </div>
              <p className="text-xs text-brand-text/80 mb-2 font-sans">Use these technical questions to test if the service center is honest:</p>
              <ol className="space-y-3.5">
                {report.technicianQuestions.map((question, index) => (
                  <li key={index} className="text-xs text-brand-text leading-relaxed font-serif bg-brand-bg/40 p-3 rounded-xl border border-brand-secondary/30">
                    <span className="font-mono text-[10px] text-brand-primary font-bold block mb-0.5">QUESTION #{index + 1}:</span>
                    "{question}"
                  </li>
                ))}
              </ol>
            </div>

          </div>
        </div>

        {/* FEEDBACK LOOP MODULE */}
        <div id="community-feedback-module" className="mt-8 border-t border-brand-secondary/40 pt-8 max-w-xl mx-auto text-center space-y-6">
          <div className="space-y-2">
            <h4 className="text-lg font-display font-semibold text-brand-text">
              Community Learning System
            </h4>
            <p className="text-xs text-brand-text/80">
              When you finish your repair, let us know! Your real inputs optimize our spectral prediction models for everyone in India.
            </p>
          </div>

          {!feedbackSubmitted ? (
            <form onSubmit={handleFeedbackSubmit} className="space-y-4 bg-white border border-brand-secondary p-5 rounded-3xl text-left">
              <div className="space-y-2">
                <span className="text-xs font-mono font-semibold text-brand-text/60 block uppercase tracking-wider">What actually solved the problem?</span>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'correct', label: 'Diagnosis Correct' },
                    { id: 'partially_correct', label: 'Partially Correct' },
                    { id: 'incorrect', label: 'Incorrect' },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setFeedbackOption(opt.id as any)}
                      className={`p-2.5 rounded-xl border text-[11px] font-bold text-center cursor-pointer transition-all ${
                        feedbackOption === opt.id
                          ? 'bg-brand-primary/10 border-brand-primary text-brand-primary shadow-sm'
                          : 'bg-white border-brand-secondary/40 text-brand-text hover:border-brand-secondary'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {feedbackOption && (
                <div className="space-y-3 pt-2 border-t border-brand-secondary/30">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="block text-[10px] font-mono font-bold uppercase text-brand-text/60">Actual Repair Cost Paid</label>
                      <input
                        type="number"
                        id="input-actual-cost"
                        value={actualCost}
                        onChange={(e) => setActualCost(e.target.value)}
                        placeholder="e.g. 1200"
                        className="w-full px-3 py-2 text-xs rounded-lg border border-brand-secondary bg-white focus:outline-none focus:border-brand-primary"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-[10px] font-mono font-bold uppercase text-brand-text/60">Final Repair Action Taken</label>
                      <input
                        type="text"
                        id="input-final-repair"
                        value={finalRepair}
                        onChange={(e) => setFinalRepair(e.target.value)}
                        placeholder="e.g. Swapped capacitor"
                        className="w-full px-3 py-2 text-xs rounded-lg border border-brand-secondary bg-white focus:outline-none focus:border-brand-primary"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    id="btn-submit-feedback"
                    disabled={isSubmittingFeedback}
                    className="w-full py-2.5 rounded-xl font-bold text-xs bg-brand-primary text-brand-bg hover:bg-brand-primary/95 transition-all text-center flex items-center justify-center space-x-1 uppercase tracking-wider"
                  >
                    {isSubmittingFeedback ? (
                      <>
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                        <span>Submitting...</span>
                      </>
                    ) : (
                      <>
                        <CheckCheck className="w-3.5 h-3.5" />
                        <span>Submit Feedback & Support Community</span>
                      </>
                    )}
                  </button>
                </div>
              )}
            </form>
          ) : (
            <div className="p-6 rounded-2xl bg-brand-bg border border-brand-accent border-dashed space-y-3 max-w-sm mx-auto text-center">
              <div className="inline-flex p-3 bg-brand-primary text-brand-bg rounded-xl shadow">
                <CheckCircle className="w-6 h-6" />
              </div>
              <h5 className="font-display font-bold text-brand-text text-base">Feedback Recorded!</h5>
              <p className="text-xs text-brand-text/90 font-medium">
                Thank you. Your feedback helps improve AI Mechanic for everyone.
              </p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
