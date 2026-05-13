import React from "react";
import { Shield, History, Lightbulb, MoreVertical, Home } from "lucide-react";
import { cn } from "@/src/lib/utils";

interface LayoutProps {
  children: React.ReactNode;
  activeTab: "home" | "history" | "tips";
  onTabChange: (tab: "home" | "history" | "tips") => void;
}

export default function Layout({ children, activeTab, onTabChange }: LayoutProps) {
  return (
    <div className="min-h-screen bg-surface flex flex-col">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-outline-variant h-16 flex items-center justify-between px-5">
        <div className="flex items-center gap-3">
          <Shield className="text-primary w-7 h-7" />
          <h1 className="text-headline-md font-bold text-primary">ScamShield</h1>
        </div>
        <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-variant transition-colors">
          <MoreVertical className="text-on-surface-variant w-5 h-5" />
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-grow pt-20 pb-28 px-5 max-w-2xl mx-auto w-full">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-outline-variant flex justify-around items-center h-20 px-4 pb-safe">
        <NavButton 
          active={activeTab === "home"} 
          onClick={() => onTabChange("home")}
          icon={<Home className="w-6 h-6" />}
          label="Home"
        />
        <NavButton 
          active={activeTab === "history"} 
          onClick={() => onTabChange("history")}
          icon={<History className="w-6 h-6" />}
          label="History"
        />
        <NavButton 
          active={activeTab === "tips"} 
          onClick={() => onTabChange("tips")}
          icon={<Lightbulb className="w-6 h-6" />}
          label="Tips"
        />
      </nav>
    </div>
  );
}

function NavButton({ 
  active, 
  onClick, 
  icon, 
  label 
}: { 
  active: boolean; 
  onClick: () => void; 
  icon: React.ReactNode; 
  label: string;
}) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "flex flex-col items-center justify-center transition-all duration-200 min-w-20",
        active ? "text-primary scale-105" : "text-on-surface-variant"
      )}
    >
      <div className={cn(
        "p-1.5 rounded-full mb-1",
        active ? "bg-primary-container text-white" : ""
      )}>
        {icon}
      </div>
      <span className="text-label-sm font-medium">{label}</span>
    </button>
  );
}
