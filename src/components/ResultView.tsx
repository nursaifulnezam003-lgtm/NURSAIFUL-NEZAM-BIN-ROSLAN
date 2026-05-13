import React from "react";
import { AlertTriangle, CheckCircle2, ShieldAlert, ShieldCheck, ArrowLeft, Save, Flag, Info, Lock, Verified, Search } from "lucide-react";
import { cn } from "@/src/lib/utils";
import { motion } from "motion/react";

interface ResultViewProps {
  result: {
    isScam: boolean;
    riskLevel: "high" | "medium" | "low";
    verdict: string;
    description: string;
    riskFactors: { title: string; description: string }[];
    recommendedAction: string;
  };
  onBack: () => void;
}

export default function ResultView({ result, onBack }: ResultViewProps) {
  const isScam = result.isScam;

  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-5 duration-500">
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-primary font-bold hover:underline mb-4"
      >
        <ArrowLeft className="w-5 h-5" />
        Analyze another
      </button>

      <section className="flex flex-col items-center text-center space-y-6">
        <div className={cn(
          "px-8 py-3 rounded-full flex items-center gap-2 shadow-lg",
          isScam ? "bg-error text-white shadow-error/20" : "bg-safe text-white shadow-safe/20"
        )}>
          {isScam ? <ShieldAlert className="w-6 h-6 fill-white/20" /> : <ShieldCheck className="w-6 h-6 fill-white/20" />}
          <span className="text-headline-sm font-bold tracking-wide uppercase">{result.verdict}</span>
        </div>
        
        <div className="space-y-2">
          <h1 className="text-display-lg font-bold text-on-surface">
            {isScam ? "High Risk Detected" : "Safety Confirmed"}
          </h1>
          <p className="text-body-lg text-on-surface-variant max-w-md mx-auto">
            {result.description}
          </p>
        </div>
      </section>

      {isScam && (
        <motion.div 
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-error-container text-on-error-container p-6 rounded-2xl border border-error/20 flex items-start gap-4"
        >
          <AlertTriangle className="text-error w-8 h-8 shrink-0" />
          <div className="space-y-1">
            <h3 className="font-bold text-headline-sm leading-tight text-error">Recommended Action</h3>
            <p className="text-body-md opacity-90">{result.recommendedAction}</p>
          </div>
        </motion.div>
      )}

      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {result.riskFactors.map((factor, i) => (
          <div key={i} className="bg-white border border-outline-variant p-6 rounded-2xl space-y-3 shadow-sm">
            <div className="w-10 h-10 bg-surface-container flex items-center justify-center rounded-xl">
               {isScam ? <Info className="text-primary w-5 h-5" /> : <Verified className="text-safe w-5 h-5" />}
            </div>
            <div className="space-y-1">
              <h3 className="text-label-lg font-bold text-on-surface">{factor.title}</h3>
              <p className="text-body-md text-on-surface-variant">{factor.description}</p>
            </div>
          </div>
        ))}
      </section>

      {!isScam && (
        <div className="bg-surface-container-high border border-outline-variant rounded-2xl p-6 flex items-start gap-4">
          <div className="p-3 bg-tertiary-container rounded-full text-white">
            <Info className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <h4 className="text-headline-sm font-bold text-on-surface">Prevention Tip</h4>
            <p className="text-body-md text-on-surface-variant">
              Scammers often use misspelled versions of famous brands (e.g., 'amaz0n.com'). This URL passed our reputation checks, but always stay vigilant.
            </p>
          </div>
        </div>
      )}

      <div className="flex flex-col gap-4 pt-4">
        <button className="w-full bg-primary text-white py-4 rounded-xl font-bold text-headline-sm flex items-center justify-center gap-3 hover:bg-primary/90 transition-all">
          <Save className="w-6 h-6" />
          Save Report
        </button>
        <button className="w-full text-primary font-bold py-2 flex items-center justify-center gap-2 hover:underline">
          <Flag className="w-5 h-5" />
          Report Phishing to NSRC
        </button>
      </div>
    </div>
  );
}
