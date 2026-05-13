import React, { useState } from "react";
import { Link2, Mail, MessageSquare, Phone, ShieldCheck, Lock, Lightbulb, ChevronRight, SearchCheck } from "lucide-react";
import { cn } from "@/src/lib/utils";
import { motion } from "motion/react";

interface HomeViewProps {
  onAnalyze: (type: string, content: string) => void;
  isLoading: boolean;
}

const TABS = [
  { id: "link", label: "Check Link", icon: <Link2 className="w-5 h-5" /> },
  { id: "email", label: "Scan Email", icon: <Mail className="w-5 h-5" /> },
  { id: "sms", label: "Scan SMS", icon: <MessageSquare className="w-5 h-5" /> },
  { id: "call", label: "Check Call", icon: <Phone className="w-5 h-5" /> },
];

export default function HomeView({ onAnalyze, isLoading }: HomeViewProps) {
  const [activeTab, setActiveTab] = useState("link");
  const [input, setInput] = useState("");

  const placeholders: Record<string, string> = {
    link: "Paste the suspicious link here...",
    email: "Paste the full body of the email you received...",
    sms: "Paste the SMS message content here...",
    call: "Enter the phone number that called you...",
  };

  const handleScan = () => {
    if (!input.trim()) return;
    onAnalyze(activeTab, input);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="text-center space-y-2">
        <h2 className="text-display-lg font-bold text-on-surface">Stay Protected</h2>
        <p className="text-body-lg text-on-surface-variant">Instant scan for malicious links and phishing emails.</p>
      </div>

      <div className="bg-white border border-outline-variant rounded-2xl overflow-hidden shadow-sm">
        <div className="flex border-b border-outline-variant">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "flex-1 py-4 flex flex-col items-center gap-1 transition-colors relative",
                activeTab === tab.id ? "text-primary" : "text-on-surface-variant hover:bg-surface-container-low"
              )}
            >
              {tab.icon}
              <span className={cn(
                "text-label-sm font-semibold",
                activeTab === tab.id ? "opacity-100" : "opacity-70"
              )}>{tab.label}</span>
              {activeTab === tab.id && (
                <motion.div 
                  layoutId="activeTabIndicator"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"
                />
              )}
            </button>
          ))}
        </div>

        <div className="p-6 space-y-6">
          <div className="space-y-2">
            <label className="text-label-lg font-bold text-on-surface">
              Paste {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} here
            </label>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={placeholders[activeTab]}
              className="w-full h-40 p-4 border border-outline rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none bg-surface-container-lowest"
            />
          </div>

          <button
            onClick={handleScan}
            disabled={isLoading || !input.trim()}
            className="w-full bg-primary text-white py-4 rounded-xl font-bold text-headline-sm flex items-center justify-center gap-3 hover:bg-primary/90 active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                <SearchCheck className="w-6 h-6" />
                Start Security Scan
              </>
            )}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FeatureCard 
          icon={<ShieldCheck className="text-primary" />} 
          title="Verified Sources" 
          description="Cross-referenced with global threat intelligence." 
        />
        <FeatureCard 
          icon={<Lock className="text-secondary" />} 
          title="Private & Secure" 
          description="Data is processed securely and never stored." 
        />
      </div>

      <div className="bg-tertiary-container/10 border border-tertiary-container/30 p-6 rounded-2xl relative overflow-hidden">
        <div className="flex items-start gap-4 relative z-10">
          <div className="bg-tertiary-container p-2 rounded-full text-white">
            <Lightbulb className="w-5 h-5" />
          </div>
          <div className="space-y-1">
             <span className="text-label-sm font-bold text-tertiary uppercase tracking-wider">Prevention Tip of the Day</span>
             <p className="text-body-md text-on-surface">Always check the sender's full email address, not just the display name. Scammers often spoof names.</p>
          </div>
        </div>
        <Shield className="absolute -right-10 -bottom-10 w-40 h-40 text-tertiary/5 rotate-12" />
      </div>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="bg-surface-container-low border border-outline-variant p-4 rounded-2xl flex items-start gap-4">
      <div className="p-2 bg-white rounded-xl shadow-sm">
        {icon}
      </div>
      <div className="space-y-0.5">
        <h4 className="text-label-lg font-bold text-on-surface">{title}</h4>
        <p className="text-label-sm text-on-surface-variant leading-relaxed">{description}</p>
      </div>
    </div>
  );
}

function Shield({ className }: { className?: string }) {
  return (
    <svg 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  );
}
